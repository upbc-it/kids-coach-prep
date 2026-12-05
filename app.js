// ==========================================
// APPLICATION JAVASCRIPT LOGIC
// ==========================================

// --- GLOBAL STATE ---
let activeTab = 'builder';
let sheetActivities = [];
let sheetSyncState = 'offline'; // 'offline' | 'syncing' | 'connected'
let sourceFilterMode = 'all'; // 'all' | 'toolkit' | 'local'

// Builder Filters
let selectedStage = 'Weeks 1-3';
let selectedEnergy = 'Flat';
let selectedGear = 'any';
let selectedLibraryTheme = 'All';

// Current Session Plan Slots
let currentPlan = {
  Connect: null,
  Core1: null,
  Core2: null,
  'Wrap-Up': null
};

// Card Deck State
let currentTrickyIndex = 0;
let currentDiscoverCategory = 'All';
let currentFunnyCategory = 'All';

// Persistent Mentor & Mentee Profile
let mentorProfile = {
  mentorName: '',
  initials: '',
  teacherName: '',
  teacherEmail: '',
  chaplainName: '',
  chaplainEmail: '',
  coordinatorName: '',
  coordinatorEmail: '',
  coordinatorPhone: '',
  school: '',
  schoolPhone: '',
  strengths: [],
  customHobby: '',
  menteeInterests: []
};

// Check-In Form State
let checkInState = {
  triageAlert: 'Routine Check-In',
  SessionRating: 4,
  supportRating: 4,
  equippedRating: 4,
  emotionalFlags: []
};

// 50-Minute Timer State
let timerSeconds = 50 * 60;
let timerRunning = false;
let timerInterval = null;

// --- INITIALIZATION ---
window.onload = function() {
  loadProfileFromStorage();
  initDateDefault();
  renderProfilePills();
  renderFilterControls();
  generateFullSessionPlan();
  renderLibraryThemes();
  renderLibrary();
  renderTrickyCardSpotlight();
  renderAllTrickyGrid();
  renderDiscoverCategories();
renderDiscoverGrid();
renderFunnyCategories();
renderFunnyGrid();
  renderCheckInControls();
  syncProfileToCheckInInputs();
  updateFormHref();
document.getElementById('checkin-form-url-input').value = getSavedFormBaseUrl();
  document.getElementById('prof-school').value = mentorProfile.school || '';
  document.getElementById('prof-school-phone').value = mentorProfile.schoolPhone || '';

updateIdeaFormLink();
const ideaInput = document.getElementById('idea-form-url-input');
if (ideaInput) ideaInput.value = getSavedIdeaFormUrl();
  
  // Sync Live Google Sheet CSV only if configured via School Setup Pack or Sync modal
  const savedUrl = (localStorage.getItem('kc_sheet_csv_url') || '').trim();
  document.getElementById('sheet-csv-url-input').value = savedUrl;
  if (savedUrl) {
    fetchGoogleSheetActivities(savedUrl);
  } else {
    updatePoolStatusUI('offline');
  }
};

// --- NAVIGATION ---
function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
  const target = document.getElementById(`view-${tabId}`);
  if (target) target.classList.remove('hidden');

  // Desktop Tabs
  document.querySelectorAll('.desk-tab-btn').forEach(btn => {
    btn.classList.remove('bg-coach-navy', 'text-white', 'shadow-xs', 'font-bold');
    btn.classList.add('text-slate-600', 'hover:bg-white', 'hover:text-coach-navy', 'font-semibold');
  });
  const dBtn = document.getElementById(`desk-tab-${tabId}`);
  if (dBtn) {
    dBtn.classList.remove('text-slate-600', 'hover:bg-white', 'hover:text-coach-navy', 'font-semibold');
    dBtn.classList.add('bg-coach-navy', 'text-white', 'shadow-xs', 'font-bold');
  }

  // Mobile Tabs
  document.querySelectorAll('.mob-tab-btn').forEach(btn => {
    btn.classList.remove('text-coach-navy', 'font-extrabold');
    btn.classList.add('text-slate-500', 'font-medium');
  });
  const mBtn = document.getElementById(`mob-tab-${tabId}`);
  if (mBtn) {
    mBtn.classList.remove('text-slate-500', 'font-medium');
    mBtn.classList.add('text-coach-navy', 'font-extrabold');
  }

  // Auto-refresh today's date if blank when switching to Check-In
  if (tabId === 'checkin') {
    const dateEl = document.getElementById('ci-date');
    if (dateEl && !dateEl.value) {
      initDateDefault();
    }
    updateFormHref();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 50-MINUTE BELL TIMER ---
function toggleTimer() {
  const icon = document.getElementById('timer-icon');
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    icon.className = 'fa-solid fa-play';
  } else {
    timerRunning = true;
    icon.className = 'fa-solid fa-pause';
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        updateTimerUI();
      } else {
        clearInterval(timerInterval);
        timerRunning = false;
        icon.className = 'fa-solid fa-play';
        showToast("50-minute session bell reached!");
      }
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerSeconds = 50 * 60;
  document.getElementById('timer-icon').className = 'fa-solid fa-play';
  updateTimerUI();
}

function updateTimerUI() {
  const mins = Math.floor(timerSeconds / 60);
  const secs = timerSeconds % 60;
  const display = document.getElementById('timer-display');
  const box = document.getElementById('timer-box');
  const sub = document.getElementById('timer-sub');

  display.innerText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  if (timerSeconds <= 300 && timerSeconds > 0) {
    box.classList.remove('bg-slate-100', 'border-slate-200');
    box.classList.add('bg-amber-50', 'border-amber-300');
    display.classList.remove('text-coach-navy');
    display.classList.add('text-amber-700');
    sub.innerText = '5m Wrap-Up';
  } else {
    box.classList.remove('bg-amber-50', 'border-amber-300');
    box.classList.add('bg-slate-100', 'border-slate-200');
    display.classList.remove('text-amber-700');
    display.classList.add('text-coach-navy');
    sub.innerText = 'Bell Timer';
  }
}

// --- PERSISTENT MENTOR & MENTEE PROFILE ---
function loadProfileFromStorage() {
  try {
    const saved = localStorage.getItem('kc_mentor_profile_v2');
    if (saved) {
      mentorProfile = { ...mentorProfile, ...JSON.parse(saved) };
    }
  } catch (e) {}

  // Scrub any existing full name stored on the device down to initials
  mentorProfile.initials = extractSafeInitials(mentorProfile.initials);

  document.getElementById('profileMentorName').value = mentorProfile.mentorName || '';
  document.getElementById('prof-initials').value = mentorProfile.initials || '';
  document.getElementById('prof-school').value = mentorProfile.school || '';
  document.getElementById('prof-school-phone').value = mentorProfile.schoolPhone || '';

  document.getElementById('prof-teacher').value = mentorProfile.teacherName || '';
  document.getElementById('prof-teacher-email').value = mentorProfile.teacherEmail || '';

  document.getElementById('prof-chaplain').value = mentorProfile.chaplainName || '';
  document.getElementById('prof-chaplain-email').value = mentorProfile.chaplainEmail || '';

  document.getElementById('prof-coord').value = mentorProfile.coordinatorName || '';
  document.getElementById('prof-coord-email').value = mentorProfile.coordinatorEmail || '';
  document.getElementById('prof-coord-phone').value = mentorProfile.coordinatorPhone || '';

  document.getElementById('prof-custom-hobby').value = mentorProfile.customHobby || '';

  updateContactActionLinks();
  updateProfileSummaryHeader();
}

function enforceInitialsInput(inputEl) {
  const raw = inputEl.value;
  if (!raw.trim()) return;

  const wasFullName = looksLikeFullName(raw);
  const safe = extractSafeInitials(raw);

  inputEl.value = safe;
  mentorProfile.initials = safe;
  saveProfileToStorage();

  if (wasFullName) {
    showToast(`Privacy safeguard: converted to initials (${safe}) only.`);
  }
}

function saveProfileToStorage() {
  try {
    localStorage.setItem('kc_mentor_profile_v2', JSON.stringify(mentorProfile));
  } catch (e) {}
  updateContactActionLinks();
  updateProfileSummaryHeader();
  syncProfileToCheckInInputs();
  updateFormHref();
}

function extractSafeInitials(rawInput) {
  const cleaned = (rawInput || '').trim().replace(/[^a-zA-Z\s.-]/g, '');
  if (!cleaned) return '';

  const parts = cleaned.split(/[\s.-]+/).filter(Boolean);

  if (parts.length >= 2) {
    const firstInitial = parts[0][0].toUpperCase();
    const lastInitial = parts[parts.length - 1][0].toUpperCase();
    return `${firstInitial}.${lastInitial}.`;
  }

  const single = parts[0].toUpperCase();
  if (single.length === 2) {
    return `${single[0]}.${single[1]}.`;
  }
  if (single.length > 2) {
    return `${single[0]}.`;
  }
  return `${single}.`;
}

