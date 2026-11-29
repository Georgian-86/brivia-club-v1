import { createClient } from '@supabase/supabase-js';
import { needsWiderSearch } from './place-search.js';
import { NOTICE_VERSION } from './notice-version.js';
import { isPresetCoverUrl, presetCoverPath } from './preset-cover.js';
import { createResumeApi } from './resume-file.js';
import { LONG_CACHE_CONTROL } from './chat-media.js';
import { compressImageOnly, compressAttachmentFiles, attachmentKind, replacedObjectPath, ImageProcessingError } from './image-compress.js';

export { ImageProcessingError, PHOTO_ERROR_MESSAGE, PHOTO_FRAMER_ERROR, compressImageOnly, compressAttachmentFiles, attachmentKind } from './image-compress.js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)?.trim();

export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
export const supabaseReady = Boolean(supabase);

// Member images (avatars, covers, post images) auto-load in every viewer's browser, so they are rendered only
// from this project's Storage origin (never an arbitrary host: no tracking pixels). 0003 enforces the same
// path shape in the database: /storage/v1/object/public/<bucket>/<owner uid>/<file>.
export const supabaseOrigin = (() => { try { return supabaseUrl ? new URL(supabaseUrl).origin : ''; } catch { return ''; } })();
const STORAGE_FILE = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
export const isStorageImageUrl = (value, bucket = '', ownerId = '') => {
  const raw = String(value || '').trim();
  if (!raw || !supabaseOrigin || /["'<>`\\\s]/.test(raw) || raw.includes('..')) return false;
  try {
    const url = new URL(raw);
    if (url.origin !== supabaseOrigin || url.username || url.password || url.search || url.hash) return false;
    const parts = url.pathname.split('/');
    // ['', 'storage', 'v1', 'object', 'public', bucket, owner, file]
    if (parts.length !== 8 || parts.slice(0, 5).join('/') !== '/storage/v1/object/public') return false;
    if (bucket && parts[5] !== bucket) return false;
    if (ownerId && parts[6] !== String(ownerId)) return false;
    return Boolean(parts[5] && parts[6]) && STORAGE_FILE.test(parts[7]);
  } catch { return false; }
};
// Bundled preset covers (cover-assets.js): same-site paths, never a third-party host (pure: preset-cover.js).
export { isPresetCoverUrl };

// Passwords are never kept client-side (Ruling I11). Older builds cached the signup password in the stored
// profile ("loginPassword"); strip any such field from every cached profile on load.
const CREDENTIAL_KEYS = ['loginPassword', 'password', 'passwordConfirm'];
export const withoutCredentials = (profile) => {
  if (!profile || typeof profile !== 'object') return profile;
  const clean = { ...profile };
  CREDENTIAL_KEYS.forEach((key) => { delete clean[key]; });
  return clean;
};
export const scrubStoredCredentials = () => {
  [globalThis.localStorage, globalThis.sessionStorage].forEach((store) => {
    try {
      if (!store) return;
      ['loginPassword', 'brivia-login-password', 'brivia-password'].forEach((key) => store.removeItem(key));
      ['brivia-member-profile', 'brivia-pending-profile'].forEach((key) => {
        const raw = store.getItem(key);
        if (!raw) return;
        let parsed;
        try { parsed = JSON.parse(raw); } catch { return; }
        if (parsed && typeof parsed === 'object' && CREDENTIAL_KEYS.some((field) => field in parsed)) {
          store.setItem(key, JSON.stringify(withoutCredentials(parsed)));
        }
      });
    } catch { /* storage unavailable: nothing cached to scrub */ }
  });
};
scrubStoredCredentials();

const splitValues = (value) => Array.isArray(value) ? value.filter(Boolean) : String(value || '').split(',').map((item) => item.trim()).filter(Boolean);

const normalizeGender = (value) => {
  const gender = String(value || '').trim().toLowerCase();
  if (gender === 'male') return 'Male';
  if (gender === 'female') return 'Female';
  if (['prefer not to say', 'prefer_not_to_say', 'prefer not say'].includes(gender)) return 'Prefer not to say';
  return null;
};

const fileToDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result || ''));
  reader.onerror = () => reject(reader.error || new Error('Could not read profile photo.'));
  reader.readAsDataURL(file);
});

export const compressedImageDataUrl = async (file) => file ? fileToDataUrl(await compressImageOnly(file)) : '';
export { fileToDataUrl };

