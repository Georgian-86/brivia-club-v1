import '../styles/tokens.css';
import '../styles/fonts.css';
import '../styles/fonts-app.css';
import '../styles/app.css';
import '../styles/inbox.css';
import '../styles/inbox-actions.css';
import '../styles/chat-wallpaper.css';
import '../styles/profile-theme.css';
import '../styles/profile-photo.css';
import '../styles/explore-theme.css';
import '../styles/deep-wine-theme.css';
import '../styles/inbox-linkedin.css';
import '../styles/explore-polish.css';
import '../styles/member-polish.css';
import '../styles/card-reference.css';
import '../styles/chat-reference.css';
import '../styles/chat-sidebar-fix.css';
import '../styles/app-navigation.css';
import '../styles/discovery-filters.css';
import '../styles/mobile-app.css';
import '../styles/skeleton.css';
import '../styles/aura-theme.css';
import '../styles/handoff.css';
import { createSignedUrlStore, collectMedia, restoreMedia, CHAT_MEDIA_TTL_SECONDS, CHAT_MEDIA_REFRESH_MS } from './chat-media.js';
import { supabase, compressImageOnly, rowToProfile, saveProfile, isPresetCoverUrl, onboardingStatus, sendSignal, fetchSignalQuota, isRateLimited, isStorageImageUrl, withoutCredentials, uploadMessageAttachment, removeMessageAttachment, uploadCommunityPostImage, removeCommunityPostImage, ImageProcessingError, PHOTO_ERROR_MESSAGE, PHOTO_FRAMER_ERROR, compressAttachmentFiles, attachmentKind, reportMember, setSensitiveConsent, fetchSensitiveConsentAt, fetchMyInterests, fetchInterestNodes, addMemberInterest, isMissingFunction, touchPresence, connectionPresence, setPresenceVisible, myPresenceVisible, setMemberInterests, uploadResume, removeResume, resumeSignedUrl, resumeInfo, clearResumePath, searchPlaces, setHomeCity, setHomeLocation, listEvents, setEventRsvp, setCompanionDefault, myEventPrefs, eventCompanions, saveMemberEvent, cancelMemberEvent, deleteMemberEvent, uploadEventImage, removeEventImages, setEventInterest, setEventBrochure, uploadEventBrochure, removeEventBrochures, companionEvents, companionDeck, companionSwipe, companionQuota, createPaymentOrder, verifyPayment, sendEventTicket, editMessage, unsendMessage, deleteMessageForMe, reactToMessage, messageReactionsFor, myCompanionMatches, markCompanionMatchSeen, sendConnectRequest, setNearbyEnabled, myNearbySetting, nearbyPulse, nearbyClear, myNearbyAlerts, setNearbyMuted, nearbyDiscover, nearbyPass, nearbyConnect, myNearbyMatches, myNotifications, markNotificationsRead, dismissNotification, setNearbyRadius, savePushSubscription, deletePushSubscription, sendPendingPush, sendMessagePush, searchCompanies, searchCompanyDirectory, companyLogoUrl, addCompany, setMyWork, memberWork, uploadCompanyLogo, markMessagesDelivered, markConversationRead, markChatSeen, myChatSeen, setReadReceipts, myReadReceipts, chatPeopleSearch } from './supabase.js';
import { locateOnce, fallbackCopy } from './geo-locate.js';
import { areaChangeMessage, AREA_HELPER, AREA_NO_MATCH } from './area-change.js';
import { areaShareBody, parseAreaBody, areaMapUrl, placeShareBody, parsePlaceBody, placeShareProblem, resumeShareAttachment, resumeMessageFields, RESUME_SHARE_BODY, NO_RESUME_HINT, RESUME_GONE_COPY, RESUME_SHARE_NOTE, AREA_SHARE_NOTE } from './quick-share.js';
import { validateResume, readResumeHead, resumeMetaLine, formatResumeSize, resumeUploadErrorMessage, isMissingResumeStore, RESUME_FILE_NAME, REMOVE_RESUME_CONFIRM, REMOVE_FAILED_COPY, REPLACED_NOT_SAVED_COPY, OPEN_FAILED_COPY, COMING_SOON_COPY } from './resume-file.js';
import { POPULAR_INTERESTS, INTEREST_CATALOG, LOOKING_FOR_CATALOG, taxonomyLabels, catalogValues, matchOptions, dropdownOptions } from './discovery-catalog.js';
import { deleteAccount, clearBriviaKeys, DELETE_BUCKETS, reauthMarker, reauthMarkerMatches } from './account-deletion.js';
import { openPrivacyAccount } from './privacy-account.js';
import { isUnderReview, UNDER_REVIEW_COPY } from './onboarding-guard.js';
import { openReportDialog, bindCardOverflow, cardOverflowOpen, reportSuccessCopy } from './report-dialog.js';
import { defaultCoverUrl, normalizeCoverUrl } from './cover-assets.js';
import { DEFAULT_COVER_KEY, PRESET_COVERS, presetCoverPath, presetCoverStoredPath } from './preset-cover.js';
import { postImageSrc } from './post-image.js';
import { experienceChoices, cleanBio, BIO_MAX, BIO_WORDS_MAX, BIO_COPY, bioWords, areaInputValue, planInterestSave } from './profile-edit.js';
import { isOffered, hasCatalog, catalogGroups, normalizeInterestLabel } from './signup-flow.js';
import { MAX_INTERESTS } from './passion-budget.js';
import { collabSummary, openCollabReview } from './collab-requests.js';
import { createPresence, presenceDot } from './presence.js';
import { cleanQuery, matchesQuery, STATUS as PERSON_STATUS, peopleResults, localPeople } from './chat-search.js';
import { isSelfId, selfChatPerson, selfMatchesQuery, SELF_STATUS, SELF_ROLE } from './chat-self.js';
import { receiptState, receiptMarkup, lastOwnMessageId, applyReceipt, needsReadReceipt, needsDeliveredReceipt, lastActiveLabel } from './receipts.js';
import { createMessageMenu, applyMessageUpdate, unsentLabel, previewForUnsent, canEditMessage, replyQuote } from './message-actions.js';
import { createCrossingPaths, isQuietHour, alertHeadline, alertDetail, alertToast, pausedCopy } from './crossing-paths.js';
import '../styles/crossing-paths.css';
import '../styles/admin-badge.css';
import { createNearbyPage } from './nearby-page.js';
import { COPY as NEARBY_COPY, crossingCopy } from './nearby-view.js';
import { createMemberNotifications, groupPostNotifications, postNotificationCopy, POST_TYPES, groupEventNotifications, eventNotificationCopy, EVENT_TYPES } from './member-notifications.js';
import { workMarkup, workLine, normalizeWork, mergeCompanies, cleanTitle, cleanCompanyName, INDUSTRIES, logoFileToWebp, ORG_ICON, monogramMarkup } from './work-identity.js';
import { createSoundKit, soundEnabled, setSoundEnabled, soundVolume, setSoundVolume, interactionSoundEnabled, setInteractionSoundEnabled, pushSoundEnabled, setPushSoundEnabled } from './notify-sound.js';
import { createChatJump } from './chat-jump.js';
import { createWebPush, pushSupport, pushCopy, iosBrowser, installSteps } from './web-push.js';
import '../styles/nearby.css';
import { createEventsPage } from './events-page.js';
import { createCompanionsPage } from './companions-page.js';
import { openerSuggestions, composerCount, nextSuggestion, ANOTHER_IDEA_ICON, createConnectComposer } from './connect-composer.js';
import '../styles/connect-composer.css';
import { normalizeCompanionMatch, chatContextLine } from './companion-view.js';
import '../styles/companions.css';
import '../styles/events.css';
import '../styles/event-create.css';
import { postCardMarkup, postFooterMarkup, countText, shareData, isSafePostImageSrc } from './post-card.js';
import { toastSide } from './toast-place.js';
import { loadReactions, setReaction, createReactionGuard } from './post-reactions.js';
import { linkifyHtml, sharedLinkIn, sharedEventMessage } from './chat-links.js';
import { loadActivity, withLike, likeSummary, threadComments, cleanCommentBody, loadComments, addComment, deleteComment, recordShare, sharedPostMessage, emptyActivity, COMMENT_MAX } from './post-activity.js';
import { profileChecklist } from './profile-checklist.js';
import { quotaLabel, quotaErrorText, quotaBlocked, quotaNotice, swipeLimitCopy } from './signal-quota.js';
import { pitchLine, deckChips, deckEmptyState, deckFields, deckCoverSrc, interleaveNewcomers } from './deck-view.js';
import { createDeckSwipe, SWIPE, setSwipeCue } from './deck-swipe.js';
import { createDeckRitual } from './deck-ritual.js';
import { maybeShowDeckTutorial } from './deck-tutorial.js';
import { playDeckIntro, introAllowed } from './deck-intro.js';
import shuffleWordmark from '../media/assets/brivia-wordmark-gold.webp';
// D-174: the shuffle's card backs carry the wordmark; fetch it now so the first frame of the shuffle already has it.
try { const img = new Image(); img.decoding = 'async'; img.src = shuffleWordmark; } catch { /* no Image: no preload */ }
import { mutualMoment, pitchSentFlight, flipIn, attachCardTilt, shimmerShared, slideModePill, markArrivals, revealOnScroll } from './motion-moments.js';
import { whyPanelMarkup, whyRow } from './why-panel.js';
import { chatEmojiCategories, EMOJI_TABS } from './chat-emoji-data.js';
import { searchEmoji } from './emoji-search.js';
import { attachEmojiPicker, insertAt } from './emoji-field.js';
import { getTone, withTone, onToneChange } from './emoji-tone.js';
import { QUICK_REACTIONS, canReact, reactionsByMessage, groupReactions, withMyReaction, chipLabel, sameReactions } from './message-reactions.js';
import { openReactionPicker, closeReactionPicker, mountEmojiPicker } from './reaction-picker.js';
import { RADIUS, normalizeLocation, isDefaultLocation, locationParams, radiusLabel, locationSummary, fallbackSummary } from './discovery-location.js';
import { chatGifCatalog } from './chat-gif-data.js';
import { typingTopic, createTypingSender, createTypingReceiver, TYPING_EVENT } from './chat-typing.js';
import '../styles/chat-attachments.css';
import { canDownloadAttachment, downloadAttachment } from './chat-download.js';
import '../styles/mobile-final-fixes.css';
import '../styles/community-feed.css';
import '../styles/chat-empty-state.css';
import '../styles/deck.css';
import '../styles/report-dialog.css';
import '../styles/privacy-account.css';
// One member navigation (Phase C, Task 2): the header and tab bar styles load last so they win over the older rules.
import '../styles/app-shell.css';
// The calm profile column (Phase C, Task 5): tokens only, loads after app-shell.css.
import '../styles/profile-view.css';
// The founder's design references (D-062): the Canva deck card and the "Brivia Society" chat. Loads last.
import '../styles/reference-design.css';
// Polish wave scaffolding: each file is owned by one later task.
import '../styles/chat-fit.css';
import '../styles/menus-fit.css';
import '../styles/explore-cards.css';
import '../styles/chat-extras.css';
import '../styles/profile-cover-picker.css';
// The profile page's sidebar and hero after the founder's reference (D-092). Loads last.
import '../styles/profile-layout.css';
// The chat's close button and the phone inbox as one scrolling page (D-096). Loads last.
import '../styles/chat-layout.css';
// Equal header icons and roomier Explore spacing (D-096). Loads last.
import '../styles/app-polish.css';
// The compact deck without side buttons, and its first-run tutorial (D-094). Loads last.
import '../styles/deck-compact.css';
import '../styles/motion.css';  // D-165: mutual moment, pitch letter, tilt, shimmer, sliding pill, radar, bubbles
import '../styles/collab-requests.css';  // D-108: the request section and review sheet
import '../styles/emoji-field.css';  // D-113: the emoji panel under the Edit profile bio
import '../styles/work-identity.css';  // D-140: company line and picker
import '../styles/profile-hero.css';  // D-172: the profile hero's text column fits beside the photo card
import '../styles/hiring.css';  // D-141: the hiring bar, banner, sheets and profile cards
import '../styles/chat-jump.css';  // D-277: the floating jump-to-latest button
import '../styles/message-actions.css';  // D-157: the long-press message menu and the editing bar
import '../styles/deck-ritual.css';  // D-179: the deck ritual's card backs (the daily-limit shuffle)
import '../styles/components.css';  // D-105: the shared field, select, listbox and chip components, last so they win
import '../styles/smooth.css';  // D-194: no backdrop blur on moving surfaces; a calm tab change (after everything)
import '../styles/notification-panel.css';  // D-253: the notification panel's own look (after everything)
import { createHiring } from './hiring-ui.js';  // D-141
import { interleaveLift } from './hiring.js';
import { navMarkup, markCurrentNav, setChatBadges } from './app-nav.js';
import { parseReadState, serializeReadState, lastReadAt, unreadCount, markRead, sortByLastContact, unreadTotal } from './chat-unread.js';
import { skeletonMarkup, setBusy } from './app-skeletons.js';

document.body.classList.add('app-auth-pending');
let appBackGuardActive = false;
 

// Never render cached profile data as the current user. The authenticated
// Supabase session and completed profile are the source of truth.
let memberProfile = {};
// my_onboarding_status().place_label: the member's own area name (never another member's).
let memberPlaceLabel = '';

let people = [];
let remoteMatchIds = [];
// D-273: the members this member is matched with right now (the matches table, the rule the server uses for a send),
// refreshed at boot and by every connection sync. remoteMatchIds above also holds everyone in the inbox, and the
// connection lists only grow, so neither can tell that a connection was removed (by either member).
let currentMatchIds = new Set();
let currentMatchesKnown = false;
let remoteConnectionIds = [];
let notifications = [];
// Incoming pending connection requests (shown in the notifications panel).
let pendingRequests = [];
let requestKeys = null;   // D-256: the requests already seen this visit (null until the first read)
const respondingRequestIds = new Set();

let currentIndex = 0;
let currentPerson = people[0];
let activeFilter = 'all';
const exploreFilters = { query: '', skills: new Set(), lookingFor: new Set(), hiring: false };
// D-239: the drawer's Location settings (kept on this device) and the search lane they open (discover_people, 0072).
// widePool.fallback: interest filters found no one in the location-first deck, so the lane searches everywhere.
const LOCATION_KEY = 'brivia-discovery-location';
let locationPrefs = (() => { try { return normalizeLocation(JSON.parse(window.localStorage.getItem(LOCATION_KEY) || 'null')); } catch { return normalizeLocation(null); } })();
const saveLocationPrefs = (next) => {
  locationPrefs = normalizeLocation(next);
  try { window.localStorage.setItem(LOCATION_KEY, JSON.stringify(locationPrefs)); } catch { /* this page only */ }
};
const widePool = { key: '', ids: [], end: false, loading: null, fallback: false, labels: new Map() };
const locationActive = () => !isDefaultLocation(locationPrefs);
const interestFilterOn = () => exploreFilters.skills.size > 0 || exploreFilters.lookingFor.size > 0;
const wideLaneOn = () => !exploreFilters.hiring && (locationActive() || widePool.fallback);
const wideKey = () => JSON.stringify([locationActive() ? locationParams(locationPrefs) : 'anywhere', [...exploreFilters.skills].sort(), [...exploreFilters.lookingFor].sort()]);
const filterDrafts = { skills: '', lookingFor: '' };
let activeChatFilter = 'all';
let chatSearchQuery = '';
// D-152: people found by the Chat search (chat_people_search, 0044): { query, status: idle|loading|done|error, rows }.
let chatPeople = { query: '', status: 'idle', rows: [] };
let chatPeopleSeq = 0;
let chatPeopleTimer = 0;
let chatPeopleMissing = false;
let selectedChat = null;
// Active status (D-110): the presence loop (presence.js), started with the message sync.
let presence = null;
const isActiveNow = (id) => Boolean(presence?.isActive(id));
// Delivered and Read (D-150, 0042). receiptColumns is turned off when the server has no delivered_at / read_at yet
// (before 0042), so the message selects fall back to their old column lists; receiptsMissing stops the mark calls.
let receiptColumns = true;
let receiptsMissing = false;
const RECEIPT_COLUMNS = ',delivered_at,read_at';
const isReceiptColumnError = (error) => /delivered_at|read_at/.test(error?.message || '') || error?.code === '42703';
// Edit and unsend (D-157, 0046): edited_at / unsent_at, dropped from the selects before 0046 is applied.
let editColumns = true;
const EDIT_COLUMNS = ',edited_at,unsent_at';
const isEditColumnError = (error) => /edited_at|unsent_at/.test(error?.message || '');
// D-191 (0055): replies. Before 0055 the column is missing: threads load without it and Reply sends a plain message.
let replyColumns = true;
const REPLY_COLUMNS = ',reply_to_id';
const isReplyColumnError = (error) => /reply_to_id/.test(error?.message || '');
let replyingTo = null; // { personId, id }
// The message being edited in the composer: { personId, id } or null.
let editingMessage = null;
// D-179: the deck ritual's daily-limit shuffle (deck-ritual.js) and whether this page has seen swipes left (only then
// does the cap animate). The opening deal is deck-intro.js (D-164).
let deckRitual = null;
let sawSwipesLeft = false;
let messageMenu = null;
// D-246 (0076): members with the Admin badge (public, granted only in the SQL editor), shown beside their name.
const adminIds = new Set();
const ADMIN_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path class="admin-badge-seal" d="M8 1 9.9 2.6l2.5-.2.6 2.4 2.1 1.3-1 2.3 1 2.3-2.1 1.3-.6 2.4-2.5-.2L8 15l-1.9-1.6-2.5.2-.6-2.4-2.1-1.3 1-2.3-1-2.3 2.1-1.3.6-2.4 2.5.2Z"/><path class="admin-badge-tick" d="m5.4 8.2 1.8 1.8 3.5-3.6"/></svg>';
const adminBadge = (id) => (id && adminIds.has(String(id)) ? `<em class="admin-badge" title="Brivia Club admin">${ADMIN_ICON}Admin</em>` : '');
const messageReactions = new Map();   // D-244: messageId -> [{ memberId, emoji, at }]
let reactionsAvailable = true;
const reactionsReadAt = new Map();
const reactionTouched = new Map();   // messageId -> when I last changed my reaction (a read begun before it is stale) // createMessageMenu, set once the chat composer exists
// Crossing paths (D-119, 0021): the loop (crossing-paths.js), its alerts (from my_nearby_alerts) and its status.
let crossingPaths = null;
let nearbyAlerts = [];
// D-123: event companion matches (my_companion_matches); unseen ones are notifications.
let companionMatches = [];
const companionToasted = new Set();
let nearbyStatus = 'off';
// Nearby (D-131, 0029): the server switch (null until read), the crossing-paths matches and what was already announced.
let nearbyEnabled = null;
let nearbyMatches = [];
const nearbyMatchToasted = new Set();
const nearbyRequestToasted = new Set();
let nearbyPage = null;
const nearbyToasted = new Set();
// Alerts that were new when the panel last opened: they keep the unread tint while it stays open.
let nearbyHighlight = new Set();
let typingSession = null; // the open thread's typing channel (D5): { otherId, channel, sender, receiver, joined }
let chatShouldOpenAtLatest = false;
let chatListState = { matches: [], conversations: [], searchPeople: [] };   // D-267: what the inbox rows show now
let suppressChatAutoOpen = false;
let pitchPerson = null;
// Ruling P13: a like opens the pitch sheet and defers its single request until the sheet resolves.
let pendingPitch = null; // { person, resolved }
let deckSwipe = null; // deck-swipe.js controller, bound once the DOM handlers are wired
// The sheet covers the deck as soon as it opens, so the second click of a double-click can land on its
// backdrop: backdrop clicks during the opening window are ignored (Task 3b).
const PITCH_OPENING_MS = 400;
let pitchOpenedAt = 0;
const pitchSheetVisible = () => !document.querySelector('#pitch-modal')?.hidden;
const chatMessages = {};
// Unread messages per conversation (D-100): the newest message seen in each one, kept in this browser per member.
let chatReadState = null;
let chatReadStateFor = '';
const chatReadKey = () => `brivia-chat-read:${memberProfile.id || 'anonymous'}`;
const getChatReadState = () => {
  if (chatReadState && chatReadStateFor === chatReadKey()) return chatReadState;
  let raw = null;
  try { raw = window.localStorage.getItem(chatReadKey()); } catch { raw = null; }
  chatReadState = parseReadState(raw);
  chatReadStateFor = chatReadKey();
  if (raw === null) saveChatReadState();
  return chatReadState;
};
const saveChatReadState = () => {
  try { window.localStorage.setItem(chatReadKey(), serializeReadState(chatReadState)); } catch { /* in memory only */ }
};
const chatUnreadCount = (personId) => unreadCount(chatMessages[personId], lastReadAt(getChatReadState(), personId));
// D-270: a chat is read only while the member can actually see it: Chat is the open view, this conversation is the one
// on screen, the tab is visible and the window has focus. A message that arrives while the thread is selected but the
// member is on another view, another app or another window stays unread (no "Read" for the sender, the unread count
// stays) until they come back to it.
const markChatRead = (personId) => {
  if (!chatOnScreen(personId)) return;
  sendReadReceipt(personId);
  const next = markRead(getChatReadState(), personId, chatMessages[personId]);
  if (next !== chatReadState) { chatReadState = next; saveChatReadState(); }
  const at = chatReadState.read[String(personId)];
  if (at) pushChatSeen(personId, at);
};
// D-215 (0064): what the member has seen is also kept on the server, so a chat read (or the Chats tab opened) on the
// phone clears the laptop's bell and unread counts, and the other way round. Only the member's own rows; before 0064
// both calls are missing and everything stays per device as before.
let chatSeenMissing = false;
let chatSeenInFlight = false;
const chatSeenSent = {}; // personId ('' for the Chats tab) -> newest time already on the server
const pushChatSeen = (personId, at) => {
  if (chatSeenMissing || !supabase || !memberProfile.id || !Number.isFinite(Date.parse(at))) return;
  const key = personId ? String(personId) : '';
  if (chatSeenSent[key] && Date.parse(chatSeenSent[key]) >= Date.parse(at)) return;
  const before = chatSeenSent[key];
  chatSeenSent[key] = at;
  const undo = () => { if (chatSeenSent[key] === at) { if (before) chatSeenSent[key] = before; else delete chatSeenSent[key]; } };
  markChatSeen(personId || null, at).then(({ error }) => {
    if (isMissingFunction(error)) chatSeenMissing = true;
    else if (error) undo();
  }).catch(undo);
};
// A message notification is read once its conversation was read up to it (here or on another device), once the member
// replied after it, or once the Chats tab was opened after it. Returns whether anything changed.
const reconcileMessageNotifications = (inboxSeenAt = 0) => {
  const state = getChatReadState();
  let changed = false;
  notifications = notifications.map((notification) => {
    if (notification.read || notification.type !== 'message') return notification;
    const at = Date.parse(notification.createdAt);
    if (!Number.isFinite(at)) return notification;
    const readUpTo = Date.parse(lastReadAt(state, notification.personId));
    const replied = (chatMessages[notification.personId] || []).some((m) => m.from === 'me' && Date.parse(m.createdAt) > at);
    if (at > readUpTo && at > inboxSeenAt && !replied) return notification;
    changed = true;
    return { ...notification, read: true };
  });
  if (changed) saveNotifications();
  return changed;
};
const applyChatSeen = (rows) => {
  let state = getChatReadState();
  let readChanged = false;
  let inboxAt = 0;
  rows.forEach((row) => {
    const at = Date.parse(row?.seen_at);
    if (!Number.isFinite(at)) return;
    const key = row.other_id ? String(row.other_id) : '';
    const iso = new Date(at).toISOString();
    if (!chatSeenSent[key] || Date.parse(chatSeenSent[key]) < at) chatSeenSent[key] = iso;
    if (!key) { inboxAt = Math.max(inboxAt, at); return; }
    if (at > Date.parse(lastReadAt(state, key))) { state = { ...state, read: { ...state.read, [key]: iso } }; readChanged = true; }
  });
  if (readChanged) { chatReadState = state; saveChatReadState(); }
  const notesChanged = reconcileMessageNotifications(inboxAt);
  if (readChanged) renderChats();
  if (readChanged || notesChanged) renderNotifications();
};
const pullChatSeen = async () => {
  if (chatSeenMissing || chatSeenInFlight || !supabase || !memberProfile.id) return;
  chatSeenInFlight = true;
  try {
    const { data, error } = await myChatSeen();
    if (isMissingFunction(error)) { chatSeenMissing = true; return; }
    if (!error && Array.isArray(data)) applyChatSeen(data);
  } catch { /* next sync tries again */ } finally { chatSeenInFlight = false; }
};
// Opening the Chats tab clears the bell's message rows (the inbox keeps its own unread counts), on every device.
const clearMessageNotificationsForInbox = () => {
  const now = new Date().toISOString();
  if (reconcileMessageNotifications(Date.parse(now))) renderNotifications();
  pushChatSeen(null, now);
};
// D-150: tell the sender their messages were read, only while this conversation is on screen in a visible tab.
const readReceiptInFlight = new Set();
function chatOnScreen(personId) {
  return document.visibilityState === 'visible' && (typeof document.hasFocus !== 'function' || document.hasFocus())
    && document.body.dataset.appView === 'chat' && String(selectedChat?.id) === String(personId)
    && !document.querySelector('#chat-window')?.hidden;
}
function sendReadReceipt(personId) {
  const key = String(personId || '');
  if (!key || receiptsMissing || !supabase || readReceiptInFlight.has(key) || !chatOnScreen(key)) return;
  const thread = chatMessages[personId] || [];
  if (!needsReadReceipt(thread)) return;
  readReceiptInFlight.add(key);
  markConversationRead(key).then(({ error }) => {
    if (isMissingFunction(error)) { receiptsMissing = true; return; }
    if (error) return;
    const at = new Date().toISOString();
    (chatMessages[personId] || []).forEach((m) => { if (m.from === 'them' && !m.readAt) { m.readAt = at; m.deliveredAt ||= at; } });
  }).catch(() => {}).finally(() => readReceiptInFlight.delete(key));
}
let deliveredInFlight = false;
const sendDeliveredReceipt = () => {
  if (receiptsMissing || !supabase || deliveredInFlight) return;
  deliveredInFlight = true;
  markMessagesDelivered().then(({ error }) => { if (isMissingFunction(error)) receiptsMissing = true; })
    .catch(() => {}).finally(() => { deliveredInFlight = false; });
};
// Coming back to an open chat (the tab shown again, or the window brought to the front) reads what arrived meanwhile.
window.addEventListener('focus', () => { if (selectedChat) markChatRead(selectedChat.id); });
document.addEventListener('visibilitychange', () => {
  if (selectedChat) markChatRead(selectedChat.id);
  if (document.visibilityState === 'visible') pullChatSeen();
});
const unreadMessageTotal = (conversations) => unreadTotal(conversations.map((p) => p.id), (id) => chatMessages[id], (id) => lastReadAt(getChatReadState(), id));
// Desktop: the inbox rows scroll inside .chat-inbox-scroll; a wheel over the search box or the heading above them
// scrolls the rows too (founder, 2026-10-28: the list only moved from its own scrollbar area).
const bindInboxWheel = (list) => {
  if (!list || list.dataset.wheelBound === 'true') return;
  list.dataset.wheelBound = 'true';
  list.addEventListener('wheel', (event) => {
    const scroller = list.querySelector('.chat-inbox-scroll');
    if (!scroller || scroller.contains(event.target) || event.ctrlKey) return;
    if (scroller.scrollHeight <= scroller.clientHeight || getComputedStyle(scroller).overflowY === 'visible') return;
    scroller.scrollTop += event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
    event.preventDefault();
  }, { passive: false });
};
let messageSyncTimer = null;
let connectionSyncTick = 0;
const overlayIds = ['pitch-modal'];
let deckTutorialTimer = 0; // offerDeckTutorial (D-094)
const deckIntro = { played: false, running: null }; // maybePlayDeckIntro (D-164)
let homeHadCard = false; // D-165 N3: the deck showed a card on its last render
const hiddenChatsStorageKey = () => `brivia-hidden-chats:${memberProfile.id || 'anonymous'}`;
const readHiddenChatIds = () => {
  try {
    const ids = JSON.parse(window.localStorage.getItem(hiddenChatsStorageKey()) || '[]');
    return new Set(Array.isArray(ids) ? ids.map(String) : []);
  } catch { return new Set(); }
};
const saveHiddenChatIds = (ids) => {
  try {
    window.localStorage.setItem(hiddenChatsStorageKey(), JSON.stringify([...ids]));
    return true;
  } catch { return false; }
};
const blockedUsersStorageKey = () => `brivia-blocked-users:${memberProfile.id || 'anonymous'}`;
const readBlockedUserIds = () => {
  try {
    const ids = JSON.parse(window.localStorage.getItem(blockedUsersStorageKey()) || '[]');
    return new Set(Array.isArray(ids) ? ids.map(String) : []);
  } catch { return new Set(); }
};
const saveBlockedUserIds = (ids) => {
  try {
    window.localStorage.setItem(blockedUsersStorageKey(), JSON.stringify([...ids]));
  } catch { return false; }
  // D5: a block drops typing at once; an unblock of the open thread joins it again. Typing never fails a block.
  try { syncTypingForSelectedChat(); } catch { /* typing is best-effort */ }
  return true;
};
// prefetched: the same read already started at sign-in (D-228), applied here once the member is known.
const syncBlockedUserIds = async (prefetched = null) => {
  if (!supabase || (!memberProfile.id && !prefetched)) return;
  const { data, error } = await (prefetched || supabase
    .from('brivia_blocks')
    .select('blocked_id')
    .eq('blocker_id', memberProfile.id));
  if (error) {
    if (!/relation|table|schema cache|brivia_blocks/i.test(error.message || '')) console.warn('Blocked users could not load:', error.message);
    return;
  }
  const blockedIds = readBlockedUserIds();
  (data || []).forEach((row) => blockedIds.add(String(row.blocked_id)));
  saveBlockedUserIds(blockedIds);
};
const saveRemoteBlock = async (personId, blocked) => {
  if (!supabase || !memberProfile.id) return { error: new Error('Block service is unavailable.') };
  if (blocked) {
    // Insert, never upsert: there is no update policy on brivia_blocks, so an upsert of an existing block fails.
    // A duplicate (23505) means the block already exists, which is the outcome we wanted.
    const result = await supabase.from('brivia_blocks').insert({ blocker_id: memberProfile.id, blocked_id: personId });
    return result.error?.code === '23505' ? { ...result, error: null } : result;
  }
  return supabase.from('brivia_blocks').delete().eq('blocker_id', memberProfile.id).eq('blocked_id', personId);
};
const blockedDatabaseMessage = (error) => /brivia_blocks|relation|schema cache|row-level security|policy/i.test(error?.message || '')
  ? 'Block setup is not enabled yet. Run the SQL files in supabase/migrations/ (in order) in the Supabase SQL Editor.'
  : (error?.message || 'Could not update block status. Please try again.');
const restoreChatForMe = (personId) => {
  const hiddenIds = readHiddenChatIds();
  if (hiddenIds.delete(String(personId))) saveHiddenChatIds(hiddenIds);
};
const restoreConversation = (personId) => {
  restoreChatForMe(personId);
  if (!remoteMatchIds.some((id) => String(id) === String(personId))) remoteMatchIds.push(personId);
};

const escapeHtml = (value = '') => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
// Member photo / cover URLs come from other members' rows and auto-load for every viewer. Allow only this
// project's Storage public URLs (VITE_SUPABASE_URL origin), same-site assets (preset covers) or an inline image
// preview; anything else (any other https host, a tracking pixel) falls back to initials / the default cover.
// Always escaped, so a crafted photo_url can never break out of the src attribute (stored XSS).
// D-147: the member's own sign-in picture (Google), for their own header avatar only: https on Google's picture host.
let ownSignInPicture = '';
const ownPictureUrl = (value) => {
  try {
    const url = new URL(String(value || ''));
    return url.protocol === 'https:' && /(^|\.)googleusercontent\.com$/.test(url.hostname) && !/["'<>`\\]/.test(url.href) ? url.href : '';
  } catch { return ''; }
};
const safeImageUrl = (value) => {
  const raw = String(value || '').trim();
  if (!raw || /["'<>`\\]/.test(raw)) return '';
  if (/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]+$/i.test(raw)) return raw;
  if (isStorageImageUrl(raw)) return new URL(raw).href;
  try {
    const url = new URL(raw, window.location.href);
    if (url.origin === window.location.origin) return url.href;
  } catch { /* not a URL */ }
  return '';
};
// Chat attachment URLs come from message rows: only https or same-origin URLs become links or media (no
// javascript:, data: or plain http), and they are always escaped where they are interpolated.
const safeAttachmentUrl = (value) => {
  const raw = String(value || '').trim();
  if (!raw) return '';
  try {
    const url = new URL(raw, window.location.href);
    if (url.protocol === 'https:' || url.origin === window.location.origin) return url.href;
  } catch { /* not a URL */ }
  return '';
};
// External GIF links auto-load only from the hosts of the built-in GIF picker (Ruling I9); any other https
// URL becomes a click-to-open link, so a crafted row cannot make every viewer's browser fetch a tracker.
const GIF_AUTOLOAD_HOSTS = new Set(chatGifCatalog.map((gif) => { try { return new URL(gif.url).hostname; } catch { return ''; } }).filter(Boolean));
const attachmentFromRow = (message) => (message.attachment_path || message.attachment_url ? {
  // New rows carry only attachment_path (private bucket, rendered through a signed URL). attachment_url is
  // kept for external GIF links and for legacy rows, which have no path and show as unavailable.
  url: message.attachment_url || '',
  path: message.attachment_path || '',
  name: message.attachment_name || 'Attachment',
  mime: message.attachment_mime || '',
  kind: message.message_type || ((message.attachment_mime || '').startsWith('video/') ? 'video' : 'document'),
  size: Number(message.attachment_size) || 0,
} : null);
// Signed URLs for private chat media (D-280): one per path, kept across reloads until an hour before it expires, so
// the browser reuses its cached copy instead of downloading the file again (chat-media.js).
const signedAttachmentUrls = new Map(); // path -> { failedAt } (failures only; good URLs live in the store)
const signedAttachmentInflight = new Set();
let chatMediaStore = null;
const chatMediaUrls = () => {
  const owner = String(memberProfile?.id || '');
  if (!chatMediaStore || chatMediaStore.owner !== owner) {
    let storage = null; try { storage = window.localStorage; } catch { /* blocked: memory only */ }
    chatMediaStore = Object.assign(createSignedUrlStore({ storage, userId: owner }), { owner });
  }
  return chatMediaStore;
};
const signedAttachmentUrl = (path) => {
  const store = chatMediaUrls();
  const entry = store.get(path);
  const failure = signedAttachmentUrls.get(path);
  const now = Date.now();
  const failed = !entry && failure && now - failure.failedAt < 30000;
  const needsRefresh = entry ? entry.expiresAt - now < CHAT_MEDIA_REFRESH_MS : !failed;
  if (needsRefresh && supabase && !signedAttachmentInflight.has(path)) {
    signedAttachmentInflight.add(path);
    supabase.storage.from('message-attachments').createSignedUrl(path, CHAT_MEDIA_TTL_SECONDS).then(({ data, error }) => {
      if (error || !data?.signedUrl) { if (!entry) signedAttachmentUrls.set(path, { failedAt: Date.now() }); } else { signedAttachmentUrls.delete(path); store.set(path, data.signedUrl, Date.now() + CHAT_MEDIA_TTL_SECONDS * 1000); }
    }).catch(() => { if (!entry) signedAttachmentUrls.set(path, { failedAt: Date.now() }); }).finally(() => {
      signedAttachmentInflight.delete(path);
      if (typeof renderMessages === 'function') renderMessages();
    });
  }
  if (entry) return { url: entry.url };
  return { pending: !failed };
};
const avatarImage = (image, name) => {
  const src = safeImageUrl(image);
  return src ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(name)}" />` : '';
};
const initials = (name = 'New Member') => name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
// Header and board avatars use the same initials as the profile avatar ("Qa Tester" -> "QT", never "QA").
const headerInitials = (name = 'New Member') => initials(String(name || '').trim() || 'New Member') || 'NM';
// The control (or its action bar) the member just used: on phones the toast keeps clear of it (toast-place.js).
let lastUsedControl = null;
document.addEventListener('pointerdown', (event) => { lastUsedControl = event.target instanceof Element ? event.target.closest('button, a, [role="button"]') : null; }, true);
document.addEventListener('keydown', () => { lastUsedControl = null; }, true);
const showToast = (message) => {
  const toast = document.querySelector('#app-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('toast-top');
  if (window.matchMedia('(max-width: 780px)').matches) {
    const used = lastUsedControl?.isConnected ? lastUsedControl : document.activeElement;
    const anchor = used instanceof Element && used !== document.body ? (used.closest('.post-card-actions') || used) : null;
    if (toastSide(toast.getBoundingClientRect(), anchor?.getBoundingClientRect()) === 'top') toast.classList.add('toast-top');
  }
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
};

// D-141: hiring (roles, asks, the banner and the lens). Hidden until migration 0037 answers; deps are wrapped so the
// functions they name may be defined further down this file.
let hiring = null;
const hiringRefresh = (why) => {
  // 'cards': member_hiring answered with roles. Only the card on screen is redrawn (the cover is not reloaded), unless
  // the Hiring lens is on, when the queue itself changes.
  if (why === 'cards' && deck.ready) {
    if (exploreFilters.hiring) renderExplore();
    else if (currentPerson && hiring) hiring.decorateCard(currentPerson, { label: document.querySelector('#swipe-card-label'), strip: document.querySelector('#swipe-hiring'), tags: document.querySelector('#swipe-tags') });
  }
  if (why === 'boot') { liftHiringCards(); renderFilterOptions(); if (deck.ready) void hiring.ensure(getExplorePeople().slice(0, 12).map((p) => p.id)); }
  if (why === 'boot' || why === 'mine') { renderPendingRequestTags(); renderProfileHiring(); }
  renderNotifications();
};
const notificationsStorageKey = () => `brivia-notifications:${memberProfile.id || 'anonymous'}`;
const notificationsEnabledStorageKey = () => `brivia-notifications-enabled:${memberProfile.id || 'anonymous'}`;
const areNotificationsEnabled = () => {
  try { return window.localStorage.getItem(notificationsEnabledStorageKey()) !== 'false'; } catch { return true; }
};
const setNotificationsEnabled = (enabled) => {
  try { window.localStorage.setItem(notificationsEnabledStorageKey(), enabled ? 'true' : 'false'); } catch { /* Continue in memory if storage is unavailable. */ }
  renderNotifications();
};
const readNotifications = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(notificationsStorageKey()) || '[]');
    return Array.isArray(saved) ? saved.filter((item) => item?.id).slice(0, 80) : [];
  } catch { return []; }
};
const saveNotifications = () => {
  try { window.localStorage.setItem(notificationsStorageKey(), JSON.stringify(notifications.slice(0, 80))); } catch { /* Continue in memory if storage is unavailable. */ }
};
const nearbySeenStorageKey = () => `brivia-nearby-seen:${memberProfile.id || 'anonymous'}`;
const readNearbySeen = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(nearbySeenStorageKey()) || '[]');
    return new Set(Array.isArray(saved) ? saved.slice(-60) : []);
  } catch { return new Set(); }
};
const markNearbySeen = () => {
  if (!nearbyAlerts.length) return;
  const seen = readNearbySeen();
  nearbyAlerts.forEach((alert) => seen.add(alert.key));
  try { window.localStorage.setItem(nearbySeenStorageKey(), JSON.stringify([...seen].slice(-60))); } catch { /* memory only */ }
};
const unseenNearbyAlerts = () => {
  const seen = readNearbySeen();
  return nearbyAlerts.filter((alert) => !seen.has(alert.key));
};
const findPersonById = (personId) => people.find((person) => String(person.id) === String(personId));
const notificationPreview = (message) => (sharedLinkIn(message?.body) && !sharedLinkIn(message?.body).rest ? (sharedLinkIn(message.body).kind === 'event' ? 'Shared an event with you.' : 'Shared a post with you.') : message?.body) || ((message?.attachment_url || message?.attachment_path) ? 'Sent an attachment.' : 'Sent you a message.');
// D-229: save = false lets a sync add many and save once. A message older than everything in a full list is not added:
// it would be trimmed again at once, and with 80+ received messages that re-add / trim churned (and saved and redrew)
// on every 5-second sync, which froze phones for 100-250 ms each time.
const NOTIFICATIONS_KEPT = 80;
const notificationTime = (item) => Date.parse(item?.createdAt || '') || 0;
const addMessageNotification = (message, { save = true } = {}) => {
  if (!areNotificationsEnabled() || !message?.id || !memberProfile.id || String(message.sender_id) === String(memberProfile.id)) return false;
  const id = String(message.id);
  if (notifications.some((item) => String(item.id) === id)) return false;
  const createdAt = message.created_at || new Date().toISOString();
  const at = Date.parse(createdAt) || 0;
  if (notifications.length >= NOTIFICATIONS_KEPT && notifications.every((item) => notificationTime(item) >= at)) return false;
  notifications.push({ id, type: 'message', personId: String(message.sender_id), body: notificationPreview(message), createdAt, read: false });
  notifications = notifications.sort((a, b) => notificationTime(b) - notificationTime(a)).slice(0, NOTIFICATIONS_KEPT);
  if (save) saveNotifications();
  return true;
};
const markNotificationsReadForPerson = (personId) => {
  let changed = false;
  notifications = notifications.map((notification) => {
    if (String(notification.personId) !== String(personId) || notification.read) return notification;
    changed = true;
    return { ...notification, read: true };
  });
  if (changed) saveNotifications();
};
// D-253: "6h ago" / "15m ago" in the panel's note rows (a date or "now" as is).
const agoLabel = (value) => { const t = formatNotificationTime(value); return /^\d+[mh]$/.test(t) ? `${t} ago` : t; };
const formatNotificationTime = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const age = Date.now() - date.getTime();
  if (age < 60 * 1000) return 'now';
  if (age < 60 * 60 * 1000) return `${Math.floor(age / (60 * 1000))}m`;
  if (age < 24 * 60 * 60 * 1000) return `${Math.floor(age / (60 * 60 * 1000))}h`;
  return date.toLocaleDateString([], { day: 'numeric', month: 'short' });
};
// Where popovers exist (every current browser) the notification panel opens in the top layer (popover="manual"), like the
// profile settings menu: above the chat list and every other view. Without them it is position:fixed above .chat-window.
const POPOVER = typeof HTMLElement !== 'undefined' && typeof HTMLElement.prototype.showPopover === 'function';
const notificationPanelOpen = () => {
  const panel = document.querySelector('#app-notification-panel');
  return Boolean(panel) && !panel.hasAttribute('hidden');
};
// Fixed position under the bell: its right edge on the bell's right edge, always inside 8 px of the viewport, and no
// taller than the room left under it.
const placeNotificationPanel = () => {
  const panel = document.querySelector('#app-notification-panel');
  const button = document.querySelector('#app-notification-button');
  if (!panel || !button || panel.hasAttribute('hidden')) return;
  const bell = button.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const top = Math.round(bell.bottom + 8);
  panel.style.maxHeight = `${Math.max(120, window.innerHeight - top - 8)}px`;
  const left = Math.max(8, Math.min(bell.right - panel.offsetWidth, width - panel.offsetWidth - 8));
  Object.assign(panel.style, { top: `${top}px`, left: `${Math.round(left)}px`, right: 'auto' });
  // Without popovers the panel stays inside the header, whose backdrop-filter makes it the containing block of a fixed
  // child; when .app-wrap has scrolled the header up (focus returning to the bell does that) the panel landed over the
  // bell. Correct by whatever offset the containing block adds, so it always starts under the bell.
  const placed = panel.getBoundingClientRect();
  const dy = placed.top - top;
  const dx = placed.left - left;
  if (Math.abs(dy) > 0.5 || Math.abs(dx) > 0.5) Object.assign(panel.style, { top: `${Math.round(top - dy)}px`, left: `${Math.round(left - dx)}px` });
};
const openNotificationPanel = () => {
  const panel = document.querySelector('#app-notification-panel');
  const button = document.querySelector('#app-notification-button');
  if (!panel || !button) return;
  // One top layer at a time: the account menu closes when the panel opens (and the panel when the menu opens).
  closeProfileSettingsMenu();
  panel.removeAttribute('hidden');
  document.documentElement.classList.add('notifications-open');
  if (POPOVER && !panel.matches(':popover-open')) panel.showPopover();
  button.setAttribute('aria-expanded', 'true');
  placeNotificationPanel();
};
const closeNotificationPanel = ({ returnFocus = false } = {}) => {
  const panel = document.querySelector('#app-notification-panel');
  const button = document.querySelector('#app-notification-button');
  if (POPOVER && panel?.matches(':popover-open')) panel.hidePopover();
  panel?.setAttribute('hidden', '');
  document.documentElement.classList.remove('notifications-open');
  button?.setAttribute('aria-expanded', 'false');
  if (returnFocus) button?.focus();
};
const renderNotifications = () => {
  const list = document.querySelector('#notification-list');
  const badge = document.querySelector('#notification-badge');
  const button = document.querySelector('#app-notification-button');
  if (!list || !badge || !button) return;
  const enabled = areNotificationsEnabled();
  const requestCount = pendingRequests.length;
  // Pending requests stay reachable even with message notifications switched off.
  // D-119: Crossing paths alerts have their own switch, so they count even with message notifications off.
  const nearbyCount = unseenNearbyAlerts().length;
  // D-123: "going together" matches count until seen, whatever the message switch says (they are a mutual decision).
  const companionUnseen = unseenCompanionMatches();
  // D-131: "you crossed paths" matches count until seen, like companion matches.
  const nearbyMatchUnseen = unseenNearbyMatches();
  // D-134: "Someone crossed your path" from the shared store (last 24 h, not dismissed); unread ones count.
  const crossedRows = memberNotes.list().filter((n) => n.type === 'nearby_appeared' && !n.dismissedAt && Date.now() - new Date(n.createdAt).getTime() < 24 * 3600 * 1000).slice(0, 5);
  const crossedUnread = crossedRows.filter((n) => !n.readAt).length;
  // D-141: "N people near you are hiring" (once a day, new fits only) and "X closed the role" notes.
  // D-151: likes and comments on my notes (0043), one row per note's likes and one per comment.
  const postGroups = groupPostNotifications(memberNotes.list()).slice(0, 12);
  const postUnread = postGroups.filter((g) => g.unread).length;
  // D-203: registrations for my events (0060), one row per event.
  const eventGroups = groupEventNotifications(memberNotes.list()).slice(0, 12);
  const eventUnread = eventGroups.filter((g) => g.unread).length;
  const hiringHtml = hiring?.notificationHtml() || '';
  const hiringUnread = hiring?.notificationCount() || 0;
  const unreadCount = (enabled ? notifications.filter((notification) => !notification.read).length : 0) + requestCount + nearbyCount + companionUnseen.length + nearbyMatchUnseen.length + crossedUnread + hiringUnread + postUnread + eventUnread;
  const anything = enabled || requestCount || nearbyAlerts.length || companionUnseen.length || nearbyMatchUnseen.length || crossedRows.length || hiringHtml || postGroups.length || eventGroups.length;
  button.toggleAttribute('hidden', !anything);
  if (!anything) closeNotificationPanel();
  badge.textContent = unreadCount > 99 ? '99+' : String(unreadCount);
  badge.toggleAttribute('hidden', unreadCount === 0);
  button.classList.toggle('has-unread', unreadCount > 0);
  button.setAttribute('aria-label', unreadCount ? `${unreadCount} unread notifications` : (enabled ? 'Notifications' : 'Notifications are off'));
  const grouped = new Map();
  notifications.filter((notification) => !notification.read).forEach((notification) => {
    const key = String(notification.personId);
    const group = grouped.get(key) || { personId: key, count: 0, latest: notification };
    group.count += 1;
    if (new Date(notification.createdAt || 0) > new Date(group.latest.createdAt || 0)) group.latest = notification;
    grouped.set(key, group);
  });
  const unreadGroups = [...grouped.values()].sort((a, b) => new Date(b.latest.createdAt || 0) - new Date(a.latest.createdAt || 0));
  // D-108: one section for incoming requests; Review opens the one-at-a-time sheet (collab-requests.js).
  const summary = collabSummary(pendingRequests);
  const requestsHtml = summary ? `<section class="notification-collab" aria-labelledby="notification-collab-title"><div class="notification-collab-faces" aria-hidden="true">${summary.avatars.map((person) => renderAvatar(person, 'notification-avatar')).join('')}</div>`
    + `<div class="notification-collab-copy"><strong id="notification-collab-title">See who wants to collaborate with you</strong><span>${escapeHtml(summary.text)}</span></div>`
    + '<button type="button" class="notification-collab-review" data-collab-review>Review</button></section>' : '';
  // Every empty state offers a next step (Phase C Task 6): here, the notification settings.
  const settingsAction = '<button type="button" class="notification-empty-action" data-notification-settings>Notification settings</button>';
  // D-119: one row per connection nearby, never a place, a distance or a time of arrival.
  const nearbyHtml = nearbyAlerts.map((alert) => {
    const person = findPersonById(alert.otherId);
    const name = person?.name || 'A connection';
    const unseen = nearbyHighlight.has(alert.key) || !readNearbySeen().has(alert.key);
    const pin = '<svg class="notification-nearby-pin" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.5s4.5-4.2 4.5-8a4.5 4.5 0 0 0-9 0c0 3.8 4.5 8 4.5 8Z"/><circle cx="8" cy="6.5" r="1.6"/></svg>';
    const bellOff = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 8a4 4 0 0 1 6.9-2.8M14 9v2.5l1.5 2.5H6M8.5 16.5a1.8 1.8 0 0 0 3 0M3.5 3.5l13 13"/></svg>';
    return `<section class="notification-nearby${unseen ? ' is-unread' : ''}" aria-label="${escapeHtml(alertHeadline(name))}">`
      + `<span class="notification-nearby-face">${renderAvatar(person, 'notification-avatar')}${pin}</span>`
      + `<span class="notification-nearby-copy"><strong>${escapeHtml(alertHeadline(name))}</strong><span>${escapeHtml(alertDetail(alert.sharedInterest))}</span></span>`
      + `<button type="button" class="notification-nearby-hi" data-nearby-hi="${escapeHtml(alert.otherId)}">Say hi</button>`
      + `<button type="button" class="notification-nearby-mute" data-nearby-mute="${escapeHtml(alert.otherId)}" aria-label="Mute alerts about ${escapeHtml(name)}" title="Mute alerts about ${escapeHtml(name)}">${bellOff}</button></section>`;
  }).join('');
  const messagesHtml = !enabled ? `<div class="notification-empty"><p>Notifications are off in settings.</p>${settingsAction}</div>` : unreadGroups.length ? unreadGroups.map((group) => {
    const person = findPersonById(group.personId);
    const title = person?.name || 'a Brivia member';
    const messageLabel = `${group.count} message${group.count === 1 ? '' : 's'} from ${title}`;
    return `<button type="button" class="notification-item is-unread" data-notification-person="${escapeHtml(group.personId)}">${renderAvatar(person, 'notification-avatar')}<span class="notification-copy"><strong>${escapeHtml(messageLabel)}</strong></span><time>${escapeHtml(formatNotificationTime(group.latest.createdAt))}</time></button>`;
  }).join('') : ((requestCount || nearbyAlerts.length || companionUnseen.length || nearbyMatchUnseen.length || crossedRows.length || hiringHtml || postGroups.length || eventGroups.length) ? '' : `<div class="notification-empty"><p>You are all caught up.</p>${settingsAction}</div>`);
  const companionHtml = companionUnseen.map((match) => {
    const person = findPersonById(match.otherId) || { name: match.otherName, image: match.otherPhotoUrl };
    return `<section class="notification-companion is-unread" aria-label="${escapeHtml(`You and ${match.otherName} are going together to ${match.eventTitle}`)}">`
      + `<span class="notification-nearby-face">${renderAvatar(person, 'notification-avatar')}</span>`
      + `<span class="notification-nearby-copy"><strong>${escapeHtml(`You and ${match.otherName} are going together`)}</strong><span>${escapeHtml(match.eventTitle)}</span></span>`
      + `<button type="button" class="notification-nearby-hi" data-companion-match="${escapeHtml(match.id)}">Say hello</button></section>`;
  }).join('');
  const nearbyMatchHtml = nearbyMatchUnseen.map((match) => {
    const person = findPersonById(match.otherId) || { name: match.name, image: match.photoUrl };
    return `<section class="notification-companion is-unread" aria-label="${escapeHtml(`You and ${match.name} crossed paths`)}">`
      + `<span class="notification-nearby-face">${renderAvatar(person, 'notification-avatar')}</span>`
      + `<span class="notification-nearby-copy"><strong>${escapeHtml(`You and ${match.name} crossed paths`)}</strong><span>It's mutual. Your chat is open.</span></span>`
      + `<button type="button" class="notification-nearby-hi" data-nearby-match="${escapeHtml(match.otherId)}">Say hello</button></section>`;
  }).join('');
  const crossedHtml = crossedRows.map((n) => {
    const person = findPersonById(n.sourceId) || { name: n.name, image: n.photoUrl };
    return `<section class="notification-companion${n.readAt ? '' : ' is-unread'}" aria-label="${escapeHtml(`${crossingCopy(n).title} ${crossingCopy(n).line}`)}">`
      + `<span class="notification-nearby-face">${renderAvatar(person, 'notification-avatar')}</span>`
      + `<span class="notification-nearby-copy"><strong>${escapeHtml(crossingCopy(n).title)}</strong><span>${escapeHtml(crossingCopy(n).line)}</span>${crossingCopy(n).when ? `<small>${escapeHtml(crossingCopy(n).when)}</small>` : ''}</span>`
      + `<button type="button" class="notification-nearby-hi" data-crossed-view="${escapeHtml(n.id)}">Discover</button></section>`;
  }).join('');
  const heartIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13.6S2.2 10.2 2.2 6.1A2.9 2.9 0 0 1 8 4.6a2.9 2.9 0 0 1 5.8 1.5c0 4.1-5.8 7.5-5.8 7.5Z"/></svg>';
  const commentIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 12.8V4.5A1.5 1.5 0 0 1 4.5 3h7A1.5 1.5 0 0 1 13 4.5v5A1.5 1.5 0 0 1 11.5 11H5.5Z"/></svg>';
  const newNoteIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M2.5 8h11"/></svg>';
  const firstNameOf = (name) => String(name || '').trim().split(/\s+/)[0] || '';
  // "THE BRIVIA CLUB" -> "The Brivia Club" (an all-caps account name reads as shouting in a sentence).
  const titleCaseName = (name) => { const n = String(name || '').trim(); return n && n === n.toUpperCase() ? n.toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase()) : n; };
  const boldLead = (title, first) => (first && title.startsWith(first) ? `<b>${escapeHtml(first)}</b>${escapeHtml(title.slice(first.length))}` : escapeHtml(title));
  const postKind = (type) => (type === 'post_like' ? ['like', heartIcon] : type === 'post_new' ? ['new', newNoteIcon] : ['comment', commentIcon]);   // comment_reply (D-260) wears the comment badge
  const postHtml = postGroups.map((g) => {
    // D-253: an Admin (THE BRIVIA CLUB) is named in full, never by a first word ("THE shared a new note").
    const lead = g.people[0] || {};
    const adminLead = lead.id && adminIds.has(String(lead.id)) && lead.name;
    const copy = postNotificationCopy(adminLead ? { ...g, people: [{ ...lead, name: titleCaseName(lead.name) }, ...g.people.slice(1)] } : g, adminLead ? { full: true } : undefined);
    const person = findPersonById(lead.id) || { name: lead.name, image: lead.photoUrl };
    const thumb = g.postImage && isStorageImageUrl(g.postImage) ? `<img src="${escapeHtml(g.postImage)}" alt="" loading="lazy" decoding="async" />` : '';
    // D-243: likes show who (up to three faces) and open "Liked by".
    const isLike = g.type === 'post_like';
    const extra = isLike || g.type === 'post_comment' || g.type === 'comment_reply' ? g.people.slice(1, 3).map((p) => renderAvatar(findPersonById(p.id) || { name: p.name, image: p.photoUrl }, 'notification-avatar notification-avatar--stack')).join('') : '';
    const line = isLike ? (g.people.length > 1 ? `See all ${g.people.length}` : 'See who') : copy.line;
    return `<button type="button" class="notification-post${g.unread ? ' is-unread' : ''}${extra ? ' has-stack' : ''}" data-post-note="${escapeHtml(g.key)}" aria-label="${escapeHtml(`${copy.title}. ${line}`.trim())}">`
      + `<span class="notification-nearby-face">${renderAvatar(person, 'notification-avatar')}${extra}<i class="notification-post-kind is-${postKind(g.type)[0]}">${postKind(g.type)[1]}</i></span>`
      // D-252: the name in bold, the comment or caption in a soft bubble (no quote marks), the time last.
      + `<span class="notification-nearby-copy"><strong>${boldLead(copy.title, adminLead ? titleCaseName(lead.name) : firstNameOf(lead.name))}</strong>${line ? `<span class="${isLike ? 'notification-see-likers' : (g.type === 'post_comment' || g.type === 'post_new' || g.type === 'comment_reply') && g.snippet ? 'notification-snippet' : 'notification-line'}"><span>${escapeHtml(line)}</span></span>` : ''}<small>${escapeHtml(agoLabel(g.createdAt))}</small></span>`
      + `${thumb ? `<span class="notification-post-thumb">${thumb}</span>` : ''}</button>`;
  }).join('');
  const ticketIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 5.5V4h11v1.5a1.5 1.5 0 0 0 0 3V10h-11V8.5a1.5 1.5 0 0 0 0-3Z"/><path d="M9.5 4v6" stroke-dasharray="1.2 1.2"/></svg>';
  const eventHtml = eventGroups.map((g) => {
    const copy = eventNotificationCopy(g);
    const lead = g.people[0] || {};
    const person = findPersonById(lead.id) || { name: lead.name, image: lead.photoUrl };
    const thumb = g.eventImage && isStorageImageUrl(g.eventImage) ? `<img src="${escapeHtml(g.eventImage)}" alt="" loading="lazy" decoding="async" />` : '';
    return `<button type="button" class="notification-post${g.unread ? ' is-unread' : ''}" data-event-note="${escapeHtml(g.key)}" aria-label="${escapeHtml(copy.title)}">`
      + `<span class="notification-nearby-face">${renderAvatar(person, 'notification-avatar')}<i class="notification-post-kind is-event">${ticketIcon}</i></span>`
      + `<span class="notification-nearby-copy"><strong>${escapeHtml(copy.title)}</strong><span>${escapeHtml(copy.line)}</span><small>${escapeHtml(formatNotificationTime(g.createdAt))}</small></span>`
      + `${thumb ? `<span class="notification-post-thumb">${thumb}</span>` : ''}</button>`;
  }).join('');
  list.innerHTML = requestsHtml + hiringHtml + eventHtml + postHtml + crossedHtml + nearbyMatchHtml + companionHtml + nearbyHtml + messagesHtml;
  list.querySelectorAll('[data-post-note]').forEach((item) => item.addEventListener('click', (event) => {
    event.stopPropagation();
    const g = postGroups.find((x) => x.key === item.dataset.postNote);
    closeNotificationPanel();
    if (!g) return;
    memberNotes.markRead(g.ids);
    if (g.type === 'post_like') { openNotificationLikers(g, document.querySelector('#app-notification-button')); return; }   // D-243
    openSharedPost(g.postId);
  }));
  list.querySelectorAll('[data-event-note]').forEach((item) => item.addEventListener('click', (event) => {
    event.stopPropagation();
    const g = eventGroups.find((x) => x.key === item.dataset.eventNote);
    closeNotificationPanel();
    if (!g) return;
    memberNotes.markRead(g.ids);
    setView('events');
    eventsPage.openEvent(g.eventId);
  }));
  if (hiringHtml) hiring.bindNotifications(list, () => closeNotificationPanel());
  list.querySelectorAll('[data-crossed-view]').forEach((item) => item.addEventListener('click', (event) => {
    event.stopPropagation();
    const n = memberNotes.list().find((x) => x.id === item.dataset.crossedView);
    closeNotificationPanel();
    if (!n) return;
    memberNotes.markRead([n.id]);
    openMemberProfileById(n.sourceId);
  }));
  list.querySelectorAll('[data-nearby-match]').forEach((item) => item.addEventListener('click', async (event) => {
    event.stopPropagation();
    const match = nearbyMatches.find((m) => m.otherId === item.dataset.nearbyMatch);
    closeNotificationPanel();
    if (!match) return;
    markNearbyMatchSeen(match.otherId);
    await openCompanionConversation({ id: match.otherId, name: match.name, photoUrl: match.photoUrl });
  }));
  list.querySelectorAll('[data-companion-match]').forEach((item) => item.addEventListener('click', (event) => {
    event.stopPropagation();
    const match = companionMatches.find((m) => m.id === item.dataset.companionMatch);
    closeNotificationPanel();
    if (!match) return;
    markCompanionSeenLocally(match.id);
    companionsPage.showMatch({ matchId: match.id, person: { id: match.otherId, name: match.otherName, photoUrl: match.otherPhotoUrl }, event: { title: match.eventTitle, startsAt: match.startsAt, venueName: match.venueName } });
  }));
  list.querySelectorAll('[data-nearby-hi]').forEach((item) => item.addEventListener('click', (event) => {
    event.stopPropagation();
    const person = findPersonById(item.dataset.nearbyHi);
    closeNotificationPanel();
    if (person) { setView('chat'); openChat(person); }
  }));
  list.querySelectorAll('[data-nearby-mute]').forEach((item) => item.addEventListener('click', async (event) => {
    event.stopPropagation();
    const otherId = item.dataset.nearbyMute;
    const name = findPersonById(otherId)?.name || 'this connection';
    item.disabled = true;
    const { error } = await setNearbyMuted(otherId, true);
    if (error) { item.disabled = false; showToast('That could not be saved. Please try again.'); return; }
    nearbyAlerts = nearbyAlerts.filter((alert) => alert.otherId !== String(otherId));
    renderNotifications();
    showToast(`You won't be alerted about ${name}.`);
  }));
  list.querySelector('[data-notification-settings]')?.addEventListener('click', (event) => {
    event.stopPropagation();
    closeNotificationPanel();
    openNotificationSettings();
  });
  list.querySelector('[data-collab-review]')?.addEventListener('click', (event) => {
    event.stopPropagation();
    openRequestReview();
  });
  list.querySelectorAll('[data-notification-person]').forEach((item) => item.addEventListener('click', () => {
    const personId = item.dataset.notificationPerson;
    markNotificationsReadForPerson(personId);
    renderNotifications();
    closeNotificationPanel();
    const person = findPersonById(personId);
    if (person) { setView('chat'); openChat(person); }
  }));
};
const syncIncomingNotifications = async (rows = [], { sound = false } = {}) => {
  if (!notifications.length) notifications = readNotifications();
  let changed = false;
  // D-224: a note to self is never a notification.
  rows.filter((message) => String(message.recipient_id) === String(memberProfile.id) && String(message.sender_id) !== String(memberProfile.id)).forEach((message) => {
    if (!addMessageNotification(message, { save: false })) return;
    changed = true;
    // D-256: the 5 s sync caught a message Realtime missed: the same sax, once per message, only for a fresh one and
    // never for the chat open on screen.
    const fresh = Date.now() - (Date.parse(message.created_at || '') || 0) < 2 * 60 * 1000;
    const viewing = String(selectedChat?.id || '') === String(message.sender_id) && document.body.dataset.appView === 'chat';
    if (sound && fresh && !viewing) chime.notify(`msg:${message.id}`);
  });
  if (changed) { saveNotifications(); reconcileMessageNotifications(Date.parse(chatSeenSent[''] || '') || 0); renderNotifications(); }   // D-229: one save per sync
};
const ensureNotificationControls = () => {
  notifications = readNotifications();
  reconcileMessageNotifications();
  renderNotifications();
  const button = document.querySelector('#app-notification-button');
  const panel = document.querySelector('#app-notification-panel');
  if (POPOVER) panel?.setAttribute('popover', 'manual');
  button?.addEventListener('click', (event) => {
    event.stopPropagation();
    if (notificationPanelOpen()) { closeNotificationPanel({ returnFocus: true }); return; }
    openNotificationPanel();
    nearbyHighlight = new Set(unseenNearbyAlerts().map((alert) => alert.key));
    markNearbySeen();
    memberNotes.markRead(memberNotes.unread().map((n) => n.id));
    renderNotifications();
    placeNotificationPanel();
    loadConnectionRequests();
  });
  document.querySelector('#notification-mark-all')?.addEventListener('click', () => {
    notifications = notifications.map((notification) => ({ ...notification, read: true }));
    saveNotifications();
    renderNotifications();
  });
  // Capture phase: controls that stopPropagation (chat rows, menus, dialogs) must still close the top-layer panel.
  document.addEventListener('click', (event) => {
    if (!notificationPanelOpen() || panel?.contains(event.target) || button?.contains(event.target)) return;
    const active = document.activeElement;
    // Focus goes back to the bell unless the click landed on something else that took it.
    closeNotificationPanel({ returnFocus: !active || active === document.body || panel?.contains(active) });
  }, true);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !event.defaultPrevented && notificationPanelOpen()) { event.preventDefault(); closeNotificationPanel({ returnFocus: true }); }
  });
  // The panel is fixed: follow the bell as the page resizes (a rotated phone) or scrolls.
  window.addEventListener('resize', placeNotificationPanel);
  window.addEventListener('scroll', () => {
    if (!notificationPanelOpen()) return;
    const r = button.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) closeNotificationPanel();
    else placeNotificationPanel();
  }, { passive: true });
};

// The honest signal quota (UX_SPEC §B "Signal counter", D-026, D-032). The server quota is the only signal limit:
// it is read from my_signal_quota() at boot and after every send_signal, kept in memory only (never in storage), and
// passes never touch it. At a cap the client sends nothing, and the card is not consumed.
let signalQuota = null;
let signalQuotaTimer;
const renderSignalQuota = () => {
  const label = quotaLabel(signalQuota);
  const inline = document.querySelector('#swipe-left-count');
  if (inline) inline.textContent = label;
  document.querySelector('.swipe-left-copy')?.toggleAttribute('hidden', !label);
  const live = document.querySelector('#swipe-daily-count');
  if (live && live.textContent !== label) live.textContent = label;
  const limitState = document.querySelector('#swipe-limit-state');
  const copy = quotaNotice(signalQuota);
  const limitCopy = document.querySelector('#swipe-limit-copy');
  if (limitCopy) limitCopy.textContent = copy;
  // D-179: at the daily cap the finished deck says it; the notice stays for the live cap only.
  limitState?.toggleAttribute('hidden', !copy || !currentPerson || quotaBlocked(signalQuota) === 'daily');
  // At a cap, Pitch says so to assistive tech and looks muted, but stays focusable: a tap explains why (F2).
  const like = document.querySelector('[data-action="like"]');
  if (like) {
    like.classList.toggle('is-capped', Boolean(copy));
    if (copy) { like.setAttribute('aria-disabled', 'true'); like.setAttribute('aria-describedby', 'swipe-limit-copy'); }
    else { like.removeAttribute('aria-disabled'); like.removeAttribute('aria-describedby'); }
  }
  // D-156: at the daily swipe cap Pass is held too (it uses a swipe); focusable, a tap explains why.
  const pass = document.querySelector('[data-action="pass"]');
  if (pass) {
    const capped = quotaBlocked(signalQuota) === 'daily';
    pass.classList.toggle('is-capped', capped);
    if (capped) { pass.setAttribute('aria-disabled', 'true'); pass.setAttribute('aria-describedby', 'swipe-limit-copy'); }
    else { pass.removeAttribute('aria-disabled'); pass.removeAttribute('aria-describedby'); }
  }
  syncDeckRitual();
};
// D-179: the deck ritual follows the real state. The opening deal is deck-intro.js (D-164); the
// completion follows the server's daily quota (never a timer) and only animates when this page saw the cap arrive.
// When the quota frees up again (the next window), the finished deck clears and a fresh deck is dealt.
function syncDeckRitual() {
  if (!deckRitual) return;
  const view = document.body.dataset.appView;
  const onConnect = (view === 'home' || view === 'explore') && !document.querySelector('[data-view="home"]')?.hidden;
  const capped = quotaBlocked(signalQuota) === 'daily';
  if (!capped && Number.isFinite(Number(signalQuota?.remaining))) sawSwipesLeft = true;
  if (capped) {
    // A card still on its way out (or parked beside the pitch sheet) leaves first; renderHome calls back after it.
    if (deckAdvancing || deckLoadingNow() || pendingPitch || document.querySelector('#swipe-card')?.classList.contains('is-parked')) return;
    document.querySelector('#home-empty-state')?.setAttribute('hidden', '');
    document.querySelector('#swipe-limit-state')?.setAttribute('hidden', '');
    document.querySelector('#swipe-card')?.setAttribute('inert', '');
    // D-189: the opening shuffle may have started before the quota arrived; the finished deck replaces it at once.
    deckIntro.running?.finish?.();
    void deckRitual.complete({ quota: signalQuota, animate: onConnect && sawSwipesLeft && !deckRitual.isComplete() });
    return;
  }
  document.querySelector('#swipe-card')?.removeAttribute('inert');
  if (deckRitual.isComplete()) {
    // A new swipe window: the finished deck clears and the live deal (deck-intro.js, D-164) deals the new one.
    deckRitual.clear();
    if (!currentPerson) { renderExplore(); return; }
    deckIntro.played = false;
    maybePlayDeckIntro();
  }
}
const refreshSignalQuota = async () => {
  if (!supabase || !memberProfile.id) return;
  const { data, error } = await fetchSignalQuota();
  if (error) console.warn('Signal quota could not load:', error.message);
  else if (data) signalQuota = data;
  renderSignalQuota();
  // At 0, read the quota again just after the server's reset time (it is already rounded up to the hour).
  window.clearTimeout(signalQuotaTimer);
  const resetsAt = Date.parse(signalQuota?.resets_at || '');
  if (quotaBlocked(signalQuota) === 'daily' && Number.isFinite(resetsAt)) {
    signalQuotaTimer = window.setTimeout(refreshSignalQuota, Math.min(Math.max(resetsAt - Date.now() + 1000, 1000), 24 * 60 * 60 * 1000));
  }
};

// A cap may clear in another tab or after the reset: read the quota again whenever this tab is shown (F4).
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshSignalQuota(); });

// One member navigation (Phase C, Task 2): the header and the mobile tab bar are filled from the same model before
// any [data-nav] click handler is bound and before routeFromUrl() marks the current item.
document.querySelectorAll('[data-nav-host]').forEach((host) => { host.innerHTML = navMarkup(host.dataset.navHost, document.body.dataset.appView || 'explore'); });

// The profile ⚙ menu (Phase C Task 4). One menu exists at a time (the current hero's); the document and window
// listeners below are bound once, here, so rebuilding the profile never stacks them.
let profileSettings = null;
const profileSettingsOpen = () => {
  const menu = profileSettings?.menu;
  if (!menu?.isConnected) return false;
  return POPOVER ? menu.matches(':popover-open') : !menu.hidden;
};
// At 600 px and under the menu is a bottom sheet (full width, flush with the bottom edge, set by menus-fit.css from
// data-layout); above that it is a popover anchored to ⚙. menuLayout is the one place the breakpoint lives.
const menuLayout = (viewportWidth) => (viewportWidth <= 600 ? 'sheet' : 'popover');
// Popover: never over ⚙. Below it when the box fits above the tab bar, else above it when it fits under the header,
// else on the roomier side with a max-height (the menu scrolls inside). The script owns every inset: a bottom or right
// that a stylesheet leaves (Safari's UA `[popover]{inset:0}`) would stretch the box from its top to the window's edge,
// so both are set to auto before the natural height is read. Without popover support the menu stays absolute in the
// hero and gets the same top, converted to its offset parent, so it never rises over the header.
const placeProfileSettingsMenu = () => {
  const { settings, menu } = profileSettings;
  menu.dataset.layout = menuLayout(window.innerWidth);
  if (menu.dataset.layout === 'sheet') {
    Object.assign(menu.style, { top: '', left: '', right: '', bottom: '', maxHeight: '' });
    return;
  }
  Object.assign(menu.style, { bottom: 'auto', maxHeight: 'none', ...(POPOVER ? { right: 'auto' } : {}) });
  const r = settings.getBoundingClientRect();
  const height = menu.offsetHeight;
  const headerBottom = document.querySelector('.app-topbar')?.getBoundingClientRect().bottom || 0;
  const tabbar = document.querySelector('.app-tabbar');
  const floor = (tabbar && tabbar.getClientRects().length ? tabbar.getBoundingClientRect().top : window.innerHeight) - 8;
  const ceiling = Math.max(0, headerBottom) + 8;
  const below = floor - (r.bottom + 10);
  const above = r.top - 10 - ceiling;
  let top;
  let room = height;
  if (height <= below) top = r.bottom + 10;
  else if (height <= above) top = r.top - 10 - height;
  else if (below >= above) { top = r.bottom + 10; room = below; }
  else { room = above; top = r.top - 10 - room; }
  if (top < ceiling) { room -= ceiling - top; top = ceiling; }
  menu.style.setProperty('--account-menu-header', `${Math.round(Math.max(0, headerBottom))}px`);
  menu.style.maxHeight = room < height ? `${Math.max(0, Math.floor(room))}px` : '';
  if (!POPOVER) {
    const parent = menu.offsetParent;
    const offset = parent ? parent.getBoundingClientRect().top + parent.clientTop : 0;
    menu.style.top = `${Math.round(top - offset)}px`;
    return;
  }
  const width = document.documentElement.clientWidth;
  const left = Math.max(8, Math.min(r.right - menu.offsetWidth, width - menu.offsetWidth - 8));
  Object.assign(menu.style, { top: `${Math.round(top)}px`, left: `${Math.round(left)}px` });
};
// The sheet's scrim: a real element between the page and the sheet (Chromium's UA makes a popover's ::backdrop
// pointer-events:none, so a tap on the dimmed page used to reach the button under it). In the top layer it is shown
// just before the menu, so it stacks right under it; without popovers it sits before the menu, one z-index below.
let accountScrim = null;
let sheetDrag = null;
const accountSheetScrim = () => {
  if (accountScrim?.isConnected) return accountScrim;
  accountScrim = document.createElement('div');
  accountScrim.className = 'account-sheet-scrim';
  accountScrim.setAttribute('aria-hidden', 'true');
  if (POPOVER) { accountScrim.setAttribute('popover', 'manual'); document.body.append(accountScrim); }
  else { accountScrim.hidden = true; profileSettings.menu.before(accountScrim); }
  return accountScrim;
};
const setAccountSheet = (open) => {
  document.documentElement.classList.toggle('account-sheet-open', open);
  if (!open && !accountScrim) return;
  const scrim = accountSheetScrim();
  if (!POPOVER) { scrim.hidden = !open; return; }
  if (open && !scrim.matches(':popover-open')) scrim.showPopover();
  if (!open && scrim.matches(':popover-open')) scrim.hidePopover();
};
const openProfileSettingsMenu = () => {
  if (!profileSettings?.menu.isConnected) return;
  const { settings, menu } = profileSettings;
  closeNotificationPanel();
  menu.dataset.layout = menuLayout(window.innerWidth);
  menu.style.transform = '';
  menu.style.transition = '';
  if (menu.dataset.layout === 'sheet') setAccountSheet(true);
  if (POPOVER) menu.showPopover(); else menu.hidden = false;
  placeProfileSettingsMenu();
  settings.setAttribute('aria-expanded', 'true');
};
const closeProfileSettingsMenu = ({ returnFocus = false } = {}) => {
  setAccountSheet(false);
  if (!profileSettingsOpen()) return;
  const { settings, menu } = profileSettings;
  if (POPOVER) menu.hidePopover(); else menu.hidden = true;
  menu.style.transform = '';
  sheetDrag = null;
  settings.setAttribute('aria-expanded', 'false');
  if (returnFocus) settings.focus();
};
const accountSheetOpen = () => profileSettingsOpen() && profileSettings.menu.dataset.layout === 'sheet';
document.addEventListener('click', (event) => {
  if (!profileSettings) return;
  const { settings, menu } = profileSettings;
  if (!settings.contains(event.target) && !menu.contains(event.target)) closeProfileSettingsMenu();
});
// While the sheet is open, a tap outside it only closes it: it never reaches the page (a link, EDIT PROFILE, the
// brand) even where the scrim cannot cover (no popover support). Only real input; a script's own click is left alone.
window.addEventListener('click', (event) => {
  if (!event.isTrusted || !accountSheetOpen() || profileSettings.menu.contains(event.target)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  closeProfileSettingsMenu();
}, true);
// Swipe down to close: drag the grabber or the "Signed in as" header. The sheet follows the finger (not under reduced
// motion); a release past 60 px or a fast flick closes it, anything shorter snaps back (sheetDrag is declared above).
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || !accountSheetOpen()) return;
  const handle = event.target.closest?.('.profile-settings-grabber, .profile-settings-account');
  if (!handle || !profileSettings.menu.contains(handle)) return;
  sheetDrag = { id: event.pointerId, y: event.clientY, dy: 0, samples: [[event.timeStamp, 0]] };
  try { handle.setPointerCapture(event.pointerId); } catch { /* the pointer is already gone */ }
});
document.addEventListener('pointermove', (event) => {
  if (!sheetDrag || event.pointerId !== sheetDrag.id) return;
  sheetDrag.dy = Math.max(0, event.clientY - sheetDrag.y);
  sheetDrag.samples.push([event.timeStamp, sheetDrag.dy]);
  if (sheetDrag.samples.length > 12) sheetDrag.samples.shift();
  if (reducedMotion()) return;
  const { menu } = profileSettings;
  menu.style.transition = 'none';
  menu.style.transform = `translateY(${Math.round(sheetDrag.dy)}px)`;
});
const endSheetDrag = (event) => {
  if (!sheetDrag || event.pointerId !== sheetDrag.id) return;
  const drag = sheetDrag;
  sheetDrag = null;
  const dy = Math.max(drag.dy, event.type === 'pointercancel' ? 0 : event.clientY - drag.y);
  // A flick: the speed over the last 100 ms of the gesture (px per ms), not the average of a slow start.
  const [t0, dy0] = drag.samples.find(([t]) => event.timeStamp - t <= 100) || [event.timeStamp, dy];
  const speed = (dy - dy0) / Math.max(1, event.timeStamp - t0);
  if (event.type !== 'pointercancel' && (dy > 60 || (dy > 16 && speed > 0.3))) { closeProfileSettingsMenu(); return; }
  const { menu } = profileSettings;
  menu.style.transition = reducedMotion() ? '' : 'transform .18s ease-out';
  menu.style.transform = '';
};
document.addEventListener('pointerup', endSheetDrag);
document.addEventListener('pointercancel', endSheetDrag);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !event.defaultPrevented && profileSettingsOpen()) { event.preventDefault(); closeProfileSettingsMenu({ returnFocus: true }); }
});
window.addEventListener('resize', () => closeProfileSettingsMenu());
// A top-layer menu is fixed: follow ⚙ while the page scrolls, and close once ⚙ has scrolled out of view.
window.addEventListener('scroll', () => {
  if (!POPOVER || !profileSettingsOpen() || profileSettings.menu.dataset.layout === 'sheet') return;
  const r = profileSettings.settings.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight) closeProfileSettingsMenu();
  else placeProfileSettingsMenu();
}, { passive: true });

// Explore: events near you (D-117). Created once; show() loads on first open and refreshes after.
let pendingEventId = null;
let pendingEventRead = false;
const eventSafeImage = (url) => (isStorageImageUrl(url) ? safeImageUrl(url) : '');
// Create Event (D-121, 0022): the composer dialog; a save refreshes Explore, "View event" opens the new event.
// D-228: the composer (and its 50 KB of code) loads on first use, or in idle time after start-up, not with the app.
let eventComposerLoad = null;
const loadEventComposer = () => (eventComposerLoad ||= import('./event-create.js').then(({ createEventComposer }) => createEventComposer({
  dialog: document.querySelector('#event-create-dialog'),
  api: { saveMemberEvent, uploadEventImage, removeEventImages, searchPlaces, prepareImage: compressImageOnly, setEventBrochure, uploadEventBrochure, removeEventBrochures },
  memberId: () => memberProfile.id,
  organizer: () => (memberProfile.id ? { id: String(memberProfile.id), name: memberProfile.name || 'You', photoUrl: memberProfile.photoUrl || memberProfile.photo_url || '' } : null),
  safeImage: eventSafeImage,
  toast: (message) => showToast(message),
  isMissing: isMissingFunction,
  onSaved: () => eventsPage.refresh(),
  onView: (id) => eventsPage.openEvent(id),
  geo: navigator.geolocation,
  secure: window.isSecureContext,
})));
const eventComposer = {
  open: (event = null) => loadEventComposer().then((composer) => composer.open(event))
    .catch(() => showToast('Creating events could not open. Check your connection and try again.')),
};
// Warm it once the first screen is up, so the first Create Event opens at once.
const warmLater = (load) => (window.requestIdleCallback ? window.requestIdleCallback(() => load(), { timeout: 4000 }) : window.setTimeout(load, 2500));
warmLater(() => loadEventComposer().catch(() => { eventComposerLoad = null; }));
// Find a Companion (D-123, 0023): the companions view, opening a conversation after a match, and match notifications
// for the member who swiped first (the second sees the moment at once).
const companionSeenKey = () => `brivia-companion-seen:${memberProfile.id || 'anonymous'}`;
const readCompanionSeen = () => { try { return new Set(JSON.parse(window.localStorage.getItem(companionSeenKey()) || '[]')); } catch { return new Set(); } };
const unseenCompanionMatches = () => companionMatches.filter((match) => !match.seen && !readCompanionSeen().has(match.id));
const markCompanionSeenLocally = (id) => {
  try { const seen = readCompanionSeen(); seen.add(id); window.localStorage.setItem(companionSeenKey(), JSON.stringify([...seen].slice(-200))); } catch { /* memory only */ }
  companionMatches = companionMatches.map((match) => (match.id === id ? { ...match, seen: true } : match));
  renderNotifications();
};
const openCompanions = (eventId) => {
  pendingEventId = eventId ? String(eventId) : null;
  const next = new URL(window.location.href);
  next.searchParams.set('view', 'companions');
  if (eventId) next.searchParams.set('event', String(eventId)); else next.searchParams.delete('event');
  window.history.pushState({ ...(window.history.state || {}), appView: 'companions' }, '', next.pathname + next.search);
  setView('companions');
};
// After a match: make sure the person and the connection are known locally, then open their chat.
const openCompanionConversation = async (person) => {
  const id = String(person.id);
  if (!findPersonById(id)) {
    const { data } = await fetchCandidates([id]);
    if (data?.length) mergePeople(data);
    else people.push({ id, name: person.name, image: person.photoUrl || '', photoUrl: person.photoUrl || '', role: 'Brivia member', tags: [] });
  }
  addConnection(id);
  await refreshConnections();
  await loadCompanionMatches();
  const next = new URL(window.location.href);
  next.searchParams.set('view', 'chat');
  next.searchParams.delete('event');
  window.history.pushState({ ...(window.history.state || {}), appView: 'chat' }, '', next.pathname + next.search);
  setView('chat');
  const known = findPersonById(id);
  if (known) openChat(known);
};
const loadCompanionMatches = async () => {
  if (!supabase || !memberProfile.id) return;
  const { data, error } = await myCompanionMatches();
  if (error) return;
  companionMatches = (data || []).map(normalizeCompanionMatch);
  const fresh = unseenCompanionMatches().filter((match) => !companionToasted.has(match.id));
  fresh.forEach((match) => companionToasted.add(match.id));
  if (fresh.length && document.visibilityState === 'visible') showToast(`You and ${fresh[0].otherName} are going together to ${fresh[0].eventTitle}.`);
  renderNotifications();
};
let companionTimer = 0;
const startCompanionMatches = () => {
  loadCompanionMatches();
  if (!companionTimer) companionTimer = window.setInterval(() => { if (document.visibilityState === 'visible') loadCompanionMatches(); }, 90000);
};
// Nearby (D-131, 0029). What was already announced on this device (Nearby requests, crossing-paths matches), so the
// same request or match never toasts twice, even after a reload.
const nearbyAnnouncedKey = () => `brivia-nearby-announced:${memberProfile.id || 'anonymous'}`;
const readNearbyAnnounced = () => {
  try { const saved = JSON.parse(window.localStorage.getItem(nearbyAnnouncedKey()) || '[]'); return new Set(Array.isArray(saved) ? saved : []); } catch { return new Set(); }
};
const saveNearbyAnnounced = (set) => {
  try { window.localStorage.setItem(nearbyAnnouncedKey(), JSON.stringify([...set].slice(-200))); } catch { /* memory only */ }
};
const unseenNearbyMatches = () => {
  const seen = readNearbyAnnounced();
  return nearbyMatches.filter((m) => !seen.has(`match:${m.otherId}`));
};
const markNearbyMatchSeen = (otherId) => {
  const seen = readNearbyAnnounced();
  seen.add(`match:${otherId}`);
  saveNearbyAnnounced(seen);
  renderNotifications();
};
let nearbyMatchesTimer = 0;
const loadNearbyMatches = async () => {
  if (!supabase || !memberProfile.id) return;
  const { data, error } = await myNearbyMatches();
  if (error) return;   // before 0029
  nearbyMatches = (data || []).map((row) => ({ otherId: String(row.other_id), name: String(row.name || 'A Brivia member'), photoUrl: row.photo_url || '', matchedAt: String(row.matched_at || '') }));
  const fresh = unseenNearbyMatches().filter((m) => !nearbyMatchToasted.has(m.otherId));
  fresh.forEach((m) => { nearbyMatchToasted.add(m.otherId); addConnection(m.otherId); });
  markMutualSeen(fresh.map((m) => m.otherId));   // Nearby has its own match dialog
  if (fresh.length) {
    refreshConnections().then(() => renderChats()).catch(() => {});
    if (document.visibilityState === 'visible') showToast(`${NEARBY_COPY.matchTitle} You and ${fresh[0].name} are connected.`);
  }
  renderNotifications();
};
// Crossing Paths on or off, from Settings or from Nearby's "Turn on". On asks the browser for location (the member's own
// tap); off stops the loop, and the server has already deleted the live location (set_nearby_enabled(false)).
const setCrossingPaths = async (want) => {
  const { error } = await setNearbyEnabled(want);
  if (error) { showToast('That setting could not be saved. Please try again.'); return false; }
  nearbyEnabled = want;
  if (want) await ensureCrossingPaths().start({ ask: true });
  else crossingPaths?.stop();
  nearbyPage?.onLocation();
  return true;
};
const turnOnCrossingPaths = (returnFocus) => openCrossingPathsExplainer({
  returnFocus,
  onConfirm: async () => { if (await setCrossingPaths(true)) showToast('Crossing Paths is on. People around you can discover you too.'); },
});
const openConnectMode = (mode) => {
  const view = mode === 'nearby' ? 'nearby' : 'explore';
  const modes = ['curated', 'nearby'];
  const next = new URL(window.location.href);
  next.searchParams.set('view', view);
  next.searchParams.delete('event');
  window.history.pushState({ ...(window.history.state || {}), appView: view }, '', next.pathname + next.search);
  setView(view);
  const target = document.querySelector(`[data-view="${view === 'nearby' ? 'nearby' : 'home'}"] [data-connect-mode="${mode}"]`);
  // D-165 (N7): the pill slides over from the option the member left.
  slideModePill(target?.closest('.connect-mode'), { fromIndex: modes.indexOf(mode === 'nearby' ? 'curated' : 'nearby') });
  target?.focus({ preventScroll: true });
};
// The pill sits under the active option whenever a Connect view shows (and after a resize).
const placeModePills = () => document.querySelectorAll('.connect-mode').forEach((group) => { if (!group.closest('[hidden]')) slideModePill(group); });
window.addEventListener('resize', placeModePills, { passive: true });
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-connect-mode]');
  if (button && !button.classList.contains('is-active')) openConnectMode(button.dataset.connectMode);
});
// One composer for the whole app (companions and Nearby): building it twice would rebuild the same <dialog>.
// D-225: a request refused at a cap says so inside the dialog (a toast sits under a modal <dialog>, so it was never
// seen). The quota is read again first, so the reset time is the server's.
const requestLimitResult = async (error, status) => {
  await refreshSignalQuota();
  const limit = swipeLimitCopy(signalQuota, new Date(), { code: error?.code, message: error?.message, status });
  if (!limit) showToast(quotaErrorText(error, signalQuota, status) || 'Your request could not be sent. Please try again.');
  return { error, limit };
};
// At a cap this app already knows about, the composer opens straight on the limit: nothing to write, nothing sent.
const baseConnectComposer = createConnectComposer(document.querySelector('#connect-composer-dialog'));
const connectComposer = { open: (options = {}) => baseConnectComposer.open({ ...options, limit: options.limit || swipeLimitCopy(signalQuota) }) };
const companionsPage = createCompanionsPage({
  root: document.querySelector('[data-view="companions"]'),
  api: { companionEvents, companionDeck, companionSwipe, companionQuota, markCompanionMatchSeen },
  safeImage: eventSafeImage,
  coverFor: (url) => deckCoverSrc({ coverUrl: url }, safeImageUrl, defaultCoverUrl),
  me: () => ({ name: memberProfile.name || 'You', photoUrl: memberProfile.photoUrl || memberProfile.photo_url || '' }),
  toast: (message) => showToast(message),
  isMissing: isMissingFunction,
  // D-214: a connected companion's profile says so and offers to text them to make a plan.
  openProfile: (person) => openPublicProfile({ id: person.id, name: person.name, image: person.photoUrl, photoUrl: person.photoUrl, role: person.headline || 'Brivia member', tags: person.interests },
    person.connected ? { status: 'connected', makePlan: true, onMessage: () => { void openCompanionConversation(person); } } : {}),
  openConversation: async (person) => { markCompanionSeenLocally(String(companionMatches.find((m) => m.otherId === String(person.id))?.id || '')); await openCompanionConversation(person); },
  goExplore: () => document.querySelector('[data-nav-host] [data-nav="events"]')?.click(),
  composer: connectComposer,
  sendRequest: async (person, note) => {
    const { data, error, status } = await sendConnectRequest(person.id, note);
    const row = Array.isArray(data) ? data[0] : data;
    if (error) {
      if (isRateLimited(error, status)) return requestLimitResult(error, status);   // D-225
      showToast('Your request could not be sent. Please try again.');
      return { error };
    }
    refreshSignalQuota();
    return { status: row?.status || 'sent' };
  },
});
nearbyPage = createNearbyPage({
  root: document.querySelector('[data-view="nearby"]'),
  api: { discover: nearbyDiscover, pass: nearbyPass, setRadius: (km) => { if (supabase && memberProfile.id) setNearbyRadius(km).catch(() => {}); } },
  // D-134: the in-section notice reads and dismisses through the one notification store (every device follows).
  notices: {
    markRead: (ids) => memberNotes.markRead(ids),
    dismiss: (id) => memberNotes.dismiss(id),
    open: (id, sourceId) => { if (id) memberNotes.markRead([id]); openMemberProfileById(sourceId); },
  },
  location: {
    enabled: () => nearbyEnabled,
    status: () => nearbyStatus,
    refresh: async ({ ask = false } = {}) => {
      if (nearbyEnabled !== true) return;
      const loop = ensureCrossingPaths();
      if (loop.isRunning()) await loop.check({ ask }); else await loop.start({ ask });
    },
    turnOn: () => turnOnCrossingPaths(document.querySelector('[data-nearby-turn-on]')),
  },
  safeImage: eventSafeImage,
  coverFor: (url) => deckCoverSrc({ coverUrl: url }, safeImageUrl, defaultCoverUrl),
  me: () => ({ name: memberProfile.name || 'You', photoUrl: memberProfile.photoUrl || memberProfile.photo_url || '' }),
  toast: (message) => showToast(message),
  isMissing: isMissingFunction,
  openProfile: (person) => openPublicProfile({ id: person.id, name: person.name, image: person.photoUrl, photoUrl: person.photoUrl, role: person.headline || 'Brivia member', tags: person.interests }),
  openConversation: async (person) => { markNearbyMatchSeen(person.id); await openCompanionConversation(person); },
  composer: connectComposer,
  matchDialog: document.querySelector('#nearby-match-dialog'),
  onMatchSeen: (otherId) => markNearbyMatchSeen(otherId),
  // One request, with the message (0029 nearby_connect: send_connect_request plus the "nearby" label). Quota and caps
  // answer as everywhere else; 'matched' means you both connected.
  sendRequest: async (person, note) => {
    const { data, error, status } = await nearbyConnect(person.id, note);
    const row = Array.isArray(data) ? data[0] : data;
    if (error) {
      if (isRateLimited(error, status)) return requestLimitResult(error, status);   // D-225
      showToast('Your request could not be sent. Please try again.');
      return { error };
    }
    refreshSignalQuota();
    if (row?.status === 'matched') {
      nearbyMatchToasted.add(String(person.id));
      addConnection(person.id);
      markMutualSeen([person.id]);   // Nearby's own match dialog shows this one
      refreshConnections().then(() => renderChats()).catch(() => {});
    }
    return { status: row?.status || 'sent' };
  },
});
// D-134: Nearby notifications. One store on the server (member_notification, 0030), live on every open device through
// Realtime: a new one plays the chime once and shows in the Nearby section (or a toast elsewhere); read or dismissed
// anywhere, it is read everywhere and its system notification closes. Web push (optional, per device) is in Settings.
// D-137: one sound kit for the whole app (notify-sound.js): the notification cue and the two swipe cues.
const chime = createSoundKit();
// D-140: "[logo] Title at Company" on every card and profile. Any element with data-work-for="<member id>" shows the
// member's work in place of its own text once member_work answers (batched, cached, only members the viewer may see).
// Cards keep their size: the line replaces the experience line, one line, ellipsised.
const workCache = new Map();
const workPending = new Set();
const paintWork = () => {
  document.querySelectorAll('[data-work-for]').forEach((el) => {
    const id = el.dataset.workFor;
    const work = workCache.get(id);
    if (!work || !workLine(work)) {
      // Cleared (Remove, then Save): the own profile line goes away; cards keep their own text.
      if (el.id === 'profile-work' && workCache.has(id)) { el.innerHTML = ''; el.hidden = true; delete el.dataset.workShown; }
      return;
    }
    const sig = `${id}|${workLine(work)}|${work.logoPath}`;
    if (el.dataset.workShown === sig && el.querySelector('.work-line')) return;
    el.dataset.workShown = sig;
    el.innerHTML = workMarkup(work, { logoUrl: work.logoPath ? companyLogoUrl(work.logoPath) : '', escapeHtml });
    el.hidden = false;
  });
};
let workTimer = 0;
const requestWork = () => {
  window.clearTimeout(workTimer);
  workTimer = window.setTimeout(async () => {
    const ids = [...new Set([...document.querySelectorAll('[data-work-for]')].map((el) => el.dataset.workFor))]
      .filter((id) => id && !workCache.has(id) && !workPending.has(id)).slice(0, 60);
    if (!ids.length || !supabase) { paintWork(); return; }
    ids.forEach((id) => workPending.add(id));
    const { data, error } = await memberWork(ids);
    ids.forEach((id) => workPending.delete(id));
    if (error) { if (isMissingFunction(error)) ids.forEach((id) => workCache.set(id, null)); return; }
    ids.forEach((id) => workCache.set(id, null));
    (data || []).forEach((row) => workCache.set(String(row.member_id), normalizeWork(row)));
    paintWork();
  }, 80);
};
new MutationObserver(requestWork).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-work-for'] });
setSwipeCue((direction) => chime.swipe(direction));
const webPush = createWebPush({ save: savePushSubscription, remove: deletePushSubscription });
const openMemberProfileById = async (id) => {
  if (!id) return;
  let person = findPersonById(id);
  if (!person && supabase) {
    const { data } = await fetchCandidates([id]);
    if (data?.length) { mergePeople(data); person = findPersonById(id); }
  }
  if (person) openPublicProfile(person);
};
const memberNotes = createMemberNotifications({
  api: { list: myNotifications, markRead: markNotificationsRead, dismiss: dismissNotification },
  subscribe: (onInsert, onUpdate) => {
    if (!supabase || !memberProfile.id) return null;
    const filter = `user_id=eq.${memberProfile.id}`;
    const channel = supabase.channel(`brivia-notes-${memberProfile.id}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'member_notification', filter }, ({ new: row }) => onInsert(row))
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'member_notification', filter }, ({ new: row }) => onUpdate(row))
      .subscribe();
    return () => supabase.removeChannel(channel);
  },
  onNew: (n) => {
    chime.notify(n.id);   // every genuinely new notification, once per id
    if (EVENT_TYPES.has(n.type)) {
      if (document.visibilityState === 'visible') showToast(eventNotificationCopy({ title: n.snippet, people: [{ name: n.name }] }).title + '.');
      return;
    }
    if (POST_TYPES.has(n.type)) {
      if (document.visibilityState === 'visible') showToast(postNotificationCopy({ type: n.type, people: [{ name: n.name }], snippet: n.snippet }).title + '.');
      return;
    }
    if (n.type !== 'nearby_appeared') return;
    if (!nearbyPage.notify(n) && document.visibilityState === 'visible') {
      showToast(`${crossingCopy(n).title} ${crossingCopy(n).line}`);
    }
  },
  onChange: () => renderNotifications(),
  closeSystem: (ids) => webPush.closeSystem(ids),
});
let memberNotesTimer = 0;
// D-246: read the badges once a session starts (a handful of rows); before 0076 the read fails quietly.
const loadMemberBadges = async () => {
  if (!supabase || !memberProfile.id) return;
  const { data, error } = await supabase.from('member_badge').select('member_id,badge').limit(200);
  if (error || !data?.length) return;
  data.forEach((row) => { if (row.badge === 'admin') adminIds.add(String(row.member_id)); });
  renderProfile();
  renderChats();
  renderHome();
  renderNotifications();
  if (document.body.dataset.appView === 'posts') renderCommunityPosts?.();
};
const startMemberNotes = () => {
  if (!supabase || !memberProfile.id) return;
  memberNotes.start().catch(() => {});
  // Realtime is the fast path; a quiet re-read every minute catches anything a dropped socket missed.
  if (!memberNotesTimer) memberNotesTimer = window.setInterval(() => { if (document.visibilityState === 'visible') memberNotes.load(); }, 60000);
  // A push opened the app (?notification=<id>): that notification is read, everywhere.
  const fromPush = new URLSearchParams(window.location.search).get('notification');
  if (fromPush) memberNotes.markRead([fromPush]);
  // The service worker: a push while a Brivia tab is in front is shown here instead; a notification click lands here.
  navigator.serviceWorker?.addEventListener?.('message', (event) => {
    const msg = event.data || {};
    if (msg.type === 'brivia-push') memberNotes.load();
    if (msg.type === 'brivia-open') {
      if (msg.id) memberNotes.markRead([msg.id]);
      // D-245: go where the notification points (a chat, a note, an event), not always to Nearby.
      let target = null;
      try { target = new URL(msg.url, window.location.origin); } catch { target = null; }
      const view = target?.searchParams.get('view');
      if (!target || !view || view === 'nearby') { openConnectMode('nearby'); return; }
      if (view === 'chat' && target.searchParams.get('chat')) { openChatById(target.searchParams.get('chat')); return; }
      window.location.assign(`${target.pathname}${target.search}`);
    }
  });
  if (pushSupport() === 'ready' && window.Notification?.permission === 'granted') webPush.register().catch(() => {});
};
const eventsPage = createEventsPage({
  root: document.querySelector('[data-view="events"]'),
  composer: eventComposer,
  memberId: () => memberProfile.id,
  openCompanions,
  shareToChat: (event, url) => shareEventToChat(event, url),   // D-255: "Send in chat" in the event's share menu
  api: { sendPendingPush, listEvents, setEventRsvp, setEventInterest, setCompanionDefault, myEventPrefs, eventCompanions, cancelMemberEvent, deleteMemberEvent, removeEventImages, removeEventBrochures,
    createPaymentOrder, verifyPayment, sendEventTicket, playTicket: () => chime.ticket() },   // D-183
  safeImage: eventSafeImage,
  toast: (message) => showToast(message),
  isMissing: isMissingFunction,
  signedIn: () => Boolean(supabase && memberProfile.id),
  // "Say hi" is an ordinary signal (send_signal): a connection exists only if the other member agrees (CLAUDE.md).
  sendHello: async (person, note) => {
    const result = await sendConnectionSignal({ id: person.id, name: person.name }, note);
    announceSignal(person, result);
    return result;
  },
  openChatWith: (person) => {
    const known = findPersonById(person.id);
    setView('chat');
    if (known) openChat(known);
  },
});

const setView = (view) => {
  closeProfileSettingsMenu();
  const previousView = document.body.dataset.appView;
  const renderedView = view === 'explore' ? 'home' : view;
  document.body.dataset.appView = view;
  document.body.classList.toggle('app-subview', view !== 'home');
  const previousRendered = previousView === 'explore' ? 'home' : previousView;
  document.querySelectorAll('[data-view]').forEach((section) => {
    const isActive = section.dataset.view === renderedView;
    section.hidden = !isActive;
    section.classList.toggle('is-active', isActive);
    // D-194: a different screen fades up instead of popping in (not on first load, not Curated <-> Explore).
    // D-229: restarted on the next frame, not by reading offsetWidth (that forced a full layout in the middle of every
    // switch), and one handler per section (an addEventListener per switch piled up when a fade was cut short).
    if (isActive && previousRendered && previousRendered !== renderedView && section.classList.contains('app-view')) {
      section.classList.remove('is-entering');
      section.onanimationend = () => section.classList.remove('is-entering');
      requestAnimationFrame(() => { if (!section.hidden) section.classList.add('is-entering'); });
    } else if (!isActive) section.classList.remove('is-entering');
  });
  document.querySelectorAll('[data-nav]').forEach((button) => button.classList.toggle('is-active', button.dataset.nav === view));
  markCurrentNav(document, view);
  if (previousView === 'chat' || view === 'chat') { try { scheduleRowTyping(); } catch { /* best-effort */ } }
  // D-164: Nearby back to Curated deals the deck again (the member's tap also lets the sound play).
  if (view === 'explore' && previousView === 'nearby') deckIntro.played = false;
  if (view === 'chat' && previousView !== 'chat' && memberProfile.id) clearMessageNotificationsForInbox();
  if (view === 'explore') renderExplore();
  if (view === 'home' || view === 'explore') { offerDeckTutorial(); window.setTimeout(syncDeckRitual, 0); }
  if (view === 'posts') {
    showCommunityPostsLoading();
    loadCommunityPosts();
    window.setTimeout(() => {
      if (document.body.dataset.appView === 'posts' && memberProfile.id && !communityPostsLoaded && !communityPostsLoading) loadCommunityPosts();
    }, 450);
  }
  if (view === 'events') eventsPage.show({ eventId: pendingEventId }); else eventsPage.hide();
  if (view === 'companions') companionsPage.show({ eventId: pendingEventId }); else companionsPage.hide();
  if (view === 'nearby') nearbyPage.show(); else nearbyPage.hide();
  if (['home', 'explore', 'nearby'].includes(view)) requestAnimationFrame(placeModePills);
  pendingEventId = null;
  if (view === 'chat') renderChats();
  if (view === 'chat' && selectedChat) markChatRead(selectedChat.id);   // D-270: back on an open thread
  // Re-tapping Profile on the profile keeps the loaded (or loading) interests: no second read, no skeleton flash.
  if (view === 'profile') {
    renderProfile();
    if (previousView !== 'profile' || !['ready', 'loading'].includes(profileInterests.status)) loadProfileInterests();
  }
  // D-194: a new screen starts at the top at once (a long glide from the old screen's position read as a jolt); the
  // fade above carries the change. The same screen re-tapped still glides back up.
  if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: previousRendered !== renderedView || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
};

const validViews = ['home', 'explore', 'events', 'posts', 'chat', 'profile', 'companions', 'nearby'];
const routeFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  // ?post=<id> (a shared post link, via explore.html) opens that post's detail once the Explore feed has loaded; it is
  // read once per page load, so a later hashchange does not reopen it.
  const postParam = params.get('post');
  // ?view=events&event=<id> (a shared event link) opens that event once the list has loaded.
  if (params.get('event') && !pendingEventRead) { pendingEventRead = true; pendingEventId = params.get('event'); }
  if (postParam && !pendingPostParamRead) { pendingPostParamRead = true; pendingPostId = postParam; }
  const view = params.get('view') || window.location.hash.slice(1) || (postParam ? 'posts' : 'explore');
  setView(validViews.includes(view) ? view : 'explore');
};

const renderAvatar = (person, className = 'mini-avatar') => `<div class="${className}">${avatarImage(person?.image, person?.name) || escapeHtml(initials(person?.name))}</div>`;

const splitProfileValues = (value) => String(value || '').split(',').map((item) => item.trim()).filter(Boolean);
const normalizedValue = (value) => String(value || '').trim().toLowerCase();
const explorePersonMatches = (person) => {
  const skills = splitProfileValues(person.skills);
  const lookingFor = splitProfileValues(person.lookingFor);
  const query = normalizedValue(exploreFilters.query);
  const skillQuery = normalizedValue(filterDrafts.skills);
  const lookingQuery = normalizedValue(filterDrafts.lookingFor);
  const hasSkill = !exploreFilters.skills.size || [...exploreFilters.skills].some((selected) => skills.some((skill) => normalizedValue(skill) === selected));
  const hasLookingFor = !exploreFilters.lookingFor.size || [...exploreFilters.lookingFor].some((selected) => lookingFor.some((item) => normalizedValue(item) === selected));
  const hasSkillSearch = !skillQuery || skills.some((skill) => normalizedValue(skill).includes(skillQuery));
  const hasLookingSearch = !lookingQuery || lookingFor.some((item) => normalizedValue(item).includes(lookingQuery));
  const hasName = !query || normalizedValue(person.name).includes(query);
  const hasHiring = !exploreFilters.hiring || hiringPool.kinds.has(String(person.id)) || Boolean(hiring?.matchesLens(person));
  return hasName && hasSkill && hasLookingFor && hasSkillSearch && hasLookingSearch && hasHiring;
};
// D-239: does a deck card have one of the picked interests and looking-fors? Only what was picked counts, never text
// still being typed (that would flip the lane on and off mid-word).
const matchesPickedInterests = (person) => {
  const skills = splitProfileValues(person.skills).map(normalizedValue);
  const lookingFor = splitProfileValues(person.lookingFor).map(normalizedValue);
  return (!exploreFilters.skills.size || [...exploreFilters.skills].some((v) => skills.includes(v)))
    && (!exploreFilters.lookingFor.size || [...exploreFilters.lookingFor].some((v) => lookingFor.includes(v)));
};
const filtersActive = () => Boolean(exploreFilters.query || exploreFilters.skills.size || exploreFilters.lookingFor.size || exploreFilters.hiring || filterDrafts.skills || filterDrafts.lookingFor || locationActive());

// The deck (UX_SPEC §B, Iteration 3 Task 10). deck_candidates returns the next cards in the server's order (k-safe
// display ring, then shared interests); the client keeps that order. A card is consumed when it is passed or liked:
// it leaves the queue and joins `deck.seen`, so a later load never brings it back in this session. There is no
// wrap-around: when the queue runs out the deck loads once more, and if nothing new comes back deck_status() says why.
// `people` stays the registry of every member card known to this page (deck, search, chats, request senders).
const DECK_PAGE_SIZE = 12;
const deck = { ready: false, ids: [], seen: new Set(), loading: null, prefetch: null, end: null, refilling: false };
const deckPeople = () => deck.ids.map((id) => findPersonById(id)).filter(Boolean);
// D-239: while the search lane is on, Connect shows its people (the server already applied distance and interests).
const getExplorePeople = () => (wideLaneOn()
  ? widePool.ids.filter((id) => !deck.seen.has(id)).map((id) => findPersonById(id)).filter(Boolean).filter(explorePersonMatches)
  : deckPeople().filter(explorePersonMatches));
// The current card is always the first card of the (filtered) queue, so clearing a filter returns to the server order.
const syncExploreQueue = () => {
  const queue = getExplorePeople();
  currentIndex = 0;
  currentPerson = queue[0] || null;
  return queue;
};

// Why the deck is empty: the filters (when the loaded deck has cards they hide), else the server's deck_status().
const onlyHiringLens = () => exploreFilters.hiring && !exploreFilters.query && !exploreFilters.skills.size && !exploreFilters.lookingFor.size;
const deckEmptyCause = () => {
  if (wideLaneOn() && (widePool.loading || widePool.key !== wideKey())) return null;   // D-239: still searching
  return filtersActive() && (deckPeople().length || exploreFilters.hiring || wideLaneOn()) ? (onlyHiringLens() ? 'hiring' : 'filters') : deck.end;
};
const renderDeckEmpty = (emptyState) => {
  const cause = deckEmptyCause();
  if (!cause) { emptyState.hidden = true; return; }
  const view = deckEmptyState(cause);
  emptyState.dataset.cause = cause;
  emptyState.querySelector('#deck-empty-title').textContent = view.title;
  emptyState.querySelector('#deck-empty-copy').textContent = view.copy;
  const action = emptyState.querySelector('#deck-empty-action');
  action.textContent = view.action;
  action.dataset.deckAction = view.kind;
  const wasHidden = emptyState.hidden;
  emptyState.hidden = false;
  // When the deck empties, focus moves to the reason (F8). Not while the member types a filter; while the pitch sheet
  // is open over the deck (the last card was liked), it moves when the sheet closes.
  if (wasHidden && cause !== 'filters') {
    if (pitchSheetVisible()) focusEmptyOnSheetClose = true;
    else focusDeckEmpty();
  }
};
let focusEmptyOnSheetClose = false;
const focusDeckEmpty = () => {
  focusEmptyOnSheetClose = false;
  const emptyState = document.querySelector('#home-empty-state');
  // A field inside a just-hidden sheet can stay activeElement for a moment; only a visible field counts as typing.
  const typing = document.activeElement?.closest?.('input, textarea, select, #discovery-filter-drawer');
  const typingVisible = Boolean(typing && typing.getClientRects().length);
  if (!emptyState || emptyState.hidden || typingVisible || !['home', 'explore'].includes(document.body.dataset.appView)) return;
  emptyState.querySelector('#deck-empty-title')?.focus({ preventScroll: true });
};
const renderCardChips = (container, person) => {
  // The deck redraws the card several times while data arrives; the same chips are kept, so the "You both" shimmer
  // (D-165 N6) started on the first draw is not wiped by the next one.
  const chips = deckChips(person);
  const key = `${person?.id || ''}|${chips.map((chip) => `${chip.kind}:${chip.label}`).join('|')}`;
  if (container.dataset.chipKey === key && container.children.length) return;
  container.dataset.chipKey = key;
  container.replaceChildren(...chips.map((chip) => {
    const element = document.createElement('span');
    if (chip.kind === 'shared') element.className = 'chip-shared';
    element.textContent = chip.label;
    return element;
  }));
};

// D-159: where the chip area is capped (short windows: two rows), a chip that would only partly show is hidden whole,
// so a half chip never peeks out above View profile. "You both" chips come first, so they are the ones kept. Re-run
// when the card changes size (window resize, bio arriving).
const fitCardChips = () => {
  const container = document.querySelector('#swipe-tags');
  if (!container) return;
  const chips = [...container.children].filter((el) => el.tagName === 'SPAN');
  chips.forEach((chip) => { chip.hidden = false; });
  if (container.scrollHeight <= container.clientHeight + 1) return;
  // Layout offsets, not screen boxes: the deal-in turns the card in 3D, which skews getBoundingClientRect. The chip
  // area is position: relative, so each chip's offsetTop is measured from it.
  const limit = container.clientHeight + 1;
  chips.forEach((chip) => { if (chip.offsetTop + chip.offsetHeight > limit) chip.hidden = true; });
};
// D-229: one fit per frame, however many renders ask for it.
let chipFitFrame = 0;
const scheduleChipFit = () => { cancelAnimationFrame(chipFitFrame); chipFitFrame = requestAnimationFrame(fitCardChips); };
let chipFitObserver = null;
const watchCardChips = () => {
  if (chipFitObserver || typeof ResizeObserver !== 'function') return;
  const card = document.querySelector('#swipe-card');
  if (!card) return;
  let frame = 0;
  const refit = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fitCardChips); };
  chipFitObserver = new ResizeObserver(refit);
  chipFitObserver.observe(card);
  // Lines that arrive after the card is drawn (the hiring strip, the work line, a bio) change the room left for the
  // chips without resizing the card. Changes inside the chip area itself (fitCardChips hiding a chip) are ignored.
  const info = card.querySelector('.swipe-card-info');
  const tags = card.querySelector('#swipe-tags');
  if (tags) chipFitObserver.observe(tags);   // squeezed by a late line or an image that loads after it
  if (info && typeof MutationObserver === 'function') {
    new MutationObserver((records) => { if (records.some((r) => !tags?.contains(r.target) || r.target === tags)) refit(); })
      .observe(info, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
  }
};

// While the deck loads (first load, a refill, Try again) the card keeps its place and shows one skeleton card, so the
// real card replaces it without a layout shift; the home view is aria-busy. A failure ends it: deck.end = 'error'.
const deckLoadingNow = () => !deckEmptyCause() && (!deck.ready || Boolean(deck.loading) || deck.refilling);
const setDeckLoading = (card, loading) => {
  const home = document.querySelector('[data-view="home"]');
  if (loading) home?.setAttribute('aria-busy', 'true');
  else home?.removeAttribute('aria-busy');
  if (!card) return;
  card.classList.toggle('is-loading', loading);
  const skeleton = card.querySelector(':scope > .skeleton-group');
  if (loading && !skeleton) card.insertAdjacentHTML('beforeend', skeletonMarkup('deck'));
  if (!loading) skeleton?.remove();
};
// "Why this person?" (Phase D, Task 3): testers only. rpc/deck_why (0008 section 5) answers a row only to a caller in
// the test world. "Not a tester" is cached (memory only, this page) only for an empty successful answer or a missing
// function (HTTP 404 / PGRST202, e.g. before 0008 is applied). Any other error leaves the state unknown: each card asks
// at most once (why.tried), and after 3 consecutive errors the client stops asking for the session. A tester's cards each
// ask once (cached by id); a card with no row shows no button. The panel shows the band label, the shared interests
// and the deck's order keys.
const WHY_MAX_ERRORS = 3;
const why = { tester: null, rows: new Map(), pending: new Set(), tried: new Set(), errors: 0 };
const setWhyOpen = (open) => {
  const toggle = document.querySelector('#why-toggle');
  const panel = document.querySelector('#why-panel');
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
};
const renderWhy = (person) => {
  const toggle = document.querySelector('#why-toggle');
  const panel = document.querySelector('#why-panel');
  if (!toggle || !panel) return;
  const id = person?.id ? String(person.id) : '';
  const row = id ? why.rows.get(id) : null;
  if (!row) {
    if (toggle === document.activeElement) toggle.blur();
    toggle.hidden = true;
    setWhyOpen(false);
    panel.replaceChildren();
    delete panel.dataset.for;
  } else if (panel.dataset.for !== id) {
    panel.innerHTML = `<p class="why-title">Why ${escapeHtml(person.name || 'this person')}?</p>${whyPanelMarkup(row)}`;
    panel.dataset.for = id;
    setWhyOpen(false);
    toggle.hidden = false;
  }
  if (!id || !supabase || why.tester === false || why.rows.has(id) || why.pending.has(id) || why.tried.has(id)) return;
  if (why.errors >= WHY_MAX_ERRORS) return;
  if (why.tester === null && why.pending.size) return;   // the first answer decides whether to ask at all
  why.pending.add(id);
  why.tried.add(id);
  supabase.rpc('deck_why', { p_target: id }).then(({ data, error, status }) => {
    if (error) {
      if (status === 404 || error.code === 'PGRST202') {   // the function does not exist: not a tester, never ask again
        why.errors = 0;
        if (why.tester === null) why.tester = false;
        why.rows.set(id, null);
      } else why.errors += 1;                              // unknown: the next card asks again
      return;
    }
    why.errors = 0;
    const found = whyRow(data);
    if (found) why.tester = true;
    else if (why.tester === null) why.tester = false;
    why.rows.set(id, found);
  }, () => {
    why.errors += 1;
  }).finally(() => {
    why.pending.delete(id);
    if (why.tester) renderWhy(currentPerson);
  });
};
document.querySelector('#why-toggle')?.addEventListener('click', (event) => {
  setWhyOpen(event.currentTarget.getAttribute('aria-expanded') !== 'true');
});
document.querySelector('#swipe-card')?.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || document.querySelector('#why-panel')?.hidden !== false) return;
  if (!event.target.closest?.('#why-toggle, #why-panel')) return;
  setWhyOpen(false);
  document.querySelector('#why-toggle')?.focus();
});
// The card's cover (founder live test, 2026-10-14): no usable cover or photo, or one that fails to load, shows the
// branded placeholder instead of the img alt text. The listener is bound once per img.
const setCardImage = (image, src, alt) => {
  if (!image) return;
  const frame = image.parentElement;
  const showPlaceholder = () => { image.hidden = true; frame?.classList.add('is-placeholder'); };
  if (!image.dataset.fallbackBound) {
    image.addEventListener('error', () => { if (image.getAttribute('src')) showPlaceholder(); });
    image.dataset.fallbackBound = '1';
  }
  image.alt = alt;
  if (!src) { image.removeAttribute('src'); showPlaceholder(); return; }
  image.hidden = false;
  frame?.classList.remove('is-placeholder');
  if (image.getAttribute('src') !== src) image.src = src;
};
// The card underneath (the stack): the next member's cover and name, decorative (aria-hidden), shown only when there is one.
const renderNextCard = (queue) => {
  const next = document.querySelector('#swipe-card-next');
  if (!next) return;
  const index = queue.findIndex((person) => String(person.id) === String(currentPerson?.id));
  const person = index >= 0 ? queue[index + 1] : null;
  next.hidden = !person;
  // The deeper layer (D-082) shows only when a second member waits behind the next one.
  const back = document.querySelector('#swipe-card-back');
  if (back) back.hidden = !(person && queue[index + 2]);
  if (!person) return;
  setCardImage(next.querySelector('#swipe-next-image'), deckCoverSrc(person, safeImageUrl, defaultCoverUrl), '');
  const name = next.querySelector('#swipe-next-name'); if (name) name.textContent = person.name || '';
};
const renderHome = (queue = getExplorePeople()) => {
  const card = document.querySelector('#swipe-card');
  const actions = document.querySelector('.swipe-actions');
  const hint = document.querySelector('.swipe-hint');
  const limitState = document.querySelector('#swipe-limit-state');
  const emptyState = document.querySelector('#home-empty-state');
  if (!currentPerson) document.querySelectorAll('#swipe-card-next, #swipe-card-back').forEach((layer) => layer.setAttribute('hidden', ''));
  if (!currentPerson && deckLoadingNow()) {
    renderWhy(null);
    card?.removeAttribute('hidden');
    setDeckLoading(card, true);
    actions?.setAttribute('hidden', '');
    hint?.setAttribute('hidden', '');
    limitState?.setAttribute('hidden', '');
    emptyState?.setAttribute('hidden', '');
    return;
  }
  setDeckLoading(card, false);
  const hadCard = homeHadCard;
  if (!currentPerson) {
    renderWhy(null);
    card?.setAttribute('hidden', '');
    actions?.setAttribute('hidden', '');
    hint?.setAttribute('hidden', '');
    limitState?.setAttribute('hidden', '');
    // D-179: the day's swipes are used: the finished deck, not "You're caught up".
    if (quotaBlocked(signalQuota) === 'daily') { hint?.removeAttribute('hidden'); emptyState?.setAttribute('hidden', ''); syncDeckRitual(); return; }
    if (emptyState) renderDeckEmpty(emptyState);
    // D-165 (N3): the last card was just swiped away: the reason turns in like the back of that card.
    // The reason often arrives a moment later (deck_status), so "had a card" is kept until the box really shows.
    if (emptyState && !emptyState.closest('[hidden]')) {
      if (hadCard) flipIn(emptyState);
      homeHadCard = false;
    }
    const count = document.querySelector('#queue-count'); if (count) count.textContent = '00 / 00';
    return;
  }
  homeHadCard = true;
  card?.removeAttribute('hidden');
  actions?.removeAttribute('hidden');
  hint?.removeAttribute('hidden');
  emptyState?.setAttribute('hidden', '');
  renderSignalQuota();
  // A new member on the card: drop any drag / park pose left from the previous one (no motion).
  const newCardShown = Boolean(card && card.dataset.personId !== String(currentPerson.id));
  if (card && card.dataset.personId !== String(currentPerson.id)) {
    if (card.dataset.personId !== undefined) deckSwipe?.reset();
    card.dataset.personId = String(currentPerson.id);
  }
  setCardImage(document.querySelector('#swipe-image'), deckCoverSrc(currentPerson, safeImageUrl, defaultCoverUrl), `${currentPerson.name} cover image`);
  renderNextCard(queue);
  if (card) card.style.setProperty('--card-avatar-image', `url("${safeImageUrl(currentPerson.image).replace(/["\\\n]/g, encodeURIComponent)}")`);
  const name = document.querySelector('#swipe-name'); if (name) { name.textContent = currentPerson.name; name.insertAdjacentHTML('beforeend', adminBadge(currentPerson.id)); }
  document.querySelector('#card-more')?.setAttribute('aria-label', `More options for ${currentPerson.name}`);
  const cardLabel = document.querySelector('#swipe-card-label');
  // D-113: the bar says what the member is looking for (their own words, first two), not a guessed label.
  if (cardLabel) cardLabel.textContent = deckCardLabel(currentPerson.lookingFor);
  const role = document.querySelector('#swipe-role');
  if (role) { role.textContent = currentPerson.role; delete role.dataset.workShown; role.dataset.workFor = String(currentPerson.id || ''); paintWork(); }
  renderCardBio(currentPerson);
  // The server's distance band only ("~3 km", a place, a region, "Abroad"): never a City/State, cell or km.
  const location = document.querySelector('#swipe-location');
  if (location) {
    location.textContent = currentPerson.distanceBand || '';
    location.hidden = !currentPerson.distanceBand;
    if (currentPerson.distanceBand) location.setAttribute('aria-label', `Distance: ${currentPerson.distanceBand}`);
    else location.removeAttribute('aria-label');
  }
  const pendingEl = document.querySelector('#swipe-request-pending');
  if (pendingEl) pendingEl.hidden = !requestPendingFor(currentPerson);
  const tags = document.querySelector('#swipe-tags'); if (tags) { renderCardChips(tags, currentPerson); if (newCardShown) shimmerShared(tags); }
  // D-141: a hirer's bar says HIRING; the role strip shows when the role fits what this member is open to.
  if (hiring?.available()) {
    hiring.decorateCard(currentPerson, { label: cardLabel, strip: document.querySelector('#swipe-hiring'), tags });
    // D-184: a member who is open to a role (not hiring) reads OPEN TO · <title> while the hiring lens is on.
    const poolId = String(currentPerson.id || '');
    if (cardLabel && exploreFilters.hiring && hiringPool.kinds.get(poolId) === 'open_to' && !cardLabel.classList.contains('is-hiring')) {
      const title = hiringPool.titles.get(poolId);
      cardLabel.textContent = title ? `Open to · ${title}` : 'Open to opportunities';
    }
    void hiring.ensure(queue.slice(0, 12).map((p) => p.id));
  } else { const strip = document.querySelector('#swipe-hiring'); if (strip) strip.hidden = true; }
  scheduleChipFit();   // D-229: measured once, just before the next paint, not in the middle of this render
  watchCardChips();
  const count = document.querySelector('#queue-count');
  if (count) count.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(queue.length).padStart(2, '0')}`;
  renderWhy(currentPerson);
  maybePlayDeckIntro();
  offerDeckTutorial();
  syncDeckRitual();
};
// D-164: the deck's arrival (deck-intro.js): once per page load, the first time real people are on screen, and again
// when the member switches from Nearby back to Curated. With the "deal" sound when this page may play audio.
function maybePlayDeckIntro() {
  const stack = document.querySelector('#swipe-stack');
  const card = document.querySelector('#swipe-card');
  if (!introAllowed({
    played: deckIntro.played,
    // D-189: with the day's swipes used, the finished deck (D-179) stands in for the card, so there is nothing to deal.
    cardShown: Boolean(currentPerson && card && !card.hidden && !card.classList.contains('is-loading'))
      && quotaBlocked(signalQuota) !== 'daily' && !stack?.classList.contains('is-deck-complete'),
    viewShown: Boolean(stack && !stack.closest('[hidden]')),
    pageVisible: document.visibilityState !== 'hidden',
  })) return;
  deckIntro.played = true;
  const reduced = reducedMotion();
  deckIntro.running = playDeckIntro({
    stack,
    card,
    next: document.querySelector('#swipe-card-next'),
    back: document.querySelector('#swipe-card-back'),
    controls: [document.querySelector('.app-view[data-view="home"] .swipe-actions'), document.querySelector('.app-view[data-view="home"] .swipe-hint')],
    reduced,
    onStart: () => { if (!reduced && chime.unlockIfAllowed()) chime.intro(); },
    onDone: () => { deckIntro.running = null; },
  });
}
// D-115: the card shows the member's bio (member_bio, 0016: only for a member this viewer can see). Cached per id;
// before 0016 the RPC is missing, so the line stays hidden and the deck never asks again this visit.
const cardBioCache = new Map();
let cardBioAvailable = true;
function renderCardBio(person) {
  const el = document.querySelector('#swipe-bio');
  if (!el) return;
  // D-267: the bio sits right under the place, where "Distances appear as your area fills up." used to be. No bio:
  // the line stays, empty (data-empty), so the card keeps its shape and nothing else takes the space.
  const show = (text) => { el.textContent = text || ''; el.hidden = false; el.dataset.empty = text ? 'false' : 'true'; };
  const known = String(person?.bio || '').trim() || cardBioCache.get(String(person?.id));
  if (known !== undefined) { show(known); return; }
  show('');
  if (!cardBioAvailable || !supabase || !isUuid(person?.id)) return;
  const id = String(person.id);
  cardBioCache.set(id, '');
  supabase.rpc('member_bio', { p_member: id }).then(({ data, error }) => {
    if (error) { if (/member_bio|PGRST202|404/i.test(`${error.code} ${error.message}`)) cardBioAvailable = false; cardBioCache.delete(id); return; }
    const text = typeof data === 'string' ? data.trim() : '';
    cardBioCache.set(id, text);
    if (String(currentPerson?.id) === id) show(text);
  }, () => cardBioCache.delete(id));
}
// D-094: the first-run tutorial (left = pass, right = pitch) once a card is really on screen: never over the sign-in
// hand-off, the skeleton or another sheet. deck-tutorial.js decides whether it is due (once a visit until ticked off).
function offerDeckTutorial() {
  window.clearTimeout(deckTutorialTimer);
  deckTutorialTimer = window.setTimeout(() => {
    if (deckIntro.running) { offerDeckTutorial(); return; }
    const card = document.querySelector('#swipe-card');
    if (!currentPerson || !card || card.hidden || card.closest('[hidden]') || document.body.classList.contains('app-auth-pending')) return;
    if (deckRitual?.busy() || deckRitual?.isComplete()) return;   // D-179: not over the finished deck
    if (!['home', 'explore'].includes(document.body.dataset.appView)) return;
    if (overlayIds.some((id) => !document.querySelector(`#${id}`)?.hidden) || document.querySelector('#public-profile-modal') || cardOverflowOpen()) return;
    maybeShowDeckTutorial({ returnFocus: document.activeElement === document.body ? null : document.activeElement });
  }, 700);
}

// Mutual consent (docs/VISION.md, CLAUDE.md): the client never writes `matches`. A like or a pitch sends one signal
// (send_signal); the server creates the match when the other member has already asked, or accepts
// (respond_connection_request). Chat opens only once a match exists.
const isUuid = (value) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(value || ''));

// Other members are read only through the candidate RPCs (0003, 0004): deck_candidates (the deck), get_candidates
// (cards for known ids, at most 50 per call) and search_members. The server hides blocked pairs, incomplete profiles
// and the other test world; the client never selects public_profiles or another member's profiles row.
const CANDIDATE_ID_CAP = 50;
// Another member's card. Location is only the deck's distance band: a City/State on any row is dropped here, so no
// surface (card, info sheet, public profile, chat header, lists) can show it.
// D-113: the deck card's bar: "LOOKING FOR · CO-FOUNDER, MENTOR" (the first two), or the plain club line without any.
// D-240 (founder: "looking for gets hidden if there are multiple options"): up to four, then "+N"; the bar wraps to
// two lines instead of cutting the words off.
const deckCardLabel = (lookingFor) => {
  const all = splitProfileValues(lookingFor);
  const items = all.slice(0, 4);
  const more = all.length > items.length ? ` +${all.length - items.length}` : '';
  return items.length ? `LOOKING FOR · ${items.join(', ').toUpperCase()}${more}` : 'BRIVIA MEMBER';
};
const toMemberPerson = (row) => {
  const { city, state, email, phone, phone_country_code: phoneCountryCode, phone_number: phoneNumber, ...safeRow } = row || {};
  const profile = rowToProfile(safeRow);
  const skills = profile.skills.split(',').map((item) => item.trim()).filter(Boolean);
  const looking = profile.lookingFor.split(',').map((item) => item.trim()).filter(Boolean);
  const tags = [...skills, ...looking];
  const filters = ['all', ...tags.map((item) => item.toLowerCase()), profile.experience?.toLowerCase() || ''];
  return { ...profile, coverUrl: normalizeCoverUrl(profile.coverUrl), ...deckFields(safeRow), city: '', state: '', email: '', phone: '', phoneCountryCode: '', phoneNumber: '', age: '', role: profile.experience || 'Brivia member', distance: '', bio: '', tags, image: profile.photoUrl || '', filters: filters.filter(Boolean) };
};
// Adds cards not already known to the registry (a known card gains a band or chips it lacked); returns their ids.
const mergePeople = (rows) => {
  const added = [];
  (rows || []).forEach((row) => {
    const id = String(row?.id || '');
    if (!id || id === String(memberProfile.id)) return;
    const known = findPersonById(id);
    const person = toMemberPerson(row);
    if (!known) { people.push(person); added.push(id); return; }
    if (person.distanceBand && !known.distanceBand) known.distanceBand = person.distanceBand;
    if (person.shared.length && !known.shared?.length) known.shared = person.shared;
    added.push(id);
  });
  return added;
};
// Puts new ids at the end of the deck queue, in order; skips cards already queued or consumed this session.
const enqueueDeckIds = (ids) => {
  const queued = new Set(deck.ids);
  const fresh = ids.filter((id) => !queued.has(id) && !deck.seen.has(id));
  deck.ids.push(...fresh);
  return fresh.length;
};
const fetchCandidates = async (ids) => {
  const unique = [...new Set((ids || []).map(String).filter((id) => isUuid(id) && id !== String(memberProfile.id)))];
  const rows = [];
  for (let start = 0; start < unique.length; start += CANDIDATE_ID_CAP) {
    const { data, error } = await supabase.rpc('get_candidates', { p_ids: unique.slice(start, start + CANDIDATE_ID_CAP) });
    if (error) return { data: rows, error };
    rows.push(...(data || []));
  }
  return { data: rows, error: null };
};
// The next deck cards (one request in flight at a time). Resolves to { added, error }: how many unseen cards joined.
const loadDeck = () => {
  if (!supabase) return Promise.resolve({ added: 0, error: null });
  if (deck.loading) return deck.loading;
  // D-228: the first page was asked for at sign-in, beside the profile check; later pages are asked for here.
  const request = deck.prefetch || supabase.rpc('deck_candidates', { p_limit: DECK_PAGE_SIZE });
  deck.prefetch = null;
  deck.loading = request.then(({ data, error }) => {
    if (error) return { added: 0, error };
    const added = enqueueDeckIds(mergePeople(data));
    if (added) deck.end = null;
    return { added, error: null };
  }).finally(() => { deck.loading = null; });
  return deck.loading;
};
// A pass is recorded before the next load, so the server hides the card (7 days) and never serves it again.
// Passes still being stored; refillDeck waits for all of them (F9).
const pendingPasses = new Set();
const recordPass = (personId) => {
  if (!supabase || !memberProfile.id || !isUuid(personId)) return Promise.resolve();
  const stored = (async () => {
    const { error, status } = await supabase.from('interaction').insert({ viewer_id: memberProfile.id, target_id: personId, event: 'pass' });
    if (error) console.warn('Pass could not be recorded:', error.message);
    return { error, status };
  })();
  pendingPasses.add(stored);
  stored.finally(() => pendingPasses.delete(stored));
  return stored;
};
// UNDER REVIEW (final fix F2): completed = false while every client-visible step is done means an operator review flag
// is on the member. They see a neutral notice in the app (never why, never who), not onboarding again: each pass
// through step 3 would burn an interest rewrite. Any other incomplete member finishes onboarding as before.
const UNDER_REVIEW_CONTACT = 'hello@thebriviaclub.live';
const showUnderReview = () => {
  if (document.querySelector('[data-under-review]')) return;
  document.body.classList.add('app-auth-pending'); // the app stays hidden behind the notice
  const lead = escapeHtml(UNDER_REVIEW_COPY.slice(0, UNDER_REVIEW_COPY.lastIndexOf(UNDER_REVIEW_CONTACT)));
  const section = document.createElement('section');
  section.className = 'under-review';
  section.dataset.underReview = '';
  section.setAttribute('aria-labelledby', 'under-review-title');
  section.innerHTML = `<div class="under-review-card"><p class="under-review-eyebrow">THE BRIVIA CLUB</p><h1 id="under-review-title" tabindex="-1">Profile under review</h1><p>${lead}<a href="mailto:${UNDER_REVIEW_CONTACT}">${UNDER_REVIEW_CONTACT}</a>.</p><div class="under-review-actions"><button type="button" class="under-review-signout" data-under-review-signout>Sign out</button></div></div>`;
  document.body.append(section);
  section.querySelector('[data-under-review-signout]').addEventListener('click', () => logoutMember());
  section.querySelector('h1').focus();
};
// completed = false: the notice for a member under review, else the completion flow. ownRow is the member's own
// profiles row (read here when the caller does not have it).
const routeIncompleteMember = async (onboarding, ownRow = null) => {
  let row = ownRow;
  if (!row && supabase && memberProfile.id) ({ data: row } = await supabase.from('profiles').select('*').eq('id', memberProfile.id).maybeSingle());
  if (isUnderReview(onboarding, row)) { showUnderReview(); return; }
  window.location.replace('/auth.html?complete-profile=1');
};
// When the queue runs out: load once more; if nothing new comes back, ask deck_status() why (never a count).
// D-241 (founder: "show the profiles of the people who started but didn't finish … we desperately need users"):
// newcomer_cards (0073) brings members with a name, a photo and the 18+ declaration whose setup is not finished. They
// go in among the deck's cards, one after every four ("New to Brivia" on the card). A request to them waits until
// they finish setup; a connection still needs them to accept.
const newcomerLane = { loading: false, lastAt: 0 };
async function liftNewcomerCards() {
  if (!supabase || !memberProfile.id || !deck.ready || newcomerLane.loading) return;
  if (Date.now() - newcomerLane.lastAt < 60000) return;
  newcomerLane.loading = true;
  newcomerLane.lastAt = Date.now();
  try {
    const exclude = [...new Set([...deck.seen, ...deck.ids].map(String))].slice(-500);
    const { data, error } = await supabase.rpc('newcomer_cards', { p_exclude: exclude, p_limit: 6 });
    if (error) { if (!isMissingFunction(error)) console.warn('Newcomer cards could not load:', error.message); return; }
    if (!data?.length) return;
    mergePeople(data);
    const ids = data.map((row) => String(row.id)).filter((id) => findPersonById(id) && !deck.ids.includes(id) && !deck.seen.has(id));
    if (!ids.length) return;
    // The card on screen stays first (it is deck.ids[0]) and counts as one of the four before a newcomer.
    deck.ids = interleaveNewcomers(deck.ids, ids);
    if (deck.end && deckPeople().length) deck.end = null;
    renderExplore();
  } catch (error) {
    console.warn('Newcomer cards could not load:', error?.message || error);
  } finally {
    newcomerLane.loading = false;
  }
}
const refillDeck = async () => {
  if (!deck.ready || deckPeople().length || deck.refilling) return;
  deck.refilling = true;
  renderHome();
  let settled = false;
  try {
    settled = await refillDeckOnce();
  } catch (error) {
    // A refill that throws (e.g. a malformed answer) ends in the retry state, never an endless skeleton.
    console.warn('The deck could not refill:', error?.message || error);
    deck.end = 'error';
    settled = true;
  } finally {
    deck.refilling = false;
  }
  // Not settled: the member is being routed to onboarding or the review notice, so the deck must not load again.
  if (settled) renderExplore();
  if (settled && !deckPeople().length) void liftNewcomerCards();   // D-241: the deck ran dry: newcomers may still be there
};
// One refill. Resolves true when the deck has cards or deck.end says why not.
const refillDeckOnce = async () => {
  await Promise.allSettled([...pendingPasses]);
  const { added, error } = await loadDeck();
  if (error) { console.warn('The deck could not load:', error.message); deck.end = 'error'; }
  else if (!added) {
    const { data: status, error: statusError } = await supabase.rpc('deck_status');
    let cause = statusError ? 'error' : (typeof status === 'string' && status) || 'caught_up';
    // complete_profile is never a dead end (F6): ask onboarding again. Completed after all -> a retryable error;
    // not completed -> straight to onboarding; unreadable -> the "Finish profile" state.
    if (cause === 'complete_profile') {
      const { data: onboarding, error: onboardingError } = await onboardingStatus();
      if (!onboardingError && onboarding?.completed === true) cause = 'error';
      else if (!onboardingError && onboarding?.completed === false) { await routeIncompleteMember(onboarding); return false; }
    }
    deck.end = cause;
  }
  return true;
};
// Name search reaches members anywhere: their cards join the end of the deck (search reaches everyone, VISION).
// The server answers only queries with at least 2 non-space characters (D-038 R4), so shorter ones are not sent.
const MEMBER_SEARCH_MIN_CHARS = 2;
let memberSearchTimer;
let memberSearchSeq = 0;
const scheduleMemberSearch = (query) => {
  window.clearTimeout(memberSearchTimer);
  const term = String(query || '').trim();
  if (!supabase || !deck.ready || term.replace(/\s/g, '').length < MEMBER_SEARCH_MIN_CHARS) return;
  const seq = ++memberSearchSeq;
  memberSearchTimer = window.setTimeout(async () => {
    const { data, error } = await supabase.rpc('search_members', { p_query: term, p_limit: 20 });
    if (seq !== memberSearchSeq) return;
    if (error) { console.warn('Member search failed:', error.message); return; }
    // Members I am already matched with are in chat, not the deck; consumed cards stay out (enqueueDeckIds).
    const matched = new Set([...remoteConnectionIds, ...remoteMatchIds].map(String));
    if (enqueueDeckIds(mergePeople(data).filter((id) => !matched.has(id)))) renderExplore();
  }, 250);
};
const addConnection = (personId) => {
  if (!remoteConnectionIds.some((id) => String(id) === String(personId))) remoteConnectionIds.push(personId);
  if (!remoteMatchIds.some((id) => String(id) === String(personId))) remoteMatchIds.push(personId);
  restoreChatForMe(personId);
};
// Legacy match rows may be stored in either order, so check both orientations.
const hasMatchWith = async (personId) => {
  if (!supabase || !memberProfile.id || !isUuid(personId) || !isUuid(memberProfile.id)) return false;
  const me = memberProfile.id;
  const { data, error } = await supabase.from('matches').select('user1_id,user2_id')
    .or(`and(user1_id.eq.${me},user2_id.eq.${personId}),and(user1_id.eq.${personId},user2_id.eq.${me})`)
    .limit(1);
  if (error) { console.warn('Match status could not load:', error.message); return false; }
  return Boolean(data?.length);
};
// One signal = one send_signal call (D-032). The response is the same for every recipient state ('sent'), except
// 'matched' when a match exists afterwards (the mutual toast; the full match moment, UX_SPEC §D, comes later). Only
// the sender's own caps fail visibly: PT429 / HTTP 429 with 'signal_quota_exhausted' or 'signal_live_cap' (not
// charged); the result then carries quotaText for the toast.
const sendConnectionSignal = async (person, note = null) => {
  if (!supabase || !memberProfile.id || !person?.id) return { matched: false, error: new Error('Connection service is unavailable.') };
  const { data, error, status } = await sendSignal(person.id, note);
  if (error) {
    if (quotaErrorText(error, signalQuota, status)) {
      await refreshSignalQuota();
      return { matched: false, error, quotaText: quotaErrorText(error, signalQuota, status) };
    }
    // A 429 without a known cap message (a gateway limit, say): read the quota again; it may now be at a cap.
    if (isRateLimited(error, status)) {
      await refreshSignalQuota();
      return { matched: false, error, quotaText: quotaBlocked(signalQuota) ? quotaBlockedToast() : null };
    }
    console.warn('Signal could not be sent:', error.message);
    return { matched: false, error };
  }
  if (data) {
    signalQuota = { ...(signalQuota || {}), remaining: data.remaining, resets_at: data.resets_at };
    renderSignalQuota();
  }
  refreshSignalQuota();
  const matched = data?.status === 'matched';
  if (matched) { addConnection(person.id); renderChats(); }
  return { matched, status: data?.status || null };
};
const mutualToast = (person) => `It's mutual. Say hi to ${person?.name || 'your new connection'}.`;
// A failed signal never loses the person: their card goes back to the front (F1).
const signalErrorToast = "Your signal could not be sent. They're back at the front so you can try again.";
// "Signal sent" only for status 'sent', "It's mutual" only for 'matched', the honest cap text for a 429.
const signalResultToast = (person, result) => {
  if (result.error) return result.quotaText || signalErrorToast;
  if (result.matched) return mutualToast(person);
  return result.status === 'sent' ? 'Signal sent' : signalErrorToast;
};
// D-165: a signal's outcome, shown. 'matched' gets the "It's mutual" moment (N1) over the toast; a sent pitch
// flies a small letter from where it left (origin: a DOMRect or element) to the Chat tab (N2), then the usual toast.
// Every new match gets the moment once on this device, however it was made: my signal completed it, I accepted their
// request, or they accepted mine (found by the ~30 s connection sync, or at the next load). The ids already celebrated
// (or already matched the first time this device saw the account) are kept per member, so old matches never replay.
const mutualSeenKey = () => `brivia:mutual-seen:${memberProfile.id || 'anon'}`;
const readMutualSeen = () => {
  try { const raw = window.localStorage.getItem(mutualSeenKey()); return raw === null ? null : new Set(JSON.parse(raw).map(String)); } catch { return null; }
};
const writeMutualSeen = (ids) => {
  try { window.localStorage.setItem(mutualSeenKey(), JSON.stringify([...ids].slice(-500))); } catch { /* in memory only */ }
};
const markMutualSeen = (ids) => { const seen = readMutualSeen() || new Set(); ids.forEach((id) => seen.add(String(id))); writeMutualSeen(seen); };
let mutualShowing = false;
const celebrateMatch = (person, { beforeChat } = {}) => {
  const id = String(person?.id || '');
  const seen = readMutualSeen() || new Set();
  if (!id || seen.has(id) || mutualShowing) { if (id) { seen.add(id); writeMutualSeen(seen); } return false; }
  seen.add(id);
  writeMutualSeen(seen);
  mutualShowing = true;
  const known = findPersonById(id) || person;
  void mutualMoment({
    me: { name: memberProfile.name || 'You', photoUrl: safeImageUrl(memberProfile.photoUrl || memberProfile.photo_url || '') },
    person: { name: known?.name || 'your new connection', photoUrl: safeImageUrl(known?.image || known?.photoUrl || '') },
    shared: known?.shared || [],
    onSound: () => chime.notify(`mutual:${id}`),
  }).then((choice) => {
    mutualShowing = false;
    if (choice !== 'chat') return;
    beforeChat?.();
    const target = findPersonById(id);
    setView('chat');
    if (target) openChat(target);
  });
  return true;
};
// New matches found by a sync (the other member accepted or liked back): the first gets the moment, the rest are only
// marked, so a member back after a while sees one moment, not a queue.
const celebrateNewMatches = async (ids) => {
  const fresh = ids.map(String).filter((id) => !(readMutualSeen() || new Set()).has(id));
  if (!fresh.length || document.visibilityState !== 'visible') return;
  const [first, ...rest] = fresh;
  if (!findPersonById(first)) {
    const { data } = await fetchCandidates([first]);
    if (data?.length) mergePeople(data);
  }
  const person = findPersonById(first);
  if (person) celebrateMatch(person);
  const seen = readMutualSeen() || new Set();
  [first, ...rest].forEach((id) => seen.add(id));
  writeMutualSeen(seen);
};
const announceSignal = (person, result, origin = null) => {
  if (!result?.error && result?.matched) {
    celebrateMatch(person);
    showToast(signalResultToast(person, result));   // the live-region sentence, also under the moment
    return;
  }
  if (!result?.error && result?.status === 'sent' && origin) {
    // Founder, 2026-11-04: the letter goes to Chat (where an accepted pitch opens), never to the notification bell.
    // The target is the Chat tab's icon where it shows (phone tab bar), else the Chat link itself (the desktop header
    // shows text, its icon is hidden). The tab bar can be hidden for a moment while the pitch sheet closes, so the
    // target is looked for over the next ~0.6 s.
    const chatTarget = () => {
      for (const nav of document.querySelectorAll('[data-nav-host] [data-nav="chat"]')) {
        const icon = nav.querySelector('.app-nav-icon');
        if (icon?.getBoundingClientRect().width > 0) return icon;
        if (nav.getBoundingClientRect().width > 0) return nav;
      }
      return null;
    };
    const started = performance.now();
    const fly = () => {
      const to = chatTarget();
      if (to) { void pitchSentFlight({ from: origin, to }); return; }
      if (performance.now() - started < 600) requestAnimationFrame(fly);
    };
    fly();
  }
  showToast(signalResultToast(person, result));
};

const loadConnectionRequests = async () => {
  if (!supabase || !memberProfile.id) return;
  // D-131: 'via' says a request came from Nearby (0029); before 0029 the column is missing, so read without it.
  const requestQuery = (columns) => supabase.from('connection_requests').select(columns)
    .eq('to_id', memberProfile.id).eq('status', 'pending').order('created_at', { ascending: false }).limit(50);
  let { data, error } = await requestQuery('from_id,note,created_at,via');
  if (error) ({ data, error } = await requestQuery('from_id,note,created_at'));
  if (error) { console.warn('Connection requests could not load:', error.message); return; }
  const rows = data || [];
  const unknownIds = [...new Set(rows.map((row) => String(row.from_id)).filter((id) => !findPersonById(id) && isUuid(id)))];
  const extraPeople = new Map();
  if (unknownIds.length) {
    const { data: profileRows, error: profileError } = await fetchCandidates(unknownIds);
    if (profileError) console.warn('Request senders could not load:', profileError.message);
    (profileRows || []).forEach((row) => { const person = toMemberPerson(row); extraPeople.set(String(person.id), person); });
  }
  // D-256: a request that arrived since the last read plays the sax too (the first read of a visit is the baseline).
  const freshRequest = requestKeys !== null && rows.some((row) => !requestKeys.has(`${row.from_id}@${row.created_at}`));
  requestKeys = new Set(rows.map((row) => `${row.from_id}@${row.created_at}`));
  if (freshRequest) chime.notify(`req:${rows.map((row) => `${row.from_id}@${row.created_at}`).join('|')}`);
  pendingRequests = rows.map((row) => ({
    fromId: String(row.from_id),
    note: row.note || '',
    createdAt: row.created_at,
    via: row.via || null,
    role: hiring?.requestRoleTitle(row.from_id) || '',
    person: findPersonById(row.from_id) || extraPeople.get(String(row.from_id)) || null,
  }));
  // One toast per Nearby request, ever on this device (the request itself stays in the panel until answered).
  const announced = readNearbyAnnounced();
  const freshNearby = pendingRequests.filter((r) => r.via === 'nearby' && !announced.has(`req:${r.fromId}@${r.createdAt}`) && !nearbyRequestToasted.has(r.fromId));
  freshNearby.forEach((r) => { nearbyRequestToasted.add(r.fromId); announced.add(`req:${r.fromId}@${r.createdAt}`); });
  if (freshNearby.length) { saveNearbyAnnounced(announced); if (document.visibilityState === 'visible') showToast(NEARBY_COPY.incoming); }
  renderNotifications();
};
// D-141: "Asking about: Frontend Developer" on a request that came through a role (my_role_asks, loaded by hiring).
const renderPendingRequestTags = () => {
  if (!hiring) return;
  pendingRequests.forEach((request) => { request.role = hiring.requestRoleTitle(request.fromId) || ''; });
};
// D-141: the deck lift. Up to one hiring suggestion in every five cards, never the card already on screen.
let hiringLifted = false;
// D-169 / D-184: Global Hiring Discovery. With the Hiring switch on, the deck is everyone hiring or open to roles,
// anywhere (hiring_people, 0054: best fit first, never by distance), paged 30 at a time as the queue runs low. The
// pool remembers each member's kind ('hiring' | 'open_to') and role title for the card's bar. While the switch is on
// it refreshes every minute and when the tab returns: new people join the end of the queue, and anyone who closed
// their role (or is no longer open) leaves it. Nearby is separate and untouched. Before 0054: one page of hirers.
const hiringPool = { kinds: new Map(), titles: new Map(), pending: new Set(), after: null, end: false, loading: null, timer: 0, snapshot: null, added: new Set() };
// D-219: someone the member already sent a request to (hiring_people_v2's request_pending) stays in the hiring deck; a
// Like on them sends nothing and says the request is pending.
const requestPendingFor = (person) => Boolean(person?.id) && exploreFilters.hiring && hiringPool.pending.has(String(person.id));
const REQUEST_PENDING_TEXT = 'Request already pending. They’ll see it in their notifications.';
const addHiringRows = async (rows, { front = false } = {}) => {
  rows.forEach((r) => {
    hiringPool.kinds.set(String(r.id), r.hiring_kind || 'hiring'); hiringPool.titles.set(String(r.id), r.role_title || '');
    if (r.request_pending === true) hiringPool.pending.add(String(r.id)); else hiringPool.pending.delete(String(r.id));
  });
  const ids = rows.map((r) => String(r.id)).filter((id) => id !== String(memberProfile.id || '') && !deck.seen.has(id));
  if (!ids.length) return 0;
  const missing = ids.filter((id) => !findPersonById(id));
  if (missing.length) {
    const { data } = await fetchCandidates(missing);
    const bands = new Map(rows.map((r) => [String(r.id), r.distance_band]));
    mergePeople((data || []).map((row) => ({ ...row, distance_band: bands.get(String(row.id)) || row.distance_band || null })));
  }
  const known = ids.filter((id) => findPersonById(id));
  const fresh = known.filter((id) => !deck.ids.includes(id));
  fresh.forEach((id) => hiringPool.added.add(id));   // D-253: brought in by the lens, taken out again when it is off
  if (front) deck.ids = [...known, ...deck.ids.filter((id) => !known.includes(id))];
  else deck.ids = [...deck.ids, ...fresh];
  await hiring.ensure(known);
  return front ? known.length : fresh.length;
};
async function pullHiringPeople({ restart = false } = {}) {
  if (!hiring?.available() || !exploreFilters.hiring) return;
  if (hiringPool.loading) return hiringPool.loading;
  if (restart) { hiringPool.after = null; hiringPool.end = false; }
  if (hiringPool.end) return;
  hiringPool.loading = (async () => {
    const page = await hiring.findPeople(hiringPool.after);
    if (!page) return;
    hiringPool.end = page.end;
    const last = page.rows.at(-1);
    if (last) hiringPool.after = { score: last.score ?? null, id: last.id };
    await addHiringRows(page.rows, { front: restart });
  })().finally(() => { hiringPool.loading = null; });
  await hiringPool.loading;
  if (exploreFilters.hiring) renderExplore();
}
// Live changes: the first page again. New people go to the end of the queue; when that page is the whole list, queued
// members it no longer has (role closed, no longer open) leave the queue (never the card on screen).
async function refreshHiringPool() {
  if (!exploreFilters.hiring || !hiring?.available() || document.visibilityState === 'hidden' || hiringPool.loading) return;
  const page = await hiring.findPeople(null);
  if (!page || !exploreFilters.hiring) return;
  const added = await addHiringRows(page.rows);
  let removed = 0;
  if (page.end) {
    const still = new Set(page.rows.map((r) => String(r.id)));
    const onScreen = String(currentPerson?.id || '');
    const gone = [...hiringPool.kinds.keys()].filter((id) => !still.has(id) && id !== onScreen);
    gone.forEach((id) => hiringPool.kinds.delete(id));
    const before = deck.ids.length;
    deck.ids = deck.ids.filter((id) => !gone.includes(id));
    removed = before - deck.ids.length;
  }
  if (added || removed) renderExplore();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') void refreshHiringPool(); });
// D-253 (founder: "once I click on hiring, then I am not able to go back to normal"): the lens put the hiring people
// at the front of the deck and left them there when it was switched off, so the deck still looked like Hiring. Off now
// gives the deck back as it was: the people the lens brought in leave, the rest return to their order from before.
const restoreDeckAfterHiring = () => {
  const before = hiringPool.snapshot;
  const added = hiringPool.added;
  hiringPool.snapshot = null;
  hiringPool.added = new Set();
  if (!before) return;
  const now = new Set(deck.ids);
  deck.ids = [...before.filter((id) => now.has(id)), ...deck.ids.filter((id) => !before.includes(id) && !added.has(id))];
};
const setHiringLens = (on) => {
  const was = exploreFilters.hiring;
  exploreFilters.hiring = on;
  window.clearInterval(hiringPool.timer);
  if (on && !was) { hiringPool.snapshot = [...deck.ids]; hiringPool.added = new Set(); }
  if (!on && was) restoreDeckAfterHiring();
  if (on) {
    void hiring?.ensure(deckPeople().map((p) => p.id));
    void pullHiringPeople({ restart: true });
    hiringPool.timer = window.setInterval(() => { void refreshHiringPool(); }, 60000);
  }
  renderExplore();
};
async function liftHiringCards() {
  if (hiringLifted || !hiring?.available() || !deck.ready) return;
  hiringLifted = true;
  const ids = hiring.suggestionIds().filter((id) => !deck.seen.has(id) && id !== String(currentPerson?.id || ''));
  if (!ids.length) return;
  const missing = ids.filter((id) => !findPersonById(id));
  if (missing.length) {
    const { data } = await fetchCandidates(missing);
    const bands = new Map(hiring.state.suggestions.map((s) => [String(s.id), s.distance_band]));
    mergePeople((data || []).map((row) => ({ ...row, distance_band: row.distance_band || bands.get(String(row.id)) || null })));
  }
  const known = ids.filter((id) => findPersonById(id));
  const head = currentPerson ? [String(currentPerson.id)] : [];
  const rest = deck.ids.filter((id) => !head.includes(id));
  deck.ids = [...head, ...interleaveLift(rest, known)];
  void hiring.ensure(known);
  renderExplore();
}
let lastAddedConnections = [];   // the ids the last refreshConnections added (for celebrateNewMatches)
function setCurrentMatches(rows) {
  const me = String(memberProfile.id || '');
  currentMatchIds = new Set((rows || []).map((m) => (String(m.user1_id) === me ? String(m.user2_id) : String(m.user1_id))));
  currentMatchesKnown = true;
  syncChatComposerState();
}
// D-273: in a chat with someone this member is no longer connected with, the composer gives way to a plain line and a
// way to ask again, instead of a send that fails with a short toast ("why am i not able to send the text in this chat").
function syncChatComposerState() {
  const form = document.querySelector('#chat-form');
  if (!form) return;
  const person = selectedChat;
  const gone = Boolean(person && !person.isSelf && currentMatchesKnown && !currentMatchIds.has(String(person.id)));
  let note = document.querySelector('#chat-gone');
  if (gone && !note) {
    form.insertAdjacentHTML('beforebegin', '<div class="chat-gone" id="chat-gone" role="status"><p class="chat-gone-copy"></p><button type="button" class="chat-gone-action" data-chat-gone-request>Send a request</button></div>');
    note = document.querySelector('#chat-gone');
    note.querySelector('[data-chat-gone-request]').addEventListener('click', () => {
      const target = selectedChat && findPersonById(selectedChat.id);
      if (target) openPitch(target); else if (selectedChat) openPublicProfile(selectedChat);
    });
  }
  if (note) {
    note.hidden = !gone;
    if (gone) note.querySelector('.chat-gone-copy').textContent = `You're no longer connected with ${String(person.name || 'this member').split(/\s+/)[0]}, so new messages can't be sent. Your conversation stays here.`;
  }
  form.hidden = gone;
}
const refreshConnections = async () => {
  if (!supabase || !memberProfile.id) return;
  const { data, error } = await supabase.from('matches').select('user1_id,user2_id').or(`user1_id.eq.${memberProfile.id},user2_id.eq.${memberProfile.id}`);
  if (error) { console.warn('Connections could not refresh:', error.message); return; }
  setCurrentMatches(data);
  // Only newly matched people are added, so chats hidden on this device stay hidden.
  const added = (data || []).map((match) => String(match.user1_id) === String(memberProfile.id) ? match.user2_id : match.user1_id)
    .filter((id) => !remoteConnectionIds.some((known) => String(known) === String(id)));
  added.forEach(addConnection);
  lastAddedConnections = added.map(String);
  return added.length > 0;
};
// Answers one request; resolves { ok, connected }. The review sheet (D-108) shows its own outcome, so only a failure
// toasts here (the member took the action).
const respondToRequest = async (fromId, accept) => {
  if (!supabase || respondingRequestIds.has(fromId)) return { ok: false, connected: false };
  respondingRequestIds.add(fromId);
  const { error } = await supabase.rpc('respond_connection_request', { p_from: fromId, p_accept: accept });
  respondingRequestIds.delete(fromId);
  // P0002: the request is no longer open (expired, withdrawn, or answered on another device). Retrying cannot help, so
  // it leaves the list and the sheet moves on.
  if (error?.code === 'P0002') {
    pendingRequests = pendingRequests.filter((item) => item.fromId !== fromId);
    renderNotifications();
    showToast('That request is no longer open.');
    return { ok: true, connected: false };
  }
  if (error) {
    showToast('That request could not be updated. Please try again.');
    return { ok: false, connected: false };
  }
  const request = pendingRequests.find((item) => item.fromId === fromId);
  pendingRequests = pendingRequests.filter((item) => item.fromId !== fromId);
  renderNotifications();
  if (!accept) return { ok: true, connected: false };
  // Accepting a blocked pair silently records a decline (Ruling P12): only a real match opens chat.
  if (!(await hasMatchWith(fromId))) return { ok: true, connected: false };
  // A sender who was not in the deck was loaded only for the request: keep them, so the chat list and Message find them.
  if (request?.person && !findPersonById(fromId)) people.push(request.person);
  addConnection(fromId);
  await refreshConnections();
  renderChats();
  // The moment shows over the review sheet; Say hi closes the sheet and opens the chat.
  celebrateMatch(findPersonById(fromId) || request?.person || { id: fromId }, { beforeChat: () => requestReview?.close() });
  return { ok: true, connected: true };
};
let requestReviewOpen = false;
let requestReview = null;
const openRequestReview = () => {
  if (requestReviewOpen || !pendingRequests.length) return;
  requestReviewOpen = true;
  closeNotificationPanel();
  requestReview = openCollabReview({
    requests: pendingRequests,
    respond: respondToRequest,
    myInterests: (profileInterests.rows || []).map((row) => row.label).filter(Boolean),
    escapeHtml,
    renderAvatar,
    onMessage: (fromId) => {
      const person = findPersonById(fromId);
      if (person) { setView('chat'); openChat(person); }
    },
    onClose: (reason) => {
      requestReviewOpen = false;
      // Message opened a chat: the focus stays there.
      if (reason !== 'message') document.querySelector('#app-notification-button')?.focus({ preventScroll: true });
      loadConnectionRequests();
    },
  });
};

const removedConnectionsStorageKey = () => `brivia-removed-connections:${memberProfile.id || 'anonymous'}`;
const readRemovedConnections = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(removedConnectionsStorageKey()) || '[]');
    return Array.isArray(saved) ? saved.filter((item) => item?.id).slice(0, 80) : [];
  } catch { return []; }
};
const saveRemovedConnections = (records) => {
  try { window.localStorage.setItem(removedConnectionsStorageKey(), JSON.stringify(records.slice(0, 80))); return true; } catch { return false; }
};
const rememberRemovedConnection = (person) => {
  if (!person?.id) return false;
  const records = readRemovedConnections().filter((record) => String(record.id) !== String(person.id));
  records.unshift({ id: String(person.id), name: person.name || 'Brivia member', image: person.image || '', removedAt: new Date().toISOString() });
  return saveRemovedConnections(records);
};
const removeRemoteConnection = async (person) => {
  if (!supabase || !memberProfile.id || !person?.id) return { error: new Error('Connection service is unavailable.') };
  const ownToOther = await supabase.from('matches').delete().eq('user1_id', memberProfile.id).eq('user2_id', person.id);
  const otherToOwn = await supabase.from('matches').delete().eq('user1_id', person.id).eq('user2_id', memberProfile.id);
  return { error: ownToOther.error || otherToOwn.error };
};
const removeConnectionFromState = (person) => {
  currentMatchIds.delete(String(person.id));
  remoteMatchIds = remoteMatchIds.filter((id) => String(id) !== String(person.id));
  remoteConnectionIds = remoteConnectionIds.filter((id) => String(id) !== String(person.id));
  if (selectedChat?.id && String(selectedChat.id) === String(person.id)) closeSelectedChat();
  else renderChats();
};

const openOverlay = (id) => document.querySelector(`#${id}`)?.removeAttribute('hidden');
const closeOverlays = () => {
  const pitchWasOpen = !document.querySelector('#pitch-modal')?.hidden;
  overlayIds.forEach((id) => document.querySelector(`#${id}`)?.setAttribute('hidden', ''));
  // D-124: closing the sheet (×, Cancel, Escape, the backdrop) sends nothing; the card comes back. "Send without a
  // note" is the explicit plain like (D-071). This replaces D-018's "close = plain like".
  if (pitchWasOpen) cancelPendingPitch();
  if (pitchWasOpen && focusEmptyOnSheetClose) focusDeckEmpty();
};

const resolvePublicPerson = (person = {}) => {
  const knownPerson = person.id ? findPersonById(person.id) : null;
  if (knownPerson) return knownPerson;
  if (person.id && String(memberProfile.id) === String(person.id)) {
    const skills = splitProfileValues(memberProfile.skills);
    const lookingFor = splitProfileValues(memberProfile.lookingFor);
    return { ...memberProfile, image: memberProfile.photoUrl || memberProfile.image || '', role: memberProfile.experience || 'Brivia member', tags: [...skills, ...lookingFor], bio: memberProfile.bio || '' };
  }
  const skills = splitProfileValues(person.skills);
  const lookingFor = splitProfileValues(person.lookingFor);
  return { ...person, image: person.image || person.photoUrl || '', role: person.role || person.experience || 'Brivia member', tags: person.tags?.length ? person.tags : [...skills, ...lookingFor], bio: person.bio || '' };
};

// Keeps a wrapping chip list to `maxRows` lines: chips past the last line are hidden behind a final "+N more" chip
// (a button) that shows them all. Measured after layout, so it follows the real width (dialog, phone, font).
const fitChipRows = (list, maxRows = 3) => {
  const items = [...list.querySelectorAll(':scope > li')];
  if (!items.length) return;
  const rowOf = () => { const tops = [...new Set(items.filter((li) => !li.hidden).map((li) => li.offsetTop))].sort((a, b) => a - b); return (li) => tops.indexOf(li.offsetTop); };
  if (rowOf()(items.at(-1)) < maxRows) return;   // already fits
  const more = document.createElement('li');
  more.className = 'public-profile-chip-more';
  more.innerHTML = '<button type="button"></button>';
  list.append(more);
  const button = more.querySelector('button');
  // Hide from the end until the "+N more" chip itself sits within the last allowed line.
  let hidden = 0;
  const render = () => { button.textContent = `+${hidden} more`; button.setAttribute('aria-label', `Show ${hidden} more interests`); };
  for (let k = items.length - 1; k >= 0; k -= 1) {
    render();
    const row = rowOf();
    if (row(more) < maxRows && row(items[k]) < maxRows) break;
    items[k].hidden = true;
    hidden += 1;
  }
  render();
  button.addEventListener('click', () => { items.forEach((li) => { li.hidden = false; }); more.remove(); });
};
const openPublicProfile = (person, options = {}) => {
  const profile = resolvePublicPerson(person);
  document.querySelector('#public-profile-modal')?.remove();
  if (!profile?.id) return;
  if (String(profile.id) === String(memberProfile.id) && !options.forcePublic) {
    setView('profile');
    return;
  }
  const image = profile.image || profile.photoUrl || '';
  const coverUrl = normalizeCoverUrl(profile.coverUrl || profile.cover_url || profile.cover_image_url) || defaultCoverUrl;
  const skills = splitProfileValues(profile.skills);
  const lookingFor = splitProfileValues(profile.lookingFor);
  // Interests and skills, then what they are looking for: each value once (the old dialog listed them twice).
  const interests = skills.length ? skills : (profile.tags || []).filter((tag) => !lookingFor.includes(tag));
  // Location is the deck's distance band when known, and otherwise no line at all (never a City/State).
  const location = profile.distanceBand || '';
  const name = profile.name || 'Brivia member';
  const role = profile.role && profile.role !== 'Brivia member' ? profile.role : '';
  const firstName = name.split(/\s+/)[0];
  // A real bio only: the dialog never invents one (D-092).
  const bio = String(profile.bio || '').trim();
  // D-152: a connection found by search counts as matched even before their thread is in this device's inbox.
  const matched = options.status === 'connected' || remoteConnectionIds.map(String).includes(String(profile.id)) || remoteMatchIds.map(String).includes(String(profile.id));
  const statusAction = !matched && options.status === 'request_received' ? '<button class="public-profile-message" type="button" data-public-profile-review>Review their request</button>'
    : !matched && options.status === 'request_sent' ? '<p class="public-profile-status" role="status">Request sent. You can message once they accept.</p>'
      : !matched && options.status === 'none' ? `<button class="public-profile-message" type="button" data-public-profile-connect>Connect with ${escapeHtml(firstName)}</button><p class="public-profile-status">Chats open once you're both connected.</p>` : '';
  const chips = (values, kind) => `<ul class="public-profile-chips public-profile-chips--${kind}">${values.map((value) => `<li>${escapeHtml(value)}</li>`).join('')}</ul>`;
  const group = (title, values, kind) => (values.length ? `<section class="public-profile-group"><h3>${title}</h3>${chips(values, kind)}</section>` : '');
  const groups = group('Interests &amp; skills', interests, 'interest') + group('Looking for', lookingFor, 'looking');
  const opener = document.activeElement;
  const modal = document.createElement('div');
  modal.id = 'public-profile-modal';
  modal.className = 'public-profile-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', `${profile.name || 'Member'} public profile`);
  modal.innerHTML = `<button class="public-profile-backdrop" type="button" data-public-profile-close aria-label="Close profile" tabindex="-1"></button>`
    + `<section class="public-profile-dialog">`
    + `<button class="public-profile-close" type="button" data-public-profile-close aria-label="Close profile"><span aria-hidden="true">×</span></button>`
    + `<div class="public-profile-cover"></div>`
    + `<header class="public-profile-head"><div class="public-profile-avatar">${avatarImage(image, profile.name) || escapeHtml(initials(profile.name))}</div>`
    + `<div class="public-profile-id"><h2>${escapeHtml(name)}${adminBadge(profile.id)}</h2>`
    + `<p class="public-profile-meta"><span class="public-profile-role" data-work-for="${escapeHtml(String(profile.id || ''))}"${role ? '' : ' hidden'}>${escapeHtml(role)}</span>${location ? `<span class="public-profile-location">${escapeHtml(location)}</span>` : ''}</p></div></header>`
    + `<div class="public-profile-body">${bio ? `<p class="public-profile-bio">${escapeHtml(bio)}</p>` : ''}`
    + (groups || `<p class="public-profile-empty">${escapeHtml(firstName)} hasn't added interests yet.</p>`)
    + `</div>`
    + (matched && options.makePlan ? `<footer class="public-profile-actions"><p class="public-profile-status public-profile-connected" role="status">You're already connected.</p><button class="public-profile-message" type="button" data-public-profile-message>Text ${escapeHtml(firstName)} · Make a plan</button></footer>`
      : matched ? `<footer class="public-profile-actions"><button class="public-profile-message" type="button" data-public-profile-message>Message ${escapeHtml(firstName)}</button></footer>`
      : statusAction ? `<footer class="public-profile-actions">${statusAction}</footer>` : '')
    + `</section>`;
  document.body.append(modal);
  const safeCover = safeImageUrl(coverUrl) || safeImageUrl(defaultCoverUrl);
  modal.querySelector('.public-profile-cover').style.backgroundImage = `url("${safeCover.replace(/["\\\n]/g, encodeURIComponent)}")`;
  const close = () => { modal.remove(); if (opener?.isConnected) opener.focus?.(); };
  modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-public-profile-close]')) { close(); return; }
    if (event.target.closest('[data-public-profile-message]')) {
      modal.remove();
      if (options.onMessage) { options.onMessage(); return; }
      restoreConversation(profile.id);
      setView('chat');
      openChat(findPersonById(profile.id) || profile);
      return;
    }
    if (event.target.closest('[data-public-profile-review]')) { modal.remove(); openRequestReview(); return; }
    if (event.target.closest('[data-public-profile-connect]')) { modal.remove(); openPitch(findPersonById(profile.id) || profile); }
  });
  modal.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { close(); return; }
    if (event.key !== 'Tab') return;
    // Focus stays inside the dialog while it is open.
    const stops = [...modal.querySelectorAll('.public-profile-dialog button')];
    if (!stops.length) return;
    const first = stops[0]; const last = stops[stops.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  modal.tabIndex = -1;
  // Focus moves in at once, so Escape and Tab work from the first keystroke; again after this task, in case the click that
  // opened the dialog hands focus back to its button.
  const focusClose = () => { if (modal.isConnected && !modal.contains(document.activeElement)) modal.querySelector('.public-profile-close')?.focus(); };
  focusClose();
  window.setTimeout(focusClose, 0);
  // D-141: a hirer's banner first (roles, Ask about this role); a hirer sees a seeker's "Open to roles".
  if (hiring?.available()) void hiring.decorateProfile(modal, findPersonById(profile.id) || profile);
  // Founder (2026-11-03): interests take at most three lines; the rest wait behind "+N more".
  const interestList = modal.querySelector('.public-profile-chips--interest');
  if (interestList) requestAnimationFrame(() => fitChipRows(interestList, 3));
  // D-104: cards carry no bio; ask for it (member_bio answers only for a member this viewer can see).
  if (!bio && supabase && profile.id && String(profile.id) !== String(memberProfile.id)) {
    supabase.rpc('member_bio', { p_member: profile.id }).then(({ data, error }) => {
      const text = !error && typeof data === 'string' ? data.trim() : '';
      if (!text || !modal.isConnected || modal.querySelector('.public-profile-bio')) return;
      const p = document.createElement('p');
      p.className = 'public-profile-bio';
      p.textContent = text;
      modal.querySelector('.public-profile-body')?.prepend(p);
    }, () => {});
  }
};

// Notes typed into a pitch whose send failed, kept in memory (never storage) until the member tries again.
const unsentNotes = new Map();
// Claims the pending like exactly once; every later caller gets null, so one like = one insert.
const claimPendingPitch = () => {
  const pending = pendingPitch;
  if (!pending || pending.resolved) return null;
  pending.resolved = true;
  pendingPitch = null;
  return pending;
};
// Close, Escape, backdrop or moving on: send the like's request without a note.
// The pitched card stayed on screen while the sheet was open; it leaves to the right now that the like is sent
// (a failure brings it back to the front, as before).
const dismissPendingPitch = () => {
  const pending = claimPendingPitch();
  if (!pending) return;
  pitchPerson = null;
  const origin = document.querySelector('#swipe-card')?.getBoundingClientRect() || null;
  sendConnectionSignal(pending.person).then((result) => {
    if (result.error) requeuePerson(pending.person);
    announceSignal(pending.person, result, origin);
  });
  advanceCard(pending.person, 'pitch');
};
// D-124: Cancel. Nothing is sent; the pitched card springs back to the centre and stays the current card.
const cancelPendingPitch = () => {
  const pending = claimPendingPitch();
  if (!pending) return;
  pitchPerson = null;
  deckSwipe?.settle();
};
const renderPitchCount = () => {
  const input = document.querySelector('#pitch-message');
  const out = document.querySelector('#pitch-count');
  if (!input || !out) return;
  const c = composerCount(input.value.length);
  out.textContent = c.text;
  out.classList.toggle('is-near', c.nearLimit);
};
let pitchSuggestions = [];
// D-225: the swipe limit, said in the pitch sheet itself (the writing parts step aside; "Got it" closes, sending nothing).
const showPitchLimit = (copy) => {
  const panel = document.querySelector('#pitch-modal .pitch-panel');
  const box = document.querySelector('#pitch-limit');
  if (!copy || !panel || !box) return false;
  box.querySelector('.composer-limit-title').textContent = copy.title;
  box.querySelector('.composer-limit-body').textContent = copy.body;
  panel.classList.add('is-limit');
  box.hidden = false;
  window.setTimeout(() => box.querySelector('.composer-limit-ok')?.focus(), 80);
  return true;
};
const clearPitchLimit = () => {
  document.querySelector('#pitch-modal .pitch-panel')?.classList.remove('is-limit');
  document.querySelector('#pitch-limit')?.setAttribute('hidden', '');
};
const openPitch = (person) => {
  dismissPendingPitch();
  clearPitchLimit();
  pendingPitch = { person, resolved: false };
  pitchOpenedAt = performance.now();
  pitchPerson = person;
  const pitchName = document.querySelector('#pitch-name'); if (pitchName) pitchName.textContent = person.name || 'them';
  pitchSuggestions = openerSuggestions({ name: person.name, shared: person.shared || [] });
  // D-154: one opener, already in the box; "Another idea" swaps it.
  const another = document.querySelector('#pitch-another');
  if (another) { another.hidden = pitchSuggestions.length < 2; if (!another.querySelector('svg')) another.insertAdjacentHTML('afterbegin', ANOTHER_IDEA_ICON); }
  // A note from a failed send comes back when the member tries again.
  const savedNote = unsentNotes.get(String(person.id));
  unsentNotes.delete(String(person.id));
  const pitchMessage = document.querySelector('#pitch-message'); if (pitchMessage) pitchMessage.value = savedNote || pitchSuggestions[0] || pitchLine(person);
  renderPitchCount();
  openOverlay('pitch-modal');
  // D-225: already at a cap this app knows about: the sheet opens on the limit (closing it sends nothing).
  if (showPitchLimit(swipeLimitCopy(signalQuota))) {
    if (savedNote) unsentNotes.set(String(person.id), savedNote);
    // D-240: the limit message is not a pending request: nothing can be sent, so nothing waits to be resolved (a
    // leftover pending pitch could later go out as a plain request from a swipe). The card springs back at once.
    pendingPitch = null;
    pitchPerson = null;
    deckSwipe?.settle();
    return;
  }
  window.setTimeout(() => pitchMessage?.focus(), 80);
};

// Per-card requeue generations: a card advance scheduled before its card was put back must not consume it (F5).
const requeueGeneration = new Map();
// A failed signal (any error, F1) puts its card back at the front of the queue.
const requeuePerson = (person) => {
  if (!person?.id) return;
  const id = String(person.id);
  requeueGeneration.set(id, (requeueGeneration.get(id) || 0) + 1);
  if (!findPersonById(id)) people.push(person);
  deck.seen.delete(id);
  deck.ids = [id, ...deck.ids.filter((item) => item !== id)];
  deck.end = null;
  currentPerson = findPersonById(id);
  renderExplore();
  deckSwipe?.settle();
};
const quotaBlockedToast = () => quotaErrorText({ code: 'PT429', message: quotaBlocked(signalQuota) === 'live' ? 'signal_live_cap' : 'signal_quota_exhausted' }, signalQuota);
// A swiped card leaves the queue for this session (passed or liked): the deck never wraps around.
const consumeCard = (person) => {
  const id = String(person.id);
  deck.ids = deck.ids.filter((item) => item !== id);
  deck.seen.add(id);
};
// From the start of a swipe until the next card renders, further swipes are ignored (a double tap, Pass then Like).
let deckAdvancing = false;
let capCheckInFlight = false;

// The card leaves in the swipe direction (deck-swipe.js), then the next member takes its place. A card put back at the
// front meanwhile (a failed signal, F5) is not consumed.
const advanceCard = (person, direction, { vx = 0, duration, silent = false } = {}) => {
  if (!person?.id) return;
  const id = String(person.id);
  const generation = requeueGeneration.get(id) || 0;
  deckAdvancing = true;
  const onCard = currentPerson && String(currentPerson.id) === id;
  const flight = onCard && deckSwipe ? deckSwipe.flyOut(direction, { vx, duration: vx ? undefined : (duration || SWIPE.buttonFly), silent }) : Promise.resolve();
  flight.then(async () => {
    deckAdvancing = false;
    if ((requeueGeneration.get(id) || 0) !== generation) { renderExplore(); deckSwipe?.settle(); return; }
    consumeCard(person);
    if (currentPerson && String(currentPerson.id) === id) currentPerson = null;
    renderExplore();
    if (onCard && currentPerson) deckSwipe?.enter();
    // Every pass is stored before the next deck_candidates call (refillDeck waits for them).
    if (!deckPeople().length) await refillDeck();
  });
};

// type: 'pass' | 'like'. Returns false when nothing happened (the dragged card springs back).
const swipe = (type, { vx = 0 } = {}) => {
  // D-240: on the finished deck (the day's swipes used, D-179) a tap reads the quota again first: when the server says
  // swipes are back, the finished deck clears and this swipe goes through once the new deck is dealt (it used to be
  // ignored until a reload or the reset timer).
  if (deckRitual?.isComplete() && !capCheckInFlight && quotaBlocked(signalQuota) === 'daily') {
    capCheckInFlight = true;
    refreshSignalQuota().finally(() => {
      capCheckInFlight = false;
      if (quotaBlocked(signalQuota) === 'daily') return;
      const attempt = (tries = 0) => { if (swipe(type) || tries >= 80) return; window.setTimeout(() => attempt(tries + 1), 100); };
      attempt();
    });
    return false;
  }
  if (!currentPerson || deckAdvancing || capCheckInFlight || deckRitual?.busy() || deckRitual?.isComplete()) return false;
  // A Like while the pitch sheet is opening or open is ignored: a repeated click/keypress must not resolve
  // the pending like as a plain like and drop the note (Task 3b).
  if (type === 'like' && pendingPitch && pitchSheetVisible()) return false;
  // Moving on with the sheet open resolves it as a plain like (D-018): the pitched card leaves to the right and no
  // pass is recorded for it.
  if (pendingPitch) {
    document.querySelector('#pitch-modal')?.setAttribute('hidden', '');
    dismissPendingPitch();
    return true;
  }
  // At a cached cap, read the quota again first: the cap may have cleared (F4). Still capped: a Like sends nothing,
  // opens no pitch and keeps the card (D-026). D-156: a Pass uses one of the daily swipes too, so at the daily cap it
  // is held the same way (the live cap of unanswered signals still lets a Pass through).
  const blocks = (kind) => (kind === 'like' ? Boolean(quotaBlocked(signalQuota)) : quotaBlocked(signalQuota) === 'daily');
  if (blocks(type)) {
    capCheckInFlight = true;
    refreshSignalQuota().finally(() => {
      capCheckInFlight = false;
      if (blocks(type)) {
        renderSignalQuota();
        // D-225: a request at the cap opens the sheet on the limit, clearly on screen; a pass keeps its toast.
        if (type === 'like' && currentPerson) openPitch(currentPerson);
        else showToast(type === 'like' ? quotaBlockedToast() : quotaErrorText({ code: 'PT429', message: 'swipe_quota_exhausted' }, signalQuota));
        return;
      }
      // D-240: the cap cleared, so the finished deck is being swept away and the new deck dealt; swipes are held while
      // that plays. The member's Like (or Pass) waits for it (up to 8 s: the deal runs about 3.6 s) instead of being dropped.
      const attempt = (tries = 0) => { if (swipe(type) || tries >= 80) return; window.setTimeout(() => attempt(tries + 1), 100); };
      attempt();
    });
    return false;
  }
  const person = currentPerson;
  // D-219: a request is already waiting with them: nothing is sent, the card springs back, and the toast says why.
  if (type === 'like' && requestPendingFor(person)) { showToast(REQUEST_PENDING_TEXT); return false; }
  // A pitch keeps its card on screen (parked right) until the sheet resolves: sent -> it leaves; a failed send ->
  // it springs back. The request is sent when the sheet resolves (submit with a note, or dismiss without one).
  if (type === 'like') {
    deckSwipe?.park();
    openPitch(person);
    return true;
  }
  // The card starts leaving first (D-179: so a pass that uses the last free swipe lets it fly out before the deck
  // reshuffles), then the count goes down at once; the server is the judge (a refused pass puts the card back).
  advanceCard(person, 'pass', { vx });
  if (Number.isFinite(Number(signalQuota?.remaining))) {
    signalQuota = { ...signalQuota, remaining: Math.max(Number(signalQuota.remaining) - 1, 0) };
    renderSignalQuota();
  }
  recordPass(person.id).then((result) => {
    if (!result?.error) {
      if (Number(signalQuota?.remaining) <= 0) void refreshSignalQuota(); // learn the reset time for the notice
      return;
    }
    const text = quotaErrorText(result.error, signalQuota, result.status);
    if (!text) return;
    requeuePerson(person);
    void refreshSignalQuota();
    showToast(text);
  });
  return true;
};

// D-141: on a member who is hiring the report dialog offers "Fake job or recruitment scam" first; it pauses their roles.
const hiringReport = (person) => {
  const hirer = Boolean(hiring?.hiringOf(person.id));
  return {
    extraReasons: hirer ? [['fake_job', 'Fake job or recruitment scam']] : [],
    send: (reason, note) => (reason === 'fake_job' ? hiring.reportFakeJob(person.id, note) : reportMember(person.id, reason, note)),
  };
};
// Report or block from the card (R4). The server already blocked the member (report) or the block flow just did, so the
// card leaves like a Pass visually but sends no pass interaction.
const dismissCardLikePass = (person) => {
  if (deckAdvancing) return;
  advanceCard(person, 'pass', { silent: true });   // not a swipe: no sound
};
bindCardOverflow(async (action, trigger) => {
  const person = currentPerson;
  if (!person || deckAdvancing || pitchSheetVisible()) return;
  if (action === 'report') {
    const reported = await openReportDialog({ name: person.name, trigger, ...hiringReport(person) });
    if (!reported) return;
    hideReportedMember(person);
    showToast(reportSuccessCopy(person.name));
    dismissCardLikePass(person);
    return;
  }
  if (!window.confirm(`Block ${person.name}? You won't see them in your deck again.`)) return;
  if (!await blockMember(person)) return;
  showToast(`${person.name} is blocked.`);
  dismissCardLikePass(person);
});


const uniqueFilterValues = (values) => {
  const unique = new Map();
  values.map((value) => String(value || '').trim()).filter(Boolean).forEach((value) => {
    const key = normalizedValue(value);
    if (key && !unique.has(key)) unique.set(key, value);
  });
  return [...unique.values()].sort((a, b) => a.localeCompare(b));
};
// Filter suggestions come from member cards only; there is no place filter (cards carry no City/State, UX_SPEC §B).
const getFilterValues = () => ({
  names: uniqueFilterValues(people.map((person) => person.name)),
  skills: uniqueFilterValues(people.flatMap((person) => splitProfileValues(person.skills))),
  lookingFor: uniqueFilterValues(people.flatMap((person) => splitProfileValues(person.lookingFor))),
});
const profileEditSkillOptions = [
  'Python', 'SQL', 'Data Structures & Algorithms', 'Git', 'GitHub', 'REST APIs', 'JavaScript', 'React', 'Linux', 'AWS',
  'Generative AI', 'Prompt Engineering', 'LLMs', 'RAG', 'AI Agents', 'AI Automation', 'n8n', 'Docker', 'Data Analysis',
  'Power BI', 'Tableau', 'Excel', 'Problem Solving', 'Critical Thinking', 'English Communication', 'Public Speaking',
  'Presentation Skills', 'Professional Email Writing', 'Resume Building', 'Interview Skills', 'LinkedIn Networking',
  'Personal Branding', 'Project Management', 'Business Communication', 'Sales', 'Negotiation', 'Time Management',
  'Personal Finance', 'Budgeting', 'Digital Security', 'Password Management', 'Photography', 'Cooking', 'Adaptability', 'Other',
];
const profileEditLookingOptions = [
  'Hackathon Buddy', 'SIH Buddy', 'Travelling Buddy', 'Study Partner', 'Project Partner', 'Coding Partner', 'Startup Partner',
  'Co-founder', 'Teammate', 'Mentor', 'Mentee', 'Freelancer', 'Intern', 'Research Partner', 'Open Source Contributor',
  'Developer', 'Designer', 'AI Enthusiast', 'ML Enthusiast', 'Entrepreneur', 'Photographer', 'Content Creator', 'Video Editor',
  'UI/UX Designer', 'Data Analyst', 'Business Analyst', 'Marketer', 'Public Speaker', 'Writer', 'Volunteer', 'Event Participant',
  'Networking Contact', 'Career Mentor', 'Job Referral', 'Internship Referral', 'Job Opportunities', 'Hiring', 'Can Give Referrals',
  'Accountability Partner', 'Language Exchange Partner',
  'Travel Companion', 'Trekking Partner', 'Sports Partner', 'Gaming Partner', 'Photography Partner', 'Event Companion',
  'Conference Companion', 'Workshop Partner', 'Competition Teammate', 'Roommate', 'Local Guide', 'Community Member', 'Collaborator', 'Other',
];
const profileEditDatalist = (kind) => {
  const dbValues = getFilterValues()[kind === 'skills' ? 'skills' : 'lookingFor'];
  const standardValues = kind === 'skills' ? profileEditSkillOptions : profileEditLookingOptions;
  return [...new Map([...standardValues, ...dbValues].map((value) => [normalizedValue(value), value])).values()]
    .sort((a, b) => a.localeCompare(b))
    .map((value) => `<option value="${escapeHtml(value)}"></option>`)
    .join('');
};
// D-062: the skills and looking-for boxes suggest the whole catalog (discovery-catalog.js) plus the live taxonomy's
// non-sensitive labels, read once when the drawer first opens; names still come from member cards only.
let filterTaxonomy = [];
let filterTaxonomyRequested = false;
const loadFilterTaxonomy = async () => {
  if (filterTaxonomyRequested) return;
  filterTaxonomyRequested = true;
  try {
    const { data, error } = await fetchInterestNodes();
    if (error) { filterTaxonomyRequested = false; return; }
    filterTaxonomy = taxonomyLabels(data);
    renderFilterOptions();
  } catch { filterTaxonomyRequested = false; }
};
// D-229: the merged, sorted lists are rebuilt only when what goes into them changes (a new card, the taxonomy loading).
const catalogCache = { skillsKey: null, skills: [], lookingKey: null, lookingFor: [] };
const filterCatalog = () => {
  const { names, skills, lookingFor } = getFilterValues();
  const skillsKey = `${filterTaxonomy.length}\u0001${skills.join('\u0001')}`;
  if (catalogCache.skillsKey !== skillsKey) {
    catalogCache.skillsKey = skillsKey;
    catalogCache.skills = catalogValues({ members: skills, standard: INTEREST_CATALOG, taxonomy: filterTaxonomy });
  }
  const lookingKey = lookingFor.join('\u0001');
  if (catalogCache.lookingKey !== lookingKey) {
    catalogCache.lookingKey = lookingKey;
    catalogCache.lookingFor = catalogValues({ members: lookingFor, standard: LOOKING_FOR_CATALOG });
  }
  return { names, skills: catalogCache.skills, lookingFor: catalogCache.lookingFor };
};
const renderSuggestionList = (container, values, query, kind, selected = new Set(), showAll = false) => {
  if (!container) return;
  const normalizedQuery = normalizedValue(query);
  if (!normalizedQuery && !showAll) {
    container.innerHTML = '';
    container.classList.remove('is-open');
    return;
  }
  // A typed query shows the best 12; a focused empty box lists everything (the list scrolls).
  const matches = matchOptions(values, query, selected, normalizedQuery ? 12 : Infinity);
  container.classList.toggle('is-open', matches.length > 0);
  container.innerHTML = matches.length
    ? matches.map((value) => `<button class="discovery-filter-suggestion" type="button" role="option" data-filter-kind="${kind}" data-filter-value="${escapeHtml(value)}">${escapeHtml(value)}</button>`).join('')
    : `<p class="discovery-filter-empty">${kind === 'name' ? 'No member by that name in your deck yet.' : 'No match. Try a shorter word.'}</p>`;
};
// The Skills & interests / Looking for dropdowns (D-092; they replace the quick-pick capsules): open while the member
// is in the field or its list, popular picks on top when nothing is typed; picking keeps the list open for another.
let openFilterDropdown = null; // 'skills' | 'looking-for' | null
const FILTER_INPUTS = { skills: '#filter-skills-input', 'looking-for': '#filter-looking-for-input' };
const renderFilterDropdown = (container, values, query, kind, selected, popular = []) => {
  if (!container) return;
  const input = document.querySelector(FILTER_INPUTS[kind]);
  // Only inside the open drawer: a closed drawer never builds (or keeps) a list.
  if (document.querySelector('#discovery-filter-drawer')?.hidden) openFilterDropdown = null;
  const open = openFilterDropdown === kind;
  input?.setAttribute('aria-expanded', String(open));
  container.closest('.discovery-filter-combo')?.classList.toggle('is-open', open);
  if (!open) { container.innerHTML = ''; container.classList.remove('is-open'); return; }
  const lists = dropdownOptions(values, query, selected, popular);
  const option = (value) => `<button class="discovery-filter-suggestion" type="button" role="option" aria-selected="false" tabindex="-1" data-filter-kind="${kind}" data-filter-value="${escapeHtml(value)}">${escapeHtml(value)}</button>`;
  const group = (label, items) => (items.length ? `<div class="discovery-filter-option-group" role="group" aria-label="${label}"><p class="discovery-filter-option-label" aria-hidden="true">${label}</p>${items.map(option).join('')}</div>` : '');
  const body = lists.popular.length ? group('Popular', lists.popular) + group('All', lists.rest) : lists.rest.map(option).join('');
  container.classList.add('is-open');
  container.innerHTML = body || '<p class="discovery-filter-empty">No match. Try a shorter word.</p>';
};
const renderSelectedFilters = (container, values, selected, kind) => {
  if (!container) return;
  const selectedLabels = values.filter((value) => selected.has(normalizedValue(value)));
  container.innerHTML = selectedLabels.map((value) => `<button class="discovery-filter-selected-chip" type="button" data-remove-filter="${kind}" data-filter-value="${escapeHtml(value)}"><span>${escapeHtml(value)}</span><b aria-hidden="true">×</b><span class="sr-only">Remove ${escapeHtml(value)}</span></button>`).join('');
};
const renderFilterOptions = () => {
  syncHiringControls();
  syncLocationControls();
  // D-229: the drawer's options are drawn when it opens (openDiscoveryFilters), never while it is closed: rebuilding
  // ~1,100 interest options on every Explore render was the slowest part of a tab switch.
  if (document.querySelector('#discovery-filter-drawer')?.hidden) return;
  const search = document.querySelector('#drawer-filter-search');
  const skillsInput = document.querySelector('#filter-skills-input');
  const lookingInput = document.querySelector('#filter-looking-for-input');
  if (!search || !skillsInput || !lookingInput) return;
  const { names, skills, lookingFor } = filterCatalog();
  if (document.activeElement !== search && search.value !== exploreFilters.query) search.value = exploreFilters.query;
  if (document.activeElement !== skillsInput && skillsInput.value !== filterDrafts.skills) skillsInput.value = filterDrafts.skills;
  if (document.activeElement !== lookingInput && lookingInput.value !== filterDrafts.lookingFor) lookingInput.value = filterDrafts.lookingFor;
  renderSuggestionList(document.querySelector('#filter-name-suggestions'), names, exploreFilters.query, 'name', new Set(), false);
  renderSelectedFilters(document.querySelector('#filter-skills-selected'), skills, exploreFilters.skills, 'skills');
  renderFilterDropdown(document.querySelector('#filter-skills-suggestions'), skills, filterDrafts.skills, 'skills', exploreFilters.skills, POPULAR_INTERESTS);
  renderSelectedFilters(document.querySelector('#filter-looking-for-selected'), lookingFor, exploreFilters.lookingFor, 'looking-for');
  renderFilterDropdown(document.querySelector('#filter-looking-for-suggestions'), lookingFor, filterDrafts.lookingFor, 'looking-for', exploreFilters.lookingFor);
};
// D-238: the Hiring switch, the lens and the "Global hiring discovery" line are drawn on every Explore render, drawer
// open or not. (D-229 skipped all of renderFilterOptions while the drawer was closed, and these lived inside it, so a tap
// on the Hiring switch turned the lens on but the switch never showed it; a second tap turned it off again.)
const syncHiringControls = () => {
  // D-141: the Hiring lens, only once hiring is live for this member.
  const lens = document.querySelector('#filter-hiring-group');
  if (lens) {
    lens.hidden = !hiring?.available();
    const input = lens.querySelector('#filter-hiring');
    if (input) input.checked = exploreFilters.hiring;
    const line = lens.querySelector('#filter-hiring-label');
    if (line && hiring?.available()) line.textContent = hiring.lensLabel();
  }
  // D-162/D-166: the one-tap Hiring switch beside the filter button mirrors the same lens.
  const toggle = document.querySelector('#hiring-toggle');
  if (toggle) {
    toggle.hidden = !hiring?.available();
    toggle.setAttribute('aria-checked', String(Boolean(exploreFilters.hiring)));
    if (hiring?.available()) toggle.title = hiring.lensLabel();
  }
  // D-184: while the switch is on, a quiet label says the deck is global, not local.
  const tools = document.querySelector('.app-view[data-view="home"] .home-tools');
  let globalLabel = document.querySelector('#hiring-global-label');
  if (!globalLabel && tools) {
    globalLabel = document.createElement('p');
    globalLabel.id = 'hiring-global-label';
    globalLabel.className = 'hiring-global-label';
    globalLabel.setAttribute('role', 'status');
    globalLabel.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z"/></svg><span>Global hiring discovery</span>';
    tools.after(globalLabel);
  }
  if (globalLabel) globalLabel.hidden = !(exploreFilters.hiring && hiring?.available());
};
const updateDiscoveryFilterResult = (count) => {
  const result = document.querySelector('#discovery-filter-result');
  if (!result) return;
  const activeCount = exploreFilters.skills.size + exploreFilters.lookingFor.size + (exploreFilters.query ? 1 : 0) + (exploreFilters.hiring ? 1 : 0) + (filterDrafts.skills ? 1 : 0) + (filterDrafts.lookingFor ? 1 : 0) + (locationActive() ? 1 : 0);
  result.textContent = activeCount ? (count + ' ' + (count === 1 ? 'person' : 'people') + ' match') : 'All people';
  const resetButton = document.querySelector('#clear-discovery-filters');
  if (resetButton) {
    resetButton.textContent = 'RESET FILTERS';
    resetButton.disabled = !activeCount;
    resetButton.removeAttribute('aria-label'); // the visible words are its name (WCAG 2.5.3)
  }
};
// D-239: the search lane. Location settings (anything but the default) or interest filters that find no one in the
// deck turn it on; it pages discover_people (20 at a time, nearest first within the filters) into its own queue.
const updateWideLane = () => {
  widePool.fallback = !exploreFilters.hiring && !locationActive() && interestFilterOn() && deck.ready
    && !deckPeople().some(matchesPickedInterests);
  if (wideLaneOn() && widePool.key !== wideKey()) void pullWidePeople({ restart: true });
};
async function pullWidePeople({ restart = false } = {}) {
  if (!supabase || !memberProfile.id || !wideLaneOn()) return;
  const key = wideKey();
  if (restart || widePool.key !== key) { widePool.key = key; widePool.ids = []; widePool.end = false; widePool.loading = null; }
  if (widePool.loading) return widePool.loading;
  if (widePool.end) return;
  const where = locationActive() ? locationParams(locationPrefs) : { p_radius_km: null, p_place_id: null };
  const run = (async () => {
    const { data, error } = await supabase.rpc('discover_people', {
      p_skills: [...exploreFilters.skills], p_looking_for: [...exploreFilters.lookingFor], ...where,
      p_exclude: widePool.ids.slice(-300), p_limit: 20,
    });
    if (widePool.key !== key) return;
    if (error) { widePool.end = true; return; }
    const rows = data || [];
    if (rows.length < 20) widePool.end = true;
    const byId = new Map(rows.map((r) => [String(r.id), r]));
    const missing = [...byId.keys()].filter((id) => !findPersonById(id));
    if (missing.length) {
      const { data: cards } = await fetchCandidates(missing);
      mergePeople((cards || []).map((c) => ({ ...c, distance_band: byId.get(String(c.id))?.distance_band || null, shared_interests: byId.get(String(c.id))?.shared_interests || [] })));
    }
    if (widePool.key !== key) return;
    widePool.ids.push(...[...byId.keys()].filter((id) => findPersonById(id) && !widePool.ids.includes(id)));
  })();
  widePool.loading = run;
  try { await run; } finally { if (widePool.loading === run) widePool.loading = null; }
  if (widePool.key === key) renderExplore();
}
// The quiet line under the Connect tools: where the lane is searching, or why it searches everywhere.
const syncWideLabel = () => {
  const tools = document.querySelector('.app-view[data-view="home"] .home-tools');
  let label = document.querySelector('#wide-search-label');
  if (!label && tools) {
    label = document.createElement('p');
    label.id = 'wide-search-label';
    label.className = 'hiring-global-label wide-search-label';
    label.setAttribute('role', 'status');
    label.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg><span></span>';
    (document.querySelector('#hiring-global-label') || tools).after(label);
  }
  if (!label) return;
  const on = wideLaneOn();
  label.hidden = !on;
  if (!on) return;
  const picked = [...exploreFilters.skills, ...exploreFilters.lookingFor].map((v) => widePool.labels.get(v) || v);
  label.querySelector('span').textContent = widePool.fallback ? fallbackSummary(picked) : locationSummary(locationPrefs, areaInputValue(memberPlaceLabel).split(',')[0]);
};
const renderExplore = () => {
  updateWideLane();
  syncWideLabel();
  const queue = syncExploreQueue();
  renderFilterOptions();
  updateDiscoveryFilterResult(queue.length);
  renderHome(queue);
  // D-184: Global Hiring Discovery pages on as the queue runs low.
  if (exploreFilters.hiring && queue.length < 5 && !hiringPool.end && !hiringPool.loading) void pullHiringPeople();
  if (wideLaneOn() && widePool.key === wideKey() && queue.length < 5 && !widePool.end && !widePool.loading) void pullWidePeople();
  // The queue ran out (not just filtered away): load once more, then deck_status() decides the empty state.
  if (!queue.length && deck.ready && !deckPeople().length && !deck.end && !deck.loading) refillDeck();
};

const ensureInboxControls = () => {
  const chatView = document.querySelector('[data-view="chat"]');
  const layout = chatView?.querySelector('.chat-layout');
  if (!chatView || !layout || chatView.querySelector('#inbox-toolbar')) return;
  const heading = chatView.querySelector('.view-heading h1');
  const headingCopy = chatView.querySelector('.view-heading>p:last-child');
  if (heading) heading.textContent = 'Messages';
  if (headingCopy) headingCopy.textContent = 'Keep every introduction in one place.';
  const toolbar = document.createElement('div');
  toolbar.className = 'inbox-toolbar';
  toolbar.id = 'inbox-toolbar';
  toolbar.innerHTML = '<label class="inbox-search"><span>⌕</span><input id="chat-search" type="search" placeholder="Search conversations..." autocomplete="off" /></label><div class="inbox-tabs" role="tablist" aria-label="Inbox filters"><button class="inbox-tab is-active" type="button" data-chat-filter="all">ALL</button><button class="inbox-tab" type="button" data-chat-filter="unread">UNREAD</button></div>';
  const list = layout.querySelector('#chat-list');
  if (list) list.prepend(toolbar);
  else layout.before(toolbar);
  toolbar.querySelector('#chat-search')?.addEventListener('input', (event) => { chatSearchQuery = event.target.value; schedulePeopleSearch(); renderChats(); });
  toolbar.querySelectorAll('[data-chat-filter]').forEach((button) => button.addEventListener('click', () => { activeChatFilter = button.dataset.chatFilter; toolbar.querySelectorAll('[data-chat-filter]').forEach((item) => item.classList.toggle('is-active', item === button)); renderChats(); }));
};

const ensureChatWallpaper = () => {
  const chatWindow = document.querySelector('#chat-window');
  if (!chatWindow || chatWindow.querySelector('.chat-wallpaper-layer')) return;
  const wallpaper = document.createElement('div');
  wallpaper.className = 'chat-wallpaper-layer';
  wallpaper.setAttribute('aria-hidden', 'true');
  chatWindow.prepend(wallpaper);
};

const formatChatTime = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};
// D-152: the inbox row says when, not only a clock time: today 08:15 PM, Yesterday, Tue, 28 Oct.
const formatInboxTime = (value) => {
  const date = new Date(value || '');
  if (!value || Number.isNaN(date.getTime())) return '';
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  if (date.getTime() >= startOfToday) return formatChatTime(value);
  if (date.getTime() >= startOfToday - 86400000) return 'Yesterday';
  if (date.getTime() >= startOfToday - 6 * 86400000) return date.toLocaleDateString('en-GB', { weekday: 'short' });
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(date.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }) });
};

// D-152: search people on the server a moment after typing stops; a newer query always wins over an older answer.
const runPeopleSearch = async (query) => {
  const seq = ++chatPeopleSeq;
  if (chatPeopleMissing || !supabase) {
    chatPeople = { query, status: 'done', rows: localPeople(people, remoteConnectionIds, query) };
    renderChats();
    return;
  }
  const { data, error } = await chatPeopleSearch(query);
  if (seq !== chatPeopleSeq) return;
  if (error && isMissingFunction(error)) { chatPeopleMissing = true; runPeopleSearch(query); return; }
  chatPeople = error ? { query, status: 'error', rows: [] } : { query, status: 'done', rows: data || [] };
  renderChats();
};
function schedulePeopleSearch() {
  window.clearTimeout(chatPeopleTimer);
  const query = cleanQuery(chatSearchQuery);
  if (!query) { chatPeopleSeq += 1; chatPeople = { query: '', status: 'idle', rows: [] }; return; }
  if (query === chatPeople.query && chatPeople.status !== 'error') return;
  chatPeople = { query, status: 'loading', rows: chatPeople.query && query.startsWith(chatPeople.query) ? chatPeople.rows : [] };
  chatPeopleTimer = window.setTimeout(() => runPeopleSearch(query), 180);
}
const clearChatSearch = () => {
  chatSearchQuery = '';
  const input = document.querySelector('#chat-search');
  if (input) input.value = '';
  schedulePeopleSearch();
};
// A person from the search (row from chat_people_search) as a card the rest of the app knows; loads the full card
// (cover, interests) when this device does not have it yet.
const personFromSearch = async (row) => {
  const id = String(row.id);
  let person = findPersonById(id);
  if (!person && supabase) {
    const { data } = await fetchCandidates([id]);
    if (data?.length) { mergePeople(data); person = findPersonById(id); }
  }
  if (!person) {
    person = { id, name: row.name, image: row.photoUrl, photoUrl: row.photoUrl, role: row.title || 'Brivia member', tags: [], skills: '', lookingFor: '', shared: [] };
    people.push(person);
  }
  return person;
};
// Message: a connection's conversation opens at once (an existing one, never a second); the thread comes back even
// if it was removed from this device's inbox.
const messagePerson = async (row) => {
  const person = await personFromSearch(row);
  if (!remoteConnectionIds.some((id) => String(id) === String(person.id))) remoteConnectionIds.push(person.id);
  restoreConversation(person.id);
  clearChatSearch();
  setView('chat');
  openChat(person);
};
// D-224: message yourself. The thread opens at once; it is never added to connections or the deck.
const messageSelf = () => {
  if (!memberProfile.id) return;
  const self = selfChatPerson(memberProfile);
  restoreChatForMe(self.id);
  clearChatSearch();
  setView('chat');
  openChat(self);
};
const selfRowMarkup = () => {
  const self = selfChatPerson(memberProfile);
  return `<div class="chat-person-row is-self" data-person-id="${escapeHtml(self.id)}">`
    + `<button type="button" class="chat-person-open" data-self-open aria-label="View your profile">`
    + `${renderAvatar({ name: self.avatarName, image: self.image })}<span class="chat-row-copy"><strong>${escapeHtml(self.name)}</strong>`
    + `<span>${escapeHtml(SELF_STATUS)}</span></span></button>`
    + '<button type="button" class="chat-person-message" data-self-message aria-label="Message yourself">Message</button></div>';
};
const openSearchProfile = async (row) => {
  const person = await personFromSearch(row);
  openPublicProfile(person, { status: row.status, onMessage: () => messagePerson(row) });
};
const personRowMarkup = (p) => {
  const status = PERSON_STATUS[p.status];
  const work = workLine({ title: p.title, company: p.company });
  const sub = work || p.bio || (p.status === 'connected' ? 'Connected' : '');
  const chip = p.status === 'connected' ? '' : `<span class="chat-person-status is-${p.status.replace('_', '-')}">${escapeHtml(status.label)}</span>`;
  const quick = p.status === 'connected'
    ? `<button type="button" class="chat-person-message" data-person-message="${escapeHtml(p.id)}" aria-label="Message ${escapeHtml(p.name)}">Message</button>` : '';
  return `<div class="chat-person-row" data-person-id="${escapeHtml(p.id)}">`
    + `<button type="button" class="chat-person-open" data-person-open="${escapeHtml(p.id)}" aria-label="View ${escapeHtml(p.name)}'s profile">`
    + `${renderAvatar({ name: p.name, image: p.photoUrl })}<span class="chat-row-copy"><strong>${escapeHtml(p.name)}</strong>`
    + `${sub ? `<span>${escapeHtml(sub)}</span>` : ''}${work && p.bio ? `<small>${escapeHtml(p.bio)}</small>` : ''}</span>${chip}</button>${quick}</div>`;
};
const renderChats = () => {
  ensureInboxControls();
  ensureChatMoreMenu();
  const hiddenChatIds = readHiddenChatIds();
  // Newest contact first (founder, 2026-10-28): the conversation with the latest message, either way, is on top.
  // D-224: the member's own thread ("Message yourself") is listed once it has a message, or while it is open.
  const ownId = String(memberProfile.id || '');
  const selfConversation = ownId && !hiddenChatIds.has(ownId) && ((chatMessages[ownId] || []).length || isSelfId(selectedChat?.id, ownId))
    ? selfChatPerson(memberProfile) : null;
  const conversations = sortByLastContact([
    ...people.filter((person) => remoteMatchIds.includes(person.id) && !isSelfId(person.id, ownId) && !hiddenChatIds.has(String(person.id))),
    ...(selfConversation ? [selfConversation] : []),
  ], (id) => chatMessages[id]);
  const query = chatSearchQuery.trim().toLowerCase();
  const matches = conversations.filter((person) => {
    const last = chatMessages[person.id]?.at(-1);
    const unread = chatUnreadCount(person.id) > 0;
    const haystack = `${person.name} ${person.city} ${person.state || ''} ${person.role} ${person.experience || ''} ${person.skills || ''} ${person.lookingFor || ''} ${last?.text || ''} ${last?.attachment?.name || ''}`.toLowerCase();
    const found = !query || haystack.includes(query) || matchesQuery({ name: person.name, text: haystack }, query) || (person.isSelf && selfMatchesQuery(memberProfile, query));
    return found && (activeChatFilter !== 'unread' || unread);
  });
  const list = document.querySelector('#chat-list');
  const inboxToolbar = list?.querySelector('#inbox-toolbar');
  const referenceRows = '';
  // Until sign-in has loaded the inbox and the cards of the people in it, the list is a skeleton (Phase C Task 6).
  const inboxLoading = !deck.ready;
  if (inboxLoading) list?.setAttribute('aria-busy', 'true');
  else list?.removeAttribute('aria-busy');
  const conversationRow = (person) => {
    const last = chatMessages[person.id]?.at(-1);
    const unreadMessages = chatUnreadCount(person.id);
    const unread = unreadMessages > 0;
    const lastPreview = previewForUnsent(last) || (last?.attachment?.kind === 'resume' ? 'Resume (PDF)' : last?.attachment ? `📎 ${last.attachment.name || 'Attachment'}` : sharedLinkIn(last?.text) ? (sharedLinkIn(last.text).rest || (sharedLinkIn(last.text).kind === 'event' ? 'Shared an event' : 'Shared a post')) : parsePlaceBody(last?.text) ? `📍 ${parsePlaceBody(last.text).name}` : (last?.text || (person.isSelf ? SELF_STATUS : 'Start a conversation')));
    return `<div class="chat-row${unread ? ' is-unread' : ''}${person.isSelf ? ' is-self' : ''}${selectedChat?.id === person.id ? ' is-selected' : ''}"><button class="chat-row-open" type="button" data-chat-id="${escapeHtml(person.id)}"><span class="member-profile-trigger" data-public-profile-id="${escapeHtml(person.id)}" role="button" tabindex="0" aria-label="${person.isSelf ? 'Open your profile' : `Open ${escapeHtml(person.name)} profile`}">${renderAvatar({ ...person, name: person.avatarName || person.name })}${presenceDot(!person.isSelf && isActiveNow(person.id))}</span><span class="chat-row-copy"><strong data-public-profile-id="${escapeHtml(person.id)}">${escapeHtml(person.name)}${person.isSelf ? '' : adminBadge(person.id)}${isActiveNow(person.id) ? '<span class="sr-only">, active now</span>' : ''}</strong><span>${escapeHtml(lastPreview)}</span></span><span class="chat-row-meta"><time>${escapeHtml(formatInboxTime(last?.createdAt))}</time>${unread ? `<b aria-label="${unreadMessages} unread">${unreadMessages > 99 ? '99+' : unreadMessages}</b>` : ''}</span></button><button class="chat-delete" type="button" data-delete-chat-id="${escapeHtml(person.id)}" aria-label="Delete chat with ${escapeHtml(person.name)}" title="Delete chat"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 6h11M8 3.5h4M6.5 6l.6 10h5.8l-.6-10M8.5 8.5v5M11.5 8.5v5"/></svg></button></div>`;
  };
  // D-152: while searching, conversations with messages first, then people (connections even without a message, then
  // members with a request either way, then anyone else), from the server. The empty state only when both are empty.
  const searching = Boolean(cleanQuery(chatSearchQuery)) && !inboxLoading;
  let searchPeople = [];
  let searchMarkup = '';
  if (searching) {
    const withMessages = matches.filter((person) => (chatMessages[person.id] || []).length);
    const knownConnections = matches.filter((person) => !(chatMessages[person.id] || []).length)
      .map((person) => ({ member_id: person.id, name: person.name, photo_url: person.image || '', status: 'connected', has_conversation: false }));
    searchPeople = peopleResults([...chatPeople.rows, ...knownConnections], withMessages.map((person) => person.id))
      .filter((p) => !isSelfId(p.id, ownId));
    // D-224: the member finds themselves (own name, or "you", "me", "myself", "self") first among People, unless their
    // own thread is already listed under Conversations.
    const selfRow = selfMatchesQuery(memberProfile, chatSearchQuery) && !withMessages.some((person) => person.isSelf) ? selfRowMarkup() : '';
    const loadingPeople = chatPeople.status === 'loading' && !searchPeople.length && !selfRow;
    const section = (title, count, body) => `<section class="chat-search-section" aria-label="${title}"><h3 class="chat-search-title">${title}${count ? ` <span>${count}</span>` : ''}</h3>${body}</section>`;
    const convoSection = withMessages.length ? section('Conversations', withMessages.length, withMessages.map(conversationRow).join('')) : '';
    const peopleBody = loadingPeople ? `<div class="chat-search-loading" aria-busy="true">${skeletonMarkup('list', 2)}</div>`
      : searchPeople.length || selfRow ? selfRow + searchPeople.map(personRowMarkup).join('')
        : chatPeople.status === 'error' ? '<div class="chat-search-error"><span>Search is unavailable right now.</span><button type="button" data-chat-search-retry>Try again</button></div>' : '';
    const peopleSection = peopleBody ? section('People', searchPeople.length + (selfRow ? 1 : 0), peopleBody) : '';
    const nothing = !withMessages.length && !searchPeople.length && !selfRow && chatPeople.status === 'done';
    searchMarkup = `<div class="chat-search-results" aria-live="polite">${convoSection}${peopleSection}${nothing ? `<div class="inbox-empty"><strong>No one found for “${escapeHtml(cleanQuery(chatSearchQuery))}”</strong><span>Try a first name, a surname or a company. Search finds your connections and other members.</span></div>` : ''}</div>`;
  }
  const head = searching
    ? '<div class="inbox-panel-head"><div><strong>SEARCH</strong><span>People and conversations</span></div></div>'
    : `<div class="inbox-panel-head"><div><strong>YOUR THREADS</strong><span>Private conversations</span></div>${inboxLoading ? '' : `<b>${conversations.length}</b>`}</div>`;
  const inboxMarkup = `${head}${referenceRows}${inboxLoading ? skeletonMarkup('list', 4) : searching ? searchMarkup : matches.length ? matches.map(conversationRow).join('') : '<div class="inbox-empty"><strong>No conversations yet</strong><span>Chats open once a connection is mutual. Search above for someone you know, or send a signal from Connect.</span><button type="button" class="inbox-empty-action" data-nav="explore">CONNECT WITH PEOPLE ↗</button></div>'}`;
  const inboxScroll = list?.querySelector('.chat-inbox-scroll');
  // D-267: the rows' handlers read the latest lists from here, so a redraw can be skipped when nothing on screen changed.
  chatListState = { matches, conversations, searchPeople };
  const inboxUnchanged = Boolean(inboxScroll) && inboxScroll.__renderKey === inboxMarkup && inboxScroll.__renderFirst?.parentNode === inboxScroll;
  if (inboxUnchanged) {
    // Same rows as on screen: no rebuild, no re-layout, and the handlers already bound stay (no second set).
  } else if (list && inboxScroll) {
    inboxScroll.innerHTML = inboxMarkup;
  } else if (list) {
    list.innerHTML = `<div class="chat-inbox-scroll">${inboxMarkup}</div>`;
    if (inboxToolbar) list.prepend(inboxToolbar);
  }
  bindInboxWheel(list);
  // D-154: rows of the most recent conversations show "typing…" (never while searching).
  lastRowTypingIds = cleanQuery(chatSearchQuery) ? [] : conversations.map((person) => person.id);
  scheduleRowTyping();
  document.querySelector('#chat-count').textContent = `${String(conversations.length).padStart(2, '0')} CONVERSATIONS`;
  setChatBadges(document, unreadMessageTotal(conversations));
  if (inboxUnchanged) return;
  const drawn = list?.querySelector('.chat-inbox-scroll');
  if (drawn) { drawn.__renderKey = inboxMarkup; drawn.__renderFirst = drawn.firstChild; }
  list?.querySelectorAll('[data-chat-id]').forEach((button) => button.addEventListener('click', (event) => {
    const profileTrigger = event.target.closest('[data-public-profile-id]');
    const person = chatListState.matches.find((item) => item.id === button.dataset.chatId);
    if (profileTrigger && person) {
      event.preventDefault();
      event.stopPropagation();
      if (person.isSelf) setView('profile'); else openPublicProfile(person);
      return;
    }
    openChat(person);
  }));
  list?.querySelectorAll('[data-delete-chat-id]').forEach((button) => button.addEventListener('click', () => {
    const person = chatListState.conversations.find((item) => item.id === button.dataset.deleteChatId);
    if (!person || !window.confirm(`Remove your chat with ${person.name} from your inbox on this device? Saved messages and the other person's chat will remain unchanged.`)) return;
    const hiddenIds = readHiddenChatIds();
    hiddenIds.add(String(person.id));
    if (!saveHiddenChatIds(hiddenIds)) { showToast('Could not remove this chat. Please try again.'); return; }
    if (selectedChat?.id === person.id) {
      leaveTyping();
      selectedChat = null;
      document.querySelector('#chat-window')?.setAttribute('hidden', '');
      document.querySelector('#chat-list')?.removeAttribute('hidden');
    }
    renderChats();
    showToast('Chat removed from your inbox on this device.');
  }));
  // D-152: people results.
  const rowFor = (id) => chatListState.searchPeople.find((p) => p.id === id);
  list?.querySelectorAll('[data-person-open]').forEach((button) => button.addEventListener('click', () => {
    const row = rowFor(button.dataset.personOpen);
    if (row) openSearchProfile(row);
  }));
  list?.querySelectorAll('[data-person-message]').forEach((button) => button.addEventListener('click', () => {
    const row = rowFor(button.dataset.personMessage);
    if (row) messagePerson(row);
  }));
  list?.querySelector('[data-chat-search-retry]')?.addEventListener('click', () => { chatPeople = { query: '', status: 'idle', rows: [] }; schedulePeopleSearch(); renderChats(); });
  // D-224: the self row.
  list?.querySelector('[data-self-message]')?.addEventListener('click', messageSelf);
  list?.querySelector('[data-self-open]')?.addEventListener('click', () => { clearChatSearch(); setView('profile'); });
};

const loadChatMessages = async (person) => {
  if (!supabase || !memberProfile.id || !person?.id) return;
  // Fetch the member's complete inbox first, then narrow it locally. This is
  // more reliable than the compound PostgREST OR/AND filter for older rows.
  const fullColumns = 'id,sender_id,recipient_id,body,created_at,message_type,attachment_url,attachment_path,attachment_name,attachment_mime,attachment_size';
  // D-258: only this conversation, its newest 300 (it read every message of the member on each sync, the heaviest
  // request in the 2026-11-14 outage). Both ids in both columns; the pair is still checked below.
  const pair = [...new Set([String(memberProfile.id), String(person.id)])];
  const THREAD_LIMIT = 300;
  const narrow = (q) => q.in('sender_id', pair).in('recipient_id', pair).order('created_at', { ascending: false }).limit(THREAD_LIMIT);
  const select = () => narrow(supabase.from('brivia_messages').select(fullColumns + (receiptColumns ? RECEIPT_COLUMNS : '') + (editColumns ? EDIT_COLUMNS : '') + (replyColumns ? REPLY_COLUMNS : '')));
  let { data, error } = await select();
  if (error && replyColumns && isReplyColumnError(error)) {
    replyColumns = false;
    ({ data, error } = await select());
  }
  if (error && editColumns && isEditColumnError(error)) {
    editColumns = false;
    ({ data, error } = await select());
  }
  if (error && receiptColumns && isReceiptColumnError(error)) {
    receiptColumns = false;
    ({ data, error } = await narrow(supabase.from('brivia_messages').select(fullColumns + (editColumns ? EDIT_COLUMNS : ''))));
  }
  if (error) {
    ({ data, error } = await narrow(supabase.from('brivia_messages').select('id,sender_id,recipient_id,body,created_at')));
  }
  if (!error) {
    const memberId = String(memberProfile.id);
    const personId = String(person.id);
    const nextMessages = (data || []).filter((message) => {
      const senderId = String(message.sender_id);
      const recipientId = String(message.recipient_id);
      return (senderId === memberId && recipientId === personId) || (senderId === personId && recipientId === memberId);
    }).sort((a, b) => new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime()).map((message) => ({
      id: message.id,
      createdAt: message.created_at,
      from: String(message.sender_id) === memberId ? 'me' : 'them',
      text: message.body ?? message.text ?? message.message ?? message.content ?? '',
      attachment: message.unsent_at ? null : attachmentFromRow(message),
      deliveredAt: message.delivered_at || '',
      readAt: message.read_at || '',
      editedAt: message.edited_at || '',
      unsentAt: message.unsent_at || '',
      replyTo: message.reply_to_id || '',
    }));
    const previousMessages = chatMessages[person.id] || [];
    // D-157: a message deleted for me (on any device) is no longer returned: drop it, unless it is newer than this
    // read (a realtime insert that arrived meanwhile).
    const newestServer = Math.max(0, ...nextMessages.map((m) => new Date(m.createdAt || 0).getTime()));
    // D-258: a full page means older messages exist beyond it: those already held stay (they were not deleted).
    const oldestServer = (data || []).length >= THREAD_LIMIT ? Math.min(...nextMessages.map((m) => new Date(m.createdAt || 0).getTime())) : -Infinity;
    const returned = new Set(nextMessages.map((m) => String(m.id)));
    const keptPrevious = previousMessages.filter((m) => { const t = new Date(m.createdAt || 0).getTime(); return returned.has(String(m.id)) || t > newestServer || t < oldestServer; });
    const messagesById = new Map(keptPrevious.map((message) => [String(message.id), message]));
    nextMessages.forEach((message) => {
      const previous = messagesById.get(String(message.id));
      messagesById.set(String(message.id), {
        ...previous,
        ...message,
        text: message.unsentAt ? '' : (editColumns ? message.text : (message.text || previous?.text || '')),
        createdAt: message.createdAt || previous?.createdAt || '',
        attachment: message.unsentAt ? null : (message.attachment || previous?.attachment || null),
        deliveredAt: message.deliveredAt || previous?.deliveredAt || '',
        readAt: message.readAt || previous?.readAt || '',
      });
    });
    const mergedMessages = [...messagesById.values()].sort((a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime());
    const messagesChanged = previousMessages.length !== mergedMessages.length || mergedMessages.some((message, index) => {
      const previous = previousMessages[index];
      return !previous || previous.id !== message.id || previous.text !== message.text || previous.createdAt !== message.createdAt || previous.attachment?.url !== message.attachment?.url || previous.attachment?.path !== message.attachment?.path
        || (previous.deliveredAt || '') !== message.deliveredAt || (previous.readAt || '') !== message.readAt
        || (previous.editedAt || '') !== (message.editedAt || '') || (previous.unsentAt || '') !== (message.unsentAt || '')
        || (previous.replyTo || '') !== (message.replyTo || '');
    });
    chatMessages[person.id] = mergedMessages;
    if (selectedChat?.id === person.id) markChatRead(person.id);
    if (messagesChanged) { renderMessages(); renderChats(); }
    void loadMessageReactions(person.id, { force: messagesChanged });
  } else console.warn('Messages could not load:', error.message);
};

const appendRemoteMessage = (message) => {
  if (!message?.id || !memberProfile.id) return;
  const memberId = String(memberProfile.id);
  const senderId = String(message.sender_id);
  const recipientId = String(message.recipient_id);
  if (senderId !== memberId && recipientId !== memberId) return;
  const otherId = senderId === memberId ? message.recipient_id : message.sender_id;
  if (readBlockedUserIds().has(String(otherId))) return;
  const messages = (chatMessages[otherId] ||= []);
  if (messages.some((item) => String(item.id) === String(message.id))) return;
  restoreChatForMe(otherId);
  const isIncoming = senderId !== memberId;
  if (isIncoming) {
    const added = addMessageNotification(message);
    // D-256 (founder: "the web notifications for the whole app must be like saxophone sound only"): a new message plays
    // the Brivia sax (the same cue as every other notification), unless its chat is the one open on screen.
    const viewing = String(selectedChat?.id || '') === String(otherId) && document.body.dataset.appView === 'chat' && document.visibilityState === 'visible';
    if (added && !viewing) chime.notify(`msg:${message.id}`);
    if (selectedChat?.id === otherId) markNotificationsReadForPerson(otherId);
    renderNotifications();
  }
  messages.push({
    id: message.id,
    createdAt: message.created_at,
    from: senderId === memberId ? 'me' : 'them',
    text: message.body ?? message.text ?? message.message ?? message.content ?? '',
    attachment: attachmentFromRow(message),
    deliveredAt: message.delivered_at || '',
    readAt: message.read_at || '',
    editedAt: message.edited_at || '',
    unsentAt: message.unsent_at || '',
    replyTo: message.reply_to_id || '',
  });
  if (isIncoming) sendDeliveredReceipt();
  messages.sort((a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime());
  if (selectedChat?.id === otherId) markChatRead(otherId);
  renderChats();
  if (selectedChat?.id === otherId) renderMessages();
};

// D-150 receipts on my messages, and D-157 edits and unsends by either of us (one UPDATE stream per side).
const applyRemoteUpdate = (row) => {
  if (!row?.id || !memberProfile.id) return;
  const me = String(memberProfile.id);
  const mine = String(row.sender_id) === me;
  if (!mine && String(row.recipient_id) !== me) return;
  const otherKey = String(mine ? row.recipient_id : row.sender_id);
  const otherId = Object.keys(chatMessages).find((id) => String(id) === otherKey);
  if (!otherId) return;
  let next = mine ? applyReceipt(chatMessages[otherId], row) : chatMessages[otherId];
  if ('unsent_at' in row || 'edited_at' in row) next = applyMessageUpdate(next, row);
  if (next === chatMessages[otherId]) return;
  chatMessages[otherId] = next;
  if (editingMessage && row.unsent_at && String(editingMessage.id) === String(row.id)) cancelMessageEdit();
  renderChats();
  if (String(selectedChat?.id) === String(otherId)) renderMessages();
};

const subscribeToMessages = () => {
  if (!supabase || !memberProfile.id) return;
  supabase
    .channel(`brivia-messages-${memberProfile.id}`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'brivia_messages' }, ({ new: message }) => appendRemoteMessage(message))
    // D-150: the other member's app marked my message delivered or read.
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'brivia_messages', filter: `sender_id=eq.${memberProfile.id}` }, ({ new: row }) => applyRemoteUpdate(row))
    // D-157: their edits and unsends of messages to me.
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'brivia_messages', filter: `recipient_id=eq.${memberProfile.id}` }, ({ new: row }) => applyRemoteUpdate(row))
    .subscribe((status) => {
      messagesLive = status === 'SUBSCRIBED';   // D-257: while Realtime delivers messages, the fallback sync slows down
      if (status === 'CHANNEL_ERROR') console.warn('Realtime messages channel could not connect.');
    });
};

// Active status (D-110, 0018): one dot on a connection's avatar in the chat list, nothing else (founder, 2026-10-29).
// Connections only; the member can turn it off (Settings), which hides it both ways.
const startPresence = () => {
  if (presence || !supabase || !memberProfile.id) return;
  presence = createPresence({
    touch: touchPresence,
    fetch: connectionPresence,
    ids: () => remoteConnectionIds.map(String),
    onChange: () => { renderChats(); paintChatStatus(); },
  });
  presence.start().catch((error) => console.warn('Active status could not start:', error.message));
};

// Crossing paths (D-119, 0021): off by default; when on, the loop sends a coarse position every 5 minutes while the tab
// is visible and lists alerts. A new alert gets a toast unless it is quiet hours (22:00-07:00) or the tab is hidden.
const onNearbyAlerts = (alerts) => {
  nearbyAlerts = alerts;
  const seen = readNearbySeen();
  const fresh = alerts.filter((alert) => !seen.has(alert.key) && !nearbyToasted.has(alert.key));
  fresh.forEach((alert) => nearbyToasted.add(alert.key));
  if (fresh.length && !isQuietHour() && document.visibilityState === 'visible') {
    showToast(alertToast(findPersonById(fresh[0].otherId)?.name));
  }
  renderNotifications();
};
const ensureCrossingPaths = () => {
  if (!crossingPaths) {
    crossingPaths = createCrossingPaths({
      pulse: nearbyPulse,
      fetchAlerts: myNearbyAlerts,
      clear: nearbyClear,
      onAlerts: onNearbyAlerts,
      onStatus: (status) => {
        nearbyStatus = status;
        document.dispatchEvent(new CustomEvent('brivia:nearby-status'));
        nearbyPage?.onLocation();
      },
      onPulse: () => { nearbyPage?.onLocation(); sendPendingPush(); memberNotes.load(); },
    });
  }
  return crossingPaths;
};
const startCrossingPaths = async () => {
  if (!supabase || !memberProfile.id) return;
  const { data, error } = await myNearbySetting();
  if (error) {   // before 0021: the setting stays hidden, and Nearby says it opens soon
    nearbyEnabled = false;
    if (isMissingFunction(error)) nearbyStatus = 'unavailable-server';
    nearbyPage?.onLocation();
    return;
  }
  nearbyEnabled = data === true;
  nearbyPage?.onLocation();
  loadNearbyMatches();
  if (!nearbyMatchesTimer) nearbyMatchesTimer = window.setInterval(() => { if (document.visibilityState === 'visible') loadNearbyMatches(); }, 60000);
  if (data === true) ensureCrossingPaths().start().catch((err) => console.warn('Crossing paths could not start:', err.message));
};

// D-257 (database out of memory, 2026-11-14): the fallback sync ran every 5 s in every open tab, hidden or not. Now
// it checks every 5 s, but only queries as often as it needs to: every 5 s while Realtime is down, every 15 s while
// Realtime is delivering messages, every 30 s in a hidden tab. Requests and matches: every 30 s, 60 s when hidden.
const MESSAGE_SYNC_GAP = { fallback: 5000, live: 15000, hidden: 30000 };
const CONNECTION_SYNC_GAP = { visible: 30000, hidden: 60000 };
let messagesLive = false;
const startMessageSync = () => {
  if (messageSyncTimer) window.clearInterval(messageSyncTimer);
  let lastMessageSync = 0;
  let lastConnectionSync = 0;
  const sync = (force = false) => {
    const now = Date.now();
    const visible = document.visibilityState === 'visible';
    const messageGap = !visible ? MESSAGE_SYNC_GAP.hidden : messagesLive ? MESSAGE_SYNC_GAP.live : MESSAGE_SYNC_GAP.fallback;
    if (force || now - lastMessageSync >= messageGap - 500) {
      lastMessageSync = now;
      if (selectedChat) { loadChatMessages(selectedChat); paintChatStatus(); }
      syncIncomingNotificationsFromServer().catch((error) => console.warn('Notification sync could not complete:', error.message));
    }
    if (++connectionSyncTick % 2 === 0 && visible) pullChatSeen();
    // Pick up new requests, and matches completed by the other member accepting.
    if (force || now - lastConnectionSync >= (visible ? CONNECTION_SYNC_GAP.visible : CONNECTION_SYNC_GAP.hidden) - 500) {
      lastConnectionSync = now;
      loadConnectionRequests().catch((error) => console.warn('Request sync could not complete:', error.message));
      refreshConnections().then((changed) => { if (changed) { renderChats(); celebrateNewMatches(lastAddedConnections).catch(() => {}); } }).catch((error) => console.warn('Connection sync could not complete:', error.message));
    }
  };
  sync(true);
  messageSyncTimer = window.setInterval(() => sync(), 5000);
  // Coming back to the tab catches up at once instead of waiting out the hidden gap.
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync(true); });
};

const syncIncomingNotificationsFromServer = async () => {
  if (!supabase || !memberProfile.id) return;
  const columns = 'id,sender_id,recipient_id,body,created_at,attachment_url,attachment_path';
  const query = (cols) => supabase.from('brivia_messages').select(cols).eq('recipient_id', memberProfile.id).order('created_at', { ascending: false }).limit(80);
  let { data, error } = await query(columns + (receiptColumns ? RECEIPT_COLUMNS : ''));
  if (error && receiptColumns && isReceiptColumnError(error)) { receiptColumns = false; ({ data, error } = await query(columns)); }
  if (error) return;
  // D-150: anything that reached this app and is not marked delivered yet is now.
  if (receiptColumns && needsDeliveredReceipt(data, memberProfile.id)) sendDeliveredReceipt();
  await syncIncomingNotifications(data || [], { sound: true });
};

// D-150: the chat header says when the other member was last here ("Active now", "Active 5 min ago"), from the
// presence loop (connections only, both switches on). Without it, the companion context or the old line.
let chatStatusContext = '';
function paintChatStatus() {
  const chatStatus = document.querySelector('#chat-status');
  if (!chatStatus || !selectedChat) return;
  // D-224: the self thread has no presence or typing; its line says what it is.
  if (selectedChat.isSelf) {
    if (chatStatus.textContent !== SELF_STATUS) chatStatus.textContent = SELF_STATUS;
    chatStatus.classList.remove('is-typing', 'is-active-now', 'has-last-active');
    return;
  }
  const active = isActiveNow(selectedChat.id);
  const activity = lastActiveLabel(active, presence?.lastSeen(selectedChat.id) || '');
  // D-154: while they type, the line says so (the bubble in the thread says it too).
  const text = typingBubbleShown ? 'typing…' : ([activity, chatStatusContext].filter(Boolean).join(' · ') || 'MEMBER / PRIVATE THREAD');
  if (chatStatus.textContent !== text) chatStatus.textContent = text;
  chatStatus.classList.toggle('is-typing', typingBubbleShown);
  chatStatus.classList.toggle('is-active-now', !typingBubbleShown && activity === 'Active now');
  chatStatus.classList.toggle('has-last-active', Boolean(activity));
}
// D-245: open a chat by the other member's id (a message notification); the card loads by id when it is not held yet.
const openChatById = async (personId) => {
  if (!personId) return;
  let person = findPersonById(personId);
  if (!person) {
    const { data } = await fetchCandidates([personId]).catch(() => ({ data: null }));
    if (data) mergePeople(data);
    person = findPersonById(personId);
  }
  if (!person) return;
  setView('chat');
  openChat(person);
};
let chatUrlRead = false;
function openChatFromUrl() {
  if (chatUrlRead) return;
  chatUrlRead = true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('view') === 'chat' && params.get('chat')) {
    void openChatById(params.get('chat'));
    // D-270: a reload must not reopen (and read) that chat again: the address keeps view=chat only.
    const next = new URL(window.location.href);
    next.searchParams.delete('chat');
    window.history.replaceState(window.history.state, '', next.pathname + next.search + next.hash);
  }
}
const openChat = (person, markAsRead = true) => {
  if (!person) return;
  markNotificationsReadForPerson(person.id);
  renderNotifications();
  ensureChatMoreMenu();
  ensureChatWallpaper();
  if (editingMessage && String(editingMessage.personId) !== String(person.id)) cancelMessageEdit({ keepInput: false });
  if (replyingTo && String(replyingTo.personId) !== String(person.id)) cancelMessageReply({ render: false });
  messageMenu?.close();
  selectedChat = person;
  // D-224: nobody types back in the self thread.
  if (person.isSelf) leaveTyping(); else joinTyping(person);
  syncChatMenuForSelf();
  syncChatComposerState();
  const list = document.querySelector('#chat-list'); const windowPanel = document.querySelector('#chat-window');
  const isSmallScreen = window.matchMedia('(max-width: 700px)').matches;
  if (list) list.hidden = isSmallScreen;
  windowPanel?.removeAttribute('hidden');
  if (markAsRead) markChatRead(person.id);   // after the thread is shown: markChatRead reads only what is on screen
  // D-224: in the self thread the avatar and name open the member's own Profile tab.
  const openPersonProfile = () => (person.isSelf ? setView('profile') : openPublicProfile(person));
  const profileLabel = person.isSelf ? 'Open your profile' : `Open ${person.name} profile`;
  const avatar = document.querySelector('#chat-avatar');
  if (avatar) {
    avatar.innerHTML = avatarImage(person.image, person.avatarName || person.name) || escapeHtml(initials(person.avatarName || person.name));
    avatar.dataset.publicProfileId = person.id;
    avatar.setAttribute('role', 'button');
    avatar.setAttribute('tabindex', '0');
    avatar.setAttribute('aria-label', profileLabel);
    avatar.onclick = openPersonProfile;
    avatar.onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openPersonProfile(); } };
  }
  const chatName = document.querySelector('#chat-name');
  if (chatName) {
    const headBadge = person.isSelf ? '' : adminBadge(person.id);
    // D-246: with a badge, the name shortens (…) and the badge stays in view.
    if (headBadge) chatName.innerHTML = `<bdi class="chat-name-text">${escapeHtml(person.name)}</bdi>${headBadge}`;
    else chatName.textContent = person.name;
    chatName.dataset.publicProfileId = person.id;
    chatName.setAttribute('role', 'button');
    chatName.setAttribute('tabindex', '0');
    chatName.setAttribute('aria-label', profileLabel);
    chatName.onclick = openPersonProfile;
    chatName.onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openPersonProfile(); } };
  }
  const chatRole = document.querySelector('#chat-role'); if (chatRole) chatRole.textContent = person.isSelf ? SELF_ROLE : `${person.role || 'Brivia member'}${person.city ? `, ${person.city}` : ''}`;
  // D-123: a pair who met through Find a Companion sees the event that brought them together.
  const companionContext = person.isSelf ? null : companionMatches.find((match) => match.otherId === String(person.id));
  chatStatusContext = companionContext ? chatContextLine(companionContext) : '';
  paintChatStatus();
  renderChats();
  if (!chatMessages[person.id]) chatMessages[person.id] = [];
  chatShouldOpenAtLatest = true;
  renderMessages();
  loadChatMessages(person);
  // Quick-share (D4): close any open menu, show "+" when there is something to share, and re-check the match.
  closeShareMenu();
  syncShareToggle();
  refreshShareMatch(person.id).then(() => {
    if (String(selectedChat?.id) === String(person.id) && !document.querySelector('#chat-share-menu')?.hidden) renderShareMenu();
  });
};
// D-152 mobile: the thread stays on its latest message when the keyboard (or anything else) resizes it, and on iOS
// Safari, which does not resize the page for the keyboard, the chat is lifted by the keyboard's height
// (--chat-kb, from visualViewport) so the composer is never hidden under it.
(() => {
  const thread = document.querySelector('#chat-messages');
  if (thread && 'ResizeObserver' in window) {
    let lastHeight = thread.clientHeight;
    let pinned = true;
    thread.addEventListener('scroll', () => { pinned = thread.scrollHeight - thread.scrollTop - thread.clientHeight < 80; }, { passive: true });
    new ResizeObserver(() => {
      if (thread.clientHeight !== lastHeight && pinned) thread.scrollTop = thread.scrollHeight;
      lastHeight = thread.clientHeight;
    }).observe(thread);
  }
  const vv = window.visualViewport;
  if (!vv) return;
  const root = document.documentElement;
  const update = () => {
    const covered = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    // Under 80 px is browser chrome moving, not a keyboard.
    root.style.setProperty('--chat-kb', `${covered > 80 ? covered : 0}px`);
    root.classList.toggle('has-keyboard', covered > 80);
  };
  vv.addEventListener('resize', update);
  vv.addEventListener('scroll', update);
  update();
})();
document.querySelector('#chat-messages')?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-resume-open]');
  if (button) openSharedResume(button);
  const post = event.target.closest('[data-shared-post-open]');
  if (post) openSharedPost(post.dataset.sharedPostOpen);
  const sharedEvent = event.target.closest('[data-shared-event-open]');
  if (sharedEvent) { setView('events'); void eventsPage.openEvent(sharedEvent.dataset.sharedEventOpen); }
});

// A shared post in chat (founder, 2026-10-28) shows as a card: image, author, caption and "View post". The post is
// read from community_posts under its own select policy (only a post this member may see), never from the link, and
// cached per post id; a post that is gone or hidden shows "This post is no longer available."
const sharedPostCache = new Map();
const loadSharedPost = async (postId) => {
  if (sharedPostCache.has(postId)) return;
  sharedPostCache.set(postId, { status: 'loading' });
  let entry = { status: 'gone' };
  try {
    const known = communityPosts.find((post) => String(post.id) === String(postId));
    let post = known || null;
    if (!post && supabase) {
      const { data, error } = await supabase.from('community_posts').select('id,author_id,image_url,image_path,caption,created_at').eq('id', postId).maybeSingle();
      if (!error) post = data;
    }
    if (post) {
      let author = String(post.author_id) === String(memberProfile.id)
        ? { id: memberProfile.id, name: memberProfile.name, image: memberProfile.photoUrl || '' }
        : communityPostAuthors[post.author_id] || findPersonById(post.author_id) || null;
      if (!author) {
        const { data } = await fetchCandidates([post.author_id]);
        const row = (data || [])[0];
        if (row) { const person = toMemberPerson(row); author = { ...person, id: row.id, image: person.photoUrl || '' }; communityPostAuthors[row.id] = author; }
      }
      entry = { status: 'ok', post, author: author || { id: post.author_id, name: 'Brivia member', image: '' } };
    }
  } catch { entry = { status: 'gone' }; }
  sharedPostCache.set(postId, entry);
  if (selectedChat) renderMessages();
};
const renderSharedPost = (postId) => {
  const entry = sharedPostCache.get(postId);
  if (!entry) void loadSharedPost(postId);
  if (!entry || entry.status === 'loading') return '<span class="message-post is-loading" aria-busy="true"><span class="message-post-media"></span><span class="message-post-copy"><span class="message-post-eyebrow">Shared post</span><span class="message-post-caption">Loading…</span></span></span>';
  if (entry.status !== 'ok') return '<span class="message-post is-gone"><span class="message-post-copy"><span class="message-post-eyebrow">Shared post</span><span class="message-post-caption">This post is no longer available.</span></span></span>';
  const { post, author } = entry;
  const src = postImageSrc(post, { isStorageImageUrl, isPresetCoverUrl, normalizeCoverUrl });
  const media = isSafePostImageSrc(src) ? `<img src="${escapeHtml(src)}" alt="" loading="lazy" />` : '<span class="community-post-image-missing" aria-hidden="true"></span>';
  const name = author?.name || 'Brivia member';
  return `<span class="message-post"><span class="message-post-media">${media}</span><span class="message-post-copy">`
    + `<span class="message-post-author">${renderAvatar({ name, image: author?.image || '' }, 'message-post-avatar')}<span>${escapeHtml(name)}</span></span>`
    + `${post.caption ? `<span class="message-post-caption">${escapeHtml(post.caption)}</span>` : ''}`
    + `<button type="button" class="message-post-open" data-shared-post-open="${escapeHtml(String(post.id))}" aria-label="View post by ${escapeHtml(name)}">View post</button></span></span>`;
};
// D-255: a shared event in chat: its picture, title, when and where, and "View event". Read from list_events (the
// events this member may see), once per page; an event they cannot see (or gone) says so.
const sharedEventCache = { rows: null, loading: null };
const loadSharedEvents = () => (sharedEventCache.loading ||= listEvents().then(({ data }) => { sharedEventCache.rows = Array.isArray(data) ? data : []; }, () => { sharedEventCache.rows = []; }).finally(() => { if (selectedChat) renderMessages(); }));
const renderSharedEvent = (eventId) => {
  if (!sharedEventCache.rows) { void loadSharedEvents(); return '<span class="message-post message-event is-loading" aria-busy="true"><span class="message-post-media"></span><span class="message-post-copy"><span class="message-post-eyebrow">Shared event</span><span class="message-post-caption">Loading…</span></span></span>'; }
  const row = sharedEventCache.rows.find((r) => String(r.id) === String(eventId));
  if (!row) return '<span class="message-post message-event is-gone"><span class="message-post-copy"><span class="message-post-eyebrow">Shared event</span><span class="message-post-caption">This event is no longer available.</span></span></span>';
  const img = row.image_url && isStorageImageUrl(row.image_url) ? `<span class="message-post-media"><img src="${escapeHtml(row.image_url)}" alt="" loading="lazy" /></span>` : '';
  let when = '';
  try { when = row.starts_at ? new Date(row.starts_at).toLocaleString([], { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : ''; } catch { when = ''; }
  const where = String(row.venue_area || row.venue_name || '').trim();
  return `<span class="message-post message-event${img ? '' : ' no-media'}">${img}<span class="message-post-copy">`
    + '<span class="message-post-eyebrow">Shared event</span>'
    + `<span class="message-event-title">${escapeHtml(row.title || 'Event')}</span>`
    + `${when || where ? `<span class="message-event-meta">${escapeHtml([when, where].filter(Boolean).join(' · '))}</span>` : ''}`
    + `<button type="button" class="message-post-open" data-shared-event-open="${escapeHtml(String(row.id))}" aria-label="View event ${escapeHtml(row.title || '')}">View event</button></span></span>`;
};
const openSharedPost = (postId) => {
  pendingPostId = postId;
  if (communityPostsLoaded && !communityPostsLoading) { setView('posts'); openPendingCommunityPost(); return; }
  setView('posts');
};
// D-277: the floating down-arrow that jumps to the latest message (created once, next to the thread).
let chatJump;
const syncChatJump = () => {
  const messages = document.querySelector('#chat-messages');
  chatJump ||= createChatJump({ thread: messages, host: document.querySelector('#chat-window') });
  if (!chatJump || !selectedChat) return;
  // Two frames: after renderMessages has put the thread back on the latest message (or where the member was).
  requestAnimationFrame(() => requestAnimationFrame(() => selectedChat && chatJump.sync(selectedChat.id, (chatMessages[selectedChat?.id] || []).filter((m) => m.from === 'them').length)));
};
const renderMessages = () => {
  const messages = document.querySelector('#chat-messages'); if (!messages || !selectedChat) return;
  syncChatJump();
  const openingAtLatest = chatShouldOpenAtLatest;
  const wasNearBottom = openingAtLatest || messages.scrollHeight - messages.scrollTop - messages.clientHeight < 80;
  const previousScrollTop = messages.scrollTop;
  const thread = chatMessages[selectedChat.id] || [];
  const renderAttachment = (attachment) => {
    if (!attachment || (!attachment.url && !attachment.path)) return '';
    const name = escapeHtml(attachment.name || 'Attachment');
    const unavailable = (label = 'ATTACHMENT UNAVAILABLE') => `<span class="message-attachment message-attachment-document"><span class="message-document-icon">↗</span><span><strong>${name}</strong><small>${label}</small></span></span>`;
    let rawUrl = '';
    if (attachment.path) {
      const signed = signedAttachmentUrl(attachment.path);
      if (signed.pending) return unavailable('LOADING ATTACHMENT');
      rawUrl = signed.url || '';
    } else if (attachment.kind === 'gif') rawUrl = attachment.url; // external GIF link, not our bucket
    const safeUrl = safeAttachmentUrl(rawUrl);
    if (!safeUrl) return unavailable();
    const url = escapeHtml(safeUrl);
    if (!attachment.path && attachment.kind === 'gif') {
      let host = ''; try { host = new URL(safeUrl).hostname; } catch { /* ignore */ }
      if (!GIF_AUTOLOAD_HOSTS.has(host) || new URL(safeUrl).protocol !== 'https:') return `<a class="message-attachment message-attachment-document" href="${url}" target="_blank" rel="noopener noreferrer"><span class="message-document-icon">↗</span><span><strong>${name}</strong><small>OPEN LINK</small></span></a>`;
      return `<a class="message-attachment message-attachment-image-link" href="${url}" target="_blank" rel="noopener noreferrer"><img class="message-attachment-image" src="${url}" alt="${name}" loading="lazy" referrerpolicy="no-referrer" /></a>`;
    }
    // A download button sits on every photo, video and file from our bucket (chat-download.js).
    const save = canDownloadAttachment(attachment) ? `<button type="button" class="message-download" data-attachment-download aria-label="Download ${name}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg></button>` : '';
    const withSave = (inner) => (save ? `<span class="message-attachment-wrap">${inner}${save}</span>` : inner);
    // D-280: the file's path lets a redraw put back the element that already loaded it (chat-media.js restoreMedia).
    // Videos wait for a tap (preload none): iPhones fetched whole .mov files just to read their length.
    const mediaKey = attachment.path ? ` data-media-key="${escapeHtml(attachment.path)}"` : '';
    if (attachment.kind === 'image' || attachment.kind === 'gif') return withSave(`<a class="message-attachment message-attachment-image-link" href="${url}" target="_blank" rel="noreferrer"><img class="message-attachment-image" src="${url}" alt="${name}" loading="lazy"${mediaKey} /></a>`);
    if (attachment.kind === 'video') return withSave(`<video class="message-attachment-video" controls controlslist="nodownload" playsinline preload="none" src="${url}"${mediaKey}></video>`);
    return withSave(`<a class="message-attachment message-attachment-document" href="${url}" target="_blank" rel="noreferrer"><span class="message-document-icon">↗</span><span><strong>${name}</strong><small>OPEN DOCUMENT</small></span></a>`);
  };
  // Quick-share (D4). A resume message is a document card whose Open signs the sender's resume on demand; it never
  // goes through signedAttachmentUrl (message-attachments). An area message is a small place card.
  const renderSharedResume = (message) => {
    const ownerId = message.from === 'me' ? memberProfile.id : selectedChat.id;
    const valid = message.attachment.path === `${ownerId}/${RESUME_FILE_NAME}`;
    const id = escapeHtml(String(message.id));
    const gone = !valid || sharedResumeFailed.has(String(message.id));
    const goneLine = gone ? `<span class="message-resume-gone" id="resume-gone-${id}">${escapeHtml(RESUME_GONE_COPY)}</span>` : '';
    const open = valid ? `<button type="button" class="message-resume-open" data-resume-open="${escapeHtml(message.attachment.path)}" data-message-id="${id}" aria-label="Open resume"${gone ? ` aria-describedby="resume-gone-${id}"` : ''}>Open</button>` : '';
    return `<span class="message-resume"><span class="message-resume-icon">${RESUME_DOC_ICON}</span><span class="message-resume-copy"><span class="message-resume-title">Resume (PDF)</span><span class="message-resume-sub">${message.from === 'me' ? 'Your latest version' : 'Their latest version'}</span>${goneLine}</span>${open}</span>`;
  };
  // D-231: a place the member chose, by name (opens a Maps search) or as a Google Maps link (opens it).
  const renderSharedPlace = (place) => `<a class="message-place is-link" href="${escapeHtml(place.url)}" target="_blank" rel="noopener noreferrer"><span class="message-place-icon">${SHARE_PIN_ICON}</span><span class="message-place-copy"><span class="message-place-eyebrow">Shared place</span><span class="message-place-name">${escapeHtml(place.name)}</span><span class="message-place-open">Open in Maps <span aria-hidden="true">↗</span></span></span></a>`;
  // D-230: the card opens the area in Google Maps (a search for the place name only, never a point).
  const renderSharedArea = (area) => {
    const inner = `<span class="message-place-icon">${SHARE_PIN_ICON}</span><span class="message-place-copy"><span class="message-place-eyebrow">Shared area</span><span class="message-place-name">${escapeHtml(area.place)}</span><span class="message-place-scope">${escapeHtml(area.scope)}</span>`;
    const url = areaMapUrl(area.place);
    return url
      ? `<a class="message-place is-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${inner}<span class="message-place-open">Open in Maps <span aria-hidden="true">↗</span></span></span></a>`
      : `<span class="message-place">${inner}</span></span>`;
  };
  const renderBubble = (message) => {
    const idAttr = escapeHtml(String(message.id));
    const mineClass = message.from === 'me' ? 'me' : 'them';
    if (message.unsentAt) {
      return `<div class="message ${mineClass} is-unsent" data-message-id="${idAttr}" tabindex="0" aria-haspopup="menu"><span class="message-copy">${escapeHtml(unsentLabel(message.from))}</span><small>${escapeHtml(formatChatTime(message.createdAt))}</small></div>`;
    }
    const isResume = message.attachment?.kind === 'resume' && Boolean(message.attachment.path);
    const area = !message.attachment ? parseAreaBody(message.text) : null;
    const place = !message.attachment && !area ? parsePlaceBody(message.text) : null;   // D-231
    // D-255: a Brivia post or event link anywhere in the words shows as its card, the words under it; any other link is
    // a real link.
    const shared = !message.attachment && !area && !place ? sharedLinkIn(message.text) : null;
    const sharedPostId = shared?.kind === 'post' ? shared.id : null;
    const words = (text) => (text ? `<span class="message-copy">${linkifyHtml(text, escapeHtml)}</span>` : '');
    const content = isResume ? renderSharedResume(message)
      : area ? renderSharedArea(area)
        : place ? renderSharedPlace(place)
        : shared ? `${shared.kind === 'post' ? renderSharedPost(shared.id) : renderSharedEvent(shared.id)}${words(shared.rest)}`
          : `${renderAttachment(message.attachment)}${words(message.text)}`;
    const kind = isResume || area || place || (shared && !shared.rest) ? ' has-attachment has-share' : shared ? ' has-attachment has-share has-share-words' : message.attachment ? ' has-attachment' : '';
    const receipt = selectedChat?.isSelf ? '' : receiptState(message);   // D-224: no ticks on notes to self
    const word = receipt && receipt !== 'sent' && String(message.id) === newestOwnId ? `<span class="message-receipt-word">${receipt === 'read' ? 'Read' : 'Delivered'}</span>` : '';
    const edited = message.editedAt ? '<span class="message-edited">Edited</span>' : '';
    const editing = editingMessage && String(editingMessage.id) === String(message.id) ? ' is-editing' : '';
    const replying = replyingTo && String(replyingTo.id) === String(message.id) ? ' is-replying-to' : '';
    const quote = message.replyTo && !message.unsentAt ? replyQuoteMarkup(replyQuote(thread, message.replyTo, { themName: selectedChat?.name, kindLabel: messageKindLabel })) : '';
    const chips = reactionChipsMarkup(message);
    return `<div class="message ${mineClass}${kind}${editing}${replying}${quote ? ' has-reply' : ''}${chips ? ' has-reactions' : ''}" data-message-id="${idAttr}" tabindex="0" aria-haspopup="menu">${quote}${content}<small${receipt ? ' class="message-meta"' : ''}>${edited}${escapeHtml(formatChatTime(message.createdAt))}${word}${receiptMarkup(receipt)}</small>${chips}</div>`;
  };
  const newestOwnId = lastOwnMessageId(thread);
  const html = thread.length ? thread.map(renderBubble).join('') : '<div class="chat-start-note"><strong>Start with context.</strong><span>A thoughtful first message makes a better introduction.</span></div>';
  const isBlocked = readBlockedUserIds().has(String(selectedChat.id));
  // D-267: the thread is redrawn only when what it shows changed. Opening a chat used to draw all of it twice (once from
  // memory, again when the fetch came back with the same messages), and each sync redrew it even when nothing was new:
  // every bubble, image and link rebuilt and laid out again. Same chat, same markup, still on screen: keep the DOM.
  const renderKey = `${selectedChat.id}|${isBlocked ? 1 : 0}|${html}`;
  if (messages.__renderKey === renderKey && messages.__renderFirst?.parentNode === messages) {
    placeTypingBubble();
    if (openingAtLatest) requestAnimationFrame(() => { messages.scrollTop = messages.scrollHeight; chatShouldOpenAtLatest = false; });
    return;
  }
  const loadedMedia = collectMedia(messages);   // D-280: keep photos and videos that already loaded
  messages.innerHTML = html;
  restoreMedia(loadedMedia, messages);
  messages.__renderKey = renderKey;
  messages.__renderFirst = messages.firstChild;
  markArrivals(messages, selectedChat.id);   // D-165 N9: only bubbles new since the last render of this chat rise in
  placeTypingBubble();
  if (isBlocked) {
    messages.querySelector('.chat-start-note')?.remove();
    messages.insertAdjacentHTML('beforeend', '<div class="chat-blocked-state"><strong>This user is blocked</strong><span>New messages from this user are paused.</span><button type="button" data-chat-action="unblock">UNBLOCK</button></div>');
    messages.querySelector('[data-chat-action="unblock"]')?.addEventListener('click', () => completeChatAction('unblock'));
  }
  messages.classList.remove('is-short');
  requestAnimationFrame(() => {
    // With a long flex column, justify-content:flex-end can clip the start
    // of the scrollable overflow in Safari. Switch long threads to normal
    // top-to-bottom flow before restoring the user's position.
    const isOverflowing = messages.scrollHeight > messages.clientHeight + 1;
    messages.classList.toggle('is-short', !isOverflowing);
    const maxScrollTop = Math.max(0, messages.scrollHeight - messages.clientHeight);
    messages.scrollTop = wasNearBottom ? maxScrollTop : Math.min(previousScrollTop, maxScrollTop);
    if (openingAtLatest) chatShouldOpenAtLatest = false;
  });
  if (wasNearBottom) {
    const keepLatest = () => {
      const userIsNearBottom = messages.scrollHeight - messages.scrollTop - messages.clientHeight < 120;
      if (userIsNearBottom) messages.scrollTop = messages.scrollHeight;
    };
    messages.querySelectorAll('img, video').forEach((media) => {
      media.addEventListener('load', keepLatest, { once: true });
      media.addEventListener('loadedmetadata', keepLatest, { once: true });
    });
  }
};

const CHAT_CLOSE_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>';
// Something layered over the open thread (a menu, a picker, a dialog) takes Escape first.
const CHAT_LAYERS = '#chat-more-menu:not([hidden]), #chat-emoji-picker:not([hidden]), #chat-attachment-menu:not([hidden]), #chat-gif-picker:not([hidden]), #chat-share-menu:not([hidden]), #chat-camera-modal:not([hidden]), #public-profile-modal, #profile-edit-modal, #app-notification-panel:not([hidden]), [popover]:popover-open, dialog[open], .app-overlay:not([hidden]), .message-menu, #chat-edit-bar:not([hidden]), #chat-reply-bar:not([hidden]), .reaction-picker'; // D-157, D-191: the message menu and the editing bar take Escape first
const closeChatToInbox = () => {
  if (!selectedChat) return;
  const id = selectedChat.id;
  closeSelectedChat();
  // Focus lands on the conversation just closed, so the keyboard keeps its place in the list.
  (document.querySelector(`#chat-list [data-chat-id="${CSS.escape(String(id))}"]`) || document.querySelector('#chat-search, #chat-list input'))?.focus?.({ preventScroll: true });
};
window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !selectedChat || document.body.dataset.appView !== 'chat') return;
  // D-191: with focus outside the composer, Escape first lets go of the message being replied to.
  if (replyingTo && event.target?.id !== 'chat-input' && !document.querySelector('.message-menu')) { event.preventDefault(); cancelMessageReply(); return; }
  if (document.querySelector('#chat-window')?.hidden || document.querySelector(CHAT_LAYERS)) return;
  event.preventDefault();
  closeChatToInbox();
}, true);
const closeSelectedChat = () => {
  closeShareMenu();
  cancelMessageEdit({ keepInput: false });
  cancelMessageReply({ render: false });
  messageMenu?.close();
  closeReactionPicker();
  leaveTyping();
  selectedChat = null;
  document.querySelector('#chat-window')?.setAttribute('hidden', '');
  document.querySelector('#chat-list')?.removeAttribute('hidden');
  document.querySelector('#chat-more-menu')?.setAttribute('hidden', '');
  document.querySelector('#chat-more')?.setAttribute('aria-expanded', 'false');
  suppressChatAutoOpen = true;
  renderChats();
  suppressChatAutoOpen = false;
};
// Typing indicator (D5). A private Realtime broadcast channel per pair (topic typing:<lower id>:<higher id>, event
// 'typing', payload only { typing: boolean }). 0012 D2 lets only a matched pair in the same world join, and cuts off
// the member who blocked; the client never joins (and drops at once) when the other member is in the local blocked
// list. A refused join is quiet: nothing shows, nothing is logged, nothing is retried. A blocked member's client
// behaves exactly as before (their join succeeds; their signals simply reach nobody).
const typingLine = () => {
  const head = document.querySelector('.chat-window-head');
  if (!head) return null;
  if (!document.querySelector('#chat-typing')) {
    head.insertAdjacentHTML('afterbegin', '<div class="chat-typing" id="chat-typing" aria-hidden="true" hidden><i class="chat-typing-dots"><i></i><i></i><i></i></i><em class="chat-typing-text">typing…</em></div>');
    head.insertAdjacentHTML('afterend', '<p class="chat-typing-live sr-only" id="chat-typing-live" role="status" aria-live="polite"></p>');
  }
  return document.querySelector('#chat-typing');
};
// D-154: the same moment as a bubble at the foot of the thread (three dots in the other member's bubble style), so it
// is seen where the eyes are. It is not part of the thread: renderMessages puts it back after each redraw.
let typingBubbleShown = false;
const placeTypingBubble = () => {
  const thread = document.querySelector('#chat-messages');
  if (!thread) return;
  let bubble = thread.querySelector('#chat-typing-bubble');
  if (!typingBubbleShown) { bubble?.remove(); return; }
  const nearBottom = thread.scrollHeight - thread.scrollTop - thread.clientHeight < 120;
  if (!bubble) {
    bubble = document.createElement('div');
    bubble.id = 'chat-typing-bubble';
    bubble.className = 'message them chat-typing-bubble';
    bubble.setAttribute('aria-hidden', 'true');
    bubble.innerHTML = '<i></i><i></i><i></i>';
  }
  thread.append(bubble);
  if (nearBottom) thread.scrollTop = thread.scrollHeight;
};
const showTyping = (visible, person) => {
  const line = typingLine();
  if (line) line.hidden = !visible;
  typingBubbleShown = Boolean(visible);
  placeTypingBubble();
  paintChatStatus();
  const live = document.querySelector('#chat-typing-live');
  // One announcement per burst: set on show, cleared on hide.
  if (live) live.textContent = visible && person ? `${String(person.name || 'They').trim().split(/\s+/)[0]} is typing` : '';
};
const leaveTyping = () => {
  const session = typingSession;
  if (!session) return;
  session.sender.stop();
  typingSession = null;
  session.receiver.reset();
  showTyping(false);
  supabase?.removeChannel(session.channel)?.catch?.(() => {});
};
const joinTyping = (person) => {
  if (typingSession && typingSession.otherId === String(person?.id)) return;
  leaveTyping();
  typingLine(); // the (hidden) pill and live region exist before any signal, so the first one never moves anything
  if (!supabase || !memberProfile.id || !person?.id || readBlockedUserIds().has(String(person.id))) return;
  // D-154: realtime-js hands back the existing channel for a topic, so a row's receive-only listener on this pair is
  // dropped first (Realtime removes a leaving channel locally at once) and the thread gets its own.
  dropRowTyping(String(person.id));
  // A reopen right after a leave gets a fresh channel: Realtime drops a leaving channel locally at once.
  const channel = supabase.channel(typingTopic(memberProfile.id, person.id), { config: { private: true, broadcast: { self: false } } });
  const session = { otherId: String(person.id), channel, joined: false };
  session.sender = createTypingSender({
    send: (payload) => {
      // Only over a live, joined socket (never the REST broadcast fallback, which also warns): after pagehide or a
      // drop Realtime may have closed the socket while this session still thinks it is joined.
      if (session.joined && channel.state === 'joined' && supabase.realtime?.isConnected?.()) Promise.resolve(channel.send({ type: 'broadcast', event: TYPING_EVENT, payload })).catch(() => {});
    },
  });
  session.receiver = createTypingReceiver({ onChange: (visible) => { if (typingSession === session) showTyping(visible, person); } });
  typingSession = session;
  channel
    .on('broadcast', { event: TYPING_EVENT }, ({ payload } = {}) => {
      if (typingSession !== session) return;
      if (readBlockedUserIds().has(session.otherId)) { leaveTyping(); return; }
      session.receiver.onSignal({ typing: payload?.typing === true });
    })
    .subscribe((status) => {
      if (typingSession !== session) return;
      session.joined = status === 'SUBSCRIBED';
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        // Refused (no match, or blocked on the server) or the socket dropped: quietly drop typing for this thread. It
        // is never retried on its own; returning to the tab or coming back online allows one fresh join (below).
        session.receiver.reset();
        typingSession = null;
        setTimeout(() => { supabase.removeChannel(channel)?.catch?.(() => {}); }, 0);
      }
    });
};
// D-154: "typing…" in the inbox rows. While the Chat screen is open, the 8 most recent conversations other than the open
// one listen (receive only) on their pair's private typing channel: the same topic and the same 0012 authorization as
// the open thread, so a signal can only come from that member. Never for a blocked member; a refused join stays quiet
// and is not retried until the list changes.
const ROW_TYPING_MAX = 8;
const rowTyping = new Map();      // otherId -> { channel, receiver, refused }
const rowTypingNow = new Set();   // otherIds typing right now
const paintRowTyping = (otherId) => {
  const row = document.querySelector(`#chat-list [data-chat-id="${CSS.escape(String(otherId))}"] .chat-row-copy > span`);
  if (!row) return;
  if (rowTypingNow.has(String(otherId))) {
    if (!row.classList.contains('is-typing')) { row.dataset.preview = row.textContent; row.textContent = 'typing…'; row.classList.add('is-typing'); }
  } else if (row.classList.contains('is-typing')) {
    row.textContent = row.dataset.preview || ''; row.classList.remove('is-typing');
  }
};
const dropRowTyping = (otherId) => {
  const entry = rowTyping.get(otherId);
  if (!entry) return;
  rowTyping.delete(otherId);
  entry.receiver.reset();
  rowTypingNow.delete(otherId);
  paintRowTyping(otherId);
  supabase?.removeChannel(entry.channel)?.catch?.(() => {});
};
function syncRowTyping(conversationIds = []) {
  if (!supabase || !memberProfile.id) return;
  const blocked = readBlockedUserIds();
  const want = new Set(document.body.dataset.appView === 'chat' && document.visibilityState === 'visible'
    ? conversationIds.map(String).filter((id) => id !== String(selectedChat?.id || '') && id !== String(typingSession?.otherId || '') && !blocked.has(id) && (chatMessages[id] || []).length).slice(0, ROW_TYPING_MAX)
    : []);
  [...rowTyping.keys()].forEach((id) => { if (!want.has(id)) dropRowTyping(id); });
  want.forEach((id) => {
    if (rowTyping.has(id)) { paintRowTyping(id); return; }
    const channel = supabase.channel(typingTopic(memberProfile.id, id), { config: { private: true, broadcast: { self: false } } });
    const entry = { channel, refused: false };
    entry.receiver = createTypingReceiver({ onChange: (visible) => {
      if (rowTyping.get(id) !== entry) return;
      if (visible) rowTypingNow.add(id); else rowTypingNow.delete(id);
      paintRowTyping(id);
    } });
    rowTyping.set(id, entry);
    channel
      .on('broadcast', { event: TYPING_EVENT }, ({ payload } = {}) => {
        if (rowTyping.get(id) !== entry || readBlockedUserIds().has(id)) return;
        entry.receiver.onSignal({ typing: payload?.typing === true });
      })
      .subscribe((status) => {
        if (rowTyping.get(id) !== entry) return;
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') { entry.refused = true; entry.receiver.reset(); rowTypingNow.delete(id); paintRowTyping(id); }
      });
  });
}
let lastRowTypingIds = [];
// Joins wait until the list has been still for 1.5 s (a thread opened straight away is never joined twice); leaving
// the Chat screen drops them at once. Rows already listening are only repainted.
let rowTypingTimer = 0;
const refreshRowTyping = () => { window.clearTimeout(rowTypingTimer); try { syncRowTyping(lastRowTypingIds); } catch { /* best-effort */ } };
function scheduleRowTyping() {
  rowTypingNow.forEach((id) => paintRowTyping(id));
  window.clearTimeout(rowTypingTimer);
  if (document.body.dataset.appView !== 'chat') { refreshRowTyping(); return; }
  rowTypingTimer = window.setTimeout(refreshRowTyping, 1500);
}
function syncTypingForSelectedChat() {
  if (!selectedChat) { if (typingSession) leaveTyping(); return; }
  if (readBlockedUserIds().has(String(selectedChat.id))) leaveTyping();
  else joinTyping(selectedChat);
}
const noteTyping = () => {
  if (typingSession && selectedChat && typingSession.otherId === String(selectedChat.id)) typingSession.sender.onInput();
};
// Leaving the page: Realtime closes its socket on pagehide (which leaves every channel on the server); this drops the
// local session too. Hiding the tab first ends the burst while the socket is still open, so the other side clears at
// once instead of after the 4 s idle.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') typingSession?.sender.stop();
  else rejoinTypingOnce();
  try { scheduleRowTyping(); } catch { /* best-effort */ }
});
// One join attempt per user-side event (tab visible again, back online) when the open thread has no typing session:
// covers a dropped socket (screen lock, app switch) without ever looping on a refused join. Never for a blocked pair.
const rejoinTypingOnce = () => {
  if (!selectedChat || typingSession || readBlockedUserIds().has(String(selectedChat.id))) return;
  joinTyping(selectedChat);
};
window.addEventListener('online', () => rejoinTypingOnce());
window.addEventListener('pagehide', () => leaveTyping(), { capture: true });
window.addEventListener('pageshow', (event) => { if (event.persisted && selectedChat) syncTypingForSelectedChat(); });
// The one block flow: the remote row, then the local blocked-ids store. Shared by the chat menu and the card overflow.
const blockMember = async (person) => {
  const remoteResult = await saveRemoteBlock(person.id, true);
  if (remoteResult.error) { showToast(blockedDatabaseMessage(remoteResult.error)); return false; }
  const blockedIds = readBlockedUserIds();
  blockedIds.add(String(person.id));
  if (!saveBlockedUserIds(blockedIds)) { showToast('Could not block this user. Please try again.'); return false; }
  return true;
};
// R4: report_member blocks on the server as well, so on success the member is hidden locally exactly like a block.
const hideReportedMember = (person) => {
  const blockedIds = readBlockedUserIds();
  blockedIds.add(String(person.id));
  saveBlockedUserIds(blockedIds);
};
const completeChatAction = async (action) => {
  const person = selectedChat;
  if (!person) return;
  if (person.isSelf && action !== 'delete') return;   // D-224
  if (action === 'report') {
    const reported = await openReportDialog({ name: person.name, trigger: document.querySelector('#chat-more'), ...hiringReport(person) });
    if (!reported) return;
    hideReportedMember(person);
    closeSelectedChat();
    showToast(reportSuccessCopy(person.name));
    // F7: the chat (and its menu button) is gone: put focus on the chat list, or its heading when the list is empty.
    const chatFocus = document.querySelector('#chat-list .chat-row-open') || document.querySelector('[data-view="chat"] .view-heading h1');
    if (chatFocus && !chatFocus.matches('button, a, input')) chatFocus.setAttribute('tabindex', '-1');
    chatFocus?.focus();
    return;
  }
  if (action === 'unblock') {
    const remoteResult = await saveRemoteBlock(person.id, false);
    if (remoteResult.error) { showToast(blockedDatabaseMessage(remoteResult.error)); return; }
    const blockedIds = readBlockedUserIds();
    blockedIds.delete(String(person.id));
    if (!saveBlockedUserIds(blockedIds)) { showToast('Could not unblock this user. Please try again.'); return; }
    restoreConversation(person.id);
    renderChats();
    renderMessages();
    showToast(`${person.name} is unblocked.`);
    return;
  }
  if (action === 'remove-connection') {
    if (!window.confirm(`Remove ${person.name} from your connections?`)) return;
    const remoteResult = await removeRemoteConnection(person);
    if (remoteResult.error) {
      showToast(/row-level security|policy|permission denied/i.test(remoteResult.error.message || '')
        ? 'Run the SQL files in supabase/migrations/ (in order) in the Supabase SQL Editor.'
        : `Connection could not be removed: ${remoteResult.error.message}`);
      return;
    }
    rememberRemovedConnection(person);
    removeConnectionFromState(person);
    showToast(`Connection with ${person.name} removed.`);
    return;
  }
  const label = action === 'block' ? `Block ${person.name}? The conversation will stay here.` : `Delete your chat with ${person.name} from this device?`;
  if (!window.confirm(label)) return;
  if (action === 'block') {
    if (!await blockMember(person)) return;
    renderChats();
    renderMessages();
    showToast(`${person.name} is blocked.`);
    return;
  }
  const hiddenIds = readHiddenChatIds();
  hiddenIds.add(String(person.id));
  if (!saveHiddenChatIds(hiddenIds)) { showToast('Could not update this chat. Please try again.'); return; }
  closeSelectedChat();
  showToast('Chat deleted from your inbox.');
};
// D-224: the self thread keeps only "Delete chat" (hide it on this device); there is no one to remove, block or report.
const syncChatMenuForSelf = () => {
  const isSelf = Boolean(selectedChat?.isSelf);
  document.querySelectorAll('#chat-more-menu [data-chat-action]').forEach((button) => {
    button.hidden = isSelf && button.dataset.chatAction !== 'delete';
  });
};
const ensureChatMoreMenu = () => {
  const header = document.querySelector('.chat-window-head');
  if (!header) return;
  if (!document.querySelector('#chat-more')) header.insertAdjacentHTML('beforeend', '<button class="chat-more" id="chat-more" type="button" aria-label="More chat options" aria-expanded="false">•••</button><div class="chat-more-menu" id="chat-more-menu" hidden><button type="button" data-chat-action="delete">Delete chat</button><button type="button" data-chat-action="remove-connection">Remove connection</button><button type="button" data-chat-action="block">Block user</button><button type="button" data-chat-action="report">Report and block</button></div>');
  // Close (D-096): back to "Your messages" on desktop, where the phone's back arrow is hidden. Escape does the same.
  if (!document.querySelector('#chat-close')) {
    document.querySelector('#chat-more-menu')?.insertAdjacentHTML('afterend', `<button class="chat-close" id="chat-close" type="button" aria-label="Close chat" title="Close chat">${CHAT_CLOSE_ICON}</button>`);
    document.querySelector('#chat-close')?.addEventListener('click', closeChatToInbox);
  }
  const more = document.querySelector('#chat-more');
  const menu = document.querySelector('#chat-more-menu');
  const actionButton = menu?.querySelector('[data-chat-action="block"], [data-chat-action="unblock"]');
  if (actionButton) {
    const isBlocked = selectedChat && readBlockedUserIds().has(String(selectedChat.id));
    actionButton.dataset.chatAction = isBlocked ? 'unblock' : 'block';
    actionButton.textContent = isBlocked ? 'Unblock user' : 'Block user';
  }
  if (!more || more.dataset.menuBound === 'true') return;
  more.dataset.menuBound = 'true';
  const close = () => { menu?.setAttribute('hidden', ''); more?.setAttribute('aria-expanded', 'false'); };
  more?.addEventListener('click', (event) => {
    event.stopPropagation();
    const shouldOpen = menu?.hasAttribute('hidden');
    close();
    if (shouldOpen) { menu?.removeAttribute('hidden'); more.setAttribute('aria-expanded', 'true'); }
  });
  menu?.querySelectorAll('[data-chat-action]').forEach((button) => button.addEventListener('click', () => { close(); completeChatAction(button.dataset.chatAction); }));
  document.addEventListener('click', (event) => { if (!header.contains(event.target)) close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
};

const ensureProfilePhotoEditor = () => {
  const hero = document.querySelector('.profile-hero');
  if (!hero) return;
  const actions = document.querySelector('.profile-hero-actions') || document.createElement('div');
  actions.className = 'profile-hero-actions';
  if (!actions.parentElement) hero.append(actions);
  if (!document.querySelector('#profile-photo-editor')) {
    const editor = document.createElement('button');
    editor.id = 'profile-photo-editor';
    editor.className = 'profile-photo-editor';
    editor.type = 'button';
    editor.innerHTML = '<span>EDIT PROFILE</span>';
    actions.append(editor);
    editor.addEventListener('click', openProfileEditor);
  }
  if (document.querySelector('#profile-settings-button')) return;
  const settings = document.createElement('button');
  settings.id = 'profile-settings-button';
  settings.className = 'profile-settings-button';
  settings.type = 'button';
  settings.setAttribute('aria-label', 'Profile settings');
  settings.setAttribute('aria-expanded', 'false');
  settings.innerHTML = '<span aria-hidden="true">⚙</span>';
  const menu = document.createElement('div');
  menu.id = 'profile-settings-menu';
  menu.className = 'profile-settings-menu';
  menu.setAttribute('aria-label', 'Account menu');
  // "Signed in as" (Phase C Task 5): the only place the member's own email is shown. A <p>, so Tab skips it.
  menu.innerHTML = '<p class="profile-settings-account">Signed in as <strong></strong></p><button type="button" data-profile-setting="notifications">NOTIFICATIONS</button><button type="button" data-profile-setting="block">BLOCKED USERS</button><button type="button" data-profile-setting="removed">REMOVED CONNECTIONS</button><button type="button" data-profile-setting="privacy">PRIVACY &amp; ACCOUNT</button><button type="button" data-profile-setting="logout">LOG OUT</button><span class="profile-settings-grabber" aria-hidden="true"></span>';
  // The menu follows ⚙ in the DOM, so Tab goes ⚙ -> the five items -> EDIT PROFILE. Where popovers exist it opens in
  // the top layer (popover="manual"): above the hero's overflow clip and the dashboard, without leaving its tab order.
  // Without them it toggles `hidden` in place, as before Phase C.
  if (POPOVER) menu.setAttribute('popover', 'manual'); else menu.hidden = true;
  actions.prepend(settings);
  settings.after(menu);
  settings.setAttribute('aria-controls', menu.id);
  profileSettings = { settings, menu };
  settings.addEventListener('click', (event) => {
    event.stopPropagation();
    if (profileSettingsOpen()) closeProfileSettingsMenu();
    else openProfileSettingsMenu();
  });
  // Tab past the last item (or Shift+Tab before ⚙) closes it. Focus going nowhere (relatedTarget null) is not a Tab out:
  // Safari and macOS Firefox do not focus a clicked button, and a click on the "Signed in as" line focuses nothing, so
  // closing then would swallow the click. Outside clicks close it through the document click listener instead.
  const leave = (event) => {
    if (!event.relatedTarget) return;
    if (!settings.contains(event.relatedTarget) && !menu.contains(event.relatedTarget)) closeProfileSettingsMenu();
  };
  settings.addEventListener('focusout', leave);
  menu.addEventListener('focusout', leave);
  menu.querySelector('[data-profile-setting="block"]')?.addEventListener('click', () => { closeProfileSettingsMenu(); openBlockedUsersManager(); });
  menu.querySelector('[data-profile-setting="notifications"]')?.addEventListener('click', () => { closeProfileSettingsMenu(); openNotificationSettings(); });
  menu.querySelector('[data-profile-setting="removed"]')?.addEventListener('click', () => { closeProfileSettingsMenu(); openRemovedConnectionsManager(); });
  menu.querySelector('[data-profile-setting="privacy"]')?.addEventListener('click', () => { closeProfileSettingsMenu(); openPrivacy(settings); });
  menu.querySelector('[data-profile-setting="logout"]')?.addEventListener('click', () => { closeProfileSettingsMenu(); logoutMember(); });
};


// The cover picker (D-080): the provided covers only, as a radio group of thumbnails (arrow keys move, the checked one
// is the current cover). Members cannot use their own picture as a cover.
const COVER_CHECK_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const profileCoverPicker = (current) => `<fieldset class="profile-edit-wide profile-cover-picker" aria-describedby="profile-cover-help"><legend>COVER</legend><small class="profile-edit-helper" id="profile-cover-help">Choose one of the Brivia covers. Your own pictures can't be used as a cover.</small><div class="profile-cover-grid">${PRESET_COVERS.map(({ key, title }) => {
  const value = presetCoverStoredPath(key);
  const checked = value === current;
  return `<label class="profile-cover-option"><input type="radio" name="coverChoice" value="${escapeHtml(value)}"${checked ? ' checked' : ''} /><span class="profile-cover-thumb"><img src="${escapeHtml(normalizeCoverUrl(value))}" alt="" loading="lazy" decoding="async" width="160" height="90" /><b class="profile-cover-check" aria-hidden="true">${COVER_CHECK_ICON}</b></span><span class="profile-cover-title">${escapeHtml(title)}</span></label>`;
}).join('')}</div></fieldset>`;

// Change your area (D-092): a picked city or the browser's location, saved at once through the same server calls as
// signup (the server snaps a location to a ~2 km cell and allows 3 changes a day). The deck then starts again from
// the new area.
const wireAreaChanger = (modal) => {
  const box = modal.querySelector('[data-profile-area]');
  if (!box) return;
  const current = box.querySelector('[data-area-current]');
  const status = box.querySelector('[data-area-status]');
  const search = box.querySelector('[data-area-search]');
  const results = box.querySelector('#profile-area-results');
  const geo = box.querySelector('[data-area-geo]');
  let busy = false;
  let seq = 0;
  let timer;
  const showResults = (rows, message = '') => {
    results.innerHTML = rows.length
      ? rows.map((row) => `<li><button type="button" class="b-option" role="option" aria-selected="false" data-place-id="${escapeHtml(row.id)}" data-place-name="${escapeHtml(row.name)}">${escapeHtml(row.name)}${row.region ? `<small>${escapeHtml(row.region)}</small>` : ''}</button></li>`).join('')
      : (message ? `<li class="profile-area-empty b-listbox-note">${escapeHtml(message)}</li>` : '');
    results.hidden = !results.innerHTML;
    search.setAttribute('aria-expanded', String(!results.hidden));
  };
  const apply = async (call) => {
    if (busy) return;
    busy = true;
    box.setAttribute('aria-busy', 'true');
    status.textContent = 'Saving your area...';
    let answer;
    try { answer = await call(); } catch (error) { answer = { error }; }
    busy = false;
    box.removeAttribute('aria-busy');
    status.textContent = areaChangeMessage(answer || {});
    if (answer?.error || typeof answer?.data !== 'string') return;
    memberPlaceLabel = answer.data.trim();
    current.textContent = memberPlaceLabel;
    const heroLocation = document.querySelector('#profile-location');
    if (heroLocation) heroLocation.textContent = areaInputValue(memberPlaceLabel);
    search.value = '';
    showResults([]);
    // The deck is location-first: start it again from the new area.
    deck.ids = [];
    deck.end = null;
    refillDeck();
  };
  search.addEventListener('input', () => {
    window.clearTimeout(timer);
    const term = search.value.trim();
    if (!term) { showResults([]); return; } // D-156: suggestions from the first letter, none before
    const ticket = ++seq;
    timer = window.setTimeout(async () => {
      const { data, error } = await searchPlaces(term);
      if (ticket !== seq) return;
      if (error) { showResults([], "Cities couldn't be loaded. Please try again."); return; }
      showResults(data || [], AREA_NO_MATCH);
    }, 200);
  });
  search.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); results.querySelector('button')?.focus(); }
    else if (event.key === 'Escape' && !results.hidden) { event.preventDefault(); event.stopPropagation(); showResults([]); }
  });
  results.addEventListener('keydown', (event) => {
    const buttons = [...results.querySelectorAll('button')];
    const at = buttons.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') { event.preventDefault(); buttons[Math.min(at + 1, buttons.length - 1)]?.focus(); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); if (at <= 0) search.focus(); else buttons[at - 1].focus(); }
    else if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); showResults([]); search.focus(); }
  });
  results.addEventListener('click', (event) => {
    const option = event.target.closest('[data-place-id]');
    if (!option) return;
    // D-240: the pick closes the list at once (it used to stay open until the save came back).
    search.value = option.dataset.placeName || search.value;
    showResults([]);
    apply(() => setHomeCity(option.dataset.placeId));
  });
  geo.addEventListener('click', async () => {
    if (busy) return;
    status.textContent = 'Finding your location...';
    const found = await locateOnce(navigator.geolocation, { secure: window.isSecureContext });
    if (!found.ok) { status.textContent = fallbackCopy(found.reason); return; }
    apply(() => setHomeLocation(found.lat, found.lng));
  });
};

// D-104: profiles.bio exists once 0016 is applied (the own row then carries the key); until then no bio field shows.
let bioAvailable = false;
const INTEREST_LIMIT_COPY = 'You can change your interests up to 3 times a day. Try again tomorrow.';
// D-105: one chip picker for Edit profile (interests, looking for). Picks show as chips (× removes); the field is a
// combobox whose list (components.css .b-listbox) suggests options as you type, or the first ones on focus. Arrows move
// the active row (aria-activedescendant), Enter picks it, Escape or Tab closes, a press outside closes. allowCustom adds
// what was typed when nothing matches (looking for); interests only take offered options.
const CHIP_REMOVE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>';
// D-140: Company / Organisation in Edit profile. A title, then a company from the directory (search), or the member's
// own (name, optional website, industry and logo). Saved with the rest of the form (set_my_work).
const workEditorMarkup = () => `<div class="profile-edit-wide profile-edit-work" data-work-editor><span class="profile-edit-picker-label" id="profile-work-label">COMPANY / ORGANISATION</span>`
  // D-142: title and company side by side (one row on wider screens), the picked company under them.
  + `<div class="profile-work-row"><input class="b-field" name="jobTitle" maxlength="60" placeholder="Your title, e.g. Software Engineer" autocomplete="organization-title" aria-label="Your title" />`
  + `<div class="b-combo"><input class="b-field" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="profile-work-list" aria-labelledby="profile-work-label" placeholder="Search a company or organisation" autocomplete="off" spellcheck="false" data-work-search />`
  + `<ul class="b-listbox" id="profile-work-list" role="listbox" aria-label="Companies" hidden></ul></div></div>`
  + `<div class="profile-work-picked" data-work-picked hidden><span class="profile-work-picked-name" data-work-picked-name></span>`
  + `<span class="profile-work-picked-actions"><label class="profile-work-logo-upload" data-work-logo-label hidden><input type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-work-logo-file class="sr-only" /><span data-work-logo-text>Upload logo</span></label>`
  + `<button type="button" class="profile-work-remove" data-work-clear>Remove</button></span></div>`
  + `<fieldset class="profile-work-new" data-work-new hidden><legend>Add your organisation</legend>`
  + `<label><span>NAME</span><input class="b-field" data-work-new-name maxlength="80" /></label>`
  + `<label><span>WEBSITE (OPTIONAL)</span><input class="b-field" data-work-new-site inputmode="url" placeholder="mystartup.in" /></label>`
  + `<label><span>INDUSTRY (OPTIONAL)</span><select class="b-select" data-work-new-industry><option value="">Choose one</option>${INDUSTRIES.map((i) => `<option>${escapeHtml(i)}</option>`).join('')}</select></label>`
  + `<label><span>LOGO (OPTIONAL)</span><input class="b-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-work-new-logo /></label>`
  + `<div class="profile-work-new-actions"><button type="button" class="profile-edit-cancel" data-work-new-cancel>CANCEL</button><button type="button" class="profile-area-geo" data-work-new-add>ADD ORGANISATION</button></div></fieldset>`
  + `<small class="profile-edit-helper" data-work-status role="status">Shown small on your card, like “Software Engineer at Google”.</small></div>`;
const wireWorkEditor = (modal, current) => {
  const box = modal.querySelector('[data-work-editor]');
  const state = { title: current?.title || '', companyId: current?.companyId || '', company: current?.company || '', logoUrl: current?.logoPath ? companyLogoUrl(current.logoPath) : '', ready: Boolean(current) };
  if (!box) return { state, changed: () => false };
  const initial = { title: state.title, companyId: state.companyId };
  const title = box.querySelector('[name="jobTitle"]');
  const search = box.querySelector('[data-work-search]');
  const list = box.querySelector('#profile-work-list');
  const picked = box.querySelector('[data-work-picked]');
  const pickedName = box.querySelector('[data-work-picked-name]');
  const status = box.querySelector('[data-work-status]');
  const form = box.querySelector('[data-work-new]');
  title.value = state.title;
  const logoLabel = box.querySelector('[data-work-logo-label]');
  const logoFile = box.querySelector('[data-work-logo-file]');
  const showPicked = () => {
    picked.hidden = !state.companyId;
    // D-149: no logo yet (or the member's own organisation): they can add one right here.
    logoLabel.hidden = !state.companyId || (Boolean(state.logoUrl) && !state.ownCompany);
    box.querySelector('[data-work-logo-text]').textContent = state.logoUrl ? 'Change logo' : 'Upload logo';
    pickedName.innerHTML = state.companyId ? `${state.logoUrl ? `<img class="work-logo" src="${escapeHtml(state.logoUrl)}" alt="" width="16" height="16" />` : monogramMarkup(state.company, escapeHtml)}<span>${escapeHtml(state.company)}</span>` : '';
  };
  showPicked();
  title.addEventListener('input', () => { state.title = title.value; });
  let seq = 0; let timer = 0; let rows = []; let query = '';
  const close = () => { list.hidden = true; search.setAttribute('aria-expanded', 'false'); };
  const render = (note = '') => {
    const options = rows.map((c, i) => `<li class="b-option" role="option" id="profile-work-opt-${i}" data-work-id="${escapeHtml(c.id)}" tabindex="-1">${c.logo_path ? `<img class="work-logo" src="${escapeHtml(companyLogoUrl(c.logo_path))}" alt="" width="16" height="16" loading="lazy" />` : monogramMarkup(c.name, escapeHtml)}<span>${escapeHtml(c.name)}</span></li>`).join('');
    const add = query ? `<li class="b-option b-option-add" role="option" id="profile-work-opt-add" data-work-add tabindex="-1">Add “${escapeHtml(cleanCompanyName(query))}” as your organisation</li>` : '';
    list.innerHTML = options + (note ? `<li class="b-listbox-note">${escapeHtml(note)}</li>` : '') + add;
    list.hidden = !list.innerHTML;
    search.setAttribute('aria-expanded', String(!list.hidden));
  };
  search.addEventListener('input', () => {
    clearTimeout(timer);
    query = search.value.trim();
    if (!query) { rows = []; close(); return; }
    const ticket = ++seq;
    timer = setTimeout(async () => {
      const local = await searchCompanies(query);
      if (ticket !== seq) return;
      if (local.missing) { rows = []; render(); return; }
      rows = local.data || [];
      render(local.needsDirectory ? 'Searching the directory…' : '');
      if (!local.needsDirectory) return;
      const remote = await searchCompanyDirectory(query);
      if (ticket !== seq) return;
      rows = mergeCompanies(rows, remote.data || []);
      render(rows.length ? '' : 'No company found. Add it below.');
    }, 220);
  });
  search.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); list.querySelector('[role="option"]')?.focus(); }
    else if (event.key === 'Escape' && !list.hidden) { event.preventDefault(); event.stopPropagation(); close(); }
  });
  list.addEventListener('keydown', (event) => {
    const items = [...list.querySelectorAll('[role="option"]')];
    const at = items.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') { event.preventDefault(); items[Math.min(at + 1, items.length - 1)]?.focus(); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); if (at <= 0) search.focus(); else items[at - 1].focus(); }
    else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); document.activeElement?.click(); }
    else if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); search.focus(); }
  });
  const openNew = () => {
    form.hidden = false;
    form.querySelector('[data-work-new-name]').value = cleanCompanyName(query);
    close();
    form.querySelector('[data-work-new-name]').focus();
  };
  list.addEventListener('click', (event) => {
    if (event.target.closest('[data-work-add]')) { openNew(); return; }
    const item = event.target.closest('[data-work-id]');
    if (!item) return;
    const c = rows.find((r) => r.id === item.dataset.workId);
    if (!c) return;
    Object.assign(state, { companyId: c.id, company: c.name, logoUrl: c.logo_path ? companyLogoUrl(c.logo_path) : '', ownCompany: c.source === 'member' && String(c.created_by || '') === String(memberProfile.id) });
    search.value = ''; query = ''; close(); showPicked();
    status.textContent = `${c.name} picked. Save changes to show it on your card.`;
  });
  logoFile.addEventListener('change', async () => {
    const file = logoFile.files?.[0];
    if (!file || !state.companyId) return;
    status.textContent = 'Adding the logo…';
    let blob;
    try { blob = await logoFileToWebp(file); } catch (error) { status.textContent = error.message; logoFile.value = ''; return; }
    const { data, error } = await uploadCompanyLogo(memberProfile.id, state.companyId, blob);
    logoFile.value = '';
    if (error || !data) {
      status.textContent = /already set/i.test(error?.message || '') ? 'This company already has a logo.'
        : /try again later|PT429/i.test(`${error?.code} ${error?.message}`) ? 'You have added a few logos today. Try again tomorrow.'
        : "That logo couldn't be added. Please try again.";
      return;
    }
    state.logoUrl = companyLogoUrl(data);
    rows = rows.map((r) => (r.id === state.companyId ? { ...r, logo_path: data } : r));
    showPicked();
    workCache.clear(); requestWork();
    status.textContent = `Logo added for ${state.company}. Everyone who works there sees it too.`;
  });
  box.querySelector('[data-work-clear]').addEventListener('click', () => {
    Object.assign(state, { companyId: '', company: '', logoUrl: '' });
    showPicked();
    status.textContent = 'Company removed. Save changes to update your card.';
    search.focus();
  });
  box.querySelector('[data-work-new-cancel]').addEventListener('click', () => { form.hidden = true; search.focus(); });
  box.querySelector('[data-work-new-add]').addEventListener('click', async (event) => {
    const button = event.currentTarget;
    const name = cleanCompanyName(form.querySelector('[data-work-new-name]').value);
    if (name.length < 2) { status.textContent = 'Add the organisation’s name.'; form.querySelector('[data-work-new-name]').focus(); return; }
    const file = form.querySelector('[data-work-new-logo]').files?.[0] || null;
    button.disabled = true;
    status.textContent = 'Adding your organisation…';
    let logo = null;
    try { if (file) logo = await logoFileToWebp(file); } catch (error) { button.disabled = false; status.textContent = error.message; return; }
    const { data, error } = await addCompany(memberProfile.id, { name, website: form.querySelector('[data-work-new-site]').value, industry: form.querySelector('[data-work-new-industry]').value, logo });
    button.disabled = false;
    if (error || !data) {
      status.textContent = /try again later|PT429/i.test(`${error?.code} ${error?.message}`) ? 'You have added a few organisations today. Try again tomorrow.'
        : /invalid name/i.test(error?.message || '') ? 'Use the organisation’s name (no links).' : "That organisation couldn't be added. Please try again.";
      return;
    }
    Object.assign(state, { companyId: data, company: name, logoUrl: logo ? URL.createObjectURL(logo) : '', ownCompany: true });
    form.hidden = true; search.value = ''; query = ''; showPicked();
    status.textContent = `${name} added. Save changes to show it on your card.`;
  });
  // The saved work arrives after the dialog opens (member_work): fill it in unless the member already typed.
  const fill = (work) => {
    if (!work || state.touched) return;
    Object.assign(state, { title: work.title || '', companyId: work.companyId || '', company: work.company || '', logoUrl: work.logoPath ? companyLogoUrl(work.logoPath) : '' });
    Object.assign(initial, { title: state.title, companyId: state.companyId });
    title.value = state.title;
    showPicked();
  };
  box.addEventListener('input', () => { state.touched = true; });
  box.addEventListener('click', (event) => { if (event.target.closest('button, [role="option"]')) state.touched = true; });
  return { state, fill, changed: () => cleanTitle(state.title) !== cleanTitle(initial.title) || state.companyId !== initial.companyId };
};

const chipPickerMarkup = ({ id, label, placeholder, helper, listLabel }) => `<div class="profile-edit-wide profile-edit-picker" data-picker="${id}"><span class="profile-edit-picker-label" id="${id}-label">${label}</span>`
  + `<ul class="b-chips" data-picker-chips aria-label="${escapeHtml(listLabel)}"><li class="b-chips-empty">Loading…</li></ul>`
  + `<div class="b-combo"><input class="b-field" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-list" aria-labelledby="${id}-label" placeholder="${escapeHtml(placeholder)}" autocomplete="off" spellcheck="false" data-picker-input />`
  + `<ul class="b-listbox" id="${id}-list" role="listbox" aria-label="${escapeHtml(listLabel)}" hidden></ul></div>`
  + `<small class="profile-edit-helper" data-picker-status role="status">${helper}</small></div>`;
const wireChipPicker = (box, { max = 12, allowCustom = false, onCustom = null, emptyText = 'Nothing picked yet.', noun = 'item' } = {}) => {
  const picker = { picks: [], options: [], groups: null, labels: new Map(), tags: new Map(), ready: false };
  if (!box) return picker;
  const chips = box.querySelector('[data-picker-chips]');
  const input = box.querySelector('[data-picker-input]');
  const list = box.querySelector('[role="listbox"]');
  const status = box.querySelector('[data-picker-status]');
  const idBase = list.id;
  let shown = [];
  let active = -1;
  const labelOf = (id) => picker.labels.get(id) || id;
  const renderChips = () => {
    chips.innerHTML = picker.picks.length
      ? picker.picks.map((id) => `<li class="b-chip"><span class="b-chip-label">${escapeHtml(labelOf(id))}</span>${picker.tags.get(id) ? `<span class="b-chip-tag">${escapeHtml(picker.tags.get(id))}</span>` : ''}<button type="button" class="b-chip-remove" data-chip-remove="${escapeHtml(id)}" aria-label="Remove ${escapeHtml(labelOf(id))}">${CHIP_REMOVE_ICON}</button></li>`).join('')
      : `<li class="b-chips-empty">${escapeHtml(emptyText)}</li>`;
  };
  const suggestions = () => {
    const q = input.value.trim().toLowerCase();
    const picked = new Set(picker.picks);
    const pool = picker.options.filter((o) => !picked.has(o.id));
    // D-109: with letter groups and nothing typed, the whole catalogue under its A-Z headings.
    if (!q && picker.groups?.length) {
      return picker.groups.flatMap((g) => {
        const items = g.items.filter((o) => !picked.has(o.id));
        return items.length ? [{ heading: g.label }, ...items.map((o) => ({ id: o.id, label: o.label }))] : [];
      });
    }
    const found = q ? pool.filter((o) => o.label.toLowerCase().includes(q)).sort((a, b) => Number(!a.label.toLowerCase().startsWith(q)) - Number(!b.label.toLowerCase().startsWith(q))) : pool;
    const rows = found.slice(0, picker.groups?.length ? 40 : 8).map((o) => ({ id: o.id, label: o.label }));
    const typed = input.value.trim();
    const lower = typed.toLowerCase();
    const exact = picker.options.some((o) => o.label.toLowerCase() === lower) || picker.picks.some((id) => labelOf(id).toLowerCase() === lower);
    if (allowCustom && typed && !exact && !picked.has(typed)) rows.push({ id: typed, label: typed, custom: true });
    // "Other" (D-109): the server makes (or finds) the interest; a typed label it would refuse gets no row.
    if (onCustom && !picker.noCustom && typed && !exact) {
      const clean = normalizeInterestLabel(typed);
      if (clean) rows.push({ id: `custom:${clean}`, label: clean, custom: true, own: true });
    }
    return rows;
  };
  // D-254: -1 means nothing is highlighted (it used to become the first row, which scrolled the list to the top).
  const setActive = (i, { scroll = true } = {}) => {
    active = shown.length && i >= 0 ? Math.min(i, shown.length - 1) : -1;
    list.querySelectorAll('.b-option').forEach((o, j) => o.classList.toggle('is-active', j === active));
    if (active < 0) { input.removeAttribute('aria-activedescendant'); return; }
    input.setAttribute('aria-activedescendant', `${idBase}-${active}`);
    if (scroll) list.querySelector(`#${idBase}-${active}`)?.scrollIntoView({ block: 'nearest' });
  };
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); active = -1; };
  const open = ({ keep = false } = {}) => {
    if (!picker.ready) return;
    const rows = suggestions();
    shown = rows.filter((o) => !o.heading);
    let i = -1;
    list.innerHTML = shown.length
      ? rows.map((o) => {
        if (o.heading) return `<li class="b-listbox-heading" role="presentation" aria-hidden="true">${escapeHtml(o.heading)}</li>`;
        i += 1;
        const text = o.own ? `Add “${escapeHtml(o.label)}” as your own interest` : o.custom ? `Add “${escapeHtml(o.label)}”` : escapeHtml(o.label);
        return `<li id="${idBase}-${i}" role="option" aria-selected="false" class="b-option${o.custom ? ' b-option-add' : ''}" data-value="${escapeHtml(o.id)}">${text}</li>`;
      }).join('')
      : `<li class="b-listbox-note" role="option" aria-disabled="true" aria-selected="false">${input.value.trim() ? 'No match. Try a shorter word.' : 'Everything here is picked.'}</li>`;
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    setActive(input.value.trim() && !keep ? 0 : -1, { scroll: !keep });
  };
  let adding = false;
  const addOwn = async (label) => {
    if (adding) return;
    if (picker.picks.length >= max) { status.textContent = `You can pick up to ${max}. Remove one to add another.`; return; }
    adding = true;
    status.textContent = `Adding ${label}…`;
    const result = await onCustom(label);
    adding = false;
    if (!box.isConnected) return;
    if (!result?.id) { status.textContent = result?.message || ''; if (result?.message) showToast(result.message); return; }
    picker.labels.set(result.id, picker.labels.get(result.id) || result.label || label);
    add(result.id);
  };
  const add = (id) => {
    if (id?.startsWith('custom:') && onCustom) { void addOwn(id.slice(7)); return; }
    if (!id || picker.picks.includes(id)) return;
    if (picker.picks.length >= max) { status.textContent = `You can pick up to ${max}. Remove one to add another.`; return; }
    if (!picker.labels.has(id)) picker.labels.set(id, id);
    picker.picks.push(id);
    // D-254 (a member, Karthik: "after selecting an interest, the page takes us back to the beginning of the list"):
    // a pick keeps the list where it was, and the words typed, so several can be picked in a row. Only an "Add your
    // own" row (the typed words themselves) clears the field.
    const keepScroll = list.hidden ? 0 : list.scrollTop;
    if (id.startsWith('custom:') || !picker.options.some((o) => o.id === id)) input.value = '';
    renderChips();
    status.textContent = `${labelOf(id)} added. Save changes to keep it.`;
    open({ keep: true });
    list.scrollTop = keepScroll;
  };
  chips.addEventListener('click', (event) => {
    const button = event.target.closest('[data-chip-remove]');
    if (!button) return;
    const id = button.dataset.chipRemove;
    picker.picks = picker.picks.filter((x) => x !== id);
    renderChips();
    status.textContent = `${labelOf(id)} removed. Save changes to keep it.`;
    input.focus();
  });
  input.addEventListener('focus', () => { if (list.hidden) open(); });
  input.addEventListener('click', () => { if (list.hidden) open(); });
  input.addEventListener('input', () => open());
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); if (list.hidden) open(); setActive(active + 1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(active - 1); }
    else if (event.key === 'Enter') { event.preventDefault(); const row = shown[active] || (input.value.trim() ? shown[0] : null); if (row) add(row.id); }
    else if (event.key === 'Escape' && !list.hidden) { event.preventDefault(); event.stopPropagation(); close(); }
    else if (event.key === 'Tab') close();
  });
  list.addEventListener('mousedown', (event) => event.preventDefault());  // keep the focus in the field
  list.addEventListener('click', (event) => { const row = event.target.closest('.b-option[data-value]'); if (row) add(row.dataset.value); });
  const outside = (event) => { if (!box.isConnected) { document.removeEventListener('pointerdown', outside, true); return; } if (!box.querySelector('.b-combo').contains(event.target)) close(); };
  document.addEventListener('pointerdown', outside, true);
  picker.load = ({ picks, options, groups = null, labels = new Map(), tags = new Map() }) => {
    picker.picks = [...picks];
    picker.options = options;
    picker.groups = groups;
    picker.labels = labels;
    picker.tags = tags;
    picker.ready = true;
    input.disabled = false;
    renderChips();
  };
  picker.fail = (text) => { chips.innerHTML = ''; status.textContent = text; };
  input.disabled = true;
  void noun;
  return picker;
};

// "Other" (D-109): the server reuses an interest with that label or makes the member's own; the copy for its refusals.
const OWN_INTEREST_COPY = {
  '22023': "That interest can't be added. Try different wording.",
  PT429: "You've added 5 of your own today. Try again tomorrow.",
};
const addOwnInterest = async (label) => {
  const { data, error } = await addMemberInterest(label);
  if (data) return { id: data, label };
  if (isMissingFunction(error)) return { message: "Adding your own interest isn't available yet. Pick one from the list." };
  return { message: OWN_INTEREST_COPY[error?.code] || 'That interest could not be added. Please try again.' };
};
// Interests in Edit profile: the saved picks (private ones kept and tagged Private, never offered), offered interests
// to add. Saved with set_member_interests on Save (planInterestSave).
const wireInterestEditor = (modal) => {
  const picker = wireChipPicker(modal.querySelector('[data-picker="profile-interests-edit"]'), { max: MAX_INTERESTS, emptyText: 'No interests yet. Add at least one.', onCustom: addOwnInterest });
  const state = { saved: [], get picks() { return picker.picks; }, labels: picker.labels, ready: false };
  // The profile page has usually loaded the member's interests already: reuse them rather than read them again.
  const mineRequest = profileInterests.status === 'ready' ? Promise.resolve({ data: profileInterests.rows, error: null }) : fetchMyInterests();
  Promise.all([mineRequest, fetchInterestNodes()]).then(([mine, all]) => {
    if (!modal.isConnected) return;
    if (mine.error || all.error) { picker.fail("Your interests couldn't be loaded. Close and open Edit profile to try again."); return; }
    state.saved = Array.isArray(mine.data) ? mine.data : [];
    const labels = new Map();
    const tags = new Map();
    (all.data || []).forEach((n) => { if (n?.label) labels.set(String(n.id), n.label); if (n?.sensitive) tags.set(String(n.id), 'Private'); });
    state.saved.forEach((row) => { if (row.label) labels.set(String(row.interest_id), row.label); });
    // D-109: with the founder's catalogue (0017) the list is A-Z under letter headings and "Other" adds your own;
    // interests outside it stay valid for members who hold them but are not offered.
    const nodes = all.data || [];
    const catalogue = hasCatalog(nodes);
    const groups = catalogue ? catalogGroups(nodes).map((g) => ({ label: g.label, items: g.items.map((n) => ({ id: String(n.id), label: n.label })) })) : null;
    const options = catalogue ? groups.flatMap((g) => g.items) : nodes.filter(isOffered).map((n) => ({ id: String(n.id), label: n.label }));
    picker.load({ picks: state.saved.map((row) => String(row.interest_id)), options, groups, labels, tags });
    if (!catalogue) picker.noCustom = true;
    state.labels = picker.labels;
    state.ready = true;
  }, () => { if (modal.isConnected) picker.fail("Your interests couldn't be loaded. Close and open Edit profile to try again."); });
  return state;
};
// Looking for in Edit profile: suggestions (the catalog and what members use) plus anything the member types.
const LOOKING_FOR_MAX = 8;
const wireLookingForEditor = (modal) => {
  const picker = wireChipPicker(modal.querySelector('[data-picker="profile-looking-edit"]'), { max: LOOKING_FOR_MAX, allowCustom: true, emptyText: 'Nothing yet. Pick or type what you are open to.' });
  const values = [...new Map([...profileEditLookingOptions, ...getFilterValues().lookingFor].map((value) => [normalizedValue(value), value])).values()].sort((a, b) => a.localeCompare(b));
  picker.load({ picks: splitList(memberProfile.lookingFor), options: values.map((value) => ({ id: value, label: value })) });
  return picker;
};

const openProfileEditor = () => {
  if (!memberProfile.id || document.querySelector('#profile-edit-modal')) return;
  const profile = memberProfile;
  // The cover marked as current: the stored preset (a legacy value resolves to its preset), else the default cover.
  const currentCover = presetCoverPath(profile.coverUrl) || presetCoverStoredPath(DEFAULT_COVER_KEY);
  const modal = document.createElement('div');
  modal.id = 'profile-edit-modal';
  modal.className = 'profile-edit-modal';
  modal.innerHTML = `<div class="profile-edit-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-edit-title">
    <button type="button" class="profile-edit-close" data-profile-edit-close aria-label="Close">×</button>
    <p class="profile-edit-kicker">THE BRIVIA CLUB / PROFILE</p>
    <h2 id="profile-edit-title">Edit your <em>profile.</em></h2>
    <p class="profile-edit-note">Update your details, interests, photo and cover. Changes are saved to your member profile.</p>
    <form id="profile-edit-form">
      <div class="profile-edit-grid">
        <label><span>FULL NAME</span><input class="b-field" name="name" value="${escapeHtml(profile.name || '')}" required /></label>
        <label><span>EMAIL</span><input class="b-field" value="${escapeHtml(profile.email || '')}" readonly /></label>
        <label><span>PHONE</span><input class="b-field" name="phone" value="${escapeHtml(profile.phone || '')}" /></label>
        <label><span>EXPERIENCE</span><select class="b-select" name="experience"><option value="">Choose one</option>${experienceChoices(profile.experience).map((choice) => `<option${choice === String(profile.experience || '').trim() ? ' selected' : ''}>${escapeHtml(choice)}</option>`).join('')}</select></label>
        ${workEditorMarkup()}
        ${bioAvailable ? `<label class="profile-edit-wide profile-edit-bio"><span>BIO</span><textarea class="b-field" name="bio" rows="3" maxlength="${BIO_MAX}" placeholder="A line or two about you: what you do, what you love, what you're up to.">${escapeHtml(profile.bio || '')}</textarea><small class="profile-edit-helper" data-bio-helper><span data-bio-count aria-live="polite">${bioWords(profile.bio).label}</span><span data-bio-limit role="status"></span>. Members who can see you read it on your profile.</small></label>` : ''}
        <div class="profile-edit-wide profile-edit-area" data-profile-area><span id="profile-area-label">YOUR AREA</span><p class="profile-edit-area-current" data-area-current>${escapeHtml(memberPlaceLabel || 'Not set yet')}</p><div class="profile-edit-area-tools"><button type="button" class="profile-area-geo" data-area-geo>Use my location</button><div class="profile-area-search b-combo"><input class="b-field" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="profile-area-results" aria-labelledby="profile-area-label" placeholder="Or search your city" value="${escapeHtml(areaInputValue(memberPlaceLabel))}" autocomplete="off" spellcheck="false" data-area-search /><ul class="profile-area-results b-listbox" id="profile-area-results" role="listbox" aria-label="Cities" hidden></ul></div></div><small class="profile-edit-helper" data-area-status role="status">${escapeHtml(AREA_HELPER)}</small></div>
        ${chipPickerMarkup({ id: 'profile-interests-edit', label: 'INTERESTS', listLabel: 'Your interests', placeholder: 'Add an interest: type to search', helper: `Pick 1 to ${MAX_INTERESTS}. You can change them up to 3 times a day. Private interests are never shown.` })}
        ${chipPickerMarkup({ id: 'profile-looking-edit', label: 'LOOKING FOR', listLabel: 'What you are looking for', placeholder: 'Add: pick a suggestion or type your own', helper: `Up to ${LOOKING_FOR_MAX}. Members see these on your card.` })}
        <label><span>PROFILE PHOTO</span><input class="b-file" name="photoFile" type="file" accept="image/*" aria-describedby="profile-photo-error profile-photo-status" /><small class="profile-edit-helper" id="profile-photo-status" role="status"></small><small class="media-inline-error" id="profile-photo-error" role="alert" hidden></small></label>
        ${profileCoverPicker(currentCover)}
      </div>
      <p class="profile-edit-feedback" id="profile-edit-feedback" role="status"></p>
      <div class="profile-edit-actions"><button type="button" class="profile-edit-cancel" data-profile-edit-close>CANCEL</button><button type="submit" class="profile-edit-save">SAVE CHANGES <span>↗</span></button></div>
    </form>
  </div>`;
  document.body.append(modal);
  const close = () => modal.remove();
  modal.querySelectorAll('[data-profile-edit-close]').forEach((button) => button.addEventListener('click', close));
  wireAreaChanger(modal);
  const interestEdit = wireInterestEditor(modal);
  const lookingEdit = wireLookingForEditor(modal);
  const workEdit = wireWorkEditor(modal, workCache.get(String(memberProfile.id)) || null);
  if (!workCache.has(String(memberProfile.id)) && memberProfile.id) {
    memberWork([memberProfile.id]).then(({ data }) => {
      const row = (data || [])[0];
      const work = row ? normalizeWork(row) : null;
      workCache.set(String(memberProfile.id), work);
      if (modal.isConnected) workEdit.fill(work);
    });
  }
  const bioField = modal.querySelector('textarea[name="bio"]');
  // D-137: 1 to 20 words, counted live ("8/20 words"); past 20 a quiet note shows and Save is refused.
  const syncBioWords = () => {
    if (!bioField) return;
    const w = bioWords(bioField.value);
    const count = modal.querySelector('[data-bio-count]');
    const limit = modal.querySelector('[data-bio-limit]');
    if (count) count.textContent = w.label;
    if (limit) limit.textContent = w.message ? ` · ${w.message}` : '';
    bioField.toggleAttribute('aria-invalid', w.over);
    modal.querySelector('[data-bio-helper]')?.classList.toggle('is-over', w.over);
  };
  bioField?.addEventListener('input', syncBioWords);
  syncBioWords();
  // D-113: an emoji panel under the bio (emoji-field.js).
  if (bioField) attachEmojiPicker(bioField, { label: 'Add an emoji to your bio', after: bioField.parentElement.querySelector('.profile-edit-helper') || bioField });
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
  // "Frame your photo" (D-080): a picked photo opens the crop dialog first; only the framed square is ever uploaded.
  // Cancel clears the pick, so nothing is uploaded. A file that cannot be decoded shows the inline photo error.
  const photoInput = modal.querySelector('[name="photoFile"]');
  const photoStatus = modal.querySelector('#profile-photo-status');
  let framedPhoto = null;
  photoInput?.addEventListener('change', async () => {
    const picked = photoInput.files?.[0] || null;
    const photoError = modal.querySelector('#profile-photo-error');
    framedPhoto = null;
    photoStatus.textContent = '';
    photoError.hidden = true;
    photoError.textContent = '';
    if (!picked) return;
    // The framer is a separate chunk. If it cannot load, say so and keep nothing: never upload an unframed photo, and
    // never blame the photo for a network problem (fix round 1, M1).
    let openPhotoCrop;
    try {
      ({ openPhotoCrop } = await import('./photo-crop.js'));
    } catch {
      photoInput.value = '';
      photoError.textContent = PHOTO_FRAMER_ERROR;
      photoError.hidden = false;
      photoInput.focus();
      return;
    }
    try {
      const framed = await openPhotoCrop(picked, { returnFocus: photoInput });
      if (!framed) { photoInput.value = ''; return; }
      framedPhoto = framed;
      photoStatus.textContent = 'Photo framed. Save changes to use it.';
    } catch (error) {
      photoInput.value = '';
      photoError.textContent = error instanceof ImageProcessingError ? error.message : PHOTO_ERROR_MESSAGE;
      photoError.hidden = false;
      photoInput.focus();
    }
  });
  modal.querySelector('#profile-edit-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = form.querySelector('#profile-edit-feedback');
    const submit = form.querySelector('[type="submit"]');
    const formData = new FormData(form);
    const nextProfile = {
      ...memberProfile,
      name: String(formData.get('name') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      experience: String(formData.get('experience') || '').trim(),
      lookingFor: lookingEdit.picks.join(', '),
    };
    // Covers come only from the provided set (D-080): the picked preset path, or the stored value when unchanged.
    const coverChoice = String(formData.get('coverChoice') || '');
    if (coverChoice && coverChoice !== currentCover) nextProfile.coverUrl = coverChoice;
    const photoFile = framedPhoto;
    if (!nextProfile.name) { feedback.textContent = 'Please add your name.'; return; }
    // D-137: a bio is 1 to 20 words. Checked before anything is saved.
    if (bioField) {
      const w = bioWords(bioField.value);
      // A member who never wrote one (an account from before signup asked for it) can still save other changes.
      const blankAndNeverSaved = w.empty && !cleanBio(memberProfile.bio);
      if (!w.ok && !blankAndNeverSaved) { feedback.textContent = w.over ? `Keep your bio to ${BIO_WORDS_MAX} words or fewer.` : `Bio: ${BIO_COPY.empty.toLowerCase()}`; bioField.focus(); return; }
    }
    // Interests first (the one save with a daily limit): when it is refused nothing else is saved, and the dialog stays.
    const interestPlan = interestEdit.ready ? planInterestSave(interestEdit.saved, interestEdit.picks) : { unchanged: true };
    if (interestPlan.error) { feedback.textContent = 'Pick at least one interest.'; form.querySelector('[data-interest-search]')?.focus(); return; }
    const photoError = form.querySelector('#profile-photo-error');
    photoError.hidden = true;
    photoError.textContent = '';
    setBusy(submit, true);
    feedback.textContent = 'Saving your profile...';
    if (!interestPlan.unchanged) {
      const { error: interestError } = await setMemberInterests(interestPlan.payload);
      if (interestError) {
        setBusy(submit, false);
        feedback.textContent = /try again later|PT429/i.test(`${interestError.code || ''} ${interestError.message || ''}`) ? INTEREST_LIMIT_COPY : "Your interests couldn't be saved. Please try again.";
        return;
      }
      interestEdit.saved = interestPlan.payload.map((row) => ({ ...row, label: interestEdit.labels.get(row.interest_id) || '' }));
    }
    const nextBio = bioField ? cleanBio(bioField.value) : null;
    if (bioField && nextBio !== cleanBio(memberProfile.bio)) {
      const { error: bioError } = await supabase.from('profiles').update({ bio: nextBio || null }).eq('id', memberProfile.id);
      if (bioError) { setBusy(submit, false); feedback.textContent = /bio_words|20 words/i.test(String(bioError.message)) ? `Keep your bio to ${BIO_WORDS_MAX} words or fewer.` : "Your bio couldn't be saved. Please try again."; return; }
      nextProfile.bio = nextBio;
    }
    // D-140: title and company (set_my_work). Before 0036 there is nothing to save.
    if (workEdit.changed()) {
      const { error: workError } = await setMyWork(cleanTitle(workEdit.state.title), workEdit.state.companyId || null);
      if (workError && !isMissingFunction(workError)) { setBusy(submit, false); feedback.textContent = "Your company couldn't be saved. Please try again."; return; }
      workCache.delete(String(memberProfile.id));
      requestWork();
    }
    const { data, error } = await saveProfile(memberProfile.id, nextProfile, photoFile, { photoUrl: memberProfile.photoUrl });
    if (error) {
      setBusy(submit, false);
      if (error instanceof ImageProcessingError) {
        // Inline beside the photo field (nothing was uploaded).
        photoError.textContent = error.message;
        photoError.hidden = false;
        feedback.textContent = '';
        form.querySelector('[name="photoFile"]')?.focus();
        return;
      }
      feedback.textContent = error.message || 'Profile could not be saved.';
      return;
    }
    const savedProfile = data ? rowToProfile(data) : {};
    const previousLookingFor = memberProfile.lookingFor || '';
    memberProfile = { ...memberProfile, ...nextProfile, ...savedProfile, id: memberProfile.id };
    window.localStorage.setItem('brivia-member-profile', JSON.stringify(memberProfile));
    close();
    renderProfile();
    if (!interestPlan.unchanged) {
      // skills is server-owned (set_member_interests writes it): re-read it, and the interests card.
      loadProfileInterests();
      supabase.from('profiles').select('skills').eq('id', memberProfile.id).maybeSingle().then(({ data: row }) => {
        if (row) { memberProfile = { ...memberProfile, skills: rowToProfile({ ...row, id: memberProfile.id }).skills }; window.localStorage.setItem('brivia-member-profile', JSON.stringify(memberProfile)); renderProfile(); }
      });
      deck.ids = []; deck.end = null; refillDeck();  // the deck matches on interests: start it again
    }
    showToast('Profile updated and saved.');
    // D-141: Hiring / Can Give Referrals just added opens Add a role; Job Referral or Job Opportunities opens the roles
    // sheet; removing them withdraws the roles you're open to, or (after a confirm) closes your roles.
    if (hiring) void hiring.afterLookingForSaved(memberProfile.lookingFor || '', previousLookingFor);
  });
};

// PRIVACY & ACCOUNT (Iteration 4, Task 9; R2, R5). The dialogs live in privacy-account.js; this wires them to Supabase.
const REAUTH_DELETE_KEY = 'brivia-reauth-delete'; // sessionStorage marker: reopen the delete dialog after Google re-auth
const privacyDeps = (session) => ({
  user: session.user,
  fetchConsentAt: () => fetchSensitiveConsentAt(session.user.id),
  withdrawConsent: () => setSensitiveConsent(false),
  // The server deleted the private interests: re-read the own row so skills (server-owned) are not stale.
  onWithdrawn: async () => {
    const { data } = await supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
    if (data) { memberProfile = { ...memberProfile, skills: rowToProfile(data).skills }; window.localStorage.setItem('brivia-member-profile', JSON.stringify(memberProfile)); renderProfile(); }
    loadProfileInterests(); // the private ones are gone and their points moved
  },
  runDeletion: () => deleteAccount({
    storage: supabase.storage,
    rpc: (name, args) => supabase.rpc(name, args),
    signOut: (options) => supabase.auth.signOut(options),
    clearLocal: () => clearBriviaKeys(window.localStorage, window.sessionStorage), // also the sb-*-auth-token keys
    buckets: DELETE_BUCKETS,
    uid: session.user.id,
  }),
  signInWithPassword: (email, password) => supabase.auth.signInWithPassword({ email, password }),
  startGoogle: async () => {
    try { window.sessionStorage.setItem(REAUTH_DELETE_KEY, reauthMarker(session.user.id)); } catch { /* the member can reopen the dialog by hand */ }
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${window.location.origin}/auth.html`, queryParams: { prompt: 'select_account' } } });
    if (error) { try { window.sessionStorage.removeItem(REAUTH_DELETE_KEY); } catch { /* ignore */ } throw error; }
  },
  onDeleted: () => window.location.assign('/privacy.html?deleted=1'),
});
const openPrivacy = async (trigger, { autoDelete = false } = {}) => {
  if (!supabase) return;
  const { data } = await supabase.auth.getSession();
  if (!data?.session) return;
  openPrivacyAccount({ trigger, deps: privacyDeps(data.session), autoDelete });
};

const logoutMember = async () => {
  if (supabase && nearbyStatus !== 'off') { try { await nearbyClear(); } catch { /* the 20-minute expiry still applies */ } }
  crossingPaths?.stop();
  if (supabase) await supabase.auth.signOut();
  window.localStorage.removeItem('brivia-member-profile');
  chatMediaUrls().clear();
  window.location.href = '/auth.html';
};

const openNotificationSettings = () => {
  if (document.querySelector('#profile-notification-settings-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'profile-notification-settings-modal';
  modal.className = 'profile-settings-modal';
  modal.innerHTML = `<div class="profile-settings-dialog notification-settings-dialog" role="dialog" aria-modal="true" aria-labelledby="notification-settings-title">
    <button type="button" class="profile-settings-close" aria-label="Close">×</button>
    <p class="profile-edit-kicker">THE BRIVIA CLUB / SETTINGS</p>
    <h2 id="notification-settings-title">Your <em>signals.</em></h2>
    <p class="profile-settings-note">Choose how the club keeps you updated. Chat messages will still be available in your inbox when alerts are off.</p>
    <label class="settings-toggle-row"><span><strong>MESSAGE NOTIFICATIONS</strong><small>Get an alert when someone sends you a message.</small></span><input id="profile-notifications-toggle" type="checkbox" /><i aria-hidden="true"></i></label>
    <label class="settings-toggle-row" data-presence-setting hidden><span><strong>SHOW WHEN I'M ACTIVE</strong><small>Your connections see a dot when you're here. Turn it off and you won't see theirs either.</small></span><input id="profile-presence-toggle" type="checkbox" /><i aria-hidden="true"></i></label>
    <label class="settings-toggle-row" data-receipts-setting hidden><span><strong>READ RECEIPTS</strong><small>Others see when you've read their messages. Turn it off and you won't see when they've read yours either.</small></span><input id="profile-receipts-toggle" type="checkbox" /><i aria-hidden="true"></i></label>
    <label class="settings-toggle-row" data-push-setting><span><strong>WEB NOTIFICATIONS</strong><small>Get a notification on this device when someone messages you, crosses your path, or likes or comments on your note, even when Brivia is closed. Separate from location.</small><small class="settings-nearby-status" data-push-status role="status"></small></span><input id="profile-push-toggle" type="checkbox" /><i aria-hidden="true"></i></label>
    <label class="settings-toggle-row"><span><strong>NOTIFICATION SOUND</strong><small>A soft sax chime when a notification arrives while Brivia is open. On this device.</small></span><input id="profile-sound-toggle" type="checkbox" /><i aria-hidden="true"></i></label>
    <label class="settings-toggle-row"><span><strong>SWIPE &amp; DECK SOUNDS</strong><small>A short note when you pass or pitch, and when your deck is dealt. On this device.</small></span><input id="profile-swipe-sound-toggle" type="checkbox" /><i aria-hidden="true"></i></label>
    <label class="settings-toggle-row" data-push-sound-setting><span><strong>PUSH NOTIFICATION SOUND</strong><small>Your device's own sound for Brivia notifications when Brivia is closed. Off: they arrive silently. On iPhone, set this in Settings, Notifications.</small></span><input id="profile-push-sound-toggle" type="checkbox" /><i aria-hidden="true"></i></label>
    <label class="settings-volume-row" data-sound-volume><span><strong>SOUND VOLUME</strong><small data-sound-volume-value></small></span><input id="profile-sound-volume" type="range" min="0" max="100" step="5" /></label>
    <label class="settings-toggle-row" data-nearby-setting hidden><span><strong>CROSSING PATHS</strong><small>Discover when other Brivia members are nearby. Only members who enable this feature can discover you.</small><small class="settings-nearby-status" data-nearby-status role="status"></small></span><input id="profile-nearby-toggle" type="checkbox" /><i aria-hidden="true"></i></label>
    <p class="profile-settings-feedback" id="notification-settings-feedback" role="status"></p>
  </div>`;
  document.body.append(modal);
  const toggle = modal.querySelector('#profile-notifications-toggle');
  const feedback = modal.querySelector('#notification-settings-feedback');
  const close = () => modal.remove();
  toggle.checked = areNotificationsEnabled();
  modal.querySelector('.profile-settings-close')?.addEventListener('click', close);
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
  toggle.addEventListener('change', () => {
    setNotificationsEnabled(toggle.checked);
    feedback.textContent = toggle.checked ? 'Notifications turned on.' : 'Notifications turned off.';
  });
  // D-110: the active-status switch shows once 0018 answers; its own state lives on the server.
  const presenceRow = modal.querySelector('[data-presence-setting]');
  const presenceToggle = modal.querySelector('#profile-presence-toggle');
  myPresenceVisible().then(({ data, error }) => {
    if (!modal.isConnected || error) return;
    presenceToggle.checked = data !== false;
    presenceRow.hidden = false;
  });
  presenceToggle.addEventListener('change', async () => {
    const want = presenceToggle.checked;
    presenceToggle.disabled = true;
    const { error } = await setPresenceVisible(want);
    presenceToggle.disabled = false;
    if (error) { presenceToggle.checked = !want; showToast('That setting could not be saved. Please try again.'); return; }
    feedback.textContent = want ? 'Your connections can see when you are active.' : 'Active status is off. You will not see others either.';
    presence?.refresh();
  });
  // D-151 (0043): Read receipts, both ways. Hidden until the server answers (before 0043 it stays hidden).
  const receiptsRow = modal.querySelector('[data-receipts-setting]');
  const receiptsToggle = modal.querySelector('#profile-receipts-toggle');
  myReadReceipts().then(({ data, error }) => {
    if (error || !receiptsRow) return;
    receiptsToggle.checked = data !== false;
    receiptsRow.hidden = false;
  }).catch(() => {});
  receiptsToggle?.addEventListener('change', async () => {
    const want = receiptsToggle.checked;
    receiptsToggle.disabled = true;
    const { error } = await setReadReceipts(want);
    receiptsToggle.disabled = false;
    if (error) { receiptsToggle.checked = !want; showToast('That setting could not be saved. Please try again.'); return; }
    feedback.textContent = want ? 'Read receipts are on.' : "Read receipts are off. You won't see when others have read yours either.";
  });
  // D-134: web notifications on this device (independent of location) and the chime.
  const pushToggle = modal.querySelector('#profile-push-toggle');
  const pushStatus = modal.querySelector('[data-push-status]');
  const soundToggle = modal.querySelector('#profile-sound-toggle');
  const volumeInput = modal.querySelector('#profile-sound-volume');
  const volumeValue = modal.querySelector('[data-sound-volume-value]');
  const showVolume = () => {
    volumeValue.textContent = `${volumeInput.value}%`;
    volumeInput.setAttribute('aria-valuetext', `${volumeInput.value} percent`);
    volumeInput.disabled = !soundToggle.checked && !swipeSoundToggle.checked;
  };
  const swipeSoundToggle = modal.querySelector('#profile-swipe-sound-toggle');
  const pushSoundToggle = modal.querySelector('#profile-push-sound-toggle');
  soundToggle.checked = soundEnabled();
  swipeSoundToggle.checked = interactionSoundEnabled();
  pushSoundToggle.checked = pushSoundEnabled();
  volumeInput.value = String(soundVolume());
  showVolume();
  soundToggle.addEventListener('change', () => {
    setSoundEnabled(soundToggle.checked);
    chime.unlock();
    if (soundToggle.checked) chime.preview();
    showVolume();
    feedback.textContent = soundToggle.checked ? 'Notification sound is on for this device.' : 'Notification sound is off for this device.';
  });
  swipeSoundToggle.addEventListener('change', () => {
    setInteractionSoundEnabled(swipeSoundToggle.checked);
    chime.unlock();
    if (swipeSoundToggle.checked) chime.swipe('pitch');
    showVolume();
    feedback.textContent = swipeSoundToggle.checked ? 'Swipe sounds are on for this device.' : 'Swipe sounds are off for this device.';
  });
  pushSoundToggle.addEventListener('change', async () => {
    await setPushSoundEnabled(pushSoundToggle.checked);
    feedback.textContent = pushSoundToggle.checked ? 'Brivia notifications use your device sound.' : 'Brivia notifications arrive silently on this device.';
  });
  // Adjusting: saved as it moves, previewed once it is let go.
  volumeInput.addEventListener('input', () => { setSoundVolume(volumeInput.value); showVolume(); });
  volumeInput.addEventListener('change', () => { chime.unlock(); if (!chime.preview()) chime.swipe('pitch'); });
  const support = pushSupport();
  if (support !== 'ready') { pushToggle.disabled = support === 'unsupported'; pushStatus.textContent = pushCopy(support) || ''; }
  webPush.isOn().then((on) => { if (modal.isConnected) pushToggle.checked = on; }).catch(() => {});
  // D-245: on an iPhone browser tab the switch used to be greyed out and did nothing. A tap now opens the steps for this
  // browser (Safari, Chrome, or inside another app), right under the row.
  const showInstallSteps = () => {
    const row = modal.querySelector('[data-push-setting]');
    let guide = modal.querySelector('[data-push-install]');
    if (!guide) {
      const browser = iosBrowser();
      guide = document.createElement('div');
      guide.className = 'push-install';
      guide.dataset.pushInstall = '';
      guide.setAttribute('role', 'region');
      guide.setAttribute('aria-label', 'Turn on notifications on iPhone');
      guide.innerHTML = `<p class="push-install-title">Get Brivia notifications on your iPhone</p><ol>${installSteps(browser).map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`
        + (browser === 'safari' || browser === 'chrome' ? '' : '<button type="button" class="push-install-copy" data-push-copy>Copy the Brivia link</button>')
        + '<p class="push-install-note">Apple allows website notifications only from the Home Screen icon (iOS 16.4 or later).</p>';
      row.insertAdjacentElement('afterend', guide);
      guide.querySelector('[data-push-copy]')?.addEventListener('click', async (event) => {
        try { await navigator.clipboard.writeText('https://thebriviaclub.com/app.html'); event.currentTarget.textContent = 'Link copied. Paste it in Safari'; } catch { event.currentTarget.textContent = 'thebriviaclub.com'; }
      });
    }
    guide.hidden = false;
    guide.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  pushToggle.addEventListener('change', async () => {
    if (pushSupport() === 'ios-install') { pushToggle.checked = false; showInstallSteps(); return; }
    const want = pushToggle.checked;
    pushToggle.disabled = true;
    const result = want ? await webPush.enable() : await webPush.disable();
    pushToggle.disabled = false;
    if (want && !result.ok) {
      pushToggle.checked = false;
      pushStatus.textContent = pushCopy(result.reason) || 'Notifications could not be turned on. Please try again.';
      return;
    }
    pushStatus.textContent = '';
    feedback.textContent = want ? 'Web notifications are on for this device.' : 'Web notifications are off for this device.';
  });
  // D-119: Crossing paths. Shown once 0021 answers; turning it on goes through the explainer, then the browser prompt.
  const nearbyRow = modal.querySelector('[data-nearby-setting]');
  const nearbyToggle = modal.querySelector('#profile-nearby-toggle');
  const nearbyStatusLine = modal.querySelector('[data-nearby-status]');
  const paintNearbyStatus = () => {
    if (!modal.isConnected) { document.removeEventListener('brivia:nearby-status', paintNearbyStatus); return; }
    if (nearbyStatus === 'unavailable-server') { nearbyRow.hidden = true; return; }
    nearbyStatusLine.textContent = nearbyToggle.checked && nearbyStatus.startsWith('paused-') ? pausedCopy(nearbyStatus.slice(7)) : '';
  };
  document.addEventListener('brivia:nearby-status', paintNearbyStatus);
  myNearbySetting().then(({ data, error }) => {
    if (!modal.isConnected || error) return;
    nearbyToggle.checked = data === true;
    nearbyRow.hidden = false;
    paintNearbyStatus();
  });
  const saveNearby = async (want) => {
    nearbyToggle.disabled = true;
    const saved = await setCrossingPaths(want);
    nearbyToggle.disabled = false;
    if (!saved) { nearbyToggle.checked = !want; return; }
    nearbyToggle.checked = want;
    feedback.textContent = want
      ? 'Crossing Paths is on. Members around you who turned it on can discover you, and you them.'
      : 'Crossing Paths is off. You no longer appear in Nearby, and your location is not shared.';
    paintNearbyStatus();
  };
  nearbyToggle.addEventListener('change', () => {
    if (!nearbyToggle.checked) { saveNearby(false); return; }
    nearbyToggle.checked = false;   // stays off until the member confirms in the explainer
    openCrossingPathsExplainer({ onConfirm: () => saveNearby(true), returnFocus: nearbyToggle });
  });
};

// The explainer before Crossing paths turns on (spec §8): who sees it, what they see, how to turn it off.
const openCrossingPathsExplainer = ({ onConfirm, returnFocus } = {}) => {
  if (document.querySelector('#crossing-paths-explainer')) return;
  const modal = document.createElement('div');
  modal.id = 'crossing-paths-explainer';
  modal.className = 'profile-settings-modal crossing-paths-modal';
  modal.innerHTML = `<div class="profile-settings-dialog crossing-paths-dialog" role="dialog" aria-modal="true" aria-labelledby="crossing-paths-title">
    <button type="button" class="profile-settings-close" aria-label="Close">×</button>
    <h2 id="crossing-paths-title">Crossing <em>paths.</em></h2>
    <ul class="crossing-paths-points">
      <li><strong>Discover people around you.</strong> Members within 5 km who turned this on too can find you in Nearby, and you them. Members who keep it off never see you, and you never see them.</li>
      <li><strong>Never your exact place.</strong> Others see only your city and roughly how far you are (under 1 km, 1–3 km or 3–5 km). We keep a rough ~1 km area for 20 minutes, then forget it. No location history.</li>
      <li><strong>Connections get a quiet alert</strong> when you are near each other. Nobody can connect with you unless you both agree.</li>
      <li><strong>Only while Brivia is open.</strong> Turn it off any time and you leave Nearby at once.</li>
    </ul>
    <div class="crossing-paths-buttons">
      <button type="button" class="crossing-paths-later" data-nearby-later>Not now</button>
      <button type="button" class="crossing-paths-confirm" data-nearby-confirm>Turn on</button>
    </div>
  </div>`;
  document.body.append(modal);
  const close = () => { modal.remove(); document.removeEventListener('keydown', onKey); returnFocus?.focus(); };
  function onKey(event) { if (event.key === 'Escape') { event.stopPropagation(); close(); } }
  document.addEventListener('keydown', onKey);
  modal.querySelector('.profile-settings-close').addEventListener('click', close);
  modal.querySelector('[data-nearby-later]').addEventListener('click', close);
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
  modal.querySelector('[data-nearby-confirm]').addEventListener('click', () => { close(); onConfirm?.(); });
  modal.querySelector('[data-nearby-confirm]').focus();
};

const openBlockedUsersManager = () => {
  if (document.querySelector('#profile-blocked-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'profile-blocked-modal';
  modal.className = 'profile-settings-modal';
  modal.innerHTML = `<div class="profile-settings-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-settings-title">
    <button type="button" class="profile-settings-close" aria-label="Close">×</button>
    <p class="profile-edit-kicker">THE BRIVIA CLUB / SETTINGS</p>
    <h2 id="profile-settings-title">Blocked <em>users.</em></h2>
    <p class="profile-settings-note">Manage members you have blocked from starting new conversations.</p>
    <p class="profile-settings-note">Unblocking doesn't cancel a report you've made.</p>
    <div class="profile-block-user-list"></div>
    <p class="profile-settings-feedback" role="status"></p>
  </div>`;
  document.body.append(modal);
  const list = modal.querySelector('.profile-block-user-list');
  const feedback = modal.querySelector('.profile-settings-feedback');
  const close = () => modal.remove();
  modal.querySelector('.profile-settings-close')?.addEventListener('click', close);
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
  const renderList = () => {
    const blockedIds = readBlockedUserIds();
    // The candidate RPCs hide blocked members, so a blocked id may have no loaded card: list it anyway.
    const members = [...blockedIds].map((id) => findPersonById(id) || { id, name: 'Blocked member', city: '' });
    list.innerHTML = members.length ? members.map((person) => {
      return `<div class="profile-block-user-row"><div><strong>${escapeHtml(person.name)}</strong><span>${escapeHtml(person.city || 'Brivia member')}</span></div><button type="button" data-block-user-id="${escapeHtml(person.id)}">UNBLOCK</button></div>`;
    }).join('') : '<p class="profile-settings-empty">No blocked users.</p>';
    list.querySelectorAll('[data-block-user-id]').forEach((button) => button.addEventListener('click', async () => {
      const personId = button.dataset.blockUserId;
      button.disabled = true;
      feedback.textContent = 'Unblocking member...';
      const remoteResult = await saveRemoteBlock(personId, false);
      if (remoteResult.error) {
        feedback.textContent = blockedDatabaseMessage(remoteResult.error);
        button.disabled = false;
        return;
      }
      const nextIds = readBlockedUserIds();
      nextIds.delete(String(personId));
      saveBlockedUserIds(nextIds);
      restoreConversation(personId);
      feedback.textContent = 'Member unblocked.';
      renderList();
      renderChats();
    }));
  };
  renderList();
};

const openConnectionsManager = () => {
  if (document.querySelector('#profile-connections-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'profile-connections-modal';
  modal.className = 'profile-settings-modal';
  modal.innerHTML = `<div class="profile-settings-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-connections-title">
    <button type="button" class="profile-settings-close" aria-label="Close">×</button>
    <p class="profile-edit-kicker">THE BRIVIA CLUB / SETTINGS</p>
    <h2 id="profile-connections-title">Your <em>connections.</em></h2>
    <p class="profile-settings-note">Remove a member from your connections. This also removes the conversation from your active threads.</p>
    <div class="profile-connection-list"></div>
    <p class="profile-settings-feedback" role="status"></p>
  </div>`;
  document.body.append(modal);
  const list = modal.querySelector('.profile-connection-list');
  const feedback = modal.querySelector('.profile-settings-feedback');
  const close = () => modal.remove();
  modal.querySelector('.profile-settings-close')?.addEventListener('click', close);
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });

  const renderList = () => {
    const members = people.filter((person) => remoteConnectionIds.some((id) => String(id) === String(person.id)));
    list.innerHTML = members.length ? members.map((person) => {
      return `<div class="profile-connection-row"><div class="profile-connection-member">${renderAvatar(person, 'profile-connection-avatar')}<div class="profile-connection-copy"><strong>${escapeHtml(person.name)}</strong><span>${escapeHtml(person.role || person.city || 'Brivia member')}</span></div></div><button type="button" class="profile-connection-remove" data-remove-connection-id="${escapeHtml(person.id)}">REMOVE</button></div>`;
    }).join('') : '<p class="profile-settings-empty">No active connections.</p>';

    list.querySelectorAll('[data-remove-connection-id]').forEach((button) => button.addEventListener('click', async () => {
      const person = members.find((item) => String(item.id) === String(button.dataset.removeConnectionId));
      if (!person || !window.confirm(`Remove ${person.name} from your connections?`)) return;
      button.disabled = true;
      feedback.textContent = 'Removing connection...';
      const remoteResult = await removeRemoteConnection(person);
      if (remoteResult.error) {
        feedback.textContent = /row-level security|policy|permission denied/i.test(remoteResult.error.message || '')
          ? 'Removal is not enabled yet. Run the SQL files in supabase/migrations/ (in order) in the Supabase SQL Editor.'
          : `Connection could not be removed: ${remoteResult.error.message}`;
        button.disabled = false;
        return;
      }
      rememberRemovedConnection(person);
      removeConnectionFromState(person);
      feedback.textContent = 'Connection removed.';
      renderList();
      showToast(`Connection with ${person.name} removed.`);
    }));
  };
  renderList();
};

const openRemovedConnectionsManager = () => {
  if (document.querySelector('#profile-removed-connections-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'profile-removed-connections-modal';
  modal.className = 'profile-settings-modal';
  modal.innerHTML = `<div class="profile-settings-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-removed-connections-title">
    <button type="button" class="profile-settings-close" aria-label="Close">×</button>
    <p class="profile-edit-kicker">THE BRIVIA CLUB / SETTINGS</p>
    <h2 class="profile-removed-connections-title" id="profile-removed-connections-title">Removed <em>connections.</em></h2>
    <p class="profile-settings-note">Members you have removed from your connections are listed here.</p>
    <div class="profile-connection-list"></div>
  </div>`;
  document.body.append(modal);
  const list = modal.querySelector('.profile-connection-list');
  const close = () => modal.remove();
  modal.querySelector('.profile-settings-close')?.addEventListener('click', close);
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
  const renderList = () => {
    const records = readRemovedConnections();
    list.innerHTML = records.length ? records.map((record) => {
      const person = findPersonById(record.id) || { id: record.id, name: record.name, image: record.image };
      const removedDate = new Date(record.removedAt);
      const dateLabel = Number.isNaN(removedDate.getTime()) ? '' : removedDate.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' });
      return `<div class="profile-connection-row profile-removed-connection-row"><div class="profile-connection-member">${renderAvatar(person, 'profile-connection-avatar')}<div class="profile-connection-copy"><strong>${escapeHtml(record.name || person.name)}</strong><span>Removed${dateLabel ? ` on ${escapeHtml(dateLabel)}` : ''}</span></div></div></div>`;
    }).join('') : '<p class="profile-settings-empty">No removed connections yet.</p>';
  };
  renderList();
};

// The profile column (Phase C, Task 5): "Complete your profile", "Your interests", "Looking for", "Experience".
// my_interests() is read once per profile visit (setView), and once after sign-in when the page opens on the profile.
let profileInterests = { status: 'idle', rows: [] };
let profileInterestsTicket = 0;
const PASSION_BUDGET = 20;
const splitList = (value) => (Array.isArray(value) ? value : String(value || '').split(',')).map((item) => String(item).trim()).filter(Boolean);
// Interests the checklist counts: the loaded my_interests() rows, or the public display copy (profiles.skills) until then.
const checklistInterests = () => (profileInterests.status === 'ready' ? profileInterests.rows : splitList(memberProfile.skills));
const loadProfileInterests = async () => {
  if (!memberProfile.id) return; // signed-in data is not here yet: loadSupabaseCommunity() loads them
  const ticket = ++profileInterestsTicket;
  profileInterests = { status: 'loading', rows: profileInterests.rows };
  renderProfileInterests();
  const { data, error } = await fetchMyInterests();
  if (ticket !== profileInterestsTicket) return;
  profileInterests = error ? { status: 'error', rows: [] } : { status: 'ready', rows: Array.isArray(data) ? data : [] };
  renderProfileInterests();
  renderProfileChecklist();
};
// The loading state: the shared chip skeleton (Phase C Task 6); the section is aria-busy meanwhile.
const interestsPlaceholder = () => `<p class="profile-sr" role="status">Loading your interests</p>${skeletonMarkup('chips', 3)}`;
const renderProfileChecklist = () => {
  const box = document.querySelector('#profile-checklist');
  if (!box) return;
  const result = profileChecklist(memberProfile, checklistInterests(), defaultCoverUrl, normalizeCoverUrl);
  box.classList.toggle('is-complete', result.complete);
  if (result.complete) { box.innerHTML = '<p class="profile-checklist-done" id="profile-checklist-title">Profile complete</p>'; return; }
  const items = result.items.map((item) => `<li><button type="button" class="profile-checklist-item" data-checklist-item="${item.key}" data-done="${item.done}"><span class="profile-checklist-mark" aria-hidden="true"></span><span class="profile-checklist-label">${escapeHtml(item.label)}</span>${item.done ? '<span class="profile-sr">, done</span>' : ''}</button></li>`).join('');
  box.innerHTML = `<div class="profile-card-head"><h2 class="profile-card-title" id="profile-checklist-title">Complete your profile</h2><span class="profile-checklist-count">${result.done} of ${result.total}</span></div><div class="profile-progress" role="progressbar" aria-labelledby="profile-checklist-title" aria-valuemin="0" aria-valuemax="${result.total}" aria-valuenow="${result.done}" aria-valuetext="${result.done} of ${result.total} done"><i></i></div><ul class="profile-checklist-items">${items}</ul>`;
  box.querySelector('.profile-progress i').style.width = `${Math.round((result.done / result.total) * 100)}%`;
};
const renderProfileInterests = () => {
  const body = document.querySelector('#profile-interests-body');
  if (!body) return;
  const section = body.closest('section');
  section?.setAttribute('aria-busy', String(profileInterests.status === 'loading' || profileInterests.status === 'idle'));
  if (profileInterests.status === 'error') {
    body.innerHTML = '<p class="profile-card-empty" role="alert">Couldn\'t load your interests</p><button type="button" class="profile-card-action" data-interests-retry>Retry</button>';
    return;
  }
  if (profileInterests.status !== 'ready') { body.innerHTML = interestsPlaceholder(); return; }
  const rows = profileInterests.rows;
  if (!rows.length) {
    body.innerHTML = '<p class="profile-card-empty">No interests yet. Your interests and passion points drive who you meet.</p><button type="button" class="profile-card-action" data-profile-edit>Edit your interests</button>';
    return;
  }
  body.innerHTML = `<ul class="profile-interest-list">${rows.map((row) => {
    const points = Math.max(0, Number(row.points) || 0);
    return `<li class="profile-interest" data-interest-row><span class="profile-interest-label">${escapeHtml(row.label || row.interest_id || '')}</span>${row.mode === 'private' ? '<span class="profile-interest-private">Private</span>' : ''}<span class="profile-interest-points">${points} ${points === 1 ? 'point' : 'points'}</span><span class="profile-interest-bar" aria-hidden="true"><i></i></span></li>`;
  }).join('')}</ul>`;
  body.querySelectorAll('.profile-interest-bar i').forEach((bar, index) => {
    const share = Math.min(1, Math.max(0, Number(rows[index].points) || 0) / PASSION_BUDGET);
    bar.style.width = `${Math.round(share * 10000) / 100}%`;
  });
};
const renderProfileLookingFor = () => {
  const body = document.querySelector('#profile-looking-for-body');
  if (!body) return;
  const items = splitList(memberProfile.lookingFor);
  body.innerHTML = items.length
    ? `<ul class="profile-chips">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
    : '<p class="profile-card-empty">Tell members what you are open to.</p><button type="button" class="profile-card-action" data-profile-edit>Say what you\'re looking for</button>';
};
// D-104: the member's bio (shown once 0016 adds the column).
const renderProfileBio = () => {
  const card = document.querySelector('#profile-bio');
  const body = document.querySelector('#profile-bio-body');
  if (!card || !body) return;
  card.hidden = !bioAvailable;
  const bio = String(memberProfile.bio || '').trim();
  body.innerHTML = bio
    ? `<p class="profile-bio-text">${escapeHtml(bio)}</p>`
    : '<p class="profile-card-empty">A line or two about you helps people start a conversation.</p><button type="button" class="profile-card-action" data-profile-edit>Add a bio</button>';
};
const renderProfileExperience = () => {
  const body = document.querySelector('#profile-experience-body');
  if (!body) return;
  const experience = String(memberProfile.experience || '').trim();
  body.innerHTML = experience
    ? `<p class="profile-experience-text">${escapeHtml(experience)}</p>`
    : '<p class="profile-card-empty">Your role, craft or what you are building.</p><button type="button" class="profile-card-action" data-profile-edit>Add your experience</button>';
};
// Resume (polish wave D3): one private PDF per member. `available` is false until 0012 adds profiles.resume_path (the
// card stays hidden); `missing` means the bucket answered "not found" (a calm "coming soon" line, never an error).
const resume = { available: false, missing: false, path: null, info: null, busy: '', pending: null, error: '', focus: '' };
const RESUME_DOC_ICON = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>';
const RESUME_ALERT_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>';
const initResume = (row) => {
  resume.available = Boolean(row) && Object.prototype.hasOwnProperty.call(row, 'resume_path');
  resume.path = resume.available && typeof row.resume_path === 'string' && row.resume_path ? row.resume_path : null;
  renderProfileResume();
  if (!resume.path || !memberProfile.id) return;
  resumeInfo(memberProfile.id).then(({ info, error }) => {
    if (isMissingResumeStore(error)) { resume.available = false; renderProfileResume(); return; }
    if (info) { resume.info = info; renderProfileResume(); return; }
    // The stored path names no file (removed elsewhere): show Upload, and clear the column (best effort).
    if (!error && !resume.busy) { resume.path = null; resume.info = null; renderProfileResume(); clearResumePath(memberProfile.id); }
  });
};
const renderProfileResume = () => {
  const section = document.querySelector('#profile-resume');
  const body = document.querySelector('#profile-resume-body');
  if (!section || !body) return;
  section.hidden = !resume.available;
  memberProfile.resumePath = resume.path || ''; // kept in step for the chat quick-share (D4)
  syncShareToggle(); // "+" hides when there is nothing to share (every call runs after module init)
  if (!resume.available) { body.innerHTML = ''; return; }
  // Keep focus where it was across a re-render (or move it where the last action asked).
  const focusAction = resume.focus || (body.contains(document.activeElement) ? document.activeElement?.dataset?.resumeAction : '');
  resume.focus = '';
  const busy = Boolean(resume.busy);
  if (busy) section.setAttribute('aria-busy', 'true'); else section.removeAttribute('aria-busy');
  if (resume.missing) { body.innerHTML = `<p class="profile-card-empty profile-resume-note">${escapeHtml(COMING_SOON_COPY)}</p>`; return; }
  const errorId = 'profile-resume-error';
  const describedBy = resume.error ? ` aria-describedby="${errorId}"` : '';
  // Busy actions stay focusable (aria-disabled, not disabled), so focus stays on the pressed button; the click
  // handler ignores them while resume.busy is set.
  const disabled = busy ? ' aria-disabled="true"' : '';
  const button = (action, label, tone = '') => `<button type="button" class="profile-resume-button${tone ? ` is-${tone}` : ''}" data-resume-action="${action}"${['upload', 'replace'].includes(action) ? describedBy : ''}${disabled}>${label}</button>`;
  const statusText = { upload: 'Uploading…', remove: 'Removing…', view: 'Opening…' }[resume.busy] || '';
  let file;
  if (resume.busy === 'upload' && resume.pending) {
    file = `<div class="profile-resume-file is-busy"><span class="profile-resume-icon">${RESUME_DOC_ICON}</span><div class="profile-resume-text"><p class="profile-resume-name">${escapeHtml(resume.pending.name || RESUME_FILE_NAME)}</p><p class="profile-resume-meta">${escapeHtml(formatResumeSize(resume.pending.size))}</p></div></div><div class="profile-resume-progress" aria-hidden="true"><i></i></div>`;
  } else if (resume.path) {
    file = `<div class="profile-resume-file"><span class="profile-resume-icon is-filled">${RESUME_DOC_ICON}</span><div class="profile-resume-text"><p class="profile-resume-name">${RESUME_FILE_NAME}</p><p class="profile-resume-meta">${(resumeMetaLine(resume.info || {}) || 'PDF on file').split(', ').map((part) => `<span>${escapeHtml(part)}</span>`).join(', ')}</p></div></div>`;
  } else {
    file = `<div class="profile-resume-file is-empty"><span class="profile-resume-icon">${RESUME_DOC_ICON}</span><p class="profile-resume-lead">Add your resume so a match can see your experience when you choose to share it.</p></div>`;
  }
  const actions = resume.path
    ? `${button('view', 'View', 'primary')}${button('replace', 'Replace')}${button('remove', 'Remove', 'quiet')}`
    : button('upload', 'Upload resume', 'primary');
  const status = `<p class="profile-resume-status" role="status">${statusText}</p>`;
  const error = resume.error ? `<p class="profile-resume-error" id="${errorId}" role="alert">${RESUME_ALERT_ICON}<span>${escapeHtml(resume.error)}</span></p>` : '';
  const privacy = resume.path && !busy ? '<p class="profile-resume-privacy">Private to you. A match can open it only after you share it with them.</p>' : '';
  body.innerHTML = `${file}${error}<div class="profile-resume-actions">${actions}</div>${status}${privacy}`;
  if (focusAction) (body.querySelector(`[data-resume-action="${focusAction}"]`) || body.querySelector('[data-resume-action]'))?.focus();
};
const handleResumeFile = async (file) => {
  if (!file || resume.busy || !memberProfile.id) return;
  resume.busy = 'upload'; // set before the first await, so a second pick or click is ignored meanwhile
  const check = validateResume(file, await readResumeHead(file));
  const origin = resume.path ? 'replace' : 'upload';
  if (!check.ok) { resume.busy = ''; resume.error = check.message; resume.focus = origin; renderProfileResume(); return; }
  resume.error = '';
  resume.pending = { name: file.name, size: file.size };
  resume.focus = origin;
  renderProfileResume();
  const { path, error, fileReplaced } = await uploadResume(memberProfile.id, file, { hadPath: Boolean(resume.path) });
  resume.pending = null;
  if (error && fileReplaced) {
    // The file was replaced but the profile write failed: say so honestly and show the file as it is now.
    const { info } = await resumeInfo(memberProfile.id);
    resume.busy = '';
    resume.info = info || { size: file.size, updatedAt: new Date().toISOString() };
    resume.error = REPLACED_NOT_SAVED_COPY;
    resume.focus = 'replace';
    renderProfileResume();
    return;
  }
  resume.busy = '';
  if (error) {
    if (isMissingResumeStore(error)) resume.missing = true;
    else { resume.error = resumeUploadErrorMessage(error); resume.focus = origin; }
    renderProfileResume();
    return;
  }
  resume.path = path;
  resume.info = { size: file.size, updatedAt: new Date().toISOString() };
  resume.focus = 'view';
  renderProfileResume();
  showToast('Your resume is saved.');
};
const openOwnResume = async () => {
  if (!resume.path || resume.busy) return;
  // Open the tab inside the click (Safari blocks a window.open after an await), then point it at the signed link.
  const tab = window.open('', '_blank');
  if (tab) tab.opener = null;
  resume.error = '';
  resume.busy = 'view';
  resume.focus = 'view';
  renderProfileResume();
  const { url, error } = await resumeSignedUrl(resume.path);
  resume.busy = '';
  resume.focus = 'view';
  if (error || !url) {
    tab?.close();
    resume.error = OPEN_FAILED_COPY;
  } else if (tab) {
    tab.location.href = url;
  } else {
    const link = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener noreferrer' });
    document.body.append(link); link.click(); link.remove();
  }
  renderProfileResume();
};
const removeOwnResume = async () => {
  if (!resume.path || resume.busy || !memberProfile.id) return;
  if (!window.confirm(REMOVE_RESUME_CONFIRM)) return;
  resume.error = '';
  resume.busy = 'remove';
  resume.focus = 'remove';
  renderProfileResume();
  const { error } = await removeResume(memberProfile.id);
  resume.busy = '';
  if (error) { resume.error = REMOVE_FAILED_COPY; resume.focus = 'remove'; } else { resume.path = null; resume.info = null; resume.focus = 'upload'; }
  renderProfileResume();
};
document.querySelector('#profile-resume')?.addEventListener('click', (event) => {
  const action = event.target.closest('[data-resume-action]')?.dataset.resumeAction;
  if (!action || resume.busy) return;
  if (action === 'upload' || action === 'replace') document.querySelector('#profile-resume-input')?.click();
  else if (action === 'view') openOwnResume();
  else if (action === 'remove') removeOwnResume();
});
document.querySelector('#profile-resume-input')?.addEventListener('change', (event) => {
  const input = event.target;
  const file = input.files?.[0];
  input.value = ''; // choosing the same file again still fires change
  handleResumeFile(file);
});
document.querySelector('[data-view="profile"]')?.addEventListener('click', (event) => {
  if (event.target.closest('[data-interests-retry]')) { loadProfileInterests(); return; }
  if (event.target.closest('[data-checklist-item], [data-profile-edit]')) openProfileEditor();
});

// D-141: one hiring instance per signed-in member. boot() asks my_role_intent / my_hiring_roles; before 0037 they are
// missing and everything stays hidden.
function startHiring() {
  if (hiring || !supabase || !memberProfile.id) return;
  hiring = createHiring({
    supabase, escapeHtml, showToast,
    renderAvatar: (...args) => renderAvatar(...args),
    me: () => memberProfile,
    findPersonById: (id) => findPersonById(id),
    chipPickerMarkup: (...args) => chipPickerMarkup(...args),
    wireChipPicker: (...args) => wireChipPicker(...args),
    signalsLeft: () => (Number.isFinite(Number(signalQuota?.remaining)) ? Number(signalQuota.remaining) : undefined),
    onSignalSpent: () => { refreshSignalQuota(); },
    onChange: hiringRefresh,
    onNotificationsChange: () => renderNotifications(),
    openRequests: () => { if (pendingRequests.length) openRequestReview(); else showToast('No asks waiting right now.'); },
    showLens: () => { setView('home'); setHiringLens(true); },
  });
  void hiring.boot();
}
// D-141: "You're hiring" / "Open to roles" on my profile, and HIRING in the hero eyebrow while a banner is live.
function renderProfileHiring() {
  const section = document.querySelector('#profile-hiring');
  if (!section || !hiring) return;
  if (!section.dataset.bound) { hiring.bindOwnCard(section); section.dataset.bound = '1'; }
  hiring.renderOwnCard(section, document.querySelector('.profile-hero-copy .app-eyebrow'));
}
const renderProfile = () => {
  const profile = memberProfile;
  const headerAvatar = document.querySelector('#app-avatar-button');
  if (headerAvatar) {
    // D-145: the member's own photo in the top-right circle; the initials stay as the fallback (no photo, or it fails).
    const photo = safeImageUrl(profile.photoUrl || profile.photo_url || profile.image) || ownPictureUrl(ownSignInPicture);
    const shown = headerAvatar.querySelector('img')?.getAttribute('src');
    if (photo && shown !== photo) {
      const img = document.createElement('img');
      img.referrerPolicy = 'no-referrer'; img.src = photo; img.alt = ''; img.decoding = 'async';
      img.addEventListener('error', () => { headerAvatar.classList.remove('has-photo'); headerAvatar.textContent = headerInitials(memberProfile.name); }, { once: true });
      headerAvatar.replaceChildren(img);
      headerAvatar.classList.add('has-photo');
    } else if (!photo) {
      headerAvatar.classList.remove('has-photo');
      headerAvatar.textContent = headerInitials(profile.name);
    }
    headerAvatar.setAttribute('aria-label', `Open ${profile.name || 'member'} profile`);
  }
  const coverUrl = normalizeCoverUrl(profile.coverUrl || profile.cover_url || profile.cover_image_url) || defaultCoverUrl;
  ensureProfilePhotoEditor();
  document.querySelector('#profile-name').textContent = profile.name || 'New Member';
  const heroEyebrow = document.querySelector('.profile-hero-copy .app-eyebrow');
  if (heroEyebrow) { heroEyebrow.dataset.role = adminIds.has(String(memberProfile.id)) ? 'ADMIN' : 'MEMBER'; if (!heroEyebrow.querySelector('.hiring-bar-icon')) heroEyebrow.textContent = heroEyebrow.dataset.role; }
  // My area as the server names it (my_onboarding_status().place_label), read-only here (D-036). The legacy free-text
  // City/State are neither shown nor editable: no other member can read them, and the area is the server's cell.
  document.querySelector('#profile-location').textContent = areaInputValue(memberPlaceLabel) || 'Your area';  // no "(city-wide)" (D-106)
  const ownWork = document.querySelector('#profile-work');
  if (ownWork && memberProfile.id && ownWork.dataset.workFor !== String(memberProfile.id)) ownWork.dataset.workFor = String(memberProfile.id);
  // D-113: the member's own bio under the name (it replaced the fixed "Same curiosity. Bigger conversations." line);
  // nothing shows until there is one.
  const heroBio = document.querySelector('#profile-hero-bio');
  if (heroBio) { const bio = String(profile.bio || '').trim(); heroBio.textContent = bio; heroBio.hidden = !bio; }
  const profileCover = document.querySelector('#profile-cover-image');
  const safeOwnCover = safeImageUrl(coverUrl) || safeImageUrl(defaultCoverUrl);
  if (profileCover) profileCover.style.backgroundImage = `url("${safeOwnCover}")`;
  const avatar = document.querySelector('#profile-avatar');
  if (avatar) avatar.innerHTML = avatarImage(profile.photoUrl, profile.name) || escapeHtml(initials(profile.name));
  if (avatar && profile.photoName) avatar.title = profile.photoName;
  const account = document.querySelector('#profile-settings-menu .profile-settings-account');
  if (account) { account.querySelector('strong').textContent = profile.email || ''; account.hidden = !profile.email; }
  renderProfileChecklist();
  renderProfileHiring();
  renderProfileInterests();
  renderProfileLookingFor();
  renderProfileExperience();
  renderProfileBio();
  renderProfileResume();
};

let communityPosts = [];
let communityPostAuthors = {};
let communityPostSort = 'newest';
let communityPostsLoaded = false;
let communityPostsLoading = false;
let communityPostPreviewUrl = '';
// D-232: the photo as picked, and the part the member framed (a JPEG File), which is what gets uploaded.
let communityPostPicked = null;
let communityPostFramed = null;
let communityPostAspect = 4 / 5;
// Likes and saves (polish wave C3; tables from 0012): the member's own sets, and whether the tables exist yet.
const communityReactions = { liked: new Set(), saved: new Set(), available: true };
const communityReactionGuard = createReactionGuard();
// A post id from ?post=<id>, opened once the feed has loaded (routeFromUrl).
let pendingPostId = null;
let pendingPostParamRead = false;
const REACTION_FAILED = "That didn't save. Please try again.";
// D-101: counts, liked-by-connections and comment numbers per post (post_activity, 0015). available = false until 0015.
const communityActivity = { map: new Map(), available: true };
const activityFor = (postId) => communityActivity.map.get(String(postId)) || null;
const personName = (id) => {
  if (String(id) === String(memberProfile.id)) return 'You';
  return (findPersonById(id) || communityPostAuthors[id])?.name || '';
};
const activitySummaryFor = (postId) => {
  const a = activityFor(postId);
  if (!a) return '';
  const names = [...(a.likedByMe ? ['You'] : []), ...a.connectionLikers.map(personName)].filter(Boolean);
  return likeSummary(a, names);
};
const refreshCommunityActivity = async () => {
  if (!supabase || !memberProfile.id || !communityActivity.available) return;
  const result = await loadActivity(supabase, communityPosts.map((post) => post.id));
  if (!result.available) { communityActivity.available = false; return; }
  if (result.error) { console.warn('Post activity could not load:', result.error.message); return; }
  communityActivity.map = result.map;
  // Connections who liked a post but are not loaded yet: load their cards so they can be named.
  const missing = [...new Set([...result.map.values()].flatMap((a) => a.connectionLikers))].filter((id) => !personName(id));
  if (missing.length) {
    const { data } = await fetchCandidates(missing);
    (data || []).forEach((row) => { const person = toMemberPerson(row); communityPostAuthors[row.id] = { ...person, id: row.id, image: person.photoUrl || '' }; });
  }
};
// Repaints one card's counts and its likes line in place (focus stays on the button that was pressed).
const paintPostActivity = (postId) => {
  const a = activityFor(postId) || emptyActivity();
  const summary = activitySummaryFor(postId);
  document.querySelectorAll(`#community-post-list .post-card[data-post-id="${CSS.escape(String(postId))}"]`).forEach((card) => {
    for (const [kind, count] of [['like', a.likeCount], ['comment', a.commentCount], ['share', a.shareCount]]) {
      const glyph = card.querySelector(`.post-card-actions [data-post-action="${kind}"] .post-card-glyph`);
      if (!glyph) continue;
      let badge = glyph.querySelector('.post-card-count');
      if (count > 0) {
        if (!badge) { badge = document.createElement('span'); badge.className = 'post-card-count'; badge.dataset.postCount = kind; glyph.append(badge); }
        badge.textContent = countText(count);
      } else badge?.remove();
    }
    const footer = card.querySelector('.post-card-footer');
    if (footer) footer.outerHTML = postFooterMarkup(a, summary, escapeHtml);
    else card.insertAdjacentHTML('beforeend', postFooterMarkup(a, summary, escapeHtml));
  });
};
const bumpActivity = (postId, change) => {
  if (!communityActivity.available) return;
  const a = activityFor(postId) || emptyActivity();
  communityActivity.map.set(String(postId), change(a));
  paintPostActivity(postId);
  paintDetailStats(postId);
};

const formatCommunityPostDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'RECENTLY';
  // This year's posts drop the year ("OCT 21"), so the card's header bar keeps room for the name.
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString([], { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) }).toUpperCase();
};

const bindCommunityProfileTriggers = () => {
  document.querySelectorAll('#community-post-list [data-public-profile-id]').forEach((trigger) => {
    if (trigger.dataset.profileBound === 'true') return;
    const handleProfileOpen = (event) => {
      if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
      if (event.type === 'keydown') event.preventDefault();
      openPublicProfile(communityPostAuthors[trigger.dataset.publicProfileId] || findPersonById(trigger.dataset.publicProfileId), { forcePublic: true });
    };
    trigger.addEventListener('click', handleProfileOpen);
    trigger.addEventListener('keydown', handleProfileOpen);
    trigger.dataset.profileBound = 'true';
  });
};

const renderCommunityPosts = () => {
  const list = document.querySelector('#community-post-list');
  const count = document.querySelector('#community-post-count');
  if (!list) return;
  const sorted = [...communityPosts].sort((first, second) => {
    const firstTime = new Date(first.created_at || 0).getTime();
    const secondTime = new Date(second.created_at || 0).getTime();
    return communityPostSort === 'oldest' ? firstTime - secondTime : secondTime - firstTime;
  });
  if (count) count.textContent = `${String(sorted.length).padStart(2, '0')} ${sorted.length === 1 ? 'POST' : 'POSTS'}`;
  if (!sorted.length) {
    list.innerHTML = '<div class="community-post-empty"><span>✦</span><h2>Start the<br /><em>conversation.</em></h2><p>Share a thought, image, or small win with the club.</p><button type="button" class="community-post-empty-action" data-post-first>Write the first post</button></div>';
    return;
  }
  list.innerHTML = sorted.map((post) => {
    const author = communityPostAuthors[post.author_id] || { id: post.author_id, name: 'Brivia member', image: '' };
    // Only the author's own community-posts Storage file or a shipped preset illustration auto-loads (post-image.js);
    // any other URL shows a placeholder.
    const imageSrc = postImageSrc(post, { isStorageImageUrl, isPresetCoverUrl, normalizeCoverUrl });
    return postCardMarkup(post, author, {
      badge: adminBadge(post.author_id),
      liked: communityReactions.liked.has(post.id),
      saved: communityReactions.saved.has(post.id),
      imageSrc,
      dateLabel: formatCommunityPostDate(post.created_at),
      activity: activityFor(post.id),
      summary: activitySummaryFor(post.id),
      own: Boolean(memberProfile.id) && String(post.author_id) === String(memberProfile.id),
    }, { escapeHtml, renderAvatar });
  }).join('');
  syncReactionAvailability();
  bindCommunityProfileTriggers();
  scheduleCaptionMore();
};

// Like and Save follow the member's own rows. Until 0012 is applied the tables do not exist: both buttons are hidden.
const syncReactionAvailability = () => {
  document.querySelectorAll('#community-post-list [data-post-action="like"], #community-post-list [data-post-action="save"]').forEach((button) => {
    button.hidden = !communityReactions.available;
  });
};
const REACTION_LABELS = { like: ['Like', 'Liked'], save: ['Save', 'Saved'] };
// { pop: true } (a member's own tap that turns Like on) marks the button data-just-liked for one beat, so the pop plays
// once for that tap and never on a render or a reload.
const markReaction = (postId, kind, on, { pop = false } = {}) => {
  const set = kind === 'like' ? communityReactions.liked : communityReactions.saved;
  if (on) set.add(postId); else set.delete(postId);
  document.querySelectorAll(`#community-post-list .post-card[data-post-id="${CSS.escape(String(postId))}"] [data-post-action="${kind}"]`).forEach((button) => {
    button.setAttribute('aria-pressed', String(on));
    const label = button.querySelector('.post-card-label');
    if (label) label.textContent = REACTION_LABELS[kind][on ? 1 : 0];
    if (pop && on && kind === 'like') {
      button.dataset.justLiked = '';
      window.setTimeout(() => button.removeAttribute('data-just-liked'), 400);
    } else button.removeAttribute('data-just-liked');
  });
};
const missingTable = (error) => /does not exist|schema cache|42P01|PGRST205/i.test(`${error?.code || ''} ${error?.message || ''}`);
// The server truth for the loaded posts. A failure keeps what is on screen (the optimistic change is already undone).
// A post and kind with a request in flight keeps its on-screen state (the reload may predate that write); `own` is the
// caller's key, which is applied (the caller's write has failed and the reload is its server truth).
const refreshCommunityReactions = async ({ own = '' } = {}) => {
  if (!supabase || !memberProfile.id) return;
  const ids = communityPosts.map((post) => post.id);
  const result = await loadReactions(supabase, memberProfile.id, ids);
  if (result.error) {
    if (missingTable(result.error)) { communityReactions.available = false; syncReactionAvailability(); }
    else console.warn('Likes and saves could not load:', result.error.message);
    return;
  }
  communityReactions.available = true;
  ids.forEach((id) => {
    for (const [kind, set] of [['like', result.liked], ['save', result.saved]]) {
      const key = `${id}:${kind}`;
      if (key !== own && communityReactionGuard.busy(key)) continue;
      markReaction(id, kind, set.has(id));
    }
  });
  syncReactionAvailability();
};
// Optimistic like / save: the button flips at once. D-275 (founder: "i want the option to unlike the post if we click
// on like button again"): every tap flips it, also while an earlier tap is still saving; the latest choice is saved
// once that request ends (one request per post and kind at a time). Two taps under DOUBLE_TAP_MS apart are one tap, so an
// accidental double tap still likes once. On an error the server truth comes back (42501, RLS: the post is gone or no
// longer visible, reload only; anything else also shows the toast).
const DOUBLE_TAP_MS = 150;
const reactionTapAt = new Map();
const reactionWanted = new Map();
const reactionOn = (postId, kind) => (kind === 'like' ? communityReactions.liked : communityReactions.saved).has(postId);
const showReaction = (postId, kind, on, opts) => {
  markReaction(postId, kind, on, opts);
  if (kind === 'like') bumpActivity(postId, (a) => withLike(a, on));
};
const toggleCommunityReaction = async (postId, kind) => {
  if (!supabase || !memberProfile.id || !communityReactions.available) return;
  const key = `${postId}:${kind}`;
  const now = performance.now();
  if (now - (reactionTapAt.get(key) ?? -Infinity) < DOUBLE_TAP_MS) return;
  reactionTapAt.set(key, now);
  const next = !reactionOn(postId, kind);
  showReaction(postId, kind, next, { pop: true });
  if (!communityReactionGuard.begin(key)) { reactionWanted.set(key, next); return; }   // saved when the request ends
  let saved = !next;   // the server state before this tap
  try {
    let want = next;
    for (;;) {
      const { error } = await setReaction(supabase, kind, postId, memberProfile.id, want);
      if (error) {
        reactionWanted.delete(key);
        showReaction(postId, kind, saved);
        if (error.code !== '42501') showToast(REACTION_FAILED);
        await refreshCommunityReactions({ own: key });
        return;
      }
      saved = want;
      if (kind === 'like' && want) sendPendingPush();   // D-151: the author's devices hear about it
      const later = reactionWanted.get(key);
      reactionWanted.delete(key);
      if (later === undefined || later === saved) return;
      want = later;
    }
  } catch (error) {
    console.warn('Reaction failed:', error?.message);
  } finally {
    communityReactionGuard.end(key);
  }
};
// Share (D-101): a sheet with the member's connections (the link goes to them as a chat message), "Copy link", and the
// system share sheet when there is one. Only a neutral title and the link leave the page (shareData): never the
// caption or the author's name. Every completed share is counted once per member (community_post_shares).
const countShare = async (postId) => {
  const { error } = await recordShare(supabase, postId);
  if (error) { if (!/42P01|PGRST205|does not exist|schema cache/i.test(`${error.code || ''} ${error.message || ''}`)) console.warn('Share was not counted:', error.message); return; }
  if (communityActivity.available && !sharedPostIds.has(String(postId))) {
    sharedPostIds.add(String(postId));
    bumpActivity(postId, (a) => ({ ...a, shareCount: a.shareCount + 1 }));
  }
};
const sharedPostIds = new Set();
const shareConnections = () => {
  const blocked = readBlockedUserIds();
  return remoteConnectionIds.map((id) => findPersonById(id)).filter((person) => person && !blocked.has(String(person.id)));
};
const closeShareSheet = () => {
  const dialog = document.querySelector('#post-share');
  if (!dialog) return;
  const returnTo = dialog.__returnFocus;
  if (dialog.open) dialog.close();
  dialog.remove();
  if (returnTo?.isConnected) returnTo.focus();
};
// D-255 (founder: "allow sending post or events from respective sections directly and clearly"): one "Send to a
// connection" sheet for a note and for an event: a search over connections when there are many, an optional note sent
// with it, "Send" per person (then "Sent"), and Copy link / More options. A send is one chat message: the note's or
// event's link (the chat shows it as a card) and the note under it.
const openSendSheet = ({ title, url, message, nativeData, onCounted = () => {}, opener = document.activeElement, what = 'post' }) => {
  document.querySelector('#post-share')?.remove();
  const connections = shareConnections();
  const dialog = document.createElement('dialog');
  dialog.id = 'post-share';
  dialog.className = 'post-share';
  dialog.setAttribute('aria-labelledby', 'post-share-title');
  const rows = connections.map((person) => `<li class="post-share-row" data-share-name="${escapeHtml(String(person.name || '').toLowerCase())}">${renderAvatar(person, 'post-share-avatar')}<span class="post-share-name">${escapeHtml(person.name)}</span><button type="button" class="post-share-send" data-share-to="${escapeHtml(person.id)}" aria-label="Send to ${escapeHtml(person.name)}">Send</button></li>`).join('');
  dialog.innerHTML = `<div class="post-share-panel"><div class="post-share-head"><h2 id="post-share-title">${escapeHtml(title)}</h2>`
    + '<button type="button" class="post-detail-close" data-share-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'
    + (connections.length
      ? `<p class="post-share-lead">Send it to a connection: it lands in your chat with them as a card they can open.</p>`
        + (connections.length > 5 ? '<label class="post-share-search"><span class="sr-only">Search your connections</span><input type="search" placeholder="Search your connections" autocomplete="off" data-share-search /></label>' : '')
        + `<label class="post-share-note"><span class="sr-only">Add a message (optional)</span><input type="text" maxlength="300" placeholder="Add a message (optional)" autocomplete="off" data-share-note /></label>`
        + `<ul class="post-share-list">${rows}</ul><p class="post-share-none" data-share-none hidden>No connection by that name.</p>`
      : `<p class="post-share-lead">Once you connect with someone, you can send ${what === 'event' ? 'events' : 'posts'} to them here.</p>`)
    + `<div class="post-share-actions"><button type="button" class="post-share-option" data-share-copy>Copy link</button>${typeof navigator.share === 'function' ? '<button type="button" class="post-share-option" data-share-native>More options</button>' : ''}</div></div>`;
  dialog.__returnFocus = opener;
  document.body.append(dialog);
  const search = dialog.querySelector('[data-share-search]');
  search?.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    dialog.querySelectorAll('.post-share-row').forEach((row) => { const hit = !q || row.dataset.shareName.includes(q); row.hidden = !hit; if (hit) shown += 1; });
    dialog.querySelector('[data-share-none]').hidden = shown > 0;
  });
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeShareSheet(); });
  dialog.addEventListener('click', async (event) => {
    if (event.target === dialog || event.target.closest('[data-share-close]')) { closeShareSheet(); return; }
    if (event.target.closest('[data-share-copy]')) {
      closeShareSheet();
      try { await navigator.clipboard.writeText(url); showToast('Link copied.'); onCounted(); } catch { showToast("Couldn't copy the link."); }
      return;
    }
    if (event.target.closest('[data-share-native]')) {
      closeShareSheet();
      try { await navigator.share(nativeData); onCounted(); } catch (error) { if (error?.name !== 'AbortError') showToast("Couldn't open sharing."); }
      return;
    }
    const send = event.target.closest('[data-share-to]');
    if (!send || send.disabled) return;
    const person = findPersonById(send.dataset.shareTo);
    if (!person) return;
    send.disabled = true;
    send.setAttribute('aria-busy', 'true');
    const note = String(dialog.querySelector('[data-share-note]')?.value || '').trim();
    const body = note ? `${message}\n${note}` : message;
    const { error } = await supabase.from('brivia_messages').insert({ sender_id: memberProfile.id, recipient_id: person.id, body, message_type: 'text' });
    if (!error) queueMessagePush(person.id);
    send.removeAttribute('aria-busy');
    if (error) { send.disabled = false; showToast(chatSendErrorCopy(error)); return; }
    send.textContent = 'Sent';
    send.classList.add('is-sent');
    onCounted();
  });
  dialog.showModal();
  (search || dialog.querySelector('[data-share-to]') || dialog.querySelector('[data-share-copy]'))?.focus();
};
const shareCommunityPost = async (postId, opener = document.activeElement) => {
  const post = communityPosts.find((item) => String(item.id) === String(postId));
  if (!post) return;
  const data = shareData(post, window.location.origin);
  openSendSheet({ title: 'Send this post', url: data.url, message: sharedPostMessage(data.url), nativeData: data, onCounted: () => { void countShare(post.id); }, opener, what: 'post' });
};
// D-255: an event, from its drawer's share menu ("Send in chat").
const shareEventToChat = (event, url) => {
  openSendSheet({ title: 'Send this event', url, message: sharedEventMessage(url), nativeData: { title: event?.title || 'An event on Brivia', url }, opener: document.activeElement, what: 'event' });
};

// The post detail sheet (Comment, or a ?post=<id> link): image, caption, author and date. Its one action is "Reply in
// chat" for a member I am matched with (mutual consent: no thread opens otherwise), else "View profile".
const closeCommunityPostDetail = () => {
  const dialog = document.querySelector('#post-detail');
  if (!dialog) return;
  const returnTo = dialog.__returnFocus;
  if (dialog.open) dialog.close();
  dialog.remove();
  if (returnTo?.isConnected) returnTo.focus();
};
const replyToCommunityPost = (post, author) => {
  closeCommunityPostDetail();
  let person = findPersonById(author.id);
  if (!person) { person = { ...author }; people.push(person); }
  setView('chat');
  openChat(person);
  const input = document.querySelector('#chat-input');
  if (!input) return;
  const quote = Array.from(String(post.caption || '').trim()).slice(0, 60).join('');
  input.value = `Re: “${quote}” `;
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
};
// The likes line and counts inside an open detail sheet.
const paintDetailStats = (postId) => {
  const dialog = document.querySelector('#post-detail');
  const box = dialog?.querySelector('[data-post-detail-stats]');
  if (!box || String(dialog.dataset.postId) !== String(postId)) return;
  const a = activityFor(postId);
  if (!a) { box.hidden = true; return; }
  const likes = activitySummaryFor(postId);
  const shares = a.shareCount ? `${a.shareCount} ${a.shareCount === 1 ? 'share' : 'shares'}` : '';
  box.hidden = !likes && !shares;
  // D-242: the likes line opens "Liked by".
  box.innerHTML = (likes ? (a.likeCount > 0 ? `<button type="button" class="post-detail-likers" data-post-likers>${escapeHtml(likes)}</button>` : `<span>${escapeHtml(likes)}</span>`) : '')
    + (shares ? `<span>${escapeHtml(shares)}</span>` : '');
};
// D-242 (a member: "I'm unable to see who liked my note"): "Liked by", from post_likers (0074). The note's author
// sees everyone who liked it; anyone else sees their own connections among the likers (as the "Liked by" line).
// The sheet itself (shared by a note and a like notification). onViewNote adds a "View note" button at the bottom.
const buildLikersSheet = ({ opener = document.activeElement, onViewNote = null } = {}) => {
  document.querySelector('dialog.likers-sheet')?.remove();
  const dialog = document.createElement('dialog');
  dialog.className = 'likers-sheet';
  dialog.setAttribute('aria-labelledby', 'likers-title');
  dialog.innerHTML = '<div class="likers-head"><h2 id="likers-title">Liked by</h2><button type="button" class="likers-close" data-likers-close aria-label="Close">×</button></div>'
    + '<ul class="likers-list" aria-busy="true"><li class="likers-note">Loading…</li></ul>'
    + (onViewNote ? '<div class="likers-foot"><button type="button" class="likers-view-note" data-likers-note>View note</button></div>' : '');
  document.body.append(dialog);
  const close = ({ refocus = true } = {}) => { dialog.close(); dialog.remove(); if (refocus) opener?.focus?.({ preventScroll: true }); };
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); close(); });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-likers-close]')) { close(); return; }
    if (event.target.closest('[data-likers-note]')) { close({ refocus: false }); onViewNote?.(); return; }
    const row = event.target.closest('[data-liker-id]');
    if (!row) return;
    const id = row.dataset.likerId;
    close({ refocus: false });
    closeCommunityPostDetail?.();
    if (String(id) === String(memberProfile.id)) setView('profile'); else openMemberProfileById(id);
  });
  dialog.showModal();
  dialog.querySelector('[data-likers-close]')?.focus();
  return { dialog, list: dialog.querySelector('.likers-list') };
};
// rows: [{ id, name, photoUrl, isConnection }]. The photo is decorative (the name is beside it).
const likerRowsMarkup = (rows) => rows.map((r) => {
  const me = String(r.id) === String(memberProfile.id);
  const name = me ? 'You' : (r.name || 'Brivia member');
  const avatar = renderAvatar({ name: me ? (memberProfile.name || 'You') : name, image: me ? (memberProfile.photoUrl || '') : (r.photoUrl || '') }, 'likers-avatar').replace(/<img([^>]*?)\salt="[^"]*"/, '<img$1 alt=""');
  return `<li><button type="button" class="likers-row" data-liker-id="${escapeHtml(String(r.id))}">${avatar}<span class="likers-name">${escapeHtml(name)}</span>${r.isConnection ? '<small>Connection</small>' : ''}</button></li>`;
}).join('');
// D-243 (founder: "also show who liked on notifications"): a like notification opens "Liked by" with the people in it
// (the notification already names them: one row per liker), then "View note".
const openNotificationLikers = (g, opener) => {
  const { list } = buildLikersSheet({ opener, onViewNote: () => openSharedPost(g.postId) });
  list.removeAttribute('aria-busy');
  const connected = new Set(remoteConnectionIds.map(String));
  const rows = (g.people || []).map((p) => ({ id: p.id, name: findPersonById(p.id)?.name || p.name, photoUrl: p.photoUrl || findPersonById(p.id)?.image || '', isConnection: connected.has(String(p.id)) }));
  list.innerHTML = rows.length ? likerRowsMarkup(rows) : '<li class="likers-note">No likes to show.</li>';
};
const openPostLikers = async (postId, opener = document.activeElement) => {
  const post = communityPosts.find((item) => String(item.id) === String(postId));
  if (!post || !supabase) return;
  const own = String(post.author_id) === String(memberProfile.id);
  const { dialog } = buildLikersSheet({ opener });
  const { data, error } = await supabase.rpc('post_likers', { p_post_id: post.id });
  if (!dialog.isConnected) return;
  const list = dialog.querySelector('.likers-list');
  list.removeAttribute('aria-busy');
  if (error) { list.innerHTML = `<li class="likers-note">${isMissingFunction(error) ? 'Coming soon.' : "Couldn't load the likes. Please try again."}</li>`; return; }
  const rows = data || [];
  const total = activityFor(post.id)?.likeCount || rows.length;
  const hidden = Math.max(0, total - rows.length);
  list.innerHTML = likerRowsMarkup(rows.map((r) => ({ id: r.member_id, name: r.name, photoUrl: r.photo_url, isConnection: r.is_connection })))
    + (hidden && !own ? `<li class="likers-note">${hidden} more ${hidden === 1 ? 'person' : 'people'} you're not connected with.</li>` : '')
    + (!rows.length && !hidden ? '<li class="likers-note">No likes yet.</li>' : '');
};
const COMMENT_FAILED = "Your comment didn't post. Please try again.";
const commentAuthor = (id) => {
  if (String(id) === String(memberProfile.id)) return { id, name: memberProfile.name || 'You', image: memberProfile.photoUrl || '' };
  return communityPostAuthors[id] || findPersonById(id) || { id, name: 'Brivia member', image: '' };
};
const commentTime = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const age = Date.now() - date.getTime();
  if (age < 60e3) return 'now';
  if (age < 3600e3) return `${Math.floor(age / 60e3)}m`;
  if (age < 86400e3) return `${Math.floor(age / 3600e3)}h`;
  if (age < 7 * 86400e3) return `${Math.floor(age / 86400e3)}d`;
  return formatCommunityPostDate(value);
};
// Threads (D-101): a reply sits under the comment it answers. Indentation stops at the second level so a long thread
// never squeezes the text; deeper replies still name who they answer.
const commentMarkup = (comment, post, depth = 0, parentName = '') => {
  const who = commentAuthor(comment.author_id);
  const own = String(comment.author_id) === String(memberProfile.id);
  const canDelete = own || String(post.author_id) === String(memberProfile.id);
  const replies = comment.replies.length
    ? `<ul class="post-comment-replies" aria-label="Replies to ${escapeHtml(who.name)}">${comment.replies.map((r) => commentMarkup(r, post, depth + 1, who.name)).join('')}</ul>` : '';
  return `<li class="post-comment" data-comment-id="${escapeHtml(comment.id)}" data-depth="${Math.min(depth, 2)}">`
    + `<div class="post-comment-main">${renderAvatar(who, 'post-comment-avatar')}<div class="post-comment-copy">`
    + `<p class="post-comment-meta"><button type="button" class="post-comment-author" data-public-profile-id="${escapeHtml(who.id)}">${escapeHtml(own ? 'You' : who.name)}</button><time datetime="${escapeHtml(comment.created_at || '')}">${escapeHtml(commentTime(comment.created_at))}</time></p>`
    + `<p class="post-comment-body">${depth >= 2 && parentName ? `<span class="post-comment-to">@${escapeHtml(parentName)}</span> ` : ''}${escapeHtml(comment.body)}</p>`
    + `<p class="post-comment-actions"><button type="button" data-comment-reply="${escapeHtml(comment.id)}" data-comment-name="${escapeHtml(own ? 'yourself' : who.name)}">Reply</button>${canDelete ? `<button type="button" data-comment-delete="${escapeHtml(comment.id)}">Delete</button>` : ''}</p>`
    + `</div></div>${replies}</li>`;
};
// D-235: emoji in Notes comments: a quick row of common reactions and the full emoji panel (emoji-field.js) beside the
// box. Both insert at the cursor, within the comment's length limit, and enable Post.
const COMMENT_QUICK_EMOJI = ['❤️', '🙌', '🔥', '👏', '😍', '😂', '😮', '😢'];
// D-236: the hands follow the member's skin tone (emoji-tone.js, light by default).
const quickEmojiButtons = () => { const tone = getTone(); return COMMENT_QUICK_EMOJI.map((raw) => withTone(raw, tone)).map((e) => `<button type="button" data-comment-emoji="${e}" aria-label="Add ${e}">${e}</button>`).join(''); };
const mountPostComments = async (dialog, post, author) => {
  const listBox = dialog.querySelector('[data-post-comments]');
  const form = dialog.querySelector('[data-post-comment-form]');
  const input = form.querySelector('textarea');
  const send = form.querySelector('.post-comment-send');
  const replying = form.querySelector('[data-replying]');
  let rows = [];
  let replyTo = null;
  let busy = false;
  const render = () => {
    const tree = threadComments(rows);
    listBox.innerHTML = tree.length
      ? `<ul class="post-comments-thread">${tree.map((c) => commentMarkup(c, post)).join('')}</ul>`
      : '<p class="post-comments-note">No comments yet. Start the conversation.</p>';
  };
  const setCount = () => {
    const visible = rows.length;
    const a = activityFor(post.id);
    if (a && a.commentCount !== visible) bumpActivity(post.id, (x) => ({ ...x, commentCount: visible }));
  };
  const setReply = (target) => {
    replyTo = target;
    replying.hidden = !target;
    replying.querySelector('span').textContent = target ? `Replying to ${target.name}` : '';
    input.placeholder = target ? `Reply to ${target.name}…` : 'Add a comment…';
  };
  const fit = () => { input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 120)}px`; };
  input.addEventListener('input', () => { send.disabled = busy || !cleanCommentBody(input.value); fit(); });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); form.requestSubmit(); }
    if (event.key === 'Escape' && replyTo) { event.preventDefault(); event.stopPropagation(); setReply(null); }
  });
  replying.querySelector('[data-reply-cancel]').addEventListener('click', () => { setReply(null); input.focus(); });
  const emoji = attachEmojiPicker(input, { label: 'Add an emoji to your comment', compact: true, insert: (box) => input.before(box) });
  const quick = form.querySelector('.post-comment-quick');
  const stopTone = onToneChange(() => { if (!quick?.isConnected) { stopTone(); return; } quick.innerHTML = quickEmojiButtons(); });
  quick?.addEventListener('mousedown', (event) => event.preventDefault());   // keep the cursor in the box
  quick?.addEventListener('click', (event) => {
    const b = event.target.closest('[data-comment-emoji]');
    if (!b) return;
    const max = input.maxLength > 0 ? input.maxLength : Infinity;
    const result = insertAt(input.value, input.selectionStart, input.selectionEnd, b.dataset.commentEmoji, max);
    if (!result) return;
    input.value = result.value;
    input.focus({ preventScroll: true });
    input.setSelectionRange(result.caret, result.caret);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = cleanCommentBody(input.value);
    if (!body || busy) return;
    busy = true;
    send.disabled = true;
    send.setAttribute('aria-busy', 'true');
    const { row, error } = await addComment(supabase, post.id, body, replyTo?.id || null);
    busy = false;
    send.removeAttribute('aria-busy');
    if (!dialog.isConnected) return;
    if (error) { send.disabled = false; showToast(COMMENT_FAILED); return; }
    sendPendingPush();   // D-151: the note's author is notified (server trigger); push it to their devices
    emoji?.close();
    rows.push({ ...row, author_id: row.author_id || memberProfile.id });
    input.value = '';
    fit();
    setReply(null);
    render();
    setCount();
    listBox.querySelector(`[data-comment-id="${CSS.escape(String(row.id))}"]`)?.scrollIntoView({ block: 'nearest' });
  });
  listBox.addEventListener('click', async (event) => {
    const reply = event.target.closest('[data-comment-reply]');
    if (reply) { setReply({ id: reply.dataset.commentReply, name: reply.dataset.commentName }); input.focus(); return; }
    const remove = event.target.closest('[data-comment-delete]');
    if (remove) {
      if (!window.confirm('Delete this comment? Replies to it are removed too.')) return;
      const id = remove.dataset.commentDelete;
      const { error } = await deleteComment(supabase, id);
      if (error) { showToast(REACTION_FAILED); return; }
      const gone = new Set([id]);
      let grew = true;
      while (grew) { grew = false; rows.forEach((r) => { if (r.parent_id && gone.has(String(r.parent_id)) && !gone.has(String(r.id))) { gone.add(String(r.id)); grew = true; } }); }
      rows = rows.filter((r) => !gone.has(String(r.id)));
      if (replyTo && gone.has(String(replyTo.id))) setReply(null);
      render();
      setCount();
      return;
    }
    const profile = event.target.closest('[data-public-profile-id]');
    if (profile) {
      const id = profile.dataset.publicProfileId;
      if (String(id) === String(memberProfile.id)) return;
      dialog.__returnFocus = null;
      closeCommunityPostDetail();
      openPublicProfile(commentAuthor(id), { forcePublic: true });
    }
  });
  const result = await loadComments(supabase, post.id);
  if (!dialog.isConnected) return;
  if (!result.available) { dialog.querySelector('.post-comments')?.remove(); form.hidden = true; return; }
  if (result.error) { listBox.innerHTML = '<p class="post-comments-note">Comments could not load. Close and open the post to try again.</p>'; return; }
  rows = result.rows;
  const unknown = [...new Set(rows.map((r) => r.author_id))].filter((id) => String(id) !== String(memberProfile.id) && !communityPostAuthors[id] && !findPersonById(id));
  if (unknown.length) {
    const { data } = await fetchCandidates(unknown);
    (data || []).forEach((row) => { const person = toMemberPerson(row); communityPostAuthors[row.id] = { ...person, id: row.id, image: person.photoUrl || '' }; });
  }
  if (!dialog.isConnected) return;
  render();
  setCount();
};
const openCommunityPostDetail = async (postId, opener = document.activeElement) => {
  const post = communityPosts.find((item) => String(item.id) === String(postId));
  if (!post) return;
  document.querySelector('#post-detail')?.remove();
  const author = communityPostAuthors[post.author_id] || { id: post.author_id, name: 'Brivia member', image: '' };
  const name = author.name || 'Brivia member';
  const imageSrc = postImageSrc(post, { isStorageImageUrl, isPresetCoverUrl, normalizeCoverUrl });
  const media = isSafePostImageSrc(imageSrc)
    ? `<img src="${escapeHtml(imageSrc)}" alt="Post by ${escapeHtml(name)}" />`
    : '<span class="community-post-image-missing" role="img" aria-label="Image unavailable"></span>';
  const created = new Date(post.created_at);
  const datetime = Number.isNaN(created.getTime()) ? '' : ` datetime="${escapeHtml(created.toISOString())}"`;
  const dialog = document.createElement('dialog');
  dialog.id = 'post-detail';
  dialog.dataset.postId = String(post.id);
  dialog.className = 'post-detail';
  dialog.setAttribute('aria-labelledby', 'post-detail-author');
  dialog.innerHTML = `<div class="post-detail-panel"><div class="post-detail-media">${media}</div>`
    + `<div class="post-detail-head">${renderAvatar({ name, image: author.image || '' }, 'post-card-avatar')}<div class="post-detail-byline"><h2 class="post-detail-author" id="post-detail-author">${escapeHtml(name)}${adminBadge(post.author_id)}</h2><time${datetime}>${escapeHtml(formatCommunityPostDate(post.created_at))}</time></div>`
    + '<button type="button" class="post-detail-close" data-post-detail-close aria-label="Close post"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'
    + `<div class="post-detail-body"><p class="post-detail-caption">${escapeHtml(post.caption || '')}</p>`
    + `<div class="post-detail-stats" data-post-detail-stats></div>`
    + '<button type="button" class="post-detail-action post-detail-action--quiet" data-post-detail-action aria-busy="true" disabled>View profile</button>'
    + (String(post.author_id) === String(memberProfile.id) ? '<div class="post-detail-own"><button type="button" class="post-detail-edit" data-post-edit>Edit caption</button><button type="button" class="post-detail-delete" data-post-delete>Delete post</button></div>' : '')
    + '<section class="post-comments" aria-labelledby="post-comments-title"><h3 class="post-comments-title" id="post-comments-title">Comments</h3><div class="post-comments-list" data-post-comments aria-live="polite"><p class="post-comments-note">Loading comments…</p></div></section></div>'
    + `<form class="post-detail-footer post-comment-form" data-post-comment-form novalidate><p class="post-comment-replying" data-replying hidden><span></span><button type="button" data-reply-cancel aria-label="Cancel reply">×</button></p>`
    + `<div class="post-comment-quick" role="group" aria-label="Quick emoji">${quickEmojiButtons()}</div>`
    + `<div class="post-comment-row"><label class="sr-only" for="post-comment-input">Write a comment</label><textarea id="post-comment-input" name="comment" rows="1" maxlength="${COMMENT_MAX}" placeholder="Add a comment…" autocomplete="off"></textarea>`
    + '<button type="submit" class="post-comment-send" disabled>Post</button></div></form></div>';
  dialog.__returnFocus = opener;
  document.body.append(dialog);
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeCommunityPostDetail(); });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-post-detail-close]')) closeCommunityPostDetail();
    else if (event.target.closest('[data-post-delete]')) void deleteCommunityPost(post.id);
    else if (event.target.closest('[data-post-edit]')) startCaptionEdit(dialog, post);
    else if (event.target.closest('[data-post-likers]')) void openPostLikers(post.id, event.target.closest('[data-post-likers]'));
  });
  dialog.showModal();
  dialog.querySelector('[data-post-detail-close]')?.focus();
  paintDetailStats(post.id);
  void mountPostComments(dialog, post, author);
  const action = dialog.querySelector('[data-post-detail-action]');
  const isOwn = String(author.id) === String(memberProfile.id);
  const matched = !isOwn && (remoteConnectionIds.some((id) => String(id) === String(author.id)) || await hasMatchWith(author.id));
  if (!action.isConnected) return;
  action.textContent = matched ? 'Reply in chat' : 'View profile';
  action.removeAttribute('aria-busy');
  action.disabled = false;
  action.addEventListener('click', () => {
    if (matched) { replyToCommunityPost(post, author); return; }
    dialog.__returnFocus = null;
    closeCommunityPostDetail();
    openPublicProfile(isOwn ? memberProfile : (communityPostAuthors[author.id] || findPersonById(author.id) || author), { forcePublic: !isOwn });
  });
};
// D-234: the author edits their caption in the open post (RLS lets only the author update; the server keeps the image,
// author and date fixed, 0003). Save writes the trimmed caption (1-240 characters); Cancel or Escape restores it.
const CAPTION_MAX = 240;
const startCaptionEdit = (dialog, post) => {
  if (!dialog?.isConnected || dialog.querySelector('[data-caption-form]')) return;
  const caption = dialog.querySelector('.post-detail-caption');
  const own = dialog.querySelector('.post-detail-own');
  if (!caption) return;
  const form = document.createElement('form');
  form.className = 'post-caption-edit';
  form.dataset.captionForm = '';
  form.noValidate = true;
  form.innerHTML = `<label class="sr-only" for="post-caption-edit-input">Caption</label><textarea id="post-caption-edit-input" rows="3" maxlength="${CAPTION_MAX}"></textarea>`
    + '<p class="post-caption-edit-error" role="alert" hidden></p>'
    + '<div class="post-caption-edit-actions"><button type="button" class="post-caption-edit-cancel" data-caption-cancel>Cancel</button><button type="submit" class="post-caption-edit-save">Save</button></div>';
  const input = form.querySelector('textarea');
  input.value = post.caption || '';
  caption.hidden = true;
  if (own) own.hidden = true;
  caption.after(form);
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
  const close = () => { form.remove(); caption.hidden = false; if (own) own.hidden = false; dialog.querySelector('[data-post-edit]')?.focus(); };
  form.querySelector('[data-caption-cancel]').addEventListener('click', close);
  input.addEventListener('keydown', (event) => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); } });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const error = form.querySelector('.post-caption-edit-error');
    const next = input.value.trim();
    if (!next) { error.textContent = 'Write a caption, or delete the post instead.'; error.hidden = false; input.focus(); return; }
    if (next === (post.caption || '')) { close(); return; }
    const save = form.querySelector('[type="submit"]');
    setBusy(save, true);
    try {
      const { data, error: failure } = await supabase.from('community_posts').update({ caption: next }).eq('id', post.id).eq('author_id', memberProfile.id).select('id, caption');
      if (failure) throw failure;
      if (!data?.length) throw new Error('not updated');
      post.caption = data[0].caption ?? next;
    } catch {
      setBusy(save, false);
      error.textContent = 'Your caption could not be saved. Please try again.';
      error.hidden = false;
      return;
    }
    caption.textContent = post.caption;
    close();
    renderCommunityPosts();
    showToast('Caption updated.');
  });
};
// D-237: "Read more" on a card whose caption is cut off (two lines). It expands the caption in place; "Show less"
// folds it back. Measured after each draw and on resize (a wider card may fit the whole caption).
const markCaptionMore = () => {
  document.querySelectorAll('#community-post-list .post-card').forEach((card) => {
    const caption = card.querySelector('.post-card-caption');
    const more = card.querySelector('.post-card-more');
    if (!caption || !more || card.classList.contains('is-caption-open')) return;
    more.hidden = !(caption.scrollHeight > caption.clientHeight + 1);
  });
};
// D-248/D-249: the Notes grid lays cards out as a masonry wall. Every card has the original size (5:4 photo, two caption
// lines); a card whose caption is opened grows alone and the cards under it move down, instead of every card in its row
// stretching to its height. The grid
// runs on 2 px rows; each card spans as many as its height plus the column gap. A ResizeObserver re-spans a card when
// its photo loads or its caption opens. One column: no spans (the natural flow is the same).
const MASONRY_ROW = 2;
let masonryObserver = null;
const spanCard = (card, gap) => { card.style.gridRowEnd = `span ${Math.max(1, Math.ceil((card.offsetHeight + gap) / MASONRY_ROW))}`; };
const layoutMasonry = () => {
  const list = document.querySelector('#community-post-list');
  if (!list) return;
  const cards = [...list.querySelectorAll(':scope > .post-card')];
  const columns = getComputedStyle(list).gridTemplateColumns.split(' ').filter(Boolean).length;
  const on = columns > 1 && cards.length > 1;
  list.classList.toggle('is-masonry', on);
  masonryObserver?.disconnect();
  if (!on) { cards.forEach((card) => { card.style.gridRowEnd = ''; }); return; }
  const gap = parseFloat(getComputedStyle(list).columnGap) || 20;
  list.style.setProperty('--masonry-gap', `${gap}px`);
  cards.forEach((card) => spanCard(card, gap));
  if (typeof ResizeObserver === 'function') {
    masonryObserver = new ResizeObserver((entries) => entries.forEach((entry) => spanCard(entry.target, gap)));
    cards.forEach((card) => masonryObserver.observe(card));
  }
};
let captionMoreFrame = 0;
const scheduleCaptionMore = () => { cancelAnimationFrame(captionMoreFrame); captionMoreFrame = requestAnimationFrame(() => { markCaptionMore(); layoutMasonry(); }); };
window.addEventListener('resize', scheduleCaptionMore, { passive: true });
const toggleCaptionMore = (card) => {
  const more = card?.querySelector('.post-card-more');
  if (!more) return;
  const open = !card.classList.contains('is-caption-open');
  card.classList.toggle('is-caption-open', open);
  more.setAttribute('aria-expanded', String(open));
  more.querySelector('.post-card-more-text').textContent = open ? 'less' : '… more';
  more.setAttribute('aria-label', open ? 'Show less of the caption' : 'Read more of the caption');
  if (!open) markCaptionMore();
};
// D-233: a member deletes their own post (RLS allows only the author; likes, comments, shares and its notifications
// cascade). Confirmed first. Its image is removed only when it is the member's own community-posts file.
const deleteCommunityPost = async (postId) => {
  const post = communityPosts.find((item) => String(item.id) === String(postId));
  if (!post || !supabase || !memberProfile.id || String(post.author_id) !== String(memberProfile.id)) return;
  if (!window.confirm('Delete this post? It is removed for everyone, with its likes and comments.')) return;
  const buttons = document.querySelectorAll(`.post-card[data-post-id="${CSS.escape(String(post.id))}"] [data-post-action="delete"], #post-detail [data-post-delete]`);
  buttons.forEach((button) => setBusy(button, true));
  try {
    const { data, error } = await supabase.from('community_posts').delete().eq('id', post.id).eq('author_id', memberProfile.id).select('id');
    if (error) throw error;
    if (!data?.length) throw new Error('not deleted');
  } catch {
    buttons.forEach((button) => { if (button.isConnected) setBusy(button, false); });
    showToast('Your post could not be deleted. Please try again.');
    return;
  }
  const own = typeof post.image_path === 'string' && post.image_path.startsWith(`${memberProfile.id}/`);
  if (own) void removeCommunityPostImage(post.image_path).catch(() => {});
  communityPosts = communityPosts.filter((item) => String(item.id) !== String(post.id));
  if (document.querySelector('#post-detail')?.dataset.postId === String(post.id)) closeCommunityPostDetail();
  renderCommunityPosts();
  showToast('Post deleted.');
};
// One delegated listener for every card's actions (the cards are re-rendered on sort and reload). A tap on the image
// opens the post too (pointer convenience; keyboard and screen-reader users have Comment).
const bindCommunityPostActions = () => {
  const list = document.querySelector('#community-post-list');
  if (!list || list.dataset.postActionsBound === 'true') return;
  list.dataset.postActionsBound = 'true';
  list.addEventListener('click', (event) => {
    const card = event.target.closest('.post-card');
    if (!card) return;
    const postId = card.dataset.postId;
    if (event.target.closest('[data-post-more]')) { toggleCaptionMore(card); return; }
    if (event.target.closest('[data-post-likers]')) { void openPostLikers(postId, event.target.closest('[data-post-likers]')); return; }
    const action = event.target.closest('[data-post-action]')?.dataset.postAction;
    if (action === 'like' || action === 'save') toggleCommunityReaction(postId, action);
    // Safari does not focus a clicked button: pass it, so closing the detail returns focus to Comment.
    else if (action === 'comment') openCommunityPostDetail(postId, event.target.closest('[data-post-action]'));
    else if (action === 'share') shareCommunityPost(postId, event.target.closest('[data-post-action]'));
    else if (action === 'delete') void deleteCommunityPost(postId);
    else if (!action && event.target.closest('.post-card-media')) openCommunityPostDetail(postId, card.querySelector('[data-post-action="comment"]'));
  });
};
const openPendingCommunityPost = () => {
  if (!pendingPostId) return;
  const postId = pendingPostId;
  pendingPostId = null;
  if (communityPosts.some((post) => String(post.id) === String(postId))) openCommunityPostDetail(postId);
  else showToast('That post is no longer available.');
};

// The feed's first load shows post-shaped skeletons and marks the list aria-busy (Phase C Task 6); a reload after a new
// post keeps the posts on screen.
const showCommunityPostsLoading = () => {
  const list = document.querySelector('#community-post-list');
  if (!list || communityPostsLoaded) return;
  list.setAttribute('aria-busy', 'true');
  if (!list.querySelector('.skeleton-group')) list.innerHTML = skeletonMarkup('posts', 3);
};
const loadCommunityPosts = async () => {
  if (!supabase || !memberProfile.id || communityPostsLoading) return;
  communityPostsLoading = true;
  const list = document.querySelector('#community-post-list');
  showCommunityPostsLoading();
  const { data, error } = await supabase
    .from('community_posts')
    .select('id,author_id,image_url,image_path,caption,created_at')
    .order('created_at', { ascending: false });
  if (error) {
    communityPostsLoading = false;
    communityPostsLoaded = true;
    list?.removeAttribute('aria-busy');
    if (list) list.innerHTML = /community_posts|relation|schema cache/i.test(error.message || '')
      ? '<div class="community-post-empty"><span>✦</span><h2>Community posts<br /><em>are almost here.</em></h2><p>Run the SQL files in <strong>supabase/migrations/</strong> to enable shared posts.</p></div>'
      : `<div class="community-post-empty"><span>!</span><h2>Could not load<br /><em>the feed.</em></h2><p>${escapeHtml(error.message || 'Please try again.')}</p><button type="button" class="community-post-empty-action" data-posts-retry>Try again</button></div>`;
    return;
  }
  communityPosts = data || [];
  communityPostAuthors = {};
  const authorIds = [...new Set(communityPosts.map((post) => post.author_id).filter(Boolean))];
  // My own posts use my profile; get_candidates never returns the caller.
  if (memberProfile.id && authorIds.some((id) => String(id) === String(memberProfile.id))) {
    communityPostAuthors[memberProfile.id] = { ...memberProfile, image: memberProfile.photoUrl || '', photoUrl: memberProfile.photoUrl || '' };
  }
  const otherAuthorIds = authorIds.filter((id) => String(id) !== String(memberProfile.id));
  // Likes and saves load beside the authors, so the cards render once, already in the member's state.
  const reactionsLoaded = Promise.all([
    refreshCommunityReactions().catch((reactionError) => console.warn('Likes and saves could not load:', reactionError?.message)),
    refreshCommunityActivity().catch((activityError) => console.warn('Post activity could not load:', activityError?.message)),
  ]);
  if (otherAuthorIds.length) {
    const authors = await fetchCandidates(otherAuthorIds);
    if (authors.error) console.warn('Post authors could not load:', authors.error.message);
    (authors.data || []).forEach((author) => {
      const authorProfile = toMemberPerson(author);
      const knownPerson = findPersonById(author.id);
      const isOwnProfile = String(author.id) === String(memberProfile.id);
      communityPostAuthors[author.id] = {
        ...authorProfile,
        ...(knownPerson || (isOwnProfile ? memberProfile : {})),
        id: author.id,
        name: authorProfile.name || knownPerson?.name || (isOwnProfile ? memberProfile.name : '') || 'Brivia member',
        image: authorProfile.photoUrl || knownPerson?.image || (isOwnProfile ? memberProfile.photoUrl : '') || '',
        photoUrl: authorProfile.photoUrl || knownPerson?.photoUrl || (isOwnProfile ? memberProfile.photoUrl : '') || '',
      };
    });
  }
  await reactionsLoaded;
  communityPostsLoading = false;
  communityPostsLoaded = true;
  list?.removeAttribute('aria-busy');
  renderCommunityPosts();
  openPendingCommunityPost();
};

const openCommunityPostComposer = () => {
  const form = document.querySelector('#community-post-form');
  form?.removeAttribute('hidden');
  form?.querySelector('textarea')?.focus();
};

const closeCommunityPostComposer = () => {
  const form = document.querySelector('#community-post-form');
  form?.setAttribute('hidden', '');
  form?.reset();
  const preview = document.querySelector('#community-post-preview');
  preview?.setAttribute('hidden', '');
  if (communityPostPreviewUrl) URL.revokeObjectURL(communityPostPreviewUrl);
  communityPostPreviewUrl = '';
  communityPostPicked = null;
  communityPostFramed = null;
  communityPostAspect = 4 / 5;
  document.querySelector('.community-post-upload')?.classList.remove('has-photo');
  communityCaptionEmoji?.close();
  const feedback = document.querySelector('#community-post-feedback');
  if (feedback) feedback.textContent = '';
};

document.querySelector('#community-post-sort')?.addEventListener('change', (event) => {
  communityPostSort = event.target.value;
  renderCommunityPosts();
});
document.querySelector('#open-community-post')?.addEventListener('click', openCommunityPostComposer);
// The feed's empty and error states: "Write the first post" opens the composer, "Try again" reloads the feed.
document.querySelector('#community-post-list')?.addEventListener('click', (event) => {
  if (event.target.closest('[data-post-first]')) openCommunityPostComposer();
  else if (event.target.closest('[data-posts-retry]')) { communityPostsLoaded = false; loadCommunityPosts(); }
});
bindCommunityPostActions();
document.querySelector('#close-community-post')?.addEventListener('click', closeCommunityPostComposer);
// D-232: a picked post photo opens "Frame your post" (photo-crop.js, rectangular frame): the member drags, zooms and
// picks Portrait 4:5, Square or Landscape 5:4. "Adjust photo" reopens it on the original. If the framer cannot load or
// read the photo, the photo is used as picked (the old behaviour), so posting never breaks.
const showCommunityPostPreview = (file) => {
  const preview = document.querySelector('#community-post-preview');
  const image = document.querySelector('#community-post-preview-image');
  if (!file || !preview || !image) return;
  if (communityPostPreviewUrl) URL.revokeObjectURL(communityPostPreviewUrl);
  communityPostPreviewUrl = URL.createObjectURL(file);
  image.src = communityPostPreviewUrl;
  preview.style.aspectRatio = communityPostFramed ? String(communityPostAspect) : '';
  preview.classList.toggle('is-framed', Boolean(communityPostFramed));
  preview.removeAttribute('hidden');
  document.querySelector('.community-post-upload')?.classList.add('has-photo');   // D-237: Replace takes over
};
const frameCommunityPostPhoto = async () => {
  const input = document.querySelector('#community-post-image');
  const feedback = document.querySelector('#community-post-feedback');
  if (!communityPostPicked) return;
  let openPhotoCrop;
  let POST_ASPECTS;
  try { ({ openPhotoCrop, POST_ASPECTS } = await import('./photo-crop.js')); } catch { showCommunityPostPreview(communityPostPicked); return; }
  try {
    let chosen = communityPostAspect;
    const framed = await openPhotoCrop(communityPostPicked, {
      returnFocus: document.querySelector('[data-post-adjust]') || input,
      frame: {
        aspects: POST_ASPECTS,
        aspect: communityPostAspect,
        kicker: 'YOUR POST',
        title: 'Frame your post',
        help: 'Pick a shape, then drag to choose what shows in the frame. Zoom with the slider, a pinch or the mouse wheel.',
        useLabel: 'Use this frame',
        onAspect: (value) => { chosen = value; },
      },
    });
    if (!framed) { if (!communityPostFramed) showCommunityPostPreview(communityPostPicked); return; }
    communityPostAspect = chosen;
    communityPostFramed = framed;
    if (feedback) feedback.textContent = '';
    showCommunityPostPreview(framed);
  } catch {
    showCommunityPostPreview(communityPostPicked);
  }
};
document.querySelector('#community-post-image')?.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  communityPostPicked = file;
  communityPostFramed = null;
  void frameCommunityPostPhoto();
});
document.querySelector('[data-post-adjust]')?.addEventListener('click', () => { void frameCommunityPostPhoto(); });
// D-237: Replace picks another photo (then frames it); Remove drops the photo, so "Add an image" shows again.
document.querySelector('[data-post-replace]')?.addEventListener('click', () => document.querySelector('#community-post-image')?.click());
document.querySelector('[data-post-remove]')?.addEventListener('click', () => {
  const input = document.querySelector('#community-post-image');
  const preview = document.querySelector('#community-post-preview');
  if (input) input.value = '';
  if (communityPostPreviewUrl) URL.revokeObjectURL(communityPostPreviewUrl);
  communityPostPreviewUrl = '';
  communityPostPicked = null;
  communityPostFramed = null;
  communityPostAspect = 4 / 5;
  preview?.setAttribute('hidden', '');
  preview?.querySelector('img')?.removeAttribute('src');
  document.querySelector('.community-post-upload')?.classList.remove('has-photo');
  input?.focus();
});
// D-237: emoji for the caption (the same panel as comments and the bio, with skin tones).
const communityCaption = document.querySelector('#community-post-caption');
const communityCaptionEmoji = communityCaption ? attachEmojiPicker(communityCaption, { label: 'Add an emoji to your caption' }) : null;
document.querySelector('#community-post-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const file = communityPostFramed || form.querySelector('[name="image"]')?.files?.[0];
  const caption = form.querySelector('[name="caption"]')?.value.trim() || '';
  const feedback = form.querySelector('#community-post-feedback');
  const submit = form.querySelector('[type="submit"]');
  if (!file || !caption || !supabase || !memberProfile.id) return;
  if (!file.type.startsWith('image/')) { if (feedback) feedback.textContent = 'Please choose an image file.'; return; }
  if (file.size > 8 * 1024 * 1024) { if (feedback) feedback.textContent = 'Keep the image under 8MB.'; return; }
  setBusy(submit, true);
  if (feedback) { feedback.textContent = 'Publishing your post...'; feedback.setAttribute('role', 'alert'); }
  let upload = null;
  try {
    upload = await uploadCommunityPostImage(memberProfile.id, file);
    const { error } = await supabase.from('community_posts').insert({
      author_id: memberProfile.id,
      image_url: upload.url,
      image_path: upload.path,
      caption,
    });
    if (error) throw error;
    closeCommunityPostComposer();
    sendPendingPush();   // D-234: your connections were notified (server trigger); push it to their devices
    await loadCommunityPosts();
    showToast('Your post is live in Explore.');
  } catch (error) {
    if (upload?.path) await removeCommunityPostImage(upload.path);
    if (error instanceof ImageProcessingError) { if (feedback) feedback.textContent = error.message; }
    else if (feedback) feedback.textContent = /community_posts|relation|schema cache/i.test(error.message || '')
      ? 'Run the SQL files in supabase/migrations/ (in order), then try again.'
      : (error.message || 'Your post could not be published.');
  } finally {
    setBusy(submit, false);
  }
});

// Every [data-nav] click (header, tab bar, avatar, empty-state actions, including ones rendered later) runs setView, so
// a nav click leaves the app exactly as setView(view) does. Capture phase on document: this runs before the inline route
// bridge in app.html, and preventDefault() tells the bridge (which only covers clicks before this module loads) to skip,
// so one click pushes at most one history entry.
document.addEventListener('click', (event) => {
  const item = event.target.closest?.('[data-nav]');
  if (!item || event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const view = item.dataset.nav;
  if (!validViews.includes(view)) return;
  if (view === 'home' && item.tagName === 'A' && item.getAttribute('href') === '/') return;
  event.preventDefault();
  const nextUrl = new URL(window.location.href);
  if (view === 'home') nextUrl.searchParams.delete('view');
  else nextUrl.searchParams.set('view', view);
  if (validViews.includes(nextUrl.hash.slice(1))) nextUrl.hash = '';
  const next = nextUrl.pathname + nextUrl.search + nextUrl.hash;
  if (next !== window.location.pathname + window.location.search + window.location.hash) {
    window.history.pushState({ ...(window.history.state || {}), appView: view }, '', next);
  }
  setView(view);
}, true);
window.addEventListener('popstate', () => {
  const state = window.history.state || {};
  const hasView = new URLSearchParams(window.location.search).has('view') || Boolean(window.location.hash.slice(1));
  if (appBackGuardActive && !state.briviaAppBackGuard && !hasView) {
    window.location.replace('/');
    return;
  }
  routeFromUrl();
});
window.addEventListener('hashchange', routeFromUrl);
document.querySelector('[data-action="pass"]')?.addEventListener('click', () => swipe('pass'));
document.querySelector('[data-action="like"]')?.addEventListener('click', () => swipe('like'));
document.querySelector('[data-action="full-info"]')?.addEventListener('click', () => openPublicProfile(currentPerson));
// The heavy swipe (deck-swipe.js): left = Pass, right = Pitch (opens the sheet; never sends on its own).
deckSwipe = createDeckSwipe({
  card: document.querySelector('#swipe-card'),
  stack: document.querySelector('#swipe-stack'),
  canDrag: () => Boolean(currentPerson) && !deckAdvancing && !capCheckInFlight && !pitchSheetVisible() && !cardOverflowOpen()
    && !deckRitual?.busy() && !deckRitual?.isComplete()
    && !document.querySelector('#swipe-card')?.classList.contains('is-loading'),
  onCommit: (direction, { vx }) => swipe(direction === 'pitch' ? 'like' : 'pass', { vx }),
});
// D-179: the deck ritual's daily-limit shuffle (the opening deal is deck-intro.js, D-164).
deckRitual = createDeckRitual({ stack: document.querySelector('#swipe-stack'), cue: (name) => chime.ritual(name) });
// D-165 (N5): on desktop the top card leans towards the cursor (never while dragging or during the intro).
attachCardTilt({ card: document.querySelector('#swipe-card'), stack: document.querySelector('#swipe-stack'), enabled: () => Boolean(currentPerson) && !deckIntro.running });
// D-165 (N10): event covers settle in as they scroll into view (first 8 of each render, once).
{
  const eventsRoot = document.querySelector('[data-view="events"]');
  if (eventsRoot && typeof MutationObserver === 'function') {
    let queued = 0;
    new MutationObserver(() => { cancelAnimationFrame(queued); queued = requestAnimationFrame(() => revealOnScroll(eventsRoot)); })
      .observe(eventsRoot, { childList: true, subtree: true });
  }
}
document.querySelectorAll('[data-close-overlay]').forEach((button) => button.addEventListener('click', (event) => {
  const pitchBackdrop = event.currentTarget.classList.contains('app-overlay-backdrop') && event.currentTarget.closest('#pitch-modal');
  if (pitchBackdrop && performance.now() - pitchOpenedAt < PITCH_OPENING_MS) return;
  closeOverlays();
}));
const discoveryFilterDrawer = document.querySelector('#discovery-filter-drawer');
const discoveryFilterButton = document.querySelector('#open-discovery-filters');
const closeDiscoveryFilters = () => {
  openFilterDropdown = null;
  discoveryFilterDrawer?.setAttribute('hidden', '');
  discoveryFilterButton?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('discovery-filters-open');
};
const openDiscoveryFilters = () => {
  renderFilterOptions();
  loadFilterTaxonomy();
  discoveryFilterDrawer?.removeAttribute('hidden');
  discoveryFilterButton?.setAttribute('aria-expanded', 'true');
  document.body.classList.add('discovery-filters-open');
  window.setTimeout(() => document.querySelector('#drawer-filter-search')?.focus(), 80);
};
discoveryFilterButton?.addEventListener('click', openDiscoveryFilters);
discoveryFilterDrawer?.querySelectorAll('[data-close-discovery-filters]').forEach((button) => button.addEventListener('click', closeDiscoveryFilters));
discoveryFilterDrawer?.addEventListener('click', (event) => {
  const removeButton = event.target.closest('[data-remove-filter]');
  if (removeButton) {
    const targetSet = removeButton.dataset.removeFilter === 'skills' ? exploreFilters.skills : exploreFilters.lookingFor;
    targetSet.delete(normalizedValue(removeButton.dataset.filterValue));
    renderExplore();
    // The chip is gone: keyboard focus goes to its field, not to the page.
    document.querySelector(FILTER_INPUTS[removeButton.dataset.removeFilter])?.focus({ preventScroll: true });
    return;
  }
  const suggestion = event.target.closest('[data-filter-kind]');
  if (!suggestion) return;
  const kind = suggestion.dataset.filterKind;
  const value = suggestion.dataset.filterValue || '';
  if (kind === 'name') {
    exploreFilters.query = value;
    const input = document.querySelector('#drawer-filter-search');
    if (input) input.value = value;
  } else {
    const targetSet = kind === 'skills' ? exploreFilters.skills : exploreFilters.lookingFor;
    targetSet.add(normalizedValue(value));
    widePool.labels.set(normalizedValue(value), value);   // D-239: the words the member picked, for the notice
    filterDrafts[kind === 'skills' ? 'skills' : 'lookingFor'] = '';
    const input = document.querySelector(FILTER_INPUTS[kind]);
    if (input) input.value = '';
    renderExplore();
    input?.focus(); // the list stays open for the next pick
    return;
  }
  renderExplore();
});
const filterInputBindings = [
  ['#drawer-filter-search', (value) => { exploreFilters.query = value; scheduleMemberSearch(value); }],
  ['#filter-skills-input', (value) => { filterDrafts.skills = value; }],
  ['#filter-looking-for-input', (value) => { filterDrafts.lookingFor = value; }],
];
filterInputBindings.forEach(([selector, update]) => {
  const input = document.querySelector(selector);
  const kind = Object.keys(FILTER_INPUTS).find((key) => FILTER_INPUTS[key] === selector) || null;
  input?.addEventListener('input', (event) => { update(event.target.value); if (kind) openFilterDropdown = kind; renderExplore(); });
  input?.addEventListener('focus', () => { if (kind) openFilterDropdown = kind; renderExplore(); });
  if (kind) input?.addEventListener('click', () => { if (openFilterDropdown !== kind) { openFilterDropdown = kind; renderExplore(); } });
});
// Keyboard: Down enters the list, Up / Down / Home / End move in it, Enter picks the first match while typing,
// Escape closes the list (a second Escape closes the drawer, as before).
const filterOptions = (kind) => [...document.querySelectorAll(`[data-filter-combo="${kind}"] .discovery-filter-suggestion`)];
const closeFilterDropdown = (kind, refocus = true) => {
  openFilterDropdown = null;
  renderExplore();
  if (refocus) document.querySelector(FILTER_INPUTS[kind])?.focus({ preventScroll: true });
};
document.querySelectorAll('[data-filter-combo]').forEach((combo) => {
  const kind = combo.dataset.filterCombo;
  combo.addEventListener('keydown', (event) => {
    const options = filterOptions(kind);
    const at = options.indexOf(document.activeElement);
    const inInput = event.target.matches('input');
    if (event.key === 'Escape' && openFilterDropdown === kind) { event.preventDefault(); event.stopPropagation(); closeFilterDropdown(kind); return; }
    if (!options.length) return;
    if (event.key === 'ArrowDown') { event.preventDefault(); if (openFilterDropdown !== kind) { openFilterDropdown = kind; renderExplore(); filterOptions(kind)[0]?.focus(); return; } options[inInput ? 0 : Math.min(at + 1, options.length - 1)].focus(); }
    else if (event.key === 'ArrowUp' && !inInput) { event.preventDefault(); if (at <= 0) event.target.closest('[data-filter-combo]').querySelector('input').focus(); else options[at - 1].focus(); }
    else if (event.key === 'Home' && !inInput) { event.preventDefault(); options[0].focus(); }
    else if (event.key === 'End' && !inInput) { event.preventDefault(); options[options.length - 1].focus(); }
    else if (event.key === 'Enter' && inInput && event.target.value.trim()) { event.preventDefault(); options[0].click(); }
  });
});
// A press anywhere outside the open field and its list closes the list.
document.addEventListener('pointerdown', (event) => {
  if (!openFilterDropdown || event.target.closest(`[data-filter-combo="${openFilterDropdown}"]`)) return;
  closeFilterDropdown(openFilterDropdown, false);
}, true);
// Leaving the field and its list with Tab closes it too.
document.addEventListener('focusin', (event) => {
  if (!openFilterDropdown || event.target.closest(`[data-filter-combo="${openFilterDropdown}"]`)) return;
  const kind = event.target.closest('[data-filter-combo]')?.dataset.filterCombo || null;
  if (kind !== openFilterDropdown) { openFilterDropdown = kind; renderExplore(); }
});
const clearDiscoveryFilters = () => {
  exploreFilters.query = '';
  exploreFilters.skills.clear();
  exploreFilters.lookingFor.clear();
  if (exploreFilters.hiring) { exploreFilters.hiring = false; window.clearInterval(hiringPool.timer); restoreDeckAfterHiring(); }
  filterDrafts.skills = '';
  filterDrafts.lookingFor = '';
  saveLocationPrefs(null);   // D-239: Location back to near me, 50 km
  renderExplore();
};
document.querySelector('#clear-discovery-filters')?.addEventListener('click', clearDiscoveryFilters);
document.querySelector('#hiring-toggle')?.addEventListener('click', () => setHiringLens(!exploreFilters.hiring));
// D-239: Location. Every change applies at once (like the other filters) and is kept on this device.
function syncLocationControls() {
  const group = document.querySelector('#filter-location-group');
  if (!group) return;
  const p = locationPrefs;
  const anywhere = group.querySelector('#filter-anywhere');
  if (anywhere) anywhere.checked = p.anywhere;
  group.querySelectorAll('[data-location-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.locationMode === p.mode)));
  const custom = group.querySelector('#filter-location-custom');
  const showCustom = p.mode === 'custom' || group.dataset.pickingCity === '1';
  if (custom) custom.hidden = !showCustom;
  const name = group.querySelector('#filter-location-name');
  if (name) name.textContent = p.mode === 'custom' ? p.place.name : (areaInputValue(memberPlaceLabel) || 'Your area');
  const range = group.querySelector('#filter-radius');
  const out = group.querySelector('#filter-radius-value');
  if (range && document.activeElement !== range) range.value = String(p.radiusKm);
  if (out) out.textContent = p.anywhere ? 'Anywhere' : radiusLabel(range ? range.value : p.radiusKm);
  range?.setAttribute('aria-valuetext', radiusLabel(range.value));
  group.classList.toggle('is-anywhere', p.anywhere);
  group.querySelectorAll('#filter-location-body button, #filter-location-body input').forEach((el) => { el.disabled = p.anywhere; });
}
const applyLocation = (next) => { saveLocationPrefs({ ...locationPrefs, ...next }); renderExplore(); };
document.querySelector('#filter-anywhere')?.addEventListener('change', (event) => applyLocation({ anywhere: event.currentTarget.checked }));
document.querySelectorAll('[data-location-mode]').forEach((button) => button.addEventListener('click', () => {
  const group = document.querySelector('#filter-location-group');
  if (button.dataset.locationMode === 'near') { delete group.dataset.pickingCity; applyLocation({ mode: 'near', place: null }); return; }
  group.dataset.pickingCity = '1';   // shows the city search; Custom applies once a city is picked
  syncLocationControls();
  document.querySelector('#filter-place-input')?.focus();
}));
document.querySelector('#filter-radius')?.addEventListener('input', (event) => {
  const out = document.querySelector('#filter-radius-value');
  if (out) out.textContent = radiusLabel(event.currentTarget.value);
  event.currentTarget.setAttribute('aria-valuetext', radiusLabel(event.currentTarget.value));
});
document.querySelector('#filter-radius')?.addEventListener('change', (event) => applyLocation({ radiusKm: Number(event.currentTarget.value) }));
(() => {
  const input = document.querySelector('#filter-place-input');
  const list = document.querySelector('#filter-place-results');
  if (!input || !list) return;
  let timer = 0;
  let seq = 0;
  const show = (rows, note = '') => {
    list.innerHTML = rows.length
      ? rows.map((row) => `<li><button type="button" role="option" aria-selected="false" class="location-result" data-place-id="${escapeHtml(row.id)}" data-place-name="${escapeHtml(row.name)}">${escapeHtml(row.name)}${row.region || row.country ? `<small>${escapeHtml([row.region, row.country].filter(Boolean).join(', '))}</small>` : ''}</button></li>`).join('')
      : (note ? `<li class="location-results-note">${escapeHtml(note)}</li>` : '');
    list.hidden = !list.innerHTML;
    input.setAttribute('aria-expanded', String(!list.hidden));
  };
  input.addEventListener('input', () => {
    window.clearTimeout(timer);
    const term = input.value.trim();
    if (!term) { show([]); return; }
    const ticket = ++seq;
    timer = window.setTimeout(async () => {
      const { data, error } = await searchPlaces(term);
      if (ticket !== seq) return;
      show(error ? [] : (data || []), error ? "Cities couldn't be loaded. Please try again." : 'No city found. Try another spelling.');
    }, 200);
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); list.querySelector('button')?.focus(); }
    else if (event.key === 'Escape' && !list.hidden) { event.preventDefault(); event.stopPropagation(); show([]); }
  });
  list.addEventListener('keydown', (event) => {
    const buttons = [...list.querySelectorAll('button')];
    const at = buttons.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') { event.preventDefault(); buttons[Math.min(at + 1, buttons.length - 1)]?.focus(); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); if (at <= 0) input.focus(); else buttons[at - 1].focus(); }
    else if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); show([]); input.focus(); }
  });
  list.addEventListener('click', (event) => {
    const option = event.target.closest('[data-place-id]');
    if (!option) return;
    input.value = '';
    show([]);
    delete document.querySelector('#filter-location-group').dataset.pickingCity;
    applyLocation({ mode: 'custom', place: { id: option.dataset.placeId, name: option.dataset.placeName } });
    document.querySelector('#filter-radius')?.focus();
  });
})();
document.querySelector('#filter-hiring')?.addEventListener('change', (event) => setHiringLens(event.currentTarget.checked));
// The empty deck's one next action (UX_SPEC §B): its kind comes from deckEmptyState().
document.querySelector('#deck-empty-action')?.addEventListener('click', async (event) => {
  const kind = event.currentTarget.dataset.deckAction;
  if (kind === 'clear-filters') clearDiscoveryFilters();
  else if (kind === 'search') openDiscoveryFilters();
  else if (kind === 'finish-profile') window.location.assign('/auth.html?complete-profile=1');
  else if (kind === 'retry') { deck.end = null; refillDeck(); }
  else if (kind === 'invite') {
    const link = window.location.origin;
    try { await navigator.clipboard.writeText(link); showToast('Link copied'); } catch { showToast(`Copy this link: ${link}`); }
  }
});
document.querySelector('#apply-discovery-filters')?.addEventListener('click', () => {
  closeDiscoveryFilters();
  const count = getExplorePeople().length;
  showToast(count ? (count + ' ' + (count === 1 ? 'person' : 'people') + ' found.') : 'No people match these filters.');
});
document.querySelectorAll('.filter-button').forEach((button) => button.addEventListener('click', () => { activeFilter = button.dataset.filter; document.querySelectorAll('.filter-button').forEach((item) => item.classList.toggle('is-active', item === button)); renderExplore(); }));
document.querySelector('#explore-search-input')?.addEventListener('input', renderExplore);
document.querySelector('#chat-back')?.addEventListener('click', closeSelectedChat);
const pendingChatFiles = [];
let pendingChatGif = null;
let chatCameraStream = null;
const chatFileLimits = { image: 12 * 1024 * 1024, gif: 8 * 1024 * 1024, video: 50 * 1024 * 1024, document: 12 * 1024 * 1024 };
const formatFileSize = (size) => size < 1024 * 1024 ? `${Math.max(1, Math.round(size / 1024))} KB` : `${(size / (1024 * 1024)).toFixed(1)} MB`;
const getChatFileKind = attachmentKind;
const queueChatFiles = (files) => {
  [...(files || [])].forEach((file) => {
    const kind = getChatFileKind(file);
    const maxSize = chatFileLimits[kind];
    if (file.size > maxSize) { showToast(`${file.name} is too large. Max ${formatFileSize(maxSize)}.`); return; }
    const duplicate = pendingChatFiles.some((entry) => entry.file.name === file.name && entry.file.size === file.size && entry.file.lastModified === file.lastModified);
    if (!duplicate) pendingChatFiles.push({ file, kind, previewUrl: URL.createObjectURL(file) });
  });
  renderPendingChatFiles();
};
const queueChatGif = (gif) => {
  if (!gif?.url) return;
  pendingChatGif = gif;
  renderPendingChatFiles();
};
const setChatAttachmentError = (message) => {
  const node = document.querySelector('#chat-attachment-error');
  if (!node) return;
  node.textContent = message || '';
  node.hidden = !message;
};
const renderPendingChatFiles = () => {
  const preview = document.querySelector('#chat-attachment-preview');
  if (!preview) return;
  preview.hidden = !pendingChatFiles.length;
  preview.innerHTML = pendingChatFiles.map((entry, index) => {
    const media = entry.kind === 'image' || entry.kind === 'gif'
      ? `<img src="${escapeHtml(entry.previewUrl)}" alt="" />`
      : entry.kind === 'video'
        ? `<video src="${escapeHtml(entry.previewUrl)}" muted preload="metadata"></video>`
        : '<span class="chat-file-preview-icon">↗</span>';
    return `<div class="chat-attachment-chip"><span class="chat-attachment-thumb">${media}</span><span class="chat-attachment-chip-copy"><strong>${escapeHtml(entry.file.name)}</strong><small>${entry.kind.toUpperCase()}, ${formatFileSize(entry.file.size)}</small></span><button type="button" data-remove-chat-file="${index}" aria-label="Remove ${escapeHtml(entry.file.name)}">×</button></div>`;
  }).join('');
  if (pendingChatGif) {
    preview.innerHTML += `<div class="chat-attachment-chip"><span class="chat-attachment-thumb"><img src="${escapeHtml(pendingChatGif.url)}" alt="${escapeHtml(pendingChatGif.label)} GIF" /></span><span class="chat-attachment-chip-copy"><strong>${escapeHtml(pendingChatGif.label)} GIF</strong><small>GIF, READY TO SEND</small></span><button type="button" data-remove-chat-gif aria-label="Remove GIF">×</button></div>`;
  }
  preview.hidden = !pendingChatFiles.length && !pendingChatGif;
  const videoWarning = document.querySelector('#chat-video-warning');
  if (videoWarning) videoWarning.hidden = !pendingChatFiles.some((entry) => entry.kind === 'video');
  setChatAttachmentError('');
  preview.querySelectorAll('[data-remove-chat-file]').forEach((button) => button.addEventListener('click', () => {
    const index = Number(button.dataset.removeChatFile);
    const [removed] = pendingChatFiles.splice(index, 1);
    if (removed?.previewUrl) URL.revokeObjectURL(removed.previewUrl);
    renderPendingChatFiles();
  }));
  preview.querySelector('[data-remove-chat-gif]')?.addEventListener('click', () => {
    pendingChatGif = null;
    renderPendingChatFiles();
  });
};
const resetPendingChatFiles = () => {
  pendingChatFiles.splice(0).forEach((entry) => { if (entry.previewUrl) URL.revokeObjectURL(entry.previewUrl); });
  pendingChatGif = null;
  document.querySelectorAll('#chat-form input[type="file"]').forEach((input) => { input.value = ''; });
  renderPendingChatFiles();
};
const stopChatCamera = () => {
  if (chatCameraStream) chatCameraStream.getTracks().forEach((track) => track.stop());
  chatCameraStream = null;
  const video = document.querySelector('#chat-camera-video');
  if (video) video.srcObject = null;
  document.querySelector('#chat-camera-modal')?.setAttribute('hidden', '');
};
const ensureChatCamera = () => {
  if (document.querySelector('#chat-camera-modal')) return;
  document.body.insertAdjacentHTML('beforeend', '<div class="chat-camera-modal" id="chat-camera-modal" hidden><div class="chat-camera-dialog" role="dialog" aria-modal="true" aria-labelledby="chat-camera-title"><div class="chat-camera-dialog-head"><strong id="chat-camera-title">Take a photo</strong><button type="button" id="chat-camera-close" aria-label="Close camera">Ã—</button></div><video id="chat-camera-video" class="chat-camera-video" autoplay muted playsinline></video><div class="chat-camera-actions"><button type="button" class="chat-camera-cancel" id="chat-camera-cancel">CANCEL</button><button type="button" class="chat-camera-capture" id="chat-camera-capture">CAPTURE</button></div></div></div>');
  document.querySelector('#chat-camera-close')?.addEventListener('click', stopChatCamera);
  document.querySelector('#chat-camera-cancel')?.addEventListener('click', stopChatCamera);
  document.querySelector('#chat-camera-modal')?.addEventListener('click', (event) => { if (event.target.id === 'chat-camera-modal') stopChatCamera(); });
  document.querySelector('#chat-camera-capture')?.addEventListener('click', () => {
    const video = document.querySelector('#chat-camera-video');
    if (!video?.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (blob) queueChatFiles([new File([blob], `camera-${Date.now()}.jpg`, { type: 'image/jpeg' })]);
      stopChatCamera();
    }, 'image/jpeg', .9);
  });
};
const openChatCamera = async () => {
  ensureChatCamera();
  const modal = document.querySelector('#chat-camera-modal');
  const video = document.querySelector('#chat-camera-video');
  if (!modal || !video) return;
  if (!navigator.mediaDevices?.getUserMedia) {
    document.querySelector('#chat-camera-input')?.click();
    return;
  }
  try {
    stopChatCamera();
    chatCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
    video.srcObject = chatCameraStream;
    modal.removeAttribute('hidden');
    await video.play();
  } catch (error) {
    stopChatCamera();
    showToast('Camera permission was not granted. You can choose a photo instead.');
    document.querySelector('#chat-camera-input')?.click();
  }
};
// Chat "+" quick-share (polish wave D4): "Share my resume" and "Share my area", above the composer. The resume message
// carries no link: the recipient signs resumes/<sender>/resume.pdf for 60 s when they press Open, and Storage allows
// that only while the pair is matched and unblocked (0012 §D). The area is the member's own place_label text only,
// never coordinates or a cell id (docs/ORBIT_ENGINE.md §4.1). Pure shapes and copy: quick-share.js.
const CHAT_ATTACH_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.5 11.2l-8.1 8.1a5 5 0 0 1-7.1-7.1l8.1-8.1a3.4 3.4 0 0 1 4.8 4.8l-8.1 8.1a1.8 1.8 0 0 1-2.5-2.5l7.4-7.4"/></svg>';
const CHAT_PLUS_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>';
const SHARE_PIN_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>';
const shareMatches = new Map(); // person id -> matched (hasMatchWith), refreshed whenever their chat opens
const sharedResumeFailed = new Set(); // message ids whose Open was refused: the card says it is no longer shared
const sharedResumeOpening = new Set();
let shareBusy = false;
// null: no resume option at all (0012 not applied, or the bucket is missing); '': no resume yet; else the own path.
const shareResumeState = () => (!resume.available || resume.missing ? null : (resume.path || ''));
const refreshShareMatch = async (personId) => {
  const matched = await hasMatchWith(personId);
  shareMatches.set(String(personId), matched);
  return matched;
};
const syncShareToggle = () => {
  const toggle = document.querySelector('#chat-share-toggle');
  if (toggle) toggle.hidden = !selectedChat;   // D-231: a place can always be shared
};
const shareItem = (share, icon, title, hint, extra = '') => `<button type="button" class="chat-share-item" data-share="${share}"${extra}><span class="chat-share-icon">${icon}</span><span class="chat-share-copy"><span class="chat-share-title">${title}</span><span class="chat-share-hint">${escapeHtml(hint)}</span></span></button>`;
const renderShareMenu = () => {
  const menu = document.querySelector('#chat-share-menu');
  if (!menu || !selectedChat) return;
  const resumeState = shareResumeState();
  const rows = [];
  // Only inside an existing match (brivia_can_message); without a resume the row leads to Profile (no dead end).
  if (resumeState !== null && shareMatches.get(String(selectedChat.id)) === true) {
    rows.push(resumeState
      ? shareItem('resume', RESUME_DOC_ICON, 'Share my resume', 'PDF. They always see your latest.')
      : `<div class="chat-share-row">${shareItem('resume', RESUME_DOC_ICON, 'Share my resume', NO_RESUME_HINT, ' aria-disabled="true"')}<button type="button" class="chat-share-add" data-share-action="add-resume" data-nav="profile">Add resume</button></div>`);
  }
  const area = parseAreaBody(areaShareBody(memberPlaceLabel));
  if (area) rows.push(shareItem('area', SHARE_PIN_ICON, 'Share my area', `${area.place}, ${area.scope.toLowerCase()}`));
  rows.push(shareItem('place', SHARE_PIN_ICON, 'Share a place', 'A café, restaurant or address'));   // D-231
  menu.innerHTML = rows.join('');
};
const closeShareMenu = ({ focusToggle = false } = {}) => {
  const menu = document.querySelector('#chat-share-menu');
  const toggle = document.querySelector('#chat-share-toggle');
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  toggle?.setAttribute('aria-expanded', 'false');
  if (focusToggle) toggle?.focus();
};
const openShareMenu = async () => {
  const menu = document.querySelector('#chat-share-menu');
  const toggle = document.querySelector('#chat-share-toggle');
  if (!menu || !toggle || !selectedChat) return;
  const personId = String(selectedChat.id);
  if (!shareMatches.has(personId)) await refreshShareMatch(personId);
  if (String(selectedChat?.id) !== personId) return;
  renderShareMenu();
  if (!menu.children.length) return;
  menu.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
  menu.querySelector('button')?.focus();
};
const focusResumeCard = () => window.requestAnimationFrame(() => {
  const card = document.querySelector('#profile-resume');
  if (!card || card.hidden) return;
  card.scrollIntoView({ block: 'center' });
  card.querySelector('[data-resume-action]')?.focus();
});
// A modal confirm sheet; resolves true on the primary action, false on Cancel, Escape or the backdrop.
const openShareConfirm = ({ title, lead = '', preview, note, confirmLabel, icon }) => new Promise((resolve) => {
  document.querySelector('dialog.share-confirm')?.remove();
  const dialog = document.createElement('dialog');
  dialog.className = 'share-confirm';
  dialog.setAttribute('aria-labelledby', 'share-confirm-title');
  dialog.setAttribute('aria-describedby', 'share-confirm-note');
  dialog.innerHTML = `<div class="share-confirm-panel"><span class="share-confirm-icon">${icon}</span><h2 class="share-confirm-title" id="share-confirm-title">${escapeHtml(title)}</h2>${lead ? `<p class="share-confirm-lead">${escapeHtml(lead)}</p>` : ''}${preview}<p class="share-confirm-note" id="share-confirm-note">${escapeHtml(note)}</p><div class="share-confirm-actions"><button type="button" class="share-confirm-button" data-share-cancel>Cancel</button><button type="button" class="share-confirm-button is-primary" data-share-confirm>${escapeHtml(confirmLabel)}</button></div></div>`;
  let done = false;
  const finish = (ok) => { if (done) return; done = true; if (dialog.open) dialog.close(); dialog.remove(); resolve(ok); };
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); finish(false); });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-share-cancel]')) finish(false);
    else if (event.target.closest('[data-share-confirm]')) finish(true);
  });
  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector('[data-share-confirm]')?.focus();
});
// The composer's send-error copy (shared with the text send below). Since 0013 a block never refuses a send (the
// message is withheld), so a refusal means the pair is no longer matched: neutral copy, never the word "blocked".
const chatSendErrorCopy = (error) => (/row-level security|policy|brivia_is_blocked_between|blocked/i.test(error?.message || '')
  ? 'You can no longer message this member.'
  : (error?.message || 'Message could not be saved.'));
const sendShare = async (person, send) => {
  if (shareBusy || !supabase || !memberProfile.id) return;
  shareBusy = true;
  try {
    await send();
    if (String(selectedChat?.id) === String(person.id)) await loadChatMessages(person);
  } catch (error) {
    showToast(chatSendErrorCopy(error));
  } finally {
    shareBusy = false;
    document.querySelector('#chat-input')?.focus();
  }
};
const confirmResumeShare = async () => {
  const person = selectedChat;
  if (!person || shareBusy || !shareResumeState()) return;
  const size = formatResumeSize(resume.info?.size);
  const ok = await openShareConfirm({
    title: `Share your resume with ${person.name || 'this member'}?`,
    preview: `<div class="share-confirm-doc"><span class="share-confirm-doc-icon">${RESUME_DOC_ICON}</span><span class="share-confirm-doc-copy"><span class="share-confirm-doc-title">Resume (PDF)</span><span class="share-confirm-doc-meta">${escapeHtml([RESUME_FILE_NAME, size].filter(Boolean).join(', '))}</span></span></div>`,
    note: RESUME_SHARE_NOTE,
    confirmLabel: 'Share resume',
    icon: RESUME_DOC_ICON,
  });
  if (!ok) { document.querySelector('#chat-share-toggle')?.focus(); return; }
  await sendShare(person, async () => {
    const bytes = resume.info?.size || (await resumeInfo(memberProfile.id)).info?.size;
    await insertChatMessage(RESUME_SHARE_BODY, resumeShareAttachment(memberProfile.id, bytes));
  });
};
const confirmAreaShare = async () => {
  const person = selectedChat;
  const body = areaShareBody(memberPlaceLabel);
  if (!person || shareBusy || !body) return;
  const ok = await openShareConfirm({
    title: `Send your area to ${person.name || 'this member'}?`,
    lead: "They'll see:",
    preview: `<p class="share-confirm-preview">${escapeHtml(body)}</p>`,
    note: AREA_SHARE_NOTE,
    confirmLabel: 'Send area',
    icon: SHARE_PIN_ICON,
  });
  if (!ok) { document.querySelector('#chat-share-toggle')?.focus(); return; }
  await sendShare(person, () => insertChatMessage(body, null, { message_type: 'text' }));
};
// D-231: share any place: type its name or paste a Google Maps link; the card opens it in Maps for both of you.
const promptPlaceShare = () => {
  const person = selectedChat;
  if (!person || shareBusy) return;
  document.querySelector('dialog.share-confirm')?.remove();
  const dialog = document.createElement('dialog');
  dialog.className = 'share-confirm share-place';
  dialog.setAttribute('aria-labelledby', 'share-place-title');
  dialog.innerHTML = `<form class="share-confirm-panel" method="dialog" novalidate><span class="share-confirm-icon">${SHARE_PIN_ICON}</span>`
    + `<h2 class="share-confirm-title" id="share-place-title">Share a place with ${escapeHtml(person.name || 'this member')}</h2>`
    + '<label class="share-place-label" for="share-place-input">Place name or Google Maps link</label>'
    + '<input class="b-field share-place-input" id="share-place-input" type="text" maxlength="400" autocomplete="off" enterkeyhint="send" placeholder="e.g. Rameshwaram Cafe, Indiranagar" aria-describedby="share-place-note share-place-error" />'
    + '<p class="share-place-error" id="share-place-error" role="alert"></p>'
    + '<p class="share-confirm-note" id="share-place-note">They\'ll get a card that opens it in Google Maps. Only what you type is sent.</p>'
    + '<div class="share-confirm-actions"><button type="button" class="share-confirm-button" data-share-cancel>Cancel</button><button type="submit" class="share-confirm-button is-primary">Send place</button></div></form>';
  const input = dialog.querySelector('#share-place-input');
  const error = dialog.querySelector('#share-place-error');
  const close = () => { if (dialog.open) dialog.close(); dialog.remove(); document.querySelector('#chat-share-toggle')?.focus(); };
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); close(); });
  dialog.addEventListener('click', (event) => { if (event.target === dialog || event.target.closest('[data-share-cancel]')) close(); });
  input.addEventListener('input', () => { error.textContent = ''; });
  dialog.querySelector('form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const problem = placeShareProblem(input.value);
    if (problem) { error.textContent = problem; input.focus(); return; }
    const body = placeShareBody(input.value);
    if (dialog.open) dialog.close();
    dialog.remove();
    await sendShare(person, () => insertChatMessage(body, null, { message_type: 'text' }));
  });
  document.body.append(dialog);
  dialog.showModal();
  input.focus();
};
const bindChatShare = (form, closeMenus) => {
  const toggle = form.querySelector('#chat-share-toggle');
  const menu = form.querySelector('#chat-share-menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    const wasOpen = !menu.hidden;
    closeMenus();
    document.querySelector('#chat-more-menu')?.setAttribute('hidden', '');
    document.querySelector('#chat-more')?.setAttribute('aria-expanded', 'false');
    if (!wasOpen) openShareMenu();
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('[data-share-action="add-resume"]')) { closeShareMenu(); focusResumeCard(); return; }
    const item = event.target.closest('[data-share]');
    if (!item || item.getAttribute('aria-disabled') === 'true') return;
    closeShareMenu();
    if (item.dataset.share === 'resume') confirmResumeShare();
    else if (item.dataset.share === 'area') confirmAreaShare();
    else if (item.dataset.share === 'place') promptPlaceShare();
  });
  document.addEventListener('keydown', (event) => {
    if (menu.hidden) return;
    if (event.key === 'Escape') { if (event.defaultPrevented) return; event.preventDefault(); closeShareMenu({ focusToggle: true }); return; }
    if ((event.key !== 'ArrowDown' && event.key !== 'ArrowUp') || !menu.contains(document.activeElement)) return;
    const buttons = [...menu.querySelectorAll('button')];
    if (!buttons.length) return;
    event.preventDefault();
    const index = buttons.indexOf(document.activeElement);
    const next = event.key === 'ArrowDown' ? (index + 1) % buttons.length : (index <= 0 ? buttons.length - 1 : index - 1);
    buttons[next].focus();
  });
  // Tabbing out of the menu (and away from "+") closes it.
  const onFocusOut = (event) => {
    if (menu.hidden || !event.relatedTarget) return;
    if (!menu.contains(event.relatedTarget) && event.relatedTarget !== toggle) closeShareMenu();
  };
  menu.addEventListener('focusout', onFocusOut);
  toggle.addEventListener('focusout', onFocusOut);
};
// Open on a shared resume: a fresh 60 s link each time, opened in a new tab without an opener; nothing is stored.
const openSharedResume = async (button) => {
  const path = button.dataset.resumeOpen;
  const id = button.dataset.messageId;
  if (!path || !id || sharedResumeOpening.has(id)) return;
  // Open the tab inside the click (Safari blocks a window.open after an await), then point it at the signed link.
  const tab = window.open('', '_blank');
  if (tab) tab.opener = null;
  sharedResumeOpening.add(id);
  const { url, error } = await resumeSignedUrl(path, 60);
  sharedResumeOpening.delete(id);
  const refocus = () => document.querySelector(`#chat-messages [data-resume-open][data-message-id="${CSS.escape(id)}"]`)?.focus();
  if (error || !url) {
    tab?.close();
    sharedResumeFailed.add(id);
    renderMessages();
    refocus();
    return;
  }
  if (sharedResumeFailed.delete(id)) { renderMessages(); refocus(); }
  if (tab) tab.location.href = url;
  else {
    const link = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener noreferrer' });
    document.body.append(link); link.click(); link.remove();
  }
};
const ensureChatComposer = () => {
  const form = document.querySelector('#chat-form');
  if (!form || form.dataset.attachmentsReady) return;
  form.dataset.attachmentsReady = 'true';
  const preview = document.createElement('div');
  preview.id = 'chat-attachment-preview';
  preview.className = 'chat-attachment-preview';
  preview.hidden = true;
  form.parentElement.insertBefore(preview, form);
  const note = document.createElement('div');
  note.className = 'chat-attachment-note';
  note.innerHTML = '<p class="chat-video-warning" id="chat-video-warning" hidden>Videos can include the place they were filmed. Send only if you\'re comfortable sharing that.</p><p class="chat-attachment-error" id="chat-attachment-error" role="alert" hidden></p>';
  form.parentElement.insertBefore(note, form);
  form.querySelector('#chat-input')?.setAttribute('aria-describedby', 'chat-video-warning chat-attachment-error');
  form.insertAdjacentHTML('afterbegin', `<div class="chat-compose-tools"><button class="chat-compose-icon" id="chat-emoji-toggle" type="button" aria-label="Open emoji picker" aria-expanded="false">☺</button><button class="chat-compose-icon" id="chat-attach-toggle" type="button" aria-label="Open attachment options" aria-expanded="false">${CHAT_ATTACH_ICON}</button><button class="chat-share-toggle" id="chat-share-toggle" type="button" aria-label="Share" aria-expanded="false" aria-controls="chat-share-menu" hidden><span class="chat-share-glyph" aria-hidden="true">${CHAT_PLUS_ICON}</span></button><div class="chat-share-menu" id="chat-share-menu" role="group" aria-label="Share in this chat" hidden></div><div class="chat-emoji-picker" id="chat-emoji-picker" hidden><button type="button" data-chat-emoji="😀">😀</button><button type="button" data-chat-emoji="😂">😂</button><button type="button" data-chat-emoji="😍">😍</button><button type="button" data-chat-emoji="🔥">🔥</button><button type="button" data-chat-emoji="👏">👏</button><button type="button" data-chat-emoji="✨">✨</button><button type="button" data-chat-emoji="🤝">🤝</button><button type="button" data-chat-emoji="❤️">❤️</button></div><div class="chat-attachment-menu" id="chat-attachment-menu" hidden><button type="button" data-chat-picker="photo">PHOTO / VIDEO</button><button type="button" data-chat-picker="document">DOCUMENT</button><button type="button" data-chat-picker="gif">GIF</button><button type="button" data-chat-picker="camera">CAMERA</button></div></div>`);
  form.querySelector('.chat-compose-tools')?.insertAdjacentHTML('beforeend', '<div class="chat-gif-picker" id="chat-gif-picker" hidden></div>');
  form.insertAdjacentHTML('beforeend', '<input id="chat-photo-input" type="file" accept="image/*,video/*" multiple hidden /><input id="chat-document-input" type="file" accept=".pdf,.doc,.docx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" multiple hidden /><input id="chat-camera-input" type="file" accept="image/*" capture="environment" hidden />');
  const attachmentMenuMarkup = document.querySelector('#chat-attachment-menu');
  if (attachmentMenuMarkup) attachmentMenuMarkup.innerHTML = '<button type="button" data-chat-picker="document"><span class="chat-attachment-option-icon chat-attachment-option-document">▤</span><span>Document</span></button><button type="button" data-chat-picker="photo"><span class="chat-attachment-option-icon chat-attachment-option-photo">▣</span><span>Photos &amp; videos</span></button><button type="button" data-chat-picker="gif"><span class="chat-attachment-option-icon chat-attachment-option-gif">GIF</span><span>GIF</span></button><button type="button" data-chat-picker="camera"><span class="chat-attachment-option-icon chat-attachment-option-camera">●</span><span>Camera</span></button>';
  const emojiPickerMarkup = document.querySelector('#chat-emoji-picker');
  // D-244: every emoji (nine groups, a search by name), hands and people in the member's skin tone (D-236).
  const TAB_ICON = { smileys: '😀', people: '👋', animals: '🐶', food: '🍕', travel: '✈️', activities: '⚽', objects: '💡', symbols: '❤️', flags: '🏳️' };
  if (emojiPickerMarkup) emojiPickerMarkup.innerHTML = `<label class="chat-emoji-search"><span class="sr-only">Search emoji</span><input type="search" id="chat-emoji-search" placeholder="Search emoji (chess, cry…)" autocomplete="off" spellcheck="false" /></label><div class="chat-emoji-tabs" role="tablist" aria-label="Emoji categories">${EMOJI_TABS.map(([key, label], i) => `<button type="button" role="tab" class="${i === 0 ? 'is-active' : ''}" data-emoji-category="${key}" aria-label="${label}" title="${label}">${withTone(TAB_ICON[key] || '🙂', getTone())}</button>`).join('')}</div><div class="chat-emoji-grid" id="chat-emoji-grid"></div>`;
  form.querySelector('button[type="submit"]')?.classList.add('chat-send-button');
  const input = document.querySelector('#chat-input');
  const emojiToggle = document.querySelector('#chat-emoji-toggle');
  const attachToggle = document.querySelector('#chat-attach-toggle');
  const emojiPicker = document.querySelector('#chat-emoji-picker');
  const attachmentMenu = document.querySelector('#chat-attachment-menu');
  const gifPicker = document.querySelector('#chat-gif-picker');
  if (gifPicker) gifPicker.innerHTML = `<div class="chat-gif-picker-head"><strong>GIFs</strong><span>Choose a reaction</span></div><div class="chat-gif-grid">${chatGifCatalog.map((gif, index) => `<button type="button" data-chat-gif="${index}" aria-label="${escapeHtml(gif.label)} GIF"><img src="${escapeHtml(gif.url)}" alt="" loading="lazy" referrerpolicy="no-referrer" /><span>${escapeHtml(gif.label)}</span></button>`).join('')}</div>`;
  let chatEmojiTab = 'smileys';
  const renderEmojiCategory = (category = chatEmojiTab) => {
    const grid = emojiPicker?.querySelector('#chat-emoji-grid');
    if (!grid) return;
    const query = emojiPicker.querySelector('#chat-emoji-search')?.value.trim() || '';
    if (!query) chatEmojiTab = category;
    const tone = getTone();
    const emojis = [...new Set((query ? searchEmoji(query) : (chatEmojiCategories[category] || chatEmojiCategories.smileys)).map((e) => withTone(e, tone)))];
    grid.innerHTML = emojis.length
      ? emojis.map((emoji) => `<button type="button" data-chat-emoji="${emoji}" aria-label="${escapeHtml(emoji)}">${emoji}</button>`).join('')
      : '<p class="chat-emoji-none">No emoji found.</p>';
    emojiPicker.querySelectorAll('[data-emoji-category]').forEach((button) => { const on = !query && button.dataset.emojiCategory === category; button.classList.toggle('is-active', on); button.setAttribute('aria-selected', String(on)); });
  };
  // One delegated listener: a press puts the emoji at the cursor and keeps the field's focus.
  emojiPicker?.querySelector('#chat-emoji-grid')?.addEventListener('mousedown', (event) => { if (event.target.closest('[data-chat-emoji]')) event.preventDefault(); });
  emojiPicker?.querySelector('#chat-emoji-grid')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-chat-emoji]');
    if (!button || !input) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    input.value = `${input.value.slice(0, start)}${button.dataset.chatEmoji}${input.value.slice(end)}`;
    input.focus();
    input.setSelectionRange(start + button.dataset.chatEmoji.length, start + button.dataset.chatEmoji.length);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  emojiPicker?.querySelectorAll('[data-emoji-category]').forEach((button) => button.addEventListener('click', () => {
    const search = emojiPicker.querySelector('#chat-emoji-search');
    if (search) search.value = '';
    renderEmojiCategory(button.dataset.emojiCategory);
  }));
  emojiPicker?.querySelector('#chat-emoji-search')?.addEventListener('input', () => renderEmojiCategory());
  onToneChange(() => renderEmojiCategory());
  renderEmojiCategory();
  gifPicker?.querySelectorAll('[data-chat-gif]').forEach((button) => button.addEventListener('click', () => {
    queueChatGif(chatGifCatalog[Number(button.dataset.chatGif)]);
    closeMenus();
  }));
  // A GIF that cannot load leaves the grid; when none can (Giphy blocked or offline) the picker says so instead of
  // opening empty (D-092).
  gifPicker?.querySelectorAll('.chat-gif-grid img').forEach((image) => image.addEventListener('error', () => {
    const grid = image.closest('.chat-gif-grid');
    image.closest('[data-chat-gif]')?.remove();
    if (grid && !grid.querySelector('[data-chat-gif]')) grid.outerHTML = '<p class="chat-gif-empty">GIFs couldn\'t load right now. Try again later.</p>';
  }, { once: true }));
  const closeMenus = () => {
    closeShareMenu();
    emojiPicker?.setAttribute('hidden', '');
    attachmentMenu?.setAttribute('hidden', '');
    gifPicker?.setAttribute('hidden', '');
    emojiToggle?.setAttribute('aria-expanded', 'false');
    attachToggle?.setAttribute('aria-expanded', 'false');
  };
  emojiToggle?.addEventListener('click', () => {
    const open = emojiPicker?.hasAttribute('hidden');
    closeMenus();
    if (open) { emojiPicker?.removeAttribute('hidden'); emojiToggle.setAttribute('aria-expanded', 'true'); }
  });
  attachToggle?.addEventListener('click', () => {
    const open = attachmentMenu?.hasAttribute('hidden');
    closeMenus();
    if (open) { attachmentMenu?.removeAttribute('hidden'); attachToggle.setAttribute('aria-expanded', 'true'); }
  });
  const pickerInputs = { photo: '#chat-photo-input', document: '#chat-document-input', camera: '#chat-camera-input' };
  attachmentMenu?.querySelectorAll('[data-chat-picker]').forEach((button) => button.addEventListener('click', () => {
    closeMenus();
    if (button.dataset.chatPicker === 'gif') { gifPicker?.removeAttribute('hidden'); return; }
    if (button.dataset.chatPicker === 'camera') { openChatCamera(); return; }
    const picker = document.querySelector(pickerInputs[button.dataset.chatPicker]);
    if (picker) { picker.value = ''; picker.click(); }
  }));
  Object.values(pickerInputs).forEach((selector) => document.querySelector(selector)?.addEventListener('change', (event) => queueChatFiles(event.target.files)));
  // Capture phase: controls such as the chat "..." button and the chat-row avatar stop propagation (the A3 rule).
  document.addEventListener('click', (event) => { if (!form.contains(event.target)) closeMenus(); }, true);
  bindChatShare(form, closeMenus);
  // D5: typing signals (throttled in chat-typing.js); clearing the draft ends the burst.
  input?.addEventListener('input', () => { if (input.value.trim()) noteTyping(); else typingSession?.sender.stop(); });
  // The "+" (D4) takes 44 px of the row: on phones the placeholder gets shorter so it is never clipped.
  const fullPlaceholder = input?.getAttribute('placeholder') || 'Write a thoughtful message...';
  const narrowComposer = window.matchMedia('(max-width: 480px)');
  const tinyComposer = window.matchMedia('(max-width: 360px)');
  const fitPlaceholder = () => { if (input) input.placeholder = tinyComposer.matches ? 'Message...' : narrowComposer.matches ? 'Write a message...' : fullPlaceholder; };
  fitPlaceholder();
  narrowComposer.addEventListener?.('change', fitPlaceholder);
  tinyComposer.addEventListener?.('change', fitPlaceholder);
};
ensureChatComposer();
// extra: further columns for a plain text message (the area share sends message_type 'text' explicitly).
const insertChatMessage = async (body, attachment = null, extra = null) => {
  if (selectedChat && readBlockedUserIds().has(String(selectedChat.id))) {
    throw new Error('This user is blocked. Unblock the user before sending a message.');
  }
  const payload = { sender_id: memberProfile.id, recipient_id: selectedChat.id, body: body || '' };
  // A resume message names the sender's own resumes/<id>/resume.pdf and carries no URL (0012 §D).
  if (attachment?.kind === 'resume') Object.assign(payload, resumeMessageFields(attachment));
  else if (attachment) Object.assign(payload, {
    message_type: attachment.kind,
    attachment_url: attachment.path ? null : attachment.url,
    attachment_path: attachment.path || null,
    attachment_name: attachment.name,
    attachment_mime: attachment.mime,
    attachment_size: attachment.size,
  });
  if (extra) Object.assign(payload, extra);
  const { error } = await supabase.from('brivia_messages').insert(payload);
  if (error) {
    if (attachment) {
      // Roll back a chat upload; never for a resume, which is the member's own file in their Profile.
      if (attachment.path && attachment.kind !== 'resume') await removeMessageAttachment(attachment.path);
      if (/column|schema cache|message_type|attachment_/i.test(error.message || '')) throw new Error('Run the SQL files in supabase/migrations/ (in order) to enable chat media.');
    }
    throw error;
  }
  queueMessagePush(payload.recipient_id);
};
// D-245: the other member's phone hears about it. Sends within 1.5 s of each other make one push (one notification).
const messagePushTimers = new Map();
function queueMessagePush(to) {
  if (!to || String(to) === String(memberProfile.id)) return;
  window.clearTimeout(messagePushTimers.get(String(to)));
  messagePushTimers.set(String(to), window.setTimeout(() => { messagePushTimers.delete(String(to)); void sendMessagePush(to); }, 1500));
}
// D-157 (0046): long-press a bubble for Copy, Edit, Unsend or Delete for me.
const findThreadMessage = (id) => (selectedChat ? (chatMessages[selectedChat.id] || []).find((m) => String(m.id) === String(id)) : null);
const isSpecialMessage = (message) => Boolean(message?.attachment || parseAreaBody(message?.text) || parsePlaceBody(message?.text) || sharedLinkIn(message?.text));
const actionErrorCopy = (error, fallback) => {
  if (isMissingFunction(error)) return 'Editing and unsending open soon.';
  const text = String(error?.message || '');
  if (/edit window closed/.test(text)) return 'Messages can be edited for 15 minutes after sending.';
  if (/cannot be edited/.test(text)) return 'This message can no longer be edited.';
  if (/not found/.test(text)) return 'This message is no longer available.';
  return fallback;
};
const patchThreadMessage = (personId, id, patch) => {
  const thread = chatMessages[personId];
  if (!thread) return;
  chatMessages[personId] = thread.map((m) => (String(m.id) === String(id) ? { ...m, ...patch } : m));
};
// D-191 (0055): Reply. The quote above a reply, the "Replying to" bar above the composer, and the jump to the original.
const messageKindLabel = (message) => {
  const kind = message?.attachment?.kind;
  if (kind === 'image') return 'Photo';
  if (kind === 'gif') return 'GIF';
  if (kind === 'video') return 'Video';
  if (kind === 'resume') return 'Resume';
  if (kind) return 'File';
  if (parseAreaBody(message?.text)) return 'Shared area';
  if (parsePlaceBody(message?.text)) return 'Shared place';
  if (sharedLinkIn(message?.text)) return sharedLinkIn(message.text).kind === 'event' ? 'Shared event' : 'Shared post';
  return '';
};
const isCardText = (message) => Boolean(parseAreaBody(message?.text) || parsePlaceBody(message?.text) || sharedLinkIn(message?.text));
function replyQuoteMarkup(quote) {
  if (!quote) return '';
  const state = quote.missing ? ' is-missing' : quote.unsent ? ' is-unsent' : '';
  const who = quote.who ? `<strong>${escapeHtml(quote.who)}</strong>` : '';
  return `<button type="button" class="message-reply-quote${state}" data-reply-jump="${escapeHtml(quote.id)}"${quote.missing ? ' disabled' : ''} aria-label="${escapeHtml(`Replying to ${quote.who || 'a message'}: ${quote.text}`)}">${who}<span>${escapeHtml(quote.text)}</span></button>`;
}
const replyBar = () => {
  let bar = document.querySelector('#chat-reply-bar');
  const form = document.querySelector('#chat-form');
  if (!bar && form) {
    bar = document.createElement('div');
    bar.id = 'chat-reply-bar';
    bar.className = 'chat-edit-bar chat-reply-bar';
    bar.hidden = true;
    bar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 15 4 10l5-5"/><path d="M4 10h9a7 7 0 0 1 7 7v2"/></svg><span class="chat-edit-copy"><strong id="chat-reply-who">Replying</strong><span id="chat-reply-preview"></span></span><button type="button" class="chat-edit-cancel" aria-label="Cancel reply">×</button>';
    form.before(bar);
    bar.querySelector('.chat-edit-cancel').addEventListener('click', () => { cancelMessageReply(); document.querySelector('#chat-input')?.focus(); });
  }
  return bar;
};
function cancelMessageReply({ render = true } = {}) {
  if (!replyingTo) return;
  replyingTo = null;
  const bar = document.querySelector('#chat-reply-bar');
  if (bar) bar.hidden = true;
  document.querySelector('#chat-form')?.classList.remove('is-replying');
  if (render && selectedChat) renderMessages();
}
function startMessageReply(message) {
  if (!selectedChat || !message || message.unsentAt) return;
  if (editingMessage) cancelMessageEdit({ keepInput: false });
  replyingTo = { personId: selectedChat.id, id: message.id };
  const quote = replyQuote(chatMessages[selectedChat.id] || [], message.id, { themName: selectedChat.name, kindLabel: messageKindLabel });
  const bar = replyBar();
  if (bar) {
    bar.hidden = false;
    bar.querySelector('#chat-reply-who').textContent = quote.who === 'You' ? 'Replying to yourself' : `Replying to ${quote.who}`;
    bar.querySelector('#chat-reply-preview').textContent = isCardText(message) && !message.attachment ? messageKindLabel(message) : quote.text;
  }
  document.querySelector('#chat-form')?.classList.add('is-replying');
  const input = document.querySelector('#chat-input');
  input?.focus();
  renderMessages();
}
// Tap a quote: the original scrolls into view and glows for a moment.
document.querySelector('#chat-messages')?.addEventListener('click', (event) => {
  const jump = event.target.closest?.('[data-reply-jump]');
  if (!jump) return;
  event.preventDefault();
  event.stopPropagation();
  const target = [...document.querySelectorAll('#chat-messages .message[data-message-id]')].find((el) => el.dataset.messageId === jump.dataset.replyJump);
  if (!target) return;
  target.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
  target.classList.remove('is-reply-target');
  void target.offsetWidth;
  target.classList.add('is-reply-target');
  window.setTimeout(() => target.classList.remove('is-reply-target'), 1600);
});
const editBar = () => {
  let bar = document.querySelector('#chat-edit-bar');
  const form = document.querySelector('#chat-form');
  if (!bar && form) {
    bar = document.createElement('div');
    bar.id = 'chat-edit-bar';
    bar.className = 'chat-edit-bar';
    bar.hidden = true;
    bar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/></svg><span class="chat-edit-copy"><strong>Editing message</strong><span id="chat-edit-preview"></span></span><button type="button" class="chat-edit-cancel" aria-label="Cancel editing">×</button>';
    form.before(bar);
    bar.querySelector('.chat-edit-cancel').addEventListener('click', () => { cancelMessageEdit({ keepInput: false }); document.querySelector('#chat-input')?.focus(); });
  }
  return bar;
};
function cancelMessageEdit({ keepInput = true } = {}) {
  if (!editingMessage) return;
  editingMessage = null;
  const bar = document.querySelector('#chat-edit-bar');
  if (bar) bar.hidden = true;
  document.querySelector('#chat-form')?.classList.remove('is-editing');
  const input = document.querySelector('#chat-input');
  if (input && !keepInput) input.value = '';
  if (selectedChat) renderMessages();
}
const startMessageEdit = (message) => {
  if (!selectedChat || !canEditMessage(message, { special: isSpecialMessage(message) })) { showToast('Messages can be edited for 15 minutes after sending.'); return; }
  cancelMessageReply({ render: false });
  editingMessage = { personId: selectedChat.id, id: message.id, original: message.text };
  const bar = editBar();
  if (bar) { bar.hidden = false; bar.querySelector('#chat-edit-preview').textContent = message.text; }
  document.querySelector('#chat-form')?.classList.add('is-editing');
  const input = document.querySelector('#chat-input');
  if (input) { input.value = message.text; input.focus(); input.setSelectionRange?.(input.value.length, input.value.length); }
  renderMessages();
};
async function saveMessageEdit(body) {
  const { personId, id, original } = editingMessage;
  if (!body) { showToast('A message cannot be empty. To remove it, use Unsend.'); return; }
  if (body === original) { cancelMessageEdit({ keepInput: false }); return; }
  const sendButton = document.querySelector('.chat-send-button') || document.querySelector('#chat-form button[type="submit"]');
  if (sendButton) { sendButton.disabled = true; sendButton.setAttribute('aria-busy', 'true'); }
  const { data, error } = await editMessage(id, body);
  if (sendButton) { sendButton.disabled = false; sendButton.removeAttribute('aria-busy'); }
  if (error) { showToast(actionErrorCopy(error, 'That edit did not save. Try again.')); return; }
  const row = Array.isArray(data) ? data[0] : data;
  patchThreadMessage(personId, id, { text: row?.body ?? body, editedAt: row?.edited_at || new Date().toISOString() });
  cancelMessageEdit({ keepInput: false });
  renderChats();
}
const unsendThreadMessage = async (message) => {
  const personId = selectedChat?.id;
  if (!personId) return;
  const { data, error } = await unsendMessage(message.id);
  if (error) { showToast(actionErrorCopy(error, 'That message could not be unsent. Try again.')); return; }
  const row = Array.isArray(data) ? data[0] : data;
  patchThreadMessage(personId, message.id, { text: '', attachment: null, editedAt: '', unsentAt: row?.unsent_at || new Date().toISOString() });
  if (editingMessage && String(editingMessage.id) === String(message.id)) cancelMessageEdit({ keepInput: false });
  if (row?.removed_path) Promise.resolve().then(() => removeMessageAttachment(row.removed_path)).catch(() => {});
  renderChats();
  if (String(selectedChat?.id) === String(personId)) renderMessages();
  showToast('Message unsent.');
};
const deleteThreadMessageForMe = async (message) => {
  const personId = selectedChat?.id;
  if (!personId) return;
  const { error } = await deleteMessageForMe(message.id);
  if (error) { showToast(actionErrorCopy(error, 'That message could not be deleted. Try again.')); return; }
  chatMessages[personId] = (chatMessages[personId] || []).filter((m) => String(m.id) !== String(message.id));
  if (editingMessage && String(editingMessage.id) === String(message.id)) cancelMessageEdit({ keepInput: false });
  if (replyingTo && String(replyingTo.id) === String(message.id)) cancelMessageReply({ render: false });
  renderChats();
  if (String(selectedChat?.id) === String(personId)) renderMessages();
  showToast('Deleted for you.');
};
// D-244 (0075): reactions. messageReactions: messageId -> [{ memberId, emoji, at }], read with the thread (at most every
// 8 s, or at once when the thread changed) and painted as chips under the bubble. A press on a chip toggles that emoji.
async function loadMessageReactions(personId, { force = false } = {}) {
  if (!reactionsAvailable || !supabase || !memberProfile.id) return;
  const key = String(personId);
  const last = reactionsReadAt.get(key) || 0;
  if (!force && Date.now() - last < 8000) return;
  const started = Date.now();
  reactionsReadAt.set(key, started);
  const ids = (chatMessages[personId] || []).filter(canReact).slice(-200).map((m) => String(m.id));
  if (!ids.length) return;
  const { data, error } = await messageReactionsFor(ids);
  if (error) { if (isMissingFunction(error)) reactionsAvailable = false; return; }
  const next = reactionsByMessage(data);
  let changed = false;
  ids.forEach((id) => {
    const fresh = next.get(id) || [];
    if ((reactionTouched.get(id) || 0) >= started) return;   // my change came after this read began: keep it
    if (!sameReactions(messageReactions.get(id) || [], fresh)) { changed = true; if (fresh.length) messageReactions.set(id, fresh); else messageReactions.delete(id); }
  });
  if (changed && String(selectedChat?.id) === key) renderMessages();
}
function reactionChipsMarkup(message) {
  if (message.unsentAt) return '';
  const groups = groupReactions(messageReactions.get(String(message.id)), memberProfile.id);
  if (!groups.length) return '';
  return `<span class="message-reactions">${groups.map((g) => `<button type="button" class="message-reaction${g.mine ? ' is-mine' : ''}" data-reaction="${escapeHtml(g.emoji)}" aria-pressed="${g.mine}" aria-label="${escapeHtml(chipLabel(g))}"><span aria-hidden="true">${escapeHtml(g.emoji)}</span>${g.count > 1 ? `<span class="message-reaction-count" aria-hidden="true">${g.count}</span>` : ''}</button>`).join('')}</span>`;
}
async function reactToThreadMessage(message, emoji) {
  if (!message || !emoji || !canReact(message) || !memberProfile.id) return;
  const id = String(message.id);
  const before = messageReactions.get(id) || [];
  const mine = before.find((r) => String(r.memberId) === String(memberProfile.id));
  const next = withMyReaction(before, memberProfile.id, mine?.emoji === emoji ? null : emoji);
  if (next.length) messageReactions.set(id, next); else messageReactions.delete(id);
  reactionTouched.set(id, Date.now());
  renderMessages();
  navigator.vibrate?.(8);
  const { data, error } = await reactToMessage(id, emoji);
  reactionTouched.set(id, Date.now());
  if (error) {
    if (before.length) messageReactions.set(id, before); else messageReactions.delete(id);
    renderMessages();
    showToast(isMissingFunction(error) ? 'Reactions open soon.' : /not found/.test(String(error.message || '')) ? 'This message is no longer available.' : 'That reaction could not be saved. Try again.');
    if (isMissingFunction(error)) reactionsAvailable = false;
    return;
  }
  const saved = reactionsByMessage(data).get(id) || [];
  if (saved.length) messageReactions.set(id, saved); else messageReactions.delete(id);
  renderMessages();
}
async function downloadThreadAttachment(message) {
  if (!message?.attachment || !canDownloadAttachment(message.attachment)) return;
  const { ok } = await downloadAttachment(supabase?.storage, message.attachment);
  if (!ok) showToast('That file could not be downloaded. Try again.');
}
document.querySelector('#chat-messages')?.addEventListener('click', (event) => {
  const button = event.target.closest?.('[data-attachment-download]');
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  const message = findThreadMessage(button.closest('[data-message-id]')?.dataset.messageId);
  if (message) void downloadThreadAttachment(message);
});
document.querySelector('#chat-messages')?.addEventListener('click', (event) => {
  const chip = event.target.closest?.('[data-reaction]');
  if (!chip) return;
  event.preventDefault();
  event.stopPropagation();
  const message = findThreadMessage(chip.closest('[data-message-id]')?.dataset.messageId);
  if (message) void reactToThreadMessage(message, chip.dataset.reaction);
});
messageMenu = createMessageMenu({
  container: document.querySelector('#chat-messages'),
  getMessage: (id) => {
    const message = findThreadMessage(id);
    return message ? { message, special: isSpecialMessage(message) } : null;
  },
  reactions: { quick: () => QUICK_REACTIONS.map((e) => withTone(e, getTone())), canReact: (message) => reactionsAvailable && canReact(message), mountPicker: mountEmojiPicker },
  onAction: async (action, message, extra) => {
    if (action === 'react') await reactToThreadMessage(message, extra);
    else if (action === 'react-more') openReactionPicker({ anchor: extra, onPick: (emoji) => { void reactToThreadMessage(message, emoji); } });
    else if (action === 'download') await downloadThreadAttachment(message);
    else if (action === 'copy') {
      try { await navigator.clipboard.writeText(message.text); showToast('Copied.'); } catch { showToast('Copy is not available here.'); }
    } else if (action === 'reply') startMessageReply(message);
    else if (action === 'edit') startMessageEdit(message);
    else if (action === 'unsend') await unsendThreadMessage(message);
    else if (action === 'delete') await deleteThreadMessageForMe(message);
  },
});
document.querySelector('#chat-input')?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && editingMessage) { event.preventDefault(); event.stopPropagation(); cancelMessageEdit({ keepInput: false }); }
  else if (event.key === 'Escape' && replyingTo) { event.preventDefault(); event.stopPropagation(); cancelMessageReply(); }
});
document.querySelector('#chat-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const input = document.querySelector('#chat-input');
  const sendButton = document.querySelector('.chat-send-button') || document.querySelector('#chat-form button[type="submit"]');
  const body = input?.value.trim() || '';
  if (editingMessage && selectedChat && String(editingMessage.personId) === String(selectedChat.id)) { await saveMessageEdit(body); return; }
  if (!selectedChat || (!body && !pendingChatFiles.length && !pendingChatGif) || !supabase || !memberProfile.id) return;
  typingSession?.sender.stop();
  if (sendButton) { sendButton.disabled = true; sendButton.classList.add('is-sending'); sendButton.setAttribute('aria-busy', 'true'); }
  try {
    // Re-encode every image BEFORE anything is sent: one failure aborts the whole send (no text, no files) and the
    // composer keeps its state so the member can remove the bad file. Compressed files are not re-encoded on upload.
    const files = await compressAttachmentFiles(pendingChatFiles.map((entry) => entry.file));
    // D-191: the first message of this send carries the reply (the rest are its attachments, sent in the same breath).
    let reply = replyingTo && String(replyingTo.personId) === String(selectedChat.id) && replyColumns ? { reply_to_id: replyingTo.id } : null;
    const send = async (text, attachment) => {
      const extra = reply;
      reply = null;
      try { await insertChatMessage(text, attachment, extra); } catch (error) {
        if (!extra || !isReplyColumnError(error)) throw error;
        replyColumns = false; // before 0055: send it as a plain message
        await insertChatMessage(text, attachment);
      }
    };
    if (!files.length && !pendingChatGif) await send(body);
    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      const attachment = await uploadMessageAttachment(memberProfile.id, file);
      await send(index === 0 ? body : '', attachment);
    }
    if (pendingChatGif) await send(files.length ? '' : body, { kind: 'gif', url: pendingChatGif.url, path: '', name: `${pendingChatGif.label} GIF`, mime: 'image/gif', size: 0 });
    input.value = '';
    cancelMessageReply({ render: false });
    resetPendingChatFiles();
    await loadChatMessages(selectedChat);
  } catch (error) {
    if (error instanceof ImageProcessingError) {
      // Refused before anything was uploaded or sent: shown inline in the composer, not as a toast.
      setChatAttachmentError(error.message);
      return;
    }
    showToast(chatSendErrorCopy(error));
  } finally {
    if (sendButton) { sendButton.disabled = false; sendButton.classList.remove('is-sending'); sendButton.removeAttribute('aria-busy'); }
  }
});
// D-152 mobile: tapping Send keeps the keyboard up (the input keeps focus), as in a native messenger.
document.querySelector('#chat-form')?.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'mouse' && event.target.closest('button[type="submit"], .chat-send-button') && document.activeElement?.id === 'chat-input') event.preventDefault();
});
document.querySelector('#pitch-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const input = document.querySelector('#pitch-message');
  const body = input?.value.trim();
  if (!body || !supabase || !memberProfile.id) return;
  const submit = event.currentTarget.querySelector('.pitch-submit');
  const noNote = event.currentTarget.querySelector('.pitch-no-note');
  const pending = claimPendingPitch();
  if (!pending) return; // already resolved (double submit) or no like in progress
  setBusy(submit, true);
  if (noNote) noNote.disabled = true; // D-071: no second request while the note is in flight
  try {
    // The pitch travels as the note of the like's single request; no message is sent until the pair is matched.
    const result = await sendConnectionSignal(pending.person, body);
    if (result.quotaText) {
      // Over a cap: nothing was sent or charged. D-225: the sheet stays and says so (the limit and when fresh swipes
      // come); the note is kept for the next try and the card comes back to the front.
      unsentNotes.set(String(pending.person.id), body);
      if (!pendingPitch) pitchPerson = null;
      requeuePerson(pending.person);
      const limit = swipeLimitCopy(signalQuota, new Date(), { code: result.error?.code, message: result.error?.message, status: 429 });
      if (!showPitchLimit(limit)) { document.querySelector('#pitch-modal')?.setAttribute('hidden', ''); showToast(result.quotaText); }
      return;
    }
    if (result.error) {
      // Nothing was stored. The sheet closes and the card goes back to the front with the note kept, so Pitch
      // retries with it (F1). A hidden like is never sent later on its own (Task 3b).
      unsentNotes.set(String(pending.person.id), body);
      document.querySelector('#pitch-modal')?.setAttribute('hidden', '');
      if (!pendingPitch) pitchPerson = null;
      requeuePerson(pending.person);
      showToast(signalErrorToast);
      return;
    }
    pitchPerson = null;
    closeOverlays();
    announceSignal(pending.person, result, document.querySelector('#swipe-card')?.getBoundingClientRect() || null);
    advanceCard(pending.person, 'pitch');
  } finally {
    setBusy(submit, false);
    if (noNote) noNote.disabled = false;
  }
});
// D-071: "Send without a note" resolves the sheet exactly as closing it does (D-018, unchanged: one request with note
// null through dismissPendingPitch, the same quota read and card advance). claimPendingPitch makes a second tap, or a
// tap while SEND PITCH is in flight, a no-op; a tap inside the opening window (the tap that opened the sheet landing
// on it) is ignored, as for the backdrop.
document.querySelector('#pitch-modal .pitch-no-note')?.addEventListener('click', (event) => {
  if (event.currentTarget.disabled || !pendingPitch || performance.now() - pitchOpenedAt < PITCH_OPENING_MS) return;
  // D-124: the explicit plain like (closing now cancels): one request with note null, then the card leaves.
  document.querySelector('#pitch-modal')?.setAttribute('hidden', '');
  dismissPendingPitch();
  if (focusEmptyOnSheetClose) focusDeckEmpty();
});
document.querySelector('#pitch-modal [data-pitch-cancel]')?.addEventListener('click', () => { if (performance.now() - pitchOpenedAt >= PITCH_OPENING_MS) closeOverlays(); });
document.querySelector('#pitch-message')?.addEventListener('input', renderPitchCount);
document.querySelector('#pitch-another')?.addEventListener('click', () => {
  const input = document.querySelector('#pitch-message');
  if (!input) return;
  input.value = nextSuggestion(pitchSuggestions, input.value);
  renderPitchCount();
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
});
document.querySelector('#logout-button')?.addEventListener('click', logoutMember);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') { closeOverlays(); closeDiscoveryFilters(); }
  // A like now sends a connection request, so arrow keys must not fire it while typing or with a dialog open.
  const typing = event.target?.closest?.('input, textarea, select, [contenteditable="true"]');
  const dialogOpen = overlayIds.some((id) => !document.querySelector(`#${id}`)?.hidden) || document.querySelector('#public-profile-modal') || document.querySelector('dialog[open]') || cardOverflowOpen();
  if (typing || dialogOpen || !['home', 'explore'].includes(document.body.dataset.appView)) return;
  if (event.key === 'ArrowRight') swipe('like');
  if (event.key === 'ArrowLeft') swipe('pass');
});

const loadSupabaseCommunity = async () => {
  if (!supabase) {
    window.location.replace('/auth.html');
    return;
  }
  const { data: sessionData } = await supabase.auth.getSession();
  const session = sessionData?.session;
  if (!session) {
    window.location.href = '/auth.html';
    return;
  }
  // D-228 (founder 2026-11-10: "make the onboarding and app very smooth and fast"): everything the first screen needs
  // depends only on the session, so it is all asked for now, beside the profile check, instead of in three rounds one
  // after another (profile -> blocks/matches/inbox -> deck). Each answer is used at the same point as before; for a
  // member who is sent to onboarding instead, the extra reads are simply dropped. A query builder only sends when it
  // is awaited or then-ed, so each one is started with .then.
  const uid = session.user.id;
  const inboxFilter = `sender_id.eq.${uid},recipient_id.eq.${uid}`;
  const loadInbox = async () => {
    // Sort in the browser so an older Supabase schema cache cannot block inbox loading.
    const base = 'id,sender_id,recipient_id,body,created_at,message_type,attachment_url,attachment_path,attachment_name,attachment_mime,attachment_size';
    let full = await supabase.from('brivia_messages').select(base + (editColumns ? EDIT_COLUMNS : '')).or(inboxFilter);
    if (full.error && editColumns && isEditColumnError(full.error)) { editColumns = false; full = await supabase.from('brivia_messages').select(base).or(inboxFilter); }
    return full.error ? supabase.from('brivia_messages').select('id,sender_id,recipient_id,body').or(inboxFilter) : full;
  };
  const sent = (query) => query.then((answer) => answer);
  const early = {
    blocks: sent(supabase.from('brivia_blocks').select('blocked_id').eq('blocker_id', uid)),
    matches: sent(supabase.from('matches').select('user1_id,user2_id').or(`user1_id.eq.${uid},user2_id.eq.${uid}`)),
    inbox: loadInbox(),
  };
  deck.prefetch = sent(supabase.rpc('deck_candidates', { p_limit: DECK_PAGE_SIZE }));
  // The member's row and onboarding status are independent reads: ask for both at once (D-088).
  const [{ data: ownRow, error: ownError }, { data: onboarding, error: onboardingError }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle(),
    onboardingStatus(),
  ]);
  if (ownError) {
    window.location.replace('/auth.html?profile-check=failed');
    return;
  }
  if (!ownRow) {
    window.location.replace('/auth.html?complete-profile=1');
    return;
  }
  // Onboarding gate (UX_SPEC flow A): a member without a home area or a complete Passion Budget finishes it first.
  // Only an explicit completed = false redirects; if the status cannot be read, the server still hides an incomplete
  // member from everyone (D-030).
  if (!onboardingError && onboarding && onboarding.completed === false) {
    await routeIncompleteMember(onboarding, ownRow);
    return;
  }
  memberPlaceLabel = typeof onboarding?.place_label === 'string' ? onboarding.place_label : '';
  const cachedProfile = JSON.parse(window.localStorage.getItem('brivia-member-profile') || 'null') || {};
  const isSameUser = cachedProfile.id === session.user.id;
  const rowProfile = rowToProfile(ownRow);
  const metadata = session.user.user_metadata || {};
  const metadataProfile = {
    coverUrl: metadata.coverUrl || metadata.cover_url || metadata.cover_image_url || metadata.cover_image || '',
  };
  const cachedCoverUrl = cachedProfile.coverUrl || cachedProfile.cover_url || cachedProfile.cover_image_url || '';
  const resolvedCoverUrl = rowProfile.coverUrl || metadataProfile.coverUrl || cachedCoverUrl;
  memberProfile = isSameUser ? { ...rowProfile, ...metadataProfile, ...cachedProfile, id: session.user.id } : { ...rowProfile, ...metadataProfile, id: session.user.id };
  if (resolvedCoverUrl) memberProfile.coverUrl = resolvedCoverUrl;
  // Skills are server-owned (D-035): always the row's copy, never a stale cached or metadata value.
  memberProfile.skills = rowProfile.skills;
  memberProfile.resumePath = rowProfile.resumePath; // the row's, never a cached copy (0012, D4)
  // D-147: the photo is the row's when it has one (a stale cached profile must not hide a photo added elsewhere).
  if (rowProfile.photoUrl) memberProfile.photoUrl = rowProfile.photoUrl;
  // A member who signed in with Google and has not added a Brivia photo yet: their Google picture, for their own
  // top-right avatar only (never shown to anyone else, never saved).
  ownSignInPicture = String(metadata.avatar_url || metadata.picture || '');
  memberProfile = withoutCredentials(memberProfile);  // never cache a password (Ruling I11)
  memberProfile.email = session.user.email || memberProfile.email || '';
  if (!memberProfile.name || memberProfile.name === 'New Member') memberProfile.name = session.user.user_metadata?.name || 'New Member';
  window.localStorage.setItem('brivia-member-profile', JSON.stringify(memberProfile));
  // Show the authenticated shell as soon as the profile is verified. Optional
  // inbox/notification queries must never leave the whole app invisible.
  document.body.classList.remove('app-auth-pending');
  // The profile needs only the member's own row: show it now rather than after the inbox and the deck have loaded
  // (a slow deck left "New Member" and an empty checklist on the profile meanwhile; Phase C Task 6).
  bioAvailable = Object.prototype.hasOwnProperty.call(ownRow, 'bio');
  memberProfile.bio = typeof ownRow.bio === 'string' ? ownRow.bio : '';
  renderProfile();
  initResume(ownRow);
  if (document.body.dataset.appView === 'profile' && profileInterests.status === 'idle') loadProfileInterests();
  // Blocks, matches and the inbox (started at sign-in, D-228) are used in the old order.
  const [, { data: matchRows, error: matchError }, { data: inboxRows, error: inboxError }] = await Promise.all([
    syncBlockedUserIds(early.blocks),
    early.matches,
    early.inbox,
  ]);
  if (!matchError) {
    remoteConnectionIds = (matchRows || []).map((match) => match.user1_id === session.user.id ? match.user2_id : match.user1_id);
    remoteMatchIds = [...remoteConnectionIds];
    setCurrentMatches(matchRows);
    // The first time this device sees the account, its matches are the baseline (no moment for old matches);
    // after that, a match made while the member was away gets the moment once the app has drawn.
    if (readMutualSeen() === null) writeMutualSeen(new Set(remoteConnectionIds.map(String)));
    else window.setTimeout(() => { celebrateNewMatches(remoteConnectionIds).catch(() => {}); }, 1600);
  }
  if (!inboxError) {
    try { await syncIncomingNotifications(inboxRows || []); } catch (error) { console.warn('Notifications could not load:', error.message); }
    const inboxIds = new Set(remoteMatchIds);
    (inboxRows || []).sort((a, b) => new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime()).forEach((message) => {
      const otherId = message.sender_id === session.user.id ? message.recipient_id : message.sender_id;
      // D-224: the member's own notes live in chatMessages[own id]; they are not a connection or a card to load.
      if (!isSelfId(otherId, session.user.id)) inboxIds.add(otherId);
      // One entry per message id (D-129): a realtime insert that arrived while the inbox loaded is not drawn twice.
      const thread = (chatMessages[otherId] ||= []);
      if (thread.some((item) => String(item.id) === String(message.id))) return;
      thread.push({
        id: message.id,
        createdAt: message.created_at,
        from: message.sender_id === session.user.id ? 'me' : 'them',
        text: message.body ?? message.text ?? message.message ?? message.content ?? '',
        attachment: message.unsent_at ? null : attachmentFromRow(message),
        editedAt: message.edited_at || '',
        unsentAt: message.unsent_at || '',
        replyTo: message.reply_to_id || '',
      });
    });
    remoteMatchIds = [...inboxIds];
  } else console.warn('Inbox could not load:', inboxError.message);
  // The deck: the first deck_candidates cards (location-first, server order); more load when the queue runs out.
  // Connections and conversations may be with members beyond the first page: their cards load by id at the same time
  // (D-228; the deck never holds a connection, so the two never wait on each other).
  const missingChatIds = remoteMatchIds.filter((id) => !findPersonById(id));
  const [{ error }, chatCards] = await Promise.all([loadDeck(), missingChatIds.length ? fetchCandidates(missingChatIds) : null]);
  if (error) { console.warn('The deck could not load:', error.message); deck.end = 'error'; }
  if (chatCards) {
    if (chatCards.error) console.warn('Connections could not load:', chatCards.error.message);
    mergePeople(chatCards.data);
  }
  currentPerson = deckPeople()[0] || null;
  deck.ready = true;
  void liftNewcomerCards();   // D-241
  startHiring();
  renderHome();
  renderExplore();
  renderChats();
  openChatFromUrl();   // D-245: a message notification opens that chat (?view=chat&chat=<id>)
  renderProfile();
  if (document.body.dataset.appView === 'profile' && profileInterests.status === 'idle') loadProfileInterests();
  try { ensureNotificationControls(); renderNotifications(); } catch (error) { console.warn('Notification controls could not load:', error.message); }
  refreshSignalQuota();
  subscribeToMessages();
  startMessageSync();
  startPresence();
  startCrossingPaths();
  startCompanionMatches();
  startMemberNotes();
  void loadMemberBadges();
  if (!appBackGuardActive) {
    appBackGuardActive = true;
    window.history.pushState(
      { ...(window.history.state || {}), briviaAppBackGuard: true },
      '',
      window.location.href
    );
  }
  document.body.classList.remove('app-auth-pending');
  if (document.body.dataset.appView === 'posts') loadCommunityPosts();
  if (document.body.dataset.appView === 'events') eventsPage.show();
  // Back from "Sign in with Google again" (R5 re-auth): reopen the delete dialog on the profile view, but only for the
  // same member who asked (F3): another account picked in Google's chooser gets nothing, and the marker is dropped.
  let reauthReturn = false;
  try { const raw = window.sessionStorage.getItem(REAUTH_DELETE_KEY); window.sessionStorage.removeItem(REAUTH_DELETE_KEY); reauthReturn = reauthMarkerMatches(raw, session.user.id); } catch { /* storage unavailable */ }
  if (reauthReturn) {
    document.querySelector('[data-nav="profile"]')?.click();
    openPrivacy(document.querySelector('#profile-settings-button'), { autoDelete: true });
  }
};

renderHome();
renderExplore();
renderProfile();
routeFromUrl();
loadSupabaseCommunity().catch((error) => {
  console.warn('Supabase data could not load:', error.message);
  window.location.replace('/auth.html?profile-check=failed');
});