function looksLikeFullName(rawInput) {
  const val = (rawInput || '').trim();
  return /\b[a-zA-Z]{3,}\b/.test(val);
}

function saveProfileFromInputs() {
  mentorProfile.mentorName = document.getElementById('profileMentorName').value;
  mentorProfile.initials = document.getElementById('prof-initials').value.toUpperCase();
  mentorProfile.school = document.getElementById('prof-school').value;
  mentorProfile.schoolPhone = document.getElementById('prof-school-phone').value.trim();

  mentorProfile.teacherName = document.getElementById('prof-teacher').value;
  mentorProfile.teacherEmail = document.getElementById('prof-teacher-email').value.trim();

  mentorProfile.chaplainName = document.getElementById('prof-chaplain').value;
  mentorProfile.chaplainEmail = document.getElementById('prof-chaplain-email').value.trim();

  mentorProfile.coordinatorName = document.getElementById('prof-coord').value;
  mentorProfile.coordinatorEmail = document.getElementById('prof-coord-email').value.trim();
  mentorProfile.coordinatorPhone = document.getElementById('prof-coord-phone').value.trim();

  mentorProfile.customHobby = document.getElementById('prof-custom-hobby').value;
  saveProfileToStorage();
}

function updateContactActionLinks() {
  const bindEmailLink = (linkId, emailVal) => {
    const el = document.getElementById(linkId);
    if (!el) return;
    const clean = (emailVal || '').trim();
    if (clean && clean.includes('@')) {
      el.href = `mailto:${encodeURIComponent(clean)}`;
      el.classList.remove('hidden');
      el.classList.add('inline-flex');
    } else {
      el.href = '#';
      el.classList.add('hidden');
      el.classList.remove('inline-flex');
    }
  };

  const bindPhoneLink = (linkId, phoneVal) => {
    const el = document.getElementById(linkId);
    if (!el) return;
    const dialable = (phoneVal || '').replace(/[^\d+]/g, '');
    if (dialable.length >= 6) {
      el.href = `tel:${dialable}`;
      el.classList.remove('hidden');
      el.classList.add('inline-flex');
    } else {
      el.href = '#';
      el.classList.add('hidden');
      el.classList.remove('inline-flex');
    }
  };

  bindEmailLink('link-teacher-email', mentorProfile.teacherEmail);
  bindEmailLink('link-chaplain-email', mentorProfile.chaplainEmail);
  bindEmailLink('link-coord-email', mentorProfile.coordinatorEmail);

  bindPhoneLink('link-school-phone', mentorProfile.schoolPhone);
  bindPhoneLink('link-coord-phone', mentorProfile.coordinatorPhone);
}

function toggleProfileAccordion() {
  const body = document.getElementById('profile-accordion-body');
  const chevron = document.getElementById('profile-chevron');
  const label = document.getElementById('profile-toggle-label');
  const isHidden = body.classList.contains('hidden');
  if (isHidden) {
    body.classList.remove('hidden');
    chevron.classList.add('rotate-180');
    label.innerText = 'Done';
  } else {
    body.classList.add('hidden');
    chevron.classList.remove('rotate-180');
    label.innerText = 'Edit';
  }
}

function toggleMentorStrength(id) {
  const idx = mentorProfile.strengths.indexOf(id);
  if (idx > -1) {
    mentorProfile.strengths.splice(idx, 1);
  } else {
    if (mentorProfile.strengths.length >= 3) {
      showToast("Select up to 3 mentor strengths.");
      return;
    }
    mentorProfile.strengths.push(id);
  }
  saveProfileToStorage();
  renderProfilePills();
  generateFullSessionPlan();
}

function toggleMenteeInterest(id) {
  const idx = mentorProfile.menteeInterests.indexOf(id);
  if (idx > -1) {
    mentorProfile.menteeInterests.splice(idx, 1);
  } else {
    if (mentorProfile.menteeInterests.length >= 3) {
      showToast("Select up to 3 mentee interests.");
      return;
    }
    mentorProfile.menteeInterests.push(id);
  }
  saveProfileToStorage();
  renderProfilePills();
  generateFullSessionPlan();
}

function renderProfilePills() {
  document.getElementById('mentor-strength-count').innerText = `${mentorProfile.strengths.length}/3`;
  document.getElementById('mentee-interest-count').innerText = `${mentorProfile.menteeInterests.length}/3`;

  document.getElementById('mentor-strengths-pills').innerHTML = MENTOR_STRENGTHS.map(s => {
    const active = mentorProfile.strengths.includes(s.id);
    return `
      <button type="button" onclick="toggleMentorStrength('${s.id}')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all flex items-center gap-1.5 ${
        active
          ? 'bg-coach-navy text-white border-coach-navy shadow-xs'
          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
      }">
        <i class="fa-solid ${s.icon}"></i> ${s.label}
      </button>
    `;
  }).join('');

  document.getElementById('mentee-interests-pills').innerHTML = MENTEE_INTERESTS.map(i => {
    const active = mentorProfile.menteeInterests.includes(i.id);
    return `
      <button type="button" onclick="toggleMenteeInterest('${i.id}')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all flex items-center gap-1.5 ${
        active
          ? 'bg-coach-teal text-white border-coach-teal shadow-xs'
          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
      }">
        <i class="fa-solid ${i.icon}"></i> ${i.label}
      </button>
    `;
  }).join('');
}

function updateProfileSummaryHeader() {
  const el = document.getElementById('profile-summary-pills');
  const parts = [];
  if (mentorProfile.mentorName && mentorProfile.mentorName.trim()) parts.push(mentorProfile.mentorName.trim());
  if (mentorProfile.initials && mentorProfile.initials.trim()) parts.push(`Mentee: ${mentorProfile.initials.trim()}`);
  if (mentorProfile.strengths.length) parts.push(`${mentorProfile.strengths.length} strengths`);
  if (mentorProfile.menteeInterests.length) parts.push(`${mentorProfile.menteeInterests.length} mentee interests`);
  el.innerText = parts.length ? parts.join(' • ') : 'Set once & saved on device';
}

// --- LIVE GOOGLE SHEET CSV SYNC ---
async function fetchGoogleSheetActivities(csvUrl) {
  if (!csvUrl) return;
  updatePoolStatusUI('syncing');
  try {
    const response = await fetch(csvUrl, { cache: 'no-store' });
    if (!response.ok) throw new Error('Network response not ok');
    const csvText = await response.text();
    const parsed = parseActivitiesCsv(csvText);
    sheetActivities = parsed;
    updatePoolStatusUI('connected');
    generateFullSessionPlan();
    renderLibrary();
  } catch (err) {
    console.warn('Google Sheet CSV sync unavailable, using offline toolkit:', err);
    updatePoolStatusUI('offline');
  }
}

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function parseActivitiesCsv(csvText) {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map(h => h.trim().toLowerCase());
  const results = [];

  for (let r = 1; r < rows.length; r++) {
    const cols = rows[r];
    if (!cols || cols.length < 2) continue;

    const getCol = (name) => {
      const idx = headers.indexOf(name.toLowerCase());
      return idx > -1 && cols[idx] ? cols[idx].trim() : '';
    };

    const title = getCol('title');
    if (!title) continue;

    const status = getCol('status').toLowerCase();
    if (status !== 'approved') continue;

    const rawSlot = getCol('slot').toLowerCase();
    let slot = 'Core';
    if (rawSlot.includes('connect')) slot = 'Connect';
    else if (rawSlot.includes('wrap')) slot = 'Wrap-Up';

    const stageRaw = getCol('stage') || 'All';
    const energyRaw = getCol('energy') || 'All';
    const gearRaw = getCol('gear') || 'No Gear';
    const strengthsRaw = getCol('mentor_strengths');
    const interestsRaw = getCol('mentee_interests');
    const instructions = getCol('instructions') || 'Follow the child’s pace and keep it playful.';
    const promptText = getCol('prompt') || 'What was the best part of trying this together?';
    const addedBy = getCol('added_by');

    results.push({
      id: `sheet_${r}`,
      title,
      theme: "Local Mentor Bank",
      slot,
      duration: slot === 'Connect' ? '5–10 min' : slot === 'Wrap-Up' ? '5 min' : '15–25 min',
      stage: stageRaw.split(',').map(s => s.trim()).filter(Boolean),
      energy: energyRaw.split(',').map(s => s.trim()).filter(Boolean),
      gear: gearRaw,
      mentorStrengths: strengthsRaw ? strengthsRaw.split(',').map(s => s.trim()).filter(Boolean) : [],
      menteeInterests: interestsRaw ? interestsRaw.split(',').map(s => s.trim()).filter(Boolean) : [],
      challenge: `Local Mentor Pick${addedBy ? ` recommended by ${addedBy}` : ''}.`,
      instructions,
      prompts: {
        easy: promptText,
        connect: "What worked well when we tried this?",
        grow: "How could we adapt this next time?"
      },
      mentorTip: "Child-led choice: the child may try it, change it, simplify, pass or stop.",
      addedBy,
      source: 'sheet'
    });
  }
  return results;
}