// profiles.skills is server-owned (0004): only set_member_interests writes it, so it is never part of a client row.
// The legacy city / state are never sent (D-036: private and not client-editable); the home area is a coarse cell set
// through set_home_location / set_home_city.
export const profileToRow = (profile, userId, photoUrl = '') => ({
  id: userId,
  name: profile.name || 'New Member',
  full_name: profile.name || 'New Member',
  email: profile.email || '',
  phone: profile.phone || '',
  phone_country_code: profile.phoneCountryCode || profile.phone_country_code || '',
  phone_number: profile.phoneNumber || profile.phone_number || '',
  gender: normalizeGender(profile.gender),
  experience: profile.experience || '',
  looking_for: splitValues(profile.lookingFor || profile.looking_for),
  photo_url: photoUrl || profile.photoUrl || null,
  cover_url: profile.coverUrl || profile.cover_url || null,
  // D-112: the signup bio (0016). Sent only when there is one, so a save without it never clears a saved bio.
  ...(String(profile.bio || '').trim() ? { bio: String(profile.bio).trim().slice(0, 300) } : {}),
  updated_at: new Date().toISOString(),
});

export const uploadProfilePhoto = async (userId, file) => {
  if (!supabase || !file) return '';
  const compressedFile = await compressImageOnly(file);
  const extension = compressedFile.type === 'image/jpeg' ? 'jpg' : (compressedFile.name.split('.').pop()?.toLowerCase() || 'bin');
  const path = `${userId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from('profile-photos').upload(path, compressedFile, { upsert: true, cacheControl: LONG_CACHE_CONTROL, contentType: compressedFile.type || 'application/octet-stream' });
  // Fail visibly: never fall back to storing an inline data: URL (0003 caps photo_url at 2048 characters).
  if (error) throw new Error('Your photo could not be uploaded. Please try again.');
  return supabase.storage.from('profile-photos').getPublicUrl(path).data.publicUrl;
};

const messageAttachmentExtension = (file) => {
  const mimeExtension = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'video/mp4': 'mp4',
    'video/webm': 'webm',
    'video/quicktime': 'mov',
    'application/pdf': 'pdf',
    'application/msword': 'doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    'text/plain': 'txt',
  };
  return mimeExtension[file.type] || file.name.split('.').pop()?.toLowerCase() || 'bin';
};

const messageAttachmentKind = attachmentKind;

// D-280: every upload below goes to a new random path and is never overwritten, so it may be cached for a year
// (LONG_CACHE_CONTROL). Supabase's default is one hour, after which every viewer asks again.
export const uploadMessageAttachment = async (userId, file) => {
  if (!supabase || !userId || !file) throw new Error('Chat media upload is not configured.');
  const kind = messageAttachmentKind(file);
  // GIFs stay animated; normal images are resized and converted to JPEG before upload.
  const processedFile = kind === 'image' ? await compressImageOnly(file) : file; // already-compressed files are not re-encoded
  const extension = messageAttachmentExtension(processedFile);
  const path = `${userId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from('message-attachments').upload(path, processedFile, {
    upsert: false,
    cacheControl: LONG_CACHE_CONTROL,
    contentType: processedFile.type || 'application/octet-stream',
  });
  if (error) throw error;
  // The bucket is private: the path is stored and rendered through a signed URL (no public URL exists).
  return {
    path,
    url: '',
    kind,
    name: file.name,
    mime: processedFile.type || file.type || 'application/octet-stream',
    size: processedFile.size || file.size || 0,
  };
};

export const removeMessageAttachment = async (path) => {
  if (!supabase || !path) return;
  await supabase.storage.from('message-attachments').remove([path]);
};

export const uploadCommunityPostImage = async (userId, file) => {
  if (!supabase || !userId || !file) throw new Error('Community post uploads are not configured.');
  const processedFile = await compressImageOnly(file);
  const path = `${userId}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from('community-posts').upload(path, processedFile, {
    upsert: false,
    cacheControl: LONG_CACHE_CONTROL,
    contentType: processedFile.type || 'image/jpeg',
  });
  if (error) throw error;
  return {
    path,
    url: supabase.storage.from('community-posts').getPublicUrl(path).data.publicUrl,
  };
};

export const removeCommunityPostImage = async (path) => {
  if (!supabase || !path) return;
  await supabase.storage.from('community-posts').remove([path]);
};

// After a successful replace + profile save, drop the previous object, only when it is this member's own file in the
// same bucket (never a preset cover or another member's path). Its error is ignored: a stray file is harmless.
const removeReplacedImage = async (bucket, userId, previousUrl, newUrl) => {
  const objectPath = replacedObjectPath(previousUrl, newUrl, (value) => isStorageImageUrl(value, bucket, userId));
  if (!objectPath) return;
  try { await supabase.storage.from(bucket).remove([objectPath]); } catch { /* ignored */ }
};

// Covers are never uploaded (D-080, 0014): a cover is one of the provided presets, stored as its canonical path.
export const saveProfile = async (userId, profile, photoFile, previous = {}) => {
  if (!supabase) return { data: null, error: new Error('Supabase is not configured.') };
  let photoUrl;
  try {
    if (photoFile) photoFile = await compressImageOnly(photoFile);
    photoUrl = await uploadProfilePhoto(userId, photoFile);
  } catch (error) {
    if (error instanceof ImageProcessingError) error.field = 'photo';
    return { data: null, error };
  }
  const row = profileToRow(profile, userId, photoUrl);
  // Only this member's own Storage photo (0003) and an offered preset cover (0014) are stored. Local data:/blob:
  // previews, OAuth avatars and any other URL are never stored: an update leaves the column unchanged, an insert
  // stores null. An empty cover clears it (the default cover shows); a legacy preset value is stored canonically.
  if (row.photo_url && !isStorageImageUrl(row.photo_url, 'profile-photos', userId)) delete row.photo_url;
  if (row.cover_url) {
    const cover = presetCoverPath(row.cover_url);
    if (cover) row.cover_url = cover; else delete row.cover_url;
  }
  // Members may update only editable columns (0003_trust_hardening.sql): id and email are insert-only and
  // created_at is always the server clock, so an upsert (which rewrites every column) would be denied. Update
  // first, insert the full row only when this member has no profile yet.
  const write = async (payload) => {
    const { id: ignoredId, email: ignoredEmail, ...editable } = payload;
    const updated = await supabase.from('profiles').update(editable).eq('id', userId).select().maybeSingle();
    if (updated.error || updated.data) return updated;
    return supabase.from('profiles').insert(payload).select().single();
  };
  let result = await write(row);
  // Before 0016 there is no bio column: save the rest (the bio is asked for again in Edit profile once it exists).
  if (result.error && row.bio !== undefined && /\bbio\b/i.test(result.error.message || '')) {
    delete row.bio;
    result = await write(row);
  }
  if (result.error && /cover_url|column/i.test(result.error.message || '')) {
    const { cover_url: ignoredCoverUrl, ...legacyRow } = row;
    result = await write(legacyRow);
  }
  if (!result.error) {
    if (photoFile && photoUrl) await removeReplacedImage('profile-photos', userId, previous.photoUrl, photoUrl);
  }
  return result;
};

export const rowToProfile = (row) => ({
  ...(row || {}),
  id: row.id,
  name: row.name || row.full_name || 'New Member',
  email: row.email || '',
  phone: row.phone || '',
  phoneCountryCode: row.phone_country_code || row.phoneCountryCode || '',
  phoneNumber: row.phone_number || row.phoneNumber || '',
  gender: row.gender || '',
  city: row.city || '',
  state: row.state || '',
  experience: row.experience || '',
  skills: Array.isArray(row.skills) ? row.skills.join(', ') : row.skills || '',
  lookingFor: Array.isArray(row.looking_for) ? row.looking_for.join(', ') : row.looking_for || '',
  photoUrl: row.photo_url || '',
  photoName: row.photo_url ? 'Profile photo' : '',
  // Older rows and auth metadata have used both camelCase and snake_case.
  // Keep the profile screen working for existing members as well as new saves.
  coverUrl: row.cover_url || row.coverUrl || row.cover_image_url || row.cover_image || '',
  coverName: row.cover_url || row.coverUrl || row.cover_image_url || row.cover_image ? 'Cover image' : '',
  // The own resume (0012, D3), '' when none or before 0012. Only the owner's row carries it (profiles RLS).
  resumePath: row.resume_path || '',
});

// ---------------------------------------------------------------------------------------------
// ORBIT onboarding (0004). Coordinates go only into the POST body of set_home_location (a volatile RPC, so PostgREST
// never serves it on GET); this module never stores, caches or logs them. Every call returns { data, error, status }.
// ---------------------------------------------------------------------------------------------
const notConfigured = () => ({ data: null, error: new Error('Supabase is not configured.'), status: 0 });
const rpcCall = async (name, args) => {
  if (!supabase) return notConfigured();
  const { data, error, status } = await supabase.rpc(name, args);
  return { data, error, status };
};
// A PostgREST error raised with SQLSTATE PT429 (for example 'try again later': the 3-per-24-h location cap).
export const isRateLimited = (error, status = 0) => status === 429 || error?.code === 'PT429';

// R1: the 18+ declaration. Must run before set_home_* and set_member_interests (the server refuses them otherwise).
export const declareAdult = () => rpcCall('declare_adult', { p_notice_version: NOTICE_VERSION });
export const setHomeLocation = (lat, lng) => rpcCall('set_home_location', { lat, lng });
// D-140 (0035): a city picked from the worldwide directory (id 'geo-<n>') becomes a place the first time it is chosen
// (ensure_place); every other surface keeps using place ids exactly as before.
export const ensurePlace = async (placeId) => {
  const id = String(placeId || '');
  if (!/^geo-\d+$/.test(id)) return { data: id, error: null };
  return rpcCall('ensure_place', { p_id: id });
};
export const setHomeCity = async (placeId) => {
  const placed = await ensurePlace(placeId);
  if (placed.error) return placed;
  return rpcCall('set_home_city', { p_place_id: placed.data });
};
export const setMemberInterests = (items) => rpcCall('set_member_interests', { p_items: items });
// R2: give (true) or withdraw (false) the separate consent for private interests. Withdrawal deletes them server-side.
export const setSensitiveConsent = (consent) => rpcCall('set_sensitive_consent', { p_consent: consent });
export const fetchMyInterests = () => rpcCall('my_interests');
// The member's own consent state: profiles.sensitive_consent_at (null = no consent). Own row only (RLS).
export const fetchSensitiveConsentAt = async (userId) => {
  if (!supabase || !userId) return null;
  const { data, error } = await supabase.from('profiles').select('sensitive_consent_at').eq('id', userId).maybeSingle();
  if (error) throw error;
  return data?.sensitive_consent_at || null;
};

// my_onboarding_status(): { interests, points, has_cell, place_label, completed } or null when there is no row.
export const onboardingStatus = async () => {
  const result = await rpcCall('my_onboarding_status');
  const row = Array.isArray(result.data) ? result.data[0] || null : result.data || null;
  return { ...result, data: row };
};

// Signals (D-026, D-032): send_signal is the only way to send a request (raw connection_requests inserts are revoked).
// Both RPCs return one row in an array; data is that row or null.
//   sendSignal  -> { status: 'sent' | 'matched', remaining, resets_at }; a cap is HTTP 429 / PT429 with the message
//                  'signal_quota_exhausted' or 'signal_live_cap' (not charged).
//   fetchSignalQuota -> { daily_limit, remaining, resets_at, live_unanswered, live_limit }.
const firstRow = (result) => ({ ...result, data: Array.isArray(result.data) ? result.data[0] || null : result.data || null });
// R4: report_member always blocks reporter -> target on the server too. Resolves { error, status } (PT429 = report cap).
export const reportMember = (target, reason, note = null) => rpcCall('report_member', { p_target: target, p_reason: reason, p_note: note || null });
export const sendSignal = async (to, note = null) => firstRow(await rpcCall('send_signal', { p_to: to, p_note: note || null }));
export const fetchSignalQuota = async () => firstRow(await rpcCall('my_signal_quota', {}));

// The active taxonomy (spec §3.1): id, parent_id, level, label, sensitive. Levels 1-2 group, levels 3-4 are selectable.
// D-109: catalog_order (0017) marks the founder's A-Z catalogue; before 0017 the column is missing (42703) and the
// pickers keep their category groups.
export const fetchInterestNodes = async () => {
  if (!supabase) return notConfigured();
  // D-156: the API answers at most 1,000 rows per request and the tree has 1,431 active nodes, so a single read silently
  // dropped every interest after row 1,000 (365 of them: most team sports, all of tech). Read it in pages.
  const PAGE = 1000;
  const readAll = async (columns) => {
    const rows = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error, status } = await supabase.from('interest_node').select(columns).eq('status', 'active').order('id').range(from, from + PAGE - 1);
      if (error) return { data: rows, error, status };
      rows.push(...(data || []));
      if (!data || data.length < PAGE) return { data: rows, error: null, status };
    }
  };
  let { data, error, status } = await readAll('id,parent_id,level,label,sensitive,catalog_order');
  if (error?.code === '42703') ({ data, error, status } = await readAll('id,parent_id,level,label,sensitive'));
  return { data: data || [], error, status };
};
// "Other" (D-109, 0017): the id of an existing interest with that label, or a new member interest. Errors: 22023 the
// label is not allowed, PT429 five new labels today, PGRST202 / 42883 0017 is not applied.
export const addMemberInterest = async (label) => {
  if (!supabase) return notConfigured();
  const { data, error } = await supabase.rpc('add_member_interest', { p_label: label });
  return { data: typeof data === 'string' ? data : null, error };
};
// Active status (D-110, 0018): connections only; connection_presence answers true or false, never a time.
export const touchPresence = async () => (supabase ? supabase.rpc('touch_presence') : notConfigured());
// D-150 (0042): connection_last_seen also answers the minute a match was last here; before 0042 the 0018 function.
let lastSeenMissing = false;
export const connectionPresence = async (ids) => {
  if (!supabase) return notConfigured();
  if (!lastSeenMissing) {
    const result = await supabase.rpc('connection_last_seen', { p_ids: ids });
    if (!(['PGRST202', '42883'].includes(result.error?.code) || result.error?.status === 404)) return result;
    lastSeenMissing = true;
  }
  return supabase.rpc('connection_presence', { p_ids: ids });
};
// Delivered and Read (D-150, 0042). Before 0042 both answer PGRST202 / 404 (isMissingFunction) and the app stops asking.
// D-152 (0044): Chat search for people (connections first, with their status). Before 0044: PGRST202 / 404.
export const chatPeopleSearch = (query, limit = 20) => rpcCall('chat_people_search', { p_query: query, p_limit: limit });
// D-151 (0043): the Read receipts switch (default on; off hides Read both ways).
export const setReadReceipts = (on) => rpcCall('set_read_receipts', { p_on: Boolean(on) });
export const myReadReceipts = () => rpcCall('my_read_receipts', {});
export const markMessagesDelivered = () => rpcCall('mark_messages_delivered', {});
export const markConversationRead = (otherId) => rpcCall('mark_conversation_read', { p_other: otherId });
// D-215 (0064): the member's own "seen up to" per conversation, kept on the server so every device agrees. otherId null
// is the Chats tab. Before 0064 both answer PGRST202 / 404 (isMissingFunction).
export const markChatSeen = (otherId, at = null) => rpcCall('mark_chat_seen', { p_other: otherId || null, p_at: at });
export const myChatSeen = () => rpcCall('my_chat_seen', {});
export const setPresenceVisible = async (visible) => (supabase ? supabase.rpc('set_presence_visible', { p_visible: Boolean(visible) }) : notConfigured());
export const myPresenceVisible = async () => (supabase ? supabase.rpc('my_presence_visible') : notConfigured());
// Club events (0020, D-117). Before 0020 is applied each answers PGRST202 / 404 (isMissingFunction).
export const listEvents = (category = null) => rpcCall('list_events', { p_category: category && category !== 'all' ? category : null });
// going null keeps the registration and changes only the companion choice (0022).
export const setEventRsvp = async (eventId, going, wantsCompanion = null) => firstRow(await rpcCall('set_event_rsvp', { p_event: eventId, p_going: going === null ? null : Boolean(going), p_wants_companion: wantsCompanion === null ? null : Boolean(wantsCompanion) }));
export const setCompanionDefault = (on) => rpcCall('set_companion_default', { p_on: Boolean(on) });
export const myEventPrefs = async () => firstRow(await rpcCall('my_event_prefs', {}));
export const eventCompanions = (eventId) => rpcCall('event_companions', { p_event: eventId });
// Member events (0022, D-121). saveMemberEvent -> { data: event id }; errors 22023 'invalid <field>' name the field,
// P0001 'event_limit' is the daily cap, 42501 'not your event'. Before 0022 each answers PGRST202 (isMissingFunction).
export const saveMemberEvent = async (id, fields, publish) => {
  if (fields?.place_id && /^geo-\d+$/.test(fields.place_id)) {
    const placed = await ensurePlace(fields.place_id);
    if (placed.error) return { data: null, error: placed.error, status: placed.status };
    fields = { ...fields, place_id: placed.data };
  }
  const { data, error, status } = await rpcCall('save_member_event', { p_id: id || null, p_fields: fields, p_publish: Boolean(publish) });
  return { data: typeof data === 'string' ? data : null, error, status };
};
export const cancelMemberEvent = (id) => rpcCall('cancel_member_event', { p_id: id });
// Find a Companion (0023, D-123). Before 0023 each answers PGRST202 (isMissingFunction).
export const companionEvents = () => rpcCall('companion_events', {});
// D-214 (0063): v2 also lists connections who want company at the event (connected: true); v1 before 0063.
let companionDeckV2Missing = false;
export const companionDeck = async (eventId, limit = 20) => {
  if (!companionDeckV2Missing) {
    const v2 = await rpcCall('companion_deck_v2', { p_event: eventId, p_limit: limit });
    if (!v2.error || !isMissingFunction(v2.error)) return v2;
    companionDeckV2Missing = true;
  }
  return rpcCall('companion_deck', { p_event: eventId, p_limit: limit });
};
export const companionSwipe = (eventId, targetId, like) => rpcCall('companion_swipe', { p_event: eventId, p_target: targetId, p_like: Boolean(like) });
// D-183 (0053): Razorpay payments for a held seat, and the emailed ticket. Each answers { data, error }; a function that
// is not deployed yet answers an error the caller treats as "payments open soon".
const invoke = async (name, body) => {
  if (!supabase) return notConfigured();
  try {
    const { data, error } = await supabase.functions.invoke(name, { body });
    if (error) {
      let detail = null;
      try { detail = await error.context?.json?.(); } catch { /* not JSON */ }
      return { data: null, error: { message: detail?.error || error.message || 'failed', status: error.context?.status || 0 } };
    }
    return { data, error: null };
  } catch (error) { return { data: null, error }; }
};
export const createPaymentOrder = (eventId) => invoke('razorpay-order', { event_id: eventId });
export const verifyPayment = (response) => invoke('razorpay-verify', {
  razorpay_order_id: response?.razorpay_order_id, razorpay_payment_id: response?.razorpay_payment_id, razorpay_signature: response?.razorpay_signature,
});
export const sendEventTicket = (eventId) => invoke('event-ticket', { event_id: eventId });
// D-157 (0046): edit (15 minutes, plain text), unsend (any time, both sides) and delete for me. Each answers
// { data, error }; before 0046 the error is PGRST202 / 42883 (isMissingFunction).
export const editMessage = (id, body) => rpcCall('edit_message', { p_id: id, p_body: body });
export const unsendMessage = (id) => rpcCall('unsend_message', { p_id: id });
export const deleteMessageForMe = (id) => rpcCall('delete_message_for_me', { p_id: id });
// D-244 (0075): one emoji per member per message; the same emoji again (or null) removes it. Both answer the message's
// rows { message_id, member_id, emoji, created_at }; before 0075 the error is isMissingFunction.
export const reactToMessage = (id, emoji) => rpcCall('react_to_message', { p_message: id, p_emoji: emoji || null });
export const messageReactionsFor = (ids) => rpcCall('message_reactions_for', { p_ids: ids });
// D-156 (0045): { daily_limit, remaining, resets_at } for the 10 companion swipes a day; before 0045 an error (never blocks).
export const companionQuota = () => rpcCall('my_companion_quota', {});
export const myCompanionMatches = () => rpcCall('my_companion_matches', {});
// D-124 (0024): the composer's Send. 'chat' when already connected (the note joined their chat), else send_signal's answer.
export const sendConnectRequest = (to, note) => rpcCall('send_connect_request', { p_to: to, p_note: note || null });
export const markCompanionMatchSeen = (matchId) => rpcCall('mark_companion_match_seen', { p_match: matchId });
export const deleteMemberEvent = (id) => rpcCall('delete_member_event', { p_id: id });
// Posters and gallery images: the member's own folder in the public event-posters bucket (0022), as JPEG.
export const uploadEventImage = async (userId, file) => {
  if (!supabase || !userId || !file) throw new Error('Event images are not configured.');
  const processedFile = await compressImageOnly(file);
  const path = `${userId}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from('event-posters').upload(path, processedFile, { upsert: false, cacheControl: LONG_CACHE_CONTROL, contentType: processedFile.type || 'image/jpeg' });
  if (error) throw error;
  return { path, url: supabase.storage.from('event-posters').getPublicUrl(path).data.publicUrl };
};
// Removes event images by public URL, only the member's own event-posters files. Errors are ignored (a stray file is
// harmless and account deletion empties the folder).
export const removeEventImages = async (userId, urls) => {
  if (!supabase || !userId) return;
  const paths = (urls || []).filter((u) => isStorageImageUrl(u, 'event-posters', userId)).map((u) => `${userId}/${String(u).split('/').pop()}`);
  if (!paths.length) return;
  try { await supabase.storage.from('event-posters').remove(paths); } catch { /* ignored */ }
};
// D-125 (0025): "Show interest" in a paid event (no seat held; puts the member in the companion pool) and the event
// brochure. Before 0025 each answers PGRST202 (isMissingFunction).
export const setEventInterest = async (eventId, on, wantsCompanion = null) => firstRow(await rpcCall('set_event_interest', { p_event: eventId, p_on: Boolean(on), p_wants_companion: wantsCompanion === null ? null : Boolean(wantsCompanion) }));
export const setEventBrochure = (eventId, url) => rpcCall('set_event_brochure', { p_id: eventId, p_url: url || null });
// The brochure PDF: the member's own folder in the public event-brochures bucket (0025), at most 5 MB, never re-encoded.
export const uploadEventBrochure = async (userId, file) => {
  if (!supabase || !userId || !file) throw new Error('Event brochures are not configured.');
  const path = `${userId}/${crypto.randomUUID()}.pdf`;
  const { error } = await supabase.storage.from('event-brochures').upload(path, file, { upsert: false, cacheControl: LONG_CACHE_CONTROL, contentType: 'application/pdf' });
  if (error) throw error;
  return { path, url: supabase.storage.from('event-brochures').getPublicUrl(path).data.publicUrl };
};
export const removeEventBrochures = async (userId, urls) => {
  if (!supabase || !userId) return;
  const paths = (urls || []).filter((u) => isStorageImageUrl(u, 'event-brochures', userId)).map((u) => `${userId}/${String(u).split('/').pop()}`);
  if (!paths.length) return;
  try { await supabase.storage.from('event-brochures').remove(paths); } catch { /* ignored */ }
};
// Crossing paths (0021, D-119). Before 0021 is applied each answers PGRST202 / 404 (isMissingFunction).
// nearbyPulse is a POST (volatile RPC), so the coordinates travel in the body only.
export const setNearbyEnabled = (on) => rpcCall('set_nearby_enabled', { p_enabled: Boolean(on) });
export const myNearbySetting = () => rpcCall('my_nearby_setting');
export const nearbyPulse = (lat, lng) => rpcCall('nearby_pulse', { p_lat: lat, p_lng: lng });
export const nearbyClear = () => rpcCall('nearby_clear');
export const myNearbyAlerts = () => rpcCall('my_nearby_alerts');
export const setNearbyMuted = (otherId, muted) => rpcCall('set_nearby_muted', { p_other: otherId, p_muted: Boolean(muted) });
// Nearby discovery (D-131, 0029): members around you who turned Crossing paths on too. Bands only ('1' / '3' / '5' km).
export const nearbyDiscover = (radiusKm = 1, limit = 20) => rpcCall('nearby_discover', { p_radius_km: radiusKm, p_limit: limit });
export const nearbyPass = (otherId) => rpcCall('nearby_pass', { p_other: otherId });
export const nearbyConnect = (to, note) => rpcCall('nearby_connect', { p_to: to, p_note: note || null });
export const myNearbyMatches = () => rpcCall('my_nearby_matches');
// D-134 (0030): one notification store for every device, the radius notifications use, and web push subscriptions.
// D-138 (0034): v2 adds the area each crossing happened in; before 0034 is applied, the 0030 function answers.
// D-151 (0043): v3 adds likes and comments on my notes (post_id, comment_id, snippet, post_image_url).
// D-203 (0060): v4 adds registrations for my events (event_id, event_image_url).
let notificationsV3Missing = false;
let notificationsV4Missing = false;
export const myNotifications = async () => {
  if (!notificationsV4Missing) {
    const v4 = await rpcCall('my_notifications_v4');
    if (!v4.error || !isMissingFunction(v4.error)) return v4;
    notificationsV4Missing = true;
  }
  if (!notificationsV3Missing) {
    const v3 = await rpcCall('my_notifications_v3');
    if (!v3.error || !isMissingFunction(v3.error)) return v3;
    notificationsV3Missing = true;
  }
  const v2 = await rpcCall('my_notifications_v2');
  if (!v2.error || !isMissingFunction(v2.error)) return v2;
  return rpcCall('my_notifications');
};
export const markNotificationsRead = (ids) => rpcCall('mark_notifications_read', { p_ids: ids });
export const dismissNotification = (id) => rpcCall('dismiss_notification', { p_id: id });
export const setNearbyRadius = (km) => rpcCall('set_nearby_radius', { p_km: km });
export const savePushSubscription = (endpoint, p256dh, auth) => rpcCall('save_push_subscription', { p_endpoint: endpoint, p_p256dh: p256dh, p_auth: auth });
export const deletePushSubscription = (endpoint) => rpcCall('delete_push_subscription', { p_endpoint: endpoint });
// After a location pulse: the push-notify Edge Function sends web push for the notifications it just created.
export const sendPendingPush = async () => {
  if (!supabase?.functions) return { error: null };
  try { return await supabase.functions.invoke('push-notify', { body: {} }); } catch (error) { return { error }; }
};
// D-245: right after chat messages are sent: push-notify pushes my newest unread messages to `to`'s devices.
export const sendMessagePush = async (to) => {
  if (!supabase?.functions || !to) return { error: null };
  try { return await supabase.functions.invoke('push-notify', { body: { to } }); } catch (error) { return { error }; }
};
// D-140 (0036): company / organisation. Database search first; when it has few answers, the directory Edge Function
// looks the name up on Wikidata, caches the companies (with their logos) and returns them.
export const searchCompanies = async (query, limit = 8) => {
  if (!supabase) return notConfigured();
  const q = String(query || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (q.length < 1) return { data: [], error: null };
  const local = await supabase.rpc('search_companies', { p_q: q, p_limit: limit });
  if (local.error) return { data: [], error: local.error, status: local.status, missing: isMissingFunction(local.error) };
  const rows = local.data || [];
  // D-142: also ask the directory when the best answers have no logo yet (a seeded company gets its logo then).
  return { data: rows, error: null, needsDirectory: q.length >= 2 && (rows.length < 4 || rows.slice(0, 3).some((r) => !r.logo_path)) };
};
export const searchCompanyDirectory = async (query) => {
  if (!supabase?.functions) return { data: [], error: null };
  try {
    const { data, error } = await supabase.functions.invoke('directory', { body: { kind: 'company', q: String(query || '').trim().slice(0, 60) } });
    return { data: Array.isArray(data?.companies) ? data.companies : [], error: error || null };
  } catch (error) { return { data: [], error }; }
};
export const companyLogoUrl = (path) => {
  if (!supabase || !path) return '';
  return supabase.storage.from('company-logos').getPublicUrl(String(path)).data?.publicUrl || '';
};
// A member's own organisation: the logo (already a 128 px WebP blob) goes to company-logos/<uid>/, then add_company,
// which answers the existing row when the website or name is already known.
export const addCompany = async (userId, { name, website = '', industry = '', logo = null } = {}) => {
  if (!supabase || !userId) return notConfigured();
  let logoPath = null;
  if (logo) {
    const path = `${userId}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}.webp`;
    const { error } = await supabase.storage.from('company-logos').upload(path, logo, { contentType: 'image/webp', upsert: false, cacheControl: LONG_CACHE_CONTROL });
    if (error) return { data: null, error };
    logoPath = path;
  }
  return rpcCall('add_company', { p_name: name, p_website: website || null, p_industry: industry || null, p_logo_path: logoPath });
};
// D-149 (0041): a logo for the company the member picked, when it has none (or it is their own organisation).
export const uploadCompanyLogo = async (userId, companyId, logo) => {
  if (!supabase || !userId || !companyId || !logo) return notConfigured();
  const path = `${userId}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}.webp`;
  const up = await supabase.storage.from('company-logos').upload(path, logo, { contentType: 'image/webp', upsert: false, cacheControl: LONG_CACHE_CONTROL });
  if (up.error) return { data: null, error: up.error };
  return rpcCall('set_company_logo', { p_company: companyId, p_path: path });
};
export const setMyWork = (title, companyId) => rpcCall('set_my_work', { p_title: title || null, p_company: companyId || null });
export const memberWork = (ids) => rpcCall('member_work', { p_ids: [...new Set((ids || []).map(String))].slice(0, 60) });

// D-140: postal codes (OpenStreetMap Photon through the directory Edge Function, mapped to the nearest directory city).
export const lookupPostalCode = async (code) => {
  if (!supabase?.functions) return { data: [], error: null };
  try {
    const { data, error } = await supabase.functions.invoke('directory', { body: { kind: 'postal', q: code } });
    return { data: Array.isArray(data?.places) ? data.places : [], error: error || null };
  } catch (error) { return { data: [], error }; }
};
export const isMissingFunction = (error) => ['PGRST202', '42883'].includes(error?.code) || error?.status === 404;

const lookupMorePlaces = async (q) => {
  if (!supabase?.functions) return [];
  try {
    const { data } = await supabase.functions.invoke('directory', { body: { kind: 'places', q } });
    return Array.isArray(data?.places) ? data.places : [];
  } catch { return []; }
};

// City list for "Pick my city": name or region match, launch cities first. Wildcards in the query are dropped.
// D-140 (0035): the worldwide directory first (any city, town or locality; "City, Country" and "City, State" tell
// same-named places apart; other spellings and native scripts match); a postal code goes to the directory Edge
// Function. Before 0035 is applied, the original place list answers.
export const searchPlaces = async (query, limit = 8) => {
  if (!supabase) return notConfigured();
  const raw = String(query || '').trim().slice(0, 80);
  if (/^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(raw) && /\d/.test(raw)) {
    const postal = await lookupPostalCode(raw);
    if (postal.data?.length) return postal;
  }
  // D-156: nothing typed yet suggests nothing (no city is recommended before the member types). One letter lists the
  // place-list cities that start with it, launch cities first; two or more go to the worldwide directory.
  const clean = String(query || '').replace(/[^\p{L}\p{N} '-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (!clean) return { data: [], error: null, status: 200 };
  const global = clean.length < 2 ? { error: { code: 'PGRST202' } } : await supabase.rpc('search_cities', { p_q: raw, p_limit: limit });
  if (!global.error) {
    const found = global.data || [];
    // D-202: nothing in the directory starts with what was typed ("South Goa"): ask OpenStreetMap too (directory Edge
    // Function); what it finds is added to the directory, so the next search answers from the database alone.
    if (needsWiderSearch(raw, found)) {
      const wider = await lookupMorePlaces(raw);
      const seen = new Set(found.map((p) => p.id));
      return { data: [...wider.filter((p) => !seen.has(p.id)), ...found].slice(0, limit), error: null, status: global.status };
    }
    return { data: found, error: null, status: global.status };
  }
  if (!isMissingFunction(global.error)) return { data: [], error: global.error, status: global.status };
  let request = supabase.from('place').select('id,name,region,country');
  request = clean.length < 2 ? request.ilike('name', `${clean}*`) : request.or(`name.ilike.*${clean}*,region.ilike.*${clean}*`);
  const { data, error, status } = await request.order('is_launch', { ascending: false }).order('name').limit(limit);
  return { data: data || [], error, status };
};

// Resume (polish wave D3; 0012 §D): one private PDF per member at resumes/<uid>/resume.pdf, plus profiles.resume_path.
// The checks and request shapes live in resume-file.js (pure, unit-tested); here they are bound to this client.
// uploadResume(userId, file, { hadPath }) -> { path, error, fileReplaced } · removeResume(userId) -> { error }
// resumeSignedUrl(path, seconds = 60) -> { url, error } · resumeInfo(userId) -> { info: { size, updatedAt } | null, error }
// clearResumePath(userId) -> { error } (best effort, when the stored path names no file)
export const { uploadResume, removeResume, resumeSignedUrl, resumeInfo, clearResumePath } = createResumeApi(supabase);