function getAllActivities() {
  const coreTitles = new Set(CORE_TOOLKIT_ACTIVITIES.map(a => a.title.trim().toLowerCase()));
  const uniqueSheet = sheetActivities.filter(a => !coreTitles.has(a.title.trim().toLowerCase()));
  return [...CORE_TOOLKIT_ACTIVITIES, ...uniqueSheet];
}

function updatePoolStatusUI(state) {
  sheetSyncState = state;
  const total = getAllActivities().length;
  const localCount = getAllActivities().filter(a => a.source === 'sheet').length;
  document.getElementById('lib-count-badge').innerText = total;
  document.getElementById('mob-pool-count').innerText = total;

  const statusText = document.getElementById('pool-status-text');
  const modalHeadline = document.getElementById('modal-sync-headline');

  if (state === 'connected') {
    statusText.innerText = `Resources Synced (${localCount} local activities)`;
    if (modalHeadline) modalHeadline.innerText = `Resources Synced (${localCount} local activities + Toolkit Activities)`;
  } else if (state === 'syncing') {
    statusText.innerText = `Syncing Resources...`;
  } else {
    statusText.innerText = `Offline / Core Pool`;
    if (modalHeadline) modalHeadline.innerText = `Offline / Core Pool (${CORE_TOOLKIT_ACTIVITIES.length} Toolkit Activities)`;
  }
}

function openSheetSyncModal() {
  document.getElementById('sheet-sync-modal').classList.remove('hidden');
}

function closeSheetSyncModal() {
  document.getElementById('sheet-sync-modal').classList.add('hidden');
}

function resetDefaultSheetUrl() {
  const packDefaultSheetUrl = (localStorage.getItem('kc_pack_default_sheet_url') || DEFAULT_SHEET_CSV_URL || '').trim();
  const packDefaultFormUrl = (localStorage.getItem('kc_pack_default_form_url') || CHECKIN_FORM_BASE_URL || '').trim();

  const sheetInput = document.getElementById('sheet-csv-url-input');
  if (sheetInput) sheetInput.value = packDefaultSheetUrl;

  const formInput = document.getElementById('checkin-form-url-input');
  if (formInput) formInput.value = packDefaultFormUrl;

  // Restore or clear Form Base URL
  localStorage.removeItem('kc_ms_form_url');
  if (packDefaultFormUrl) {
    localStorage.setItem('kc_checkin_form_url', packDefaultFormUrl);
  } else {
    localStorage.removeItem('kc_checkin_form_url');
  }
  updateFormHref();

  const packDefaultIdeaUrl = (localStorage.getItem('kc_pack_default_idea_url') || IDEA_FORM_BASE_URL || '').trim();
const ideaInput = document.getElementById('idea-form-url-input');
if (ideaInput) ideaInput.value = packDefaultIdeaUrl;

if (packDefaultIdeaUrl) {
  localStorage.setItem('kc_idea_form_url', packDefaultIdeaUrl);
} else {
  localStorage.removeItem('kc_idea_form_url');
}
updateIdeaFormLink();

  // Restore or clear Google Sheet CSV URL
  if (packDefaultSheetUrl) {
    localStorage.setItem('kc_sheet_csv_url', packDefaultSheetUrl);
    fetchGoogleSheetActivities(packDefaultSheetUrl);
    showToast("Restored school pack default URLs.");
  } else {
    localStorage.removeItem('kc_sheet_csv_url');
    sheetActivities = [];
    updatePoolStatusUI('offline');
    generateFullSessionPlan();
    renderLibrary();
    showToast("No school pack URLs saved — cleared to defaults.");
  }
}

function saveAndSyncSheetUrl() {
  const url = document.getElementById('sheet-csv-url-input').value.trim();
  let formUrl = (document.getElementById('checkin-form-url-input')?.value || '').trim();

  if (/docs\.google\.com\/forms|forms\.gle/i.test(formUrl)) {
    formUrl = formUrl.split('?')[0];
  } else if (formUrl.includes('&')) {
    formUrl = formUrl.split('&')[0];
  }

  if (formUrl) {
    localStorage.setItem('kc_checkin_form_url', formUrl);
    localStorage.removeItem('kc_ms_form_url');
  } else {
    localStorage.removeItem('kc_checkin_form_url');
    localStorage.removeItem('kc_ms_form_url');
  }
  updateFormHref();

  const ideaUrl = (document.getElementById('idea-form-url-input')?.value || '').trim();
if (ideaUrl) {
  localStorage.setItem('kc_idea_form_url', ideaUrl);
} else {
  localStorage.removeItem('kc_idea_form_url');
}
updateIdeaFormLink();

  if (url) {
    localStorage.setItem('kc_sheet_csv_url', url);
    fetchGoogleSheetActivities(url);
    showToast("Saved endpoints & syncing Google Sheet CSV...");
  } else {
    localStorage.removeItem('kc_sheet_csv_url');
    sheetActivities = [];
    updatePoolStatusUI('offline');
    generateFullSessionPlan();
    renderLibrary();
    showToast("Saved endpoints.");
  }
  closeSheetSyncModal();
}

// --- SCHOOL SETUP PACK (.TXT) IMPORT & EXPORT ---
function handleSchoolPackUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const text = e.target.result || '';
    const parsed = {};

    // Parse simple "key: value" lines (ignoring # comments and blank lines)
    text.split(/\r?\n/).forEach(line => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return;
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx > -1) {
        const key = trimmed.slice(0, colonIdx).trim();
        const val = trimmed.slice(colonIdx + 1).trim();
        parsed[key] = val;
      }
    });

    // Apply school/site defaults to mentorProfile
    if (parsed.school !== undefined) mentorProfile.school = parsed.school;
    if (parsed.schoolPhone !== undefined) mentorProfile.schoolPhone = parsed.schoolPhone;
    if (parsed.chaplainName !== undefined) mentorProfile.chaplainName = parsed.chaplainName;
    if (parsed.chaplainEmail !== undefined) mentorProfile.chaplainEmail = parsed.chaplainEmail;
    if (parsed.coordinatorName !== undefined) mentorProfile.coordinatorName = parsed.coordinatorName;
    if (parsed.coordinatorEmail !== undefined) mentorProfile.coordinatorEmail = parsed.coordinatorEmail;
    if (parsed.coordinatorPhone !== undefined) mentorProfile.coordinatorPhone = parsed.coordinatorPhone;

    // Populate input boxes & persist to localStorage
    document.getElementById('prof-school').value = mentorProfile.school || '';
    document.getElementById('prof-school-phone').value = mentorProfile.schoolPhone || '';
    document.getElementById('prof-chaplain').value = mentorProfile.chaplainName || '';
    document.getElementById('prof-chaplain-email').value = mentorProfile.chaplainEmail || '';
    document.getElementById('prof-coord').value = mentorProfile.coordinatorName || '';
    document.getElementById('prof-coord-email').value = mentorProfile.coordinatorEmail || '';
    document.getElementById('prof-coord-phone').value = mentorProfile.coordinatorPhone || '';

    saveProfileToStorage();

    // Inside handleSchoolPackUpload(event):
const newIdeaUrl = (parsed.ideaFormUrl || '').trim();
const ideaInput = document.getElementById('idea-form-url-input');
if (ideaInput) ideaInput.value = newIdeaUrl;

if (newIdeaUrl) {
  localStorage.setItem('kc_idea_form_url', newIdeaUrl);
  localStorage.setItem('kc_pack_default_idea_url', newIdeaUrl);
} else {
  localStorage.removeItem('kc_idea_form_url');
  localStorage.removeItem('kc_pack_default_idea_url');
}
updateIdeaFormLink();

    // Update & sync the school's Google Sheet CSV URL (or clear if blank in new pack)
    const newSheetUrl = (parsed.sheetCsvUrl || '').trim();
    document.getElementById('sheet-csv-url-input').value = newSheetUrl;

    if (newSheetUrl) {
      localStorage.setItem('kc_sheet_csv_url', newSheetUrl);
      localStorage.setItem('kc_pack_default_sheet_url', newSheetUrl);
      fetchGoogleSheetActivities(newSheetUrl);
    } else {
      localStorage.removeItem('kc_sheet_csv_url');
      localStorage.removeItem('kc_pack_default_sheet_url');
      sheetActivities = [];
      updatePoolStatusUI('offline');
      generateFullSessionPlan();
      renderLibrary();
    }

    

 // Extract clean Form base URL (keeps ?id=... for MS Forms, strips ?usp=... for Google Forms)
let newFormUrl = (parsed.formBaseUrl || parsed.msFormBaseUrl || '').trim();
if (/docs\.google\.com\/forms|forms\.gle/i.test(newFormUrl)) {
  newFormUrl = newFormUrl.split('?')[0];
} else if (newFormUrl.includes('&')) {
  newFormUrl = newFormUrl.split('&')[0];
}

const formInput = document.getElementById('checkin-form-url-input');
if (formInput) formInput.value = newFormUrl;

if (newFormUrl) {
  localStorage.setItem('kc_checkin_form_url', newFormUrl);
  localStorage.setItem('kc_pack_default_form_url', newFormUrl);
  localStorage.removeItem('kc_ms_form_url');
} else {
  localStorage.removeItem('kc_checkin_form_url');
  localStorage.removeItem('kc_pack_default_form_url');
  localStorage.removeItem('kc_ms_form_url');
}
updateFormHref();

    // Reset file input so the same file can be re-imported if needed
    event.target.value = '';
    closeSheetSyncModal();
    showToast(`Loaded ${mentorProfile.school || 'School'} setup pack!`);
  };

  reader.readAsText(file);
}

function exportSchoolPackTxt() {
  const sheetUrl = (document.getElementById('sheet-csv-url-input')?.value || localStorage.getItem('kc_sheet_csv_url') || '').trim();
  const formUrl = (document.getElementById('checkin-form-url-input')?.value || getSavedFormBaseUrl()).trim();
  const schoolName = (mentorProfile.school || 'School').trim();
  const ideaUrl = (document.getElementById('idea-form-url-input')?.value || getSavedIdeaFormUrl()).trim();


  const lines = [
    '# Kids COACH School Setup Pack',
    `school: ${schoolName}`,
    `schoolPhone: ${(mentorProfile.schoolPhone || '').trim()}`,
    `chaplainName: ${(mentorProfile.chaplainName || '').trim()}`,
    `chaplainEmail: ${(mentorProfile.chaplainEmail || '').trim()}`,
    `coordinatorName: ${(mentorProfile.coordinatorName || '').trim()}`,
    `coordinatorEmail: ${(mentorProfile.coordinatorEmail || '').trim()}`,
    `coordinatorPhone: ${(mentorProfile.coordinatorPhone || '').trim()}`,
    `sheetCsvUrl: ${sheetUrl}`,
    `formBaseUrl: ${formUrl}`,
    `ideaFormUrl: ${ideaUrl}`
  ].join('\n');
  
  const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeFileName = schoolName.replace(/[^a-zA-Z0-9]/g, '') || 'KidsCOACH';
  a.href = url;
  a.download = `${safeFileName}-SchoolPack.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast(`Exported ${safeFileName}-SchoolPack.txt`);
}

// --- SOURCE FILTER TOGGLE ---
function cycleSourceFilter() {
  if (sourceFilterMode === 'all') {
    sourceFilterMode = 'toolkit';
  } else if (sourceFilterMode === 'toolkit') {
    if (sheetActivities.length === 0) {
      sourceFilterMode = 'all';
      showToast("No approved Local Bank rows synced yet — showing All Resources.");
    } else {
      sourceFilterMode = 'local';
    }
  } else {
    sourceFilterMode = 'all';
  }

  const labelMap = {
    all: 'All Resources',
    toolkit: 'Core Toolkit',
    local: 'Local Mentor Bank Only'
  };
  const labelText = labelMap[sourceFilterMode];

  document.getElementById('builder-source-label').innerText = labelText;
  document.getElementById('lib-source-label').innerText = labelText;

  generateFullSessionPlan();
  renderLibrary();
}

// --- SESSION BUILDER FILTERS & THREE-WAY MATCHING ---
function renderFilterControls() {
  document.getElementById('stage-filter-pills').innerHTML = STAGES.map(st => {
    const active = selectedStage === st.id;
    return `
      <button type="button" onclick="setStage('${st.id}')" class="touch-target p-2 rounded-xl border text-left transition-all ${
        active
          ? 'bg-coach-navy text-white border-coach-navy shadow-xs'
          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
      }">
        <div class="text-xs font-extrabold leading-tight">${st.label}</div>
        <div class="text-[10px] ${active ? 'text-slate-300' : 'text-slate-500'}">${st.sub}</div>
      </button>
    `;
  }).join('');

  document.getElementById('energy-filter-pills').innerHTML = ENERGIES.map(en => {
    const active = selectedEnergy === en.id;
    return `
      <button type="button" onclick="setEnergy('${en.id}')" class="touch-target p-2 rounded-xl border text-left transition-all ${
        active
          ? 'bg-coach-teal text-white border-coach-teal shadow-xs'
          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
      }">
        <div class="text-xs font-extrabold leading-tight flex items-center gap-1">
          <i class="fa-solid ${en.icon} ${active ? 'text-white' : en.color}"></i> ${en.label}
        </div>
        <div class="text-[10px] ${active ? 'text-[#E6F3FC]' : 'text-slate-500'}">${en.sub}</div>
      </button>
    `;
  }).join('');

  document.getElementById('gear-filter-pills').innerHTML = GEARS.map(g => {
    const active = selectedGear === g.id;
    return `
      <button type="button" onclick="setGear('${g.id}')" class="touch-target w-full px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold leading-snug text-center flex items-center justify-center border transition-all ${
        active
          ? 'bg-coach-navy text-white border-coach-navy shadow-xs'
          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
      }">
        ${escapeHtml(g.label)}
      </button>
    `;
  }).join('');
}

function setStage(id) {
  selectedStage = id;
  renderFilterControls();
  generateFullSessionPlan();
}

function setEnergy(id) {
  selectedEnergy = id;
  renderFilterControls();
  generateFullSessionPlan();
}

function setGear(id) {
  selectedGear = id;
  renderFilterControls();
  generateFullSessionPlan();
}

function getFilteredSourceActivities() {
  const all = getAllActivities();
  if (sourceFilterMode === 'toolkit') return all.filter(a => a.source === 'toolkit');
  if (sourceFilterMode === 'local') {
    const local = all.filter(a => a.source === 'sheet');
    return local.length > 0 ? local : all;
  }
  return all;
}

function scoreActivityMatch(act) {
  let score = 0;
  const matchedStrengths = act.mentorStrengths.filter(s => mentorProfile.strengths.includes(s));
  const matchedInterests = act.menteeInterests.filter(i => mentorProfile.menteeInterests.includes(i));

  const mentorHit = matchedStrengths.length > 0;
  const menteeHit = matchedInterests.length > 0;

  let matchBadge = null;
  if (mentorHit && menteeHit) {
    score += 10;
    matchBadge = { label: "Shared Spark", style: "bg-amber-100 text-amber-900 border-amber-300", icon: "fa-sparkles" };
  } else if (menteeHit) {
    score += 7;
    matchBadge = { label: "Mentee Interest", style: "bg-[#D8ECFA] text-teal-900 border-teal-300", icon: "fa-star" };
  } else if (mentorHit) {
    score += 5;
    matchBadge = { label: "Mentor Strength", style: "bg-indigo-100 text-indigo-900 border-indigo-300", icon: "fa-bolt" };
  }

  if (act.stage.includes(selectedStage)) score += 3;
  if (act.energy.includes(selectedEnergy)) score += 3;
  if (selectedGear !== 'any' && act.gear === selectedGear) score += 2;

  return { score, matchBadge, matchedStrengths, matchedInterests };
}

function getPoolForSlot(slotName) {
  const targetSlot = (slotName === 'Core1' || slotName === 'Core2') ? 'Core' : slotName;
  const sourcePool = getFilteredSourceActivities();
  let candidates = sourcePool.filter(a => a.slot === targetSlot);

  if (selectedGear !== 'any') {
    const gearMatched = candidates.filter(a => a.gear === selectedGear || a.gear === 'No Gear');
    if (gearMatched.length > 0) candidates = gearMatched;
  }

  const strictMatched = candidates.filter(a =>
    (a.stage.includes(selectedStage) || a.stage.includes('All')) &&
    (a.energy.includes(selectedEnergy) || a.energy.includes('All'))
  );

  if (strictMatched.length > 0) candidates = strictMatched;
  if (candidates.length === 0) candidates = sourcePool.filter(a => a.slot === targetSlot);

  return candidates.map(act => {
    const matchInfo = scoreActivityMatch(act);
    return { ...act, _score: matchInfo.score + Math.random() * 2.5, _matchInfo: matchInfo };
  }).sort((a, b) => b._score - a._score);
}

function syncPlanToCheckInField() {
  const labels = {
    Connect: '1. Welcome & Connect',
    Core1: '2. First Activity',
    Core2: '3. Second Activity',
    'Wrap-Up': '4. Positive Finish'
  };
  const chosen = ['Connect', 'Core1', 'Core2', 'Wrap-Up']
    .map(slot => currentPlan[slot] ? `${labels[slot]}: ${currentPlan[slot].title}` : null)
    .filter(Boolean);
  const actEl = document.getElementById('ci-activities');
  if (actEl) {
    actEl.value = chosen.join(' | ');
    updateFormHref();
  }
}

function generateFullSessionPlan() {
  const connectPool = getPoolForSlot('Connect');
  if (connectPool.length > 0) currentPlan.Connect = connectPool[0];

  const corePool = getPoolForSlot('Core1');
  if (corePool.length > 0) {
    currentPlan.Core1 = corePool[0];
    const secondCore = corePool.find(a => a.id !== currentPlan.Core1.id);
    currentPlan.Core2 = secondCore || corePool[0];
  }

  const wrapPool = getPoolForSlot('Wrap-Up');
  if (wrapPool.length > 0) currentPlan['Wrap-Up'] = wrapPool[0];

  renderSessionPlanSlots();
}

function shuffleSingleSlot(slotName) {
  const pool = getPoolForSlot(slotName);
  if (pool.length <= 1) {
    showToast("Only 1 matching activity in this filter!");
    return;
  }
  const currentId = currentPlan[slotName]?.id;
  const alternatives = pool.filter(a => a.id !== currentId);
  currentPlan[slotName] = alternatives[Math.floor(Math.random() * alternatives.length)];
  renderSessionPlanSlots();
}

function shuffleAllSlots() {
  ['Connect', 'Core1', 'Core2', 'Wrap-Up'].forEach(slot => {
    const pool = getPoolForSlot(slot);
    if (pool.length > 0) {
      const currentId = currentPlan[slot]?.id;
      const otherCoreId = slot === 'Core2' ? currentPlan.Core1?.id : (slot === 'Core1' ? currentPlan.Core2?.id : null);
      const alternatives = pool.filter(a => a.id !== currentId && a.id !== otherCoreId);
      currentPlan[slot] = alternatives.length > 0
        ? alternatives[Math.floor(Math.random() * alternatives.length)]
        : pool[0];
    }
  });
  renderSessionPlanSlots();
  showToast("4-part session plan shuffled!");
}

function useActivityInPlan(actId) {
  const act = getAllActivities().find(a => a.id === actId);
  if (!act) return;
  const matchInfo = scoreActivityMatch(act);
  let targetSlot = act.slot;
  let slotDisplay = act.slot;

  if (act.slot === 'Core') {
    // Load into Core1 unless Core1 already holds a different manually chosen item, or alternate
    targetSlot = (currentPlan.Core1 && currentPlan.Core1.id !== act.id) ? 'Core2' : 'Core1';
    slotDisplay = targetSlot === 'Core1' ? '2. First Activity' : '3. Second Activity';
  }

  currentPlan[targetSlot] = { ...act, _matchInfo: matchInfo };
  renderSessionPlanSlots();
  switchTab('builder');
  showToast(`Loaded "${act.title}" into ${slotDisplay}!`);
}

function openActivityFromCard(actId) {
  const act = getAllActivities().find(a => a.id === actId);
  if (!act) return;
  selectedLibraryTheme = 'All';
  renderLibraryThemes();
  const searchInput = document.getElementById('library-search-input');
  if (searchInput) searchInput.value = act.title;
  renderLibrary();
  switchTab('library');
}


function renderSessionPlanSlots() {
const slotMeta = [
  { slot: 'Connect', label: '1. Welcome & Informal Check-In', time: '5–10 min', accent: 'border-t-4 border-t-sky-500' },
  { slot: 'Core1', label: '2. Child-Chosen Game or Activity', time: '20 min', accent: 'border-t-4 border-t-coach-teal' },
  { slot: 'Core2', label: '3. Second Activity or Conversation', time: '15–20 min', accent: 'border-t-4 border-t-indigo-500' },
  { slot: 'Wrap-Up', label: '4. Free Choice, Pack-Up & Positive Finish', time: '5–10 min', accent: 'border-t-4 border-t-coach-navy' }
];

  document.getElementById('session-plan-slots').innerHTML = slotMeta.map(meta => {
    const act = currentPlan[meta.slot];
    if (!act) return '';

    const matchInfo = act._matchInfo || scoreActivityMatch(act);
    const matchBadgeHtml = matchInfo.matchBadge
      ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${matchInfo.matchBadge.style}">
           <i class="fa-solid ${matchInfo.matchBadge.icon}"></i> ${matchInfo.matchBadge.label}
         </span>`
      : '';

    const localBadgeHtml = act.source === 'sheet'
      ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
           <i class="fa-solid fa-leaf"></i> Local Bank${act.addedBy ? ` · Added by ${escapeHtml(act.addedBy)}` : ''}
         </span>`
      : '';

    const menteeBridgeTip = matchInfo.matchedInterests && matchInfo.matchedInterests.length > 0
      ? `<div class="bg-[#EBF5FC] border border-[#B6DAF5] rounded-xl p-2 text-[11px] text-[#0E3A5D]">
           <strong><i class="fa-solid fa-bridge mr-1 text-coach-teal"></i>Mentee Interest Bridge (${escapeHtml(matchInfo.matchedInterests[0])}):</strong> Let your mentee bring their own ${escapeHtml(matchInfo.matchedInterests[0])} examples into this activity and teach you how it works.
         </div>`
      : '';

    const hobbyTrimmed = (mentorProfile.customHobby || '').trim();
    const customHobbyTwist = hobbyTrimmed
      ? `<div class="bg-indigo-50/70 border border-indigo-200 rounded-xl p-2 text-[11px] text-indigo-950">
           <strong><i class="fa-solid fa-wand-sparkles mr-1 text-indigo-600"></i>Mentor Twist (${escapeHtml(hobbyTrimmed)}):</strong> Invite the child to remix this using your interest in ${escapeHtml(hobbyTrimmed)} if they're keen!
         </div>`
      : '';

    return `
      <div class="bg-white border border-slate-200 ${meta.accent} rounded-2xl p-4 shadow-xs flex flex-col justify-between space-y-3">
        <div class="space-y-2.5">
          <!-- Slot Header & Shuffle -->
          <div class="flex items-center justify-between gap-2">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">${meta.label}</span>
              <span class="text-[11px] font-bold text-coach-teal">${act.duration || meta.time}</span>
            </div>
            <button type="button" onclick="shuffleSingleSlot('${meta.slot}')" class="touch-target px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1" title="Shuffle this slot">
              <i class="fa-solid fa-shuffle"></i> Swap
            </button>
          </div>

          <!-- Badges -->
          <div class="flex flex-wrap gap-1.5">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-slate-100 text-coach-navy border border-slate-200">
              ${escapeHtml(act.theme)}
            </span>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-50 text-slate-600 border border-slate-200">
              <i class="fa-solid fa-toolbox mr-1 text-slate-400"></i>${escapeHtml(act.gear)}
            </span>
            ${matchBadgeHtml}
            ${localBadgeHtml}
          </div>

          <!-- Title & Challenge -->
          <div>
            <h4 class="text-base font-extrabold text-coach-navy leading-snug">${escapeHtml(act.title)}</h4>
            <p class="text-xs font-semibold text-slate-700 mt-1">${escapeHtml(act.challenge)}</p>
          </div>

          <!-- Instructions -->
          <p class="text-xs text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            ${escapeHtml(act.instructions)}
          </p>

          ${menteeBridgeTip}
          ${customHobbyTwist}

          <!-- Want to Talk? Tiered Prompts (Easy / Connect / Grow) -->
          <div class="border border-[#D4EAF9] bg-[#EBF5FC]/40 rounded-xl p-2.5 space-y-1.5">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-coach-teal">
              <i class="fa-regular fa-comments mr-1"></i> Want to Talk? (Optional Prompts)
            </div>
            <div class="space-y-1 text-[11px] text-slate-700">
              <div><span class="font-extrabold text-emerald-700">EASY:</span> ${escapeHtml(act.prompts.easy)}</div>
              <div><span class="font-extrabold text-sky-700">CONNECT:</span> ${escapeHtml(act.prompts.connect)}</div>
              <div><span class="font-extrabold text-indigo-700">GROW:</span> ${escapeHtml(act.prompts.grow)}</div>
            </div>
          </div>
        </div>

        <!-- Mentor Tip & Child Choice Footer -->
        <div class="pt-2 border-t border-slate-100 space-y-1.5">
          <div class="text-[11px] text-slate-600">
            <strong class="text-coach-navy">Mentor Tip:</strong> ${escapeHtml(act.mentorTip)}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// --- ACTIVITY LIBRARY ---
function renderLibraryThemes() {
  document.getElementById('library-theme-pills').innerHTML = LIBRARY_THEMES.map(theme => {
    const active = selectedLibraryTheme === theme;
    return `
      <button type="button" onclick="setLibraryTheme('${theme}')" class="touch-target w-full px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold leading-snug text-center flex items-center justify-center border transition-all ${
        active
          ? 'bg-coach-navy text-white border-coach-navy shadow-xs'
          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
      }">
        ${escapeHtml(theme)}
      </button>
    `;
  }).join('');
}

function setLibraryTheme(theme) {
  selectedLibraryTheme = theme;
  renderLibraryThemes();
  renderLibrary();
}

function renderLibrary() {
  const q = (document.getElementById('library-search-input')?.value || '').toLowerCase().trim();
  let list = getFilteredSourceActivities();

  if (selectedLibraryTheme !== 'All') {
    list = list.filter(a => a.theme.toLowerCase() === selectedLibraryTheme.toLowerCase());
  }

  if (q) {
    list = list.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.challenge.toLowerCase().includes(q) ||
      a.instructions.toLowerCase().includes(q) ||
      a.theme.toLowerCase().includes(q)
    );
  }

  const grid = document.getElementById('library-grid');
  if (list.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500 text-xs">
        No activities match your current theme or search filter.
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(act => {
    const localTag = act.source === 'sheet'
      ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200"><i class="fa-solid fa-leaf mr-1"></i>Local Bank${act.addedBy ? ` · Added by ${escapeHtml(act.addedBy)}` : ''}</span>`
      : '';

    return `
      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col justify-between space-y-3">
        <div class="space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-slate-100 text-coach-navy border border-slate-200">${escapeHtml(act.theme)}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#EBF5FC] text-coach-teal">${escapeHtml(act.slot)} • ${escapeHtml(act.duration)}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-50 text-slate-600 border border-slate-200">${escapeHtml(act.gear)}</span>
              ${localTag}
            </div>
            <button type="button" onclick="useActivityInPlan('${act.id}')" class="px-2.5 py-1 rounded-xl bg-coach-teal hover:bg-[#2E86CC] text-white text-[11px] font-bold shrink-0">
              Use in Plan
            </button>
          </div>

          <h3 class="text-base font-extrabold text-coach-navy">${escapeHtml(act.title)}</h3>
          <p class="text-xs font-semibold text-slate-700">${escapeHtml(act.challenge)}</p>
          <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(act.instructions)}</p>

          <!-- Expandable Want to Talk? Prompts -->
          <details class="bg-[#EBF5FC]/50 border border-[#D4EAF9] rounded-xl p-2.5 text-[11px]">
            <summary class="cursor-pointer font-extrabold text-coach-teal">Want to Talk? (Easy / Connect / Grow) & Mentor Tip</summary>
            <div class="mt-2 space-y-1 text-slate-700">
              <div><strong class="text-emerald-700">EASY:</strong> ${escapeHtml(act.prompts.easy)}</div>
              <div><strong class="text-sky-700">CONNECT:</strong> ${escapeHtml(act.prompts.connect)}</div>
              <div><strong class="text-indigo-700">GROW:</strong> ${escapeHtml(act.prompts.grow)}</div>
              <div class="pt-1 border-t border-[#D4EAF9] text-slate-600"><strong>Mentor Tip:</strong> ${escapeHtml(act.mentorTip)}</div>
            </div>
          </details>
        </div>
      </div>
    `;
  }).join('');
}

// --- PROMPT & SITUATION CARDS ---
function renderTrickyCardSpotlight() {
  const card = TRICKY_SITUATIONS[currentTrickyIndex];
  document.getElementById('tricky-card-badge').innerText = `SITUATION ${card.id} OF ${TRICKY_SITUATIONS.length}`;
  document.getElementById('tricky-card-text').innerText = `"${card.text}"`;
}

function drawRandomTrickyCard() {
  if (TRICKY_SITUATIONS.length <= 1) return;
  let nextIdx = currentTrickyIndex;
  while (nextIdx === currentTrickyIndex) {
    nextIdx = Math.floor(Math.random() * TRICKY_SITUATIONS.length);
  }
  currentTrickyIndex = nextIdx;
  renderTrickyCardSpotlight();
}

function stepTrickyCard(delta) {
  currentTrickyIndex = (currentTrickyIndex + delta + TRICKY_SITUATIONS.length) % TRICKY_SITUATIONS.length;
  renderTrickyCardSpotlight();
}

function selectTrickyCard(idx) {
  currentTrickyIndex = idx;
  renderTrickyCardSpotlight();
}

function renderAllTrickyGrid() {
  document.getElementById('all-tricky-grid').innerHTML = TRICKY_SITUATIONS.map((c, idx) => `
    <button type="button" onclick="selectTrickyCard(${idx})" class="text-left p-3 rounded-xl border border-slate-200 hover:border-amber-400 bg-slate-50 hover:bg-amber-50/50 transition-all">
      <span class="text-[10px] font-extrabold text-amber-800 uppercase block">Situation ${c.id}</span>
      <span class="text-xs font-semibold text-slate-800">${escapeHtml(c.text)}</span>
    </button>
  `).join('');
}

function renderDiscoverCategories() {
  const cats = ['All', 'Light', 'Discover', 'Dream', 'Grow'];
  document.getElementById('discover-category-pills').innerHTML = cats.map(cat => {
    const active = currentDiscoverCategory === cat;
    return `
      <button type="button" onclick="setDiscoverCategory('${cat}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
        active
          ? 'bg-coach-teal text-white border-coach-teal'
          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
      }">
        ${cat}
      </button>
    `;
  }).join('');
}

function setDiscoverCategory(cat) {
  currentDiscoverCategory = cat;
  renderDiscoverCategories();
  drawRandomDiscoverCard();
  renderDiscoverGrid();
}

function drawRandomDiscoverCard() {
  const pool = currentDiscoverCategory === 'All'
    ? DISCOVER_ME_CARDS
    : DISCOVER_ME_CARDS.filter(c => c.category === currentDiscoverCategory);
  if (pool.length === 0) return;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById('discover-card-cat').innerText = chosen.category.toUpperCase();
  document.getElementById('discover-card-text').innerText = `"${chosen.text}"`;
}

function selectDiscoverCard(id) {
  const found = DISCOVER_ME_CARDS.find(c => c.id === id);
  if (!found) return;
  document.getElementById('discover-card-cat').innerText = found.category.toUpperCase();
  document.getElementById('discover-card-text').innerText = `"${found.text}"`;
}

function renderDiscoverGrid() {
  const pool = currentDiscoverCategory === 'All'
    ? DISCOVER_ME_CARDS
    : DISCOVER_ME_CARDS.filter(c => c.category === currentDiscoverCategory);

  const countEl = document.getElementById('discover-filtered-count');
  if (countEl) countEl.innerText = pool.length;

  document.getElementById('discover-cards-grid').innerHTML = pool.map(c => `
    <button type="button" onclick="selectDiscoverCard('${c.id}')" class="text-left p-3 rounded-xl border border-slate-200 hover:border-coach-teal bg-slate-50 hover:bg-[#EBF5FC]/40 transition-all flex items-center justify-between gap-2">
      <span class="text-xs font-bold text-slate-800">${escapeHtml(c.text)}</span>
      <span class="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-white border border-slate-200 text-coach-teal shrink-0">${c.category}</span>
    </button>
  `).join('');
}

function renderFunnyCategories() {
  const cats = ['All', 'Totally Ridiculous', 'Animal Madness', 'Weird & Wonderful', 'Would You Rather?'];
  const el = document.getElementById('funny-category-pills');
  if (!el) return;
  el.innerHTML = cats.map(cat => {
    const active = currentFunnyCategory === cat;
    return `
      <button type="button" onclick="setFunnyCategory('${cat.replace(/'/g, "\\'")}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
        active
          ? 'bg-purple-600 text-white border-purple-600'
          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
      }">
        ${escapeHtml(cat)}
      </button>
    `;
  }).join('');
}

function setFunnyCategory(cat) {
  currentFunnyCategory = cat;
  renderFunnyCategories();
  drawRandomFunnyCard();
  renderFunnyGrid();
}

function drawRandomFunnyCard() {
  const pool = currentFunnyCategory === 'All'
    ? FUNNY_RANDOM_CARDS
    : FUNNY_RANDOM_CARDS.filter(c => c.category === currentFunnyCategory);
  if (pool.length === 0) return;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById('funny-card-cat').innerText = chosen.category.toUpperCase();
  document.getElementById('funny-card-text').innerText = `"${chosen.text}"`;
}

function selectFunnyCard(id) {
  const found = FUNNY_RANDOM_CARDS.find(c => c.id === id);
  if (!found) return;
  document.getElementById('funny-card-cat').innerText = found.category.toUpperCase();
  document.getElementById('funny-card-text').innerText = `"${found.text}"`;
}

function renderFunnyGrid() {
  const pool = currentFunnyCategory === 'All'
    ? FUNNY_RANDOM_CARDS
    : FUNNY_RANDOM_CARDS.filter(c => c.category === currentFunnyCategory);

  const countEl = document.getElementById('funny-filtered-count');
  if (countEl) countEl.innerText = pool.length;

  const grid = document.getElementById('funny-cards-grid');
  if (!grid) return;
  grid.innerHTML = pool.map(c => `
    <button type="button" onclick="selectFunnyCard('${c.id}')" class="text-left p-3 rounded-xl border border-slate-200 hover:border-purple-400 bg-slate-50 hover:bg-purple-50/40 transition-all flex items-center justify-between gap-2">
      <span class="text-xs font-bold text-slate-800">${escapeHtml(c.text)}</span>
      <span class="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-white border border-slate-200 text-purple-700 shrink-0">${escapeHtml(c.category)}</span>
    </button>
  `).join('');
}


// --- WEEKLY CHECK-IN AUTO-FILL (MICROSOFT FORMS) ---
function initDateDefault() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  document.getElementById('ci-date').value = `${yyyy}-${mm}-${dd}`;
}

function syncProfileToCheckInInputs() {
  document.getElementById('checkinMentorName').value = mentorProfile.mentorName || '';
  document.getElementById('ci-initials').value = mentorProfile.initials || '';

  const staffNames = [mentorProfile.teacherName, mentorProfile.chaplainName]
    .map(n => (n || '').trim())
    .filter(Boolean)
    .join(', ');
  document.getElementById('ci-teacher').value = staffNames;

  document.getElementById('ci-school').value = mentorProfile.school || '';
}

function handleCheckInFieldChange(syncToProfile) {
  if (syncToProfile) {
    mentorProfile.mentorName = document.getElementById('checkinMentorName').value;
    mentorProfile.initials = document.getElementById('ci-initials').value.toUpperCase();
    mentorProfile.school = document.getElementById('ci-school').value || '';

    document.getElementById('profileMentorName').value = mentorProfile.mentorName;
    document.getElementById('prof-initials').value = mentorProfile.initials;
    document.getElementById('prof-school').value = mentorProfile.school;

    try {
      localStorage.setItem('kc_mentor_profile_v2', JSON.stringify(mentorProfile));
    } catch (e) {}
    updateProfileSummaryHeader();
  }
  updateFormHref();
}

function sendPlanToCheckIn() {
  syncPlanToCheckInField();
  switchTab('checkin');
  showToast("Session activities loaded into Weekly Check-In!");
}

function renderCheckInControls() {
  // Coordinator Alert Triage Pills
  document.getElementById('coordinator-alert-pills').innerHTML = COORDINATOR_ALERTS.map(al => {
    const active = checkInState.triageAlert === al.id;
    return `
      <button type="button" onclick="setTriageAlert('${al.id}')" class="px-3 py-1.5 rounded-xl text-xs border transition-all ${
        active
          ? `${al.color} ring-2 ring-offset-1 ring-coach-navy font-extrabold`
          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 font-semibold'
      }">
        ${al.label}
      </button>
    `;
  }).join('');

  // 1-5 Rating Pills
  renderRatingRow('rating-joy-pills', 'SessionRating');
  renderRatingRow('rating-connection-pills', 'supportRating');
  renderRatingRow('rating-overall-pills', 'equippedRating');

  // Emotional Check-In Multi-Select
  document.getElementById('emotional-checkin-list').innerHTML = EMOTIONAL_CHECKIN_OPTIONS.map(flag => {
    const checked = checkInState.emotionalFlags.includes(flag);
    return `
      <button type="button" onclick="toggleEmotionalFlag('${flag.replace(/'/g, "\\'")}')" class="text-left p-2.5 rounded-xl border text-xs flex items-start gap-2 transition-all ${
        checked
          ? 'bg-amber-50 border-amber-300 text-amber-950 font-bold'
          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
      }">
        <i class="${checked ? 'fa-solid fa-square-check text-amber-600' : 'fa-regular fa-square text-slate-400'} mt-0.5"></i>
        <span>${escapeHtml(flag)}</span>
      </button>
    `;
  }).join('');
}

function renderRatingRow(containerId, stateKey) {
  document.getElementById(containerId).innerHTML = [1, 2, 3, 4, 5].map(num => {
    const active = checkInState[stateKey] === num;
    return `
      <button type="button" onclick="setRating('${stateKey}', ${num})" class="w-8 h-8 rounded-lg text-xs font-extrabold border transition-all ${
        active
          ? 'bg-coach-navy text-white border-coach-navy shadow-xs'
          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
      }">${num}</button>
    `;
  }).join('');
}

function setTriageAlert(id) {
  checkInState.triageAlert = id;
  const warn = document.getElementById('safeguarding-warning-banner');
  if (id === 'Safeguarding Check-In') {
    warn.classList.remove('hidden');
  } else {
    warn.classList.add('hidden');
  }
  renderCheckInControls();
  updateFormHref();
}

function setRating(key, val) {
  checkInState[key] = val;
  renderCheckInControls();
  updateFormHref();
}

function toggleEmotionalFlag(flag) {
  const idx = checkInState.emotionalFlags.indexOf(flag);
  if (idx > -1) checkInState.emotionalFlags.splice(idx, 1);
  else checkInState.emotionalFlags.push(flag);
  renderCheckInControls();
  updateFormHref();
}

function getSavedFormBaseUrl() {
  return (
    localStorage.getItem('kc_checkin_form_url') ||
    localStorage.getItem('kc_ms_form_url') ||
    CHECKIN_FORM_BASE_URL ||
    ''
  ).trim();
}

function getSavedIdeaFormUrl() {
  return (
    localStorage.getItem('kc_idea_form_url') ||
    IDEA_FORM_BASE_URL ||
    ''
  ).trim();
}

function updateIdeaFormLink() {
  const url = getSavedIdeaFormUrl();
  const linkEl = document.getElementById('submit-idea-link');
  if (!linkEl) return;

  if (url) {
    linkEl.href = url;
    linkEl.classList.remove('hidden');
    linkEl.classList.add('inline-flex');
  } else {
    linkEl.href = '#';
    linkEl.classList.add('hidden');
    linkEl.classList.remove('inline-flex');
  }
}

function buildPreFilledFormUrl() {
let storedBase = getSavedFormBaseUrl();
  if (!storedBase) return '#';

  const isGoogleForm = /docs\.google\.com\/forms|forms\.gle/i.test(storedBase);

  // Clean base URL: keep ?id=... for MS Forms, strip ?usp=... for Google Forms
  if (isGoogleForm) {
    storedBase = storedBase.split('?')[0];
  } else if (storedBase.includes('&')) {
    storedBase = storedBase.split('&')[0];
  }

  const separator = storedBase.includes('?') ? '&' : '?';
  const params = new URLSearchParams();

  const mentorName = (document.getElementById('checkinMentorName')?.value || '').trim();
  const initials = extractSafeInitials(document.getElementById('ci-initials')?.value || '');
  const school = (document.getElementById('ci-school')?.value || '').trim();
  const teacher = (document.getElementById('ci-teacher')?.value || '').trim();
  const meetingDate = document.getElementById('ci-date')?.value || '';
  const rawActivities = (document.getElementById('ci-activities')?.value || '').trim();
  const rawUpdates = (document.getElementById('ci-updates')?.value || '').trim();
  const risks = (document.getElementById('ci-risks')?.value || '').trim();
  const anythingElse = (document.getElementById('ci-anything-else')?.value || '').trim();
  const updatesCombined = `[${checkInState.triageAlert}] ${rawUpdates}`.trim();

  if (isGoogleForm) {
    // --- GOOGLE FORMS PRE-FILL FORMAT ---
    params.set('usp', 'pp_url');
    if (mentorName) params.set(GOOGLE_FORM_FIELDS.mentorName, mentorName);
    if (initials) params.set(GOOGLE_FORM_FIELDS.participantInitials, initials);
    if (school) params.set(GOOGLE_FORM_FIELDS.school, school);
    if (teacher) params.set(GOOGLE_FORM_FIELDS.teacherName, teacher);
    if (meetingDate) params.set(GOOGLE_FORM_FIELDS.meetingDate, meetingDate);

    params.set(GOOGLE_FORM_FIELDS.SessionRating, String(checkInState.SessionRating));
    if (rawActivities) params.set(GOOGLE_FORM_FIELDS.activities, rawActivities);
    if (updatesCombined) params.set(GOOGLE_FORM_FIELDS.updates, updatesCombined);
    if (risks) params.set(GOOGLE_FORM_FIELDS.risks, risks);

    // Google Forms checkboxes take repeated entry.ID=Value parameters
    checkInState.emotionalFlags.forEach(flag => {
      params.append(GOOGLE_FORM_FIELDS.emotionalCheckIn, flag);
    });

    params.set(GOOGLE_FORM_FIELDS.supportRating, String(checkInState.supportRating));
    params.set(GOOGLE_FORM_FIELDS.equippedRating, String(checkInState.equippedRating));
    if (anythingElse) params.set(GOOGLE_FORM_FIELDS.anythingElse, anythingElse);
  } else {
    // --- MICROSOFT FORMS PRE-FILL FORMAT ---
    if (mentorName) params.set(MS_FORM_FIELDS.mentorName, mentorName);
    if (initials) params.set(MS_FORM_FIELDS.participantInitials, initials);
    if (school) params.set(MS_FORM_FIELDS.school, school);
    if (teacher) params.set(MS_FORM_FIELDS.teacherName, teacher);
    if (meetingDate) params.set(MS_FORM_FIELDS.meetingDate, JSON.stringify(meetingDate));

    params.set(MS_FORM_FIELDS.SessionRating, String(checkInState.SessionRating));
    if (rawActivities) params.set(MS_FORM_FIELDS.activities, rawActivities);
    if (updatesCombined) params.set(MS_FORM_FIELDS.updates, updatesCombined);
    if (risks) params.set(MS_FORM_FIELDS.risks, risks);

    if (checkInState.emotionalFlags.length > 0) {
      params.set(MS_FORM_FIELDS.emotionalCheckIn, JSON.stringify(JSON.stringify(checkInState.emotionalFlags)));
    }

    params.set(MS_FORM_FIELDS.supportRating, String(checkInState.supportRating));
    params.set(MS_FORM_FIELDS.equippedRating, String(checkInState.equippedRating));
    if (anythingElse) params.set(MS_FORM_FIELDS.anythingElse, anythingElse);
  }

  const queryString = params.toString().replace(/\+/g, '%20');
  return `${storedBase}${separator}${queryString}`;
}

function updateFormHref() {
  const fullUrl = buildPreFilledFormUrl();
  const linkEl = document.getElementById('openFormLink');
  if (linkEl) {
    linkEl.href = fullUrl;
  }
  updateEmailSummaryHref();
}

function buildCheckInMailtoHref() {
  const recipients = [
    mentorProfile.teacherEmail,
    mentorProfile.chaplainEmail,
    mentorProfile.coordinatorEmail
  ]
    .map(e => (e || '').trim())
    .filter(e => e && e.includes('@'));

  // Deduplicate emails in case two roles share an address
  const uniqueRecipients = [...new Set(recipients)];

  const mentorName = (document.getElementById('checkinMentorName')?.value || '').trim() || 'Mentor';
  const initials = extractSafeInitials(document.getElementById('ci-initials')?.value || '') || 'N/A';
  const staff = (document.getElementById('ci-teacher')?.value || '').trim();
  const school = (document.getElementById('ci-school')?.value || '').trim();
  const rawDate = document.getElementById('ci-date')?.value || '';
  const formattedDate = rawDate
    ? new Date(rawDate + 'T00:00:00').toLocaleDateString('en-AU', { day: '2-digit', month: 'short', year: 'numeric' })
    : '';

  const activities = (document.getElementById('ci-activities')?.value || '').trim();
  const updates = (document.getElementById('ci-updates')?.value || '').trim();
  const risks = (document.getElementById('ci-risks')?.value || '').trim();
  const challenges = checkInState.emotionalFlags.length > 0
    ? checkInState.emotionalFlags.join('; ')
    : 'None noted';

  // Trigger 'Attention: ' prefix if any rating < 3, meaningful risks exist,
  // any Mentor Check-In box is checked, or an urgent triage pill is selected
  const hasLowRating = [
    checkInState.SessionRating,
    checkInState.supportRating,
    checkInState.equippedRating
  ].some(r => Number(r) < 3);
  const hasRisks = risks.length > 0 && !/^(none|none noted|nil|n\/a|na|-)\.?$/i.test(risks);
  const hasMentorCheckInFlags = checkInState.emotionalFlags.length > 0;
  const hasUrgentTriage = [
    'Need Ideas',
    'Follow-Up Needed',
    'Safeguarding Check-In'
  ].includes(checkInState.triageAlert);

  const urgentPrefix = (hasLowRating || hasRisks || hasMentorCheckInFlags || hasUrgentTriage) ? 'Attention: ' : '';
  const subject = `${urgentPrefix}[${checkInState.triageAlert}] Kids COACH Check-In: ${school || 'Session'} (${initials}) - ${formattedDate || rawDate}`;

  const bodyLines = [
    `Date Met: ${formattedDate || rawDate || 'N/A'}`,
    `Mentor: ${mentorName}`,
    `Mentee: ${initials}`,
    `Triage Status: ${checkInState.triageAlert}`,
    `Today's Session Rating: ${checkInState.SessionRating}/5`,
    `Support Received: ${checkInState.supportRating}/5`,
    `Preparedness: ${checkInState.equippedRating}/5`,
    `Mentor Check-In Flags: ${challenges}`,
    'Risks, Challenges or Follow-Up Needed:',
    risks || 'None noted',
    'Session Updates & Highlights:',
    updates || 'N/A',
    '',
    'Activities Used:',
    activities || 'N/A',
    '',
    `Teacher / Chaplain / Wellbeing: ${staff || 'N/A'}`,
    '',
    'Kind regards,',
    mentorName
  ];

  // Use %0D%0A (CRLF) so iOS Mail, Android Gmail, and Outlook render line breaks reliably
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(bodyLines.join('\r\n'));

  return `mailto:${uniqueRecipients.join(',')}?subject=${encodedSubject}&body=${encodedBody}`;
}

function updateEmailSummaryHref() {
  const emailLink = document.getElementById('emailSummaryLink');
  if (emailLink) {
    emailLink.href = buildCheckInMailtoHref();
  }
}

function handleEmailSummaryTap(event) {
  updateEmailSummaryHref();
  const hasAnyRecipient = [
    mentorProfile.teacherEmail,
    mentorProfile.chaplainEmail,
    mentorProfile.coordinatorEmail
  ].some(e => (e || '').trim().includes('@'));

  if (!hasAnyRecipient) {
    showToast("Opening email draft — add Teacher/Chaplain/Coordinator emails in Profile to auto-address.");
  }
}

function buildPlainTextSummary() {
  const mentorName = (document.getElementById('checkinMentorName')?.value || '').trim() || 'Mentor';
  const initials = extractSafeInitials(document.getElementById('ci-initials')?.value || '') || 'N/A';
  const school = (document.getElementById('ci-school')?.value || '').trim() || '';
  const date = document.getElementById('ci-date')?.value || '';
  const activities = (document.getElementById('ci-activities')?.value || '').trim();
  const updates = (document.getElementById('ci-updates')?.value || '').trim();
  const risks = (document.getElementById('ci-risks')?.value || '').trim();

  return [
    `Kids COACH Check-In (${date})`,
    `Mentor: ${mentorName} | Participant: ${initials} | School: ${school}`,
    `Status: ${checkInState.triageAlert} | Joy or satisfaction from progress: ${checkInState.SessionRating}/5 | Connection: ${checkInState.supportRating}/5 | Overall: ${checkInState.equippedRating}/5`,
    activities ? `Activities: ${activities}` : '',
    updates ? `Updates: ${updates}` : '',
    risks ? `Risks/Follow-up: ${risks}` : ''
  ].filter(Boolean).join('\n');
}

function copyTextToClipboard(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch (e) {}
  document.body.removeChild(ta);
}

function copyCheckInBackup() {
  copyTextToClipboard(buildPlainTextSummary());
  showToast("Zero-PII session summary copied to clipboard!");
}

function handleFormLinkTap(event) {
  updateFormHref();
  copyTextToClipboard(buildPlainTextSummary());

  const linkEl = document.getElementById('openFormLink');
  if (!linkEl || linkEl.getAttribute('href') === '#') {
    if (event) event.preventDefault();
    showToast("Please import your School Setup Pack (.txt) in Profile first — summary copied!");
  }
}

// --- SAFEGUARDING MODAL ---
function openSafeguardingModal() {
  document.getElementById('safeguarding-modal').classList.remove('hidden');
}

function closeSafeguardingModal() {
  document.getElementById('safeguarding-modal').classList.add('hidden');
}

// --- UTILITIES ---
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  toastMsg.innerText = msg;
  toast.classList.remove('opacity-0');
  setTimeout(() => {
    toast.classList.add('opacity-0');
  }, 3000);
}
