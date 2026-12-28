
const LOCAL_KEY = "valmiki_sanga_v11_state";
const ADMINS = { "trustee_01": "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", "trustee_02": "ಶ್ರೀ ಕೀರ್ತಿ.ಕೆ.ಎಸ್" };
const MEMBERS = [
  { id: "trustee_01", name: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", role: "ಸಂಸ್ಥಾಪಕ ಗೌರವ ಅಧ್ಯಕ್ಷರು", group: "office", bday: "ಜುಲೈ 27" },
  { id: "trustee_02", name: "ಶ್ರೀ ಕೀರ್ತಿ.ಕೆ.ಎಸ್", role: "ಅಧ್ಯಕ್ಷರು", group: "office", bday: "ಮೇ 6" },
  { id: "trustee_03", name: "ಶ್ರೀ ಚೇತನ್ ಕೆ.ಪಿ", role: "ಉಪಾಧ್ಯಕ್ಷರು", group: "office", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_04", name: "ಶ್ರೀ ಮೋಹನ್ ಕೆ.ವಿ", role: "ಕಾರ್ಯದರ್ಶಿ", group: "office", bday: "ನವೆಂಬರ್ 27" },
  { id: "trustee_05", name: "ಶ್ರೀ ಪ್ರಸನ್ನ ಕೆ.ಎಂ", role: "ಸಹಕಾರ್ಯದರ್ಶಿ", group: "office", bday: "ಮಾರ್ಚ್ 17" },
  { id: "trustee_06", name: "ಶ್ರೀ ಕೆ.ಎಸ್. ಮಂಜುನಾಥ", role: "ಖಜಾಂಚಿ", group: "office", bday: "ಜೂನ್ 5" },
  { id: "trustee_07", name: "ಶ್ರೀ ಕುಮಾರ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_08", name: "ಶ್ರೀ ಮೋಹನ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_09", name: "ಶ್ರೀ ಮಂಜ.ಕೆ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_10", name: "ಶ್ರೀ ನಾಗನಾಯಕ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_11", name: "ಶ್ರೀ ಪುಟ್ಟನಾಯಕ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಮೇ 30" },
  { id: "trustee_12", name: "ಶ್ರೀ ಶೇಖರ.ಕೆ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_13", name: "ಶ್ರೀ ಸಾಗರ್ ಕೆ.ವಿ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಡಿಸೆಂಬರ್ 27" },
  { id: "trustee_14", name: "ಶ್ರೀ ಸಂಜಯ್ ಕೆ.ಎಮ್", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_15", name: "ಶ್ರೀ ಪ್ರದೀಪ್ ಕೆ.ಎಂ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ನವೆಂಬರ್ 11" },
  { id: "trustee_16", name: "ಶ್ರೀ ದರ್ಶನ್.ಕೆ.ಎಸ್", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_17", name: "ಶ್ರೀ ದೀಕ್ಷಿತ್.ಕೆ.ಎಸ್", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಡಿಸೆಂಬರ್ 28" },
  { id: "trustee_18", name: "ಶ್ರೀ ಅಭಿಷೇಕ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_19", name: "ಶ್ರೀ ಸತೀಶ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_20", name: "ಶ್ರೀ ಅಭಿಜಿತ್ ನಾಯಕ ಕೆ ಎಸ್", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", bday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" }
];
const BYLAWS = [
  ["1. ಟ್ರಸ್ಟಿನ ಹೆಸರು ಮತ್ತು ಕಾರ್ಯಕ್ಷೇತ್ರ", "ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಯುವಕರ ಸಂಘ, ಕೆಳಗನಹಳ್ಳಿ ಗ್ರಾಮ, ರಾವಂದೂರು ಹೋಬಳಿ, ಪಿರಿಯಾಪಟ್ಟಣ ತಾ., ಮೈಸೂರು - 571108."],
  ["2. ಸದಸ್ಯತ್ವ ಶುಲ್ಕ", "ಪೋಷಕರು: ₹5,000 | ಆಜೀವ ಸದಸ್ಯರು: ₹1,000 | ಸಾಮಾನ್ಯ ಸದಸ್ಯರು: ₹250/ವರ್ಷ."],
  ["3. ಮಾಸಿಕ ಉಳಿತಾಯ & ಸಾಲ ನಿಯಮ", "ಪ್ರತಿ ತಿಂಗಳು 10ರೊಳಗೆ ₹100 ಕಡ್ಡಾಯ ಉಳಿತಾಯ. ₹50,000 ಮೂಲನಿಧಿ ನಂತರ ಸಾಲ ನಿರ್ಣಯ."],
  ["4. ಬ್ಯಾಂಕ್ ಜಂಟಿ ಖಾತೆ", "Bank of Baroda (ರಾವಂದೂರು ಶಾಖೆ) ಜಂಟಿ ಖಾತೆ."]
];
const EVENTS = [
  { title: "ಮಾಸಿಕ ಸಭೆ", date: "ಪ್ರತಿ ತಿಂಗಳು 10ನೇ ತಾರೀಖು • 10:00", place: "ವಾಲ್ಮೀಕಿ ಭವನ, ಕೆಳಗನಹಳ್ಳಿ" },
  { title: "ಟ್ರಸ್ಟ್ ಸಂಸ್ಥಾಪನಾ ದಿನ", date: "ನವೆಂಬರ್ 12", place: "ಕೆಳಗನಹಳ್ಳಿ" },
  { title: "ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಜಯಂತಿ", date: "ಅಕ್ಟೋಬರ್", place: "ಕೆಳಗನಹಳ್ಳಿ" }
];
const defaultState = {
  users: {
    trustee_01: { mobile: "9902763780", password: "", status: "approved", avatar: "assets/logo.png" },
    trustee_02: { mobile: "7353684290", password: "", status: "approved", avatar: "assets/logo.png" }
  },
  ledger: { expected: 20000, collected: 19000, expReg: 13650, expStamp: 1700, corpus: 32400 },
  feeds: [{ id: "f1", author: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", text: "ಸಂಘದ ಅಧಿಕೃತ ವೆಬ್ ಆಪ್ ಸಕ್ರಿಯವಾಗಿದೆ.", status: "approved" }],
  gallery: [{ id: "g1", caption: "ಅಧಿಕೃತ ಲಾಂಛನ / ಮುದ್ರೆ", src: "assets/logo.png", by: "ಸಂಘ" }]
};
let state = JSON.parse(localStorage.getItem(LOCAL_KEY) || "null") || defaultState;
let currentUser = null;
let memberFilter = "all";
let pendingAvatarUrl = "";
const $ = (id) => document.getElementById(id);
const save = () => localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
const toast = (msg) => { const t = $("toast"); t.textContent = msg; t.style.display = "block"; clearTimeout(toast._t); toast._t = setTimeout(() => t.style.display = "none", 2600); };
window.closeModal = (id) => $(id).classList.remove("open");

function applyAvatarEverywhere(src) {
  const safe = src || "assets/logo.png";
  if ($("headerAvatar")) $("headerAvatar").src = safe;
  if ($("homeProfilePhoto")) $("homeProfilePhoto").src = safe;
  if ($("profilePreviewImg")) $("profilePreviewImg").src = safe;
}

function initAuthSelects() {
  const lSel = $("loginMemberSelect");
  const rSel = $("regMemberSelect");
  lSel.innerHTML = ""; rSel.innerHTML = "";
  MEMBERS.forEach((m) => {
    lSel.add(new Option(`${m.name} (${m.role})`, m.id));
    if (m.id !== "trustee_01") rSel.add(new Option(`${m.name} (${m.role})`, m.id));
  });
}
initAuthSelects();

$("modeLoginBtn").onclick = () => { $("modeLoginBtn").classList.add("active"); $("modeRegisterBtn").classList.remove("active"); $("loginCard").classList.remove("hidden"); $("registerCard").classList.add("hidden"); };
$("modeRegisterBtn").onclick = () => { $("modeRegisterBtn").classList.add("active"); $("modeLoginBtn").classList.remove("active"); $("registerCard").classList.remove("hidden"); $("loginCard").classList.add("hidden"); };

$("btnRegisterSubmit").onclick = () => {
  const mid = $("regMemberSelect").value;
  const mobile = $("regMobileInput").value.replace(/\D/g, "").slice(-10);
  const pwd = $("regPasswordInput").value;
  if (mobile.length !== 10) return toast("10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ");
  if (pwd.length < 6) return toast("ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರ ಇರಲಿ");
  const isAdmin = Boolean(ADMINS[mid]);
  state.users[mid] = { mobile, password: pwd, status: isAdmin ? "approved" : "pending", avatar: "assets/logo.png" };
  save();
  $("regMobileInput").value = ""; $("regPasswordInput").value = "";
  toast(isAdmin ? "ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ!" : "ನೋಂದಣಿ ಸಲ್ಲಿಸಲಾಗಿದೆ! Admin ಅನುಮೋದನೆಗಾಗಿ ಕಾಯಿರಿ.");
  $("modeLoginBtn").click();
};

$("btnLoginSubmit").onclick = () => {
  const mid = $("loginMemberSelect").value;
  const pwd = $("loginPasswordInput").value;
  const rec = state.users[mid];
  if (!rec && !ADMINS[mid]) return toast("ಮೊದಲು ನೋಂದಣಿ ಮಾಡಿ");
  if (rec?.password && pwd && rec.password !== pwd) return toast("ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್");
  if (rec && rec.status === "pending" && !ADMINS[mid]) return toast("ನಿಮ್ಮ ನೋಂದಣಿ ಇನ್ನೂ Admin ಅನುಮೋದನೆಗೆ ಬಾಕಿಯಿದೆ");
  enterApp(mid);
};

function enterApp(mid) {
  const m = MEMBERS.find((x) => x.id === mid) || MEMBERS[0];
  currentUser = { ...m, isAdmin: Boolean(ADMINS[mid]) };
  $("authView").classList.add("hidden");
  $("mainApp").classList.remove("hidden");
  $("dashUserName").textContent = `ನಮಸ್ಕಾರ, ${m.name.replace(/^ಶ್ರೀ\s*/, "")}!`;
  $("dashUserRole").textContent = `✓ ${m.role}`;
  $("btnEditLedger").classList.toggle("hidden", !currentUser.isAdmin);
  applyAvatarEverywhere(state.users[mid]?.avatar || "assets/logo.png");
  switchTab("tab-home");
}

function switchTab(tabId) {
  document.querySelectorAll("#mainApp .tab-section").forEach((s) => s.classList.add("hidden"));
  const target = $(tabId);
  if (target) target.classList.remove("hidden");
  document.querySelectorAll(".bottom-nav .nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelector("#mainApp .content").scrollTop = 0;

  if (tabId === "tab-home") renderHome();
  else if (tabId === "tab-members") renderMembers();
  else if (tabId === "tab-bylaws") renderBylaws();
  else if (tabId === "tab-events") renderEvents();
  else if (tabId === "tab-feeds") { renderLedger(); renderFeeds(); }
  else if (tabId === "tab-gallery") renderGallery();
  updateAdminBadge();
}

document.querySelectorAll(".bottom-nav .nav-btn").forEach((btn) => { btn.onclick = () => switchTab(btn.dataset.tab); });
document.querySelectorAll("[data-jump-tab]").forEach((btn) => { btn.onclick = () => switchTab(btn.dataset.jumpTab); });
$("btnDismissNotice").onclick = () => $("homeNoticeBar").classList.add("hidden");

function renderHome() {
  const corpus = state.ledger.corpus || 32400;
  const pct = Math.min(100, Math.round((corpus / 50000) * 100));
  $("corpusAmount").textContent = `₹${corpus.toLocaleString("en-IN")}`;
  $("corpusBankBal").textContent = `₹${corpus.toLocaleString("en-IN")}`;
  $("corpusRing").style.setProperty("--pct", pct);
}

function renderMembers() {
  const q = ($("memberSearchInput")?.value || "").toLowerCase();
  const rows = MEMBERS.filter((m) => (memberFilter === "all" || m.group === memberFilter) && (m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q)));
  $("membersList").innerHTML = rows.map((m, i) => `<div class="list-item"><div><strong>${i + 1}. ${m.name}</strong><div class="muted">${m.role}</div></div><span class="muted">🎂 ${m.bday}</span></div>`).join("");
}
$("memberSearchInput").oninput = renderMembers;
document.querySelectorAll("[data-member-filter]").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll("[data-member-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    memberFilter = btn.dataset.memberFilter;
    renderMembers();
  };
});

function renderBylaws() {
  $("bylawsAccordion").innerHTML = `<h2>ಬೈಲಾ ನಿಯಮಾವಳಿಗಳು</h2>` + BYLAWS.map(([t, b]) => `<button type="button" class="accordion-header" onclick="this.nextElementSibling.classList.toggle('open')">${t}</button><div class="accordion-body">${b}</div>`).join("");
}

function renderEvents() {
  $("eventsBox").innerHTML = `<h2>ಸಭೆಗಳು &amp; ಉತ್ಸವಗಳು</h2>` + EVENTS.map((e) => `<div class="list-item"><div><strong>${e.title}</strong><div class="muted">${e.date} • ${e.place}</div></div></div>`).join("");
  $("birthdaysBox").innerHTML = `<h2>ಸದಸ್ಯರ ಹುಟ್ಟುಹಬ್ಬ (20)</h2>` + MEMBERS.map((m) => `<div class="list-item"><div><strong>${m.name}</strong><div class="muted">${m.role}</div></div><strong>🎂 ${m.bday}</strong></div>`).join("");
}
$("subEventsBtn").onclick = () => { $("subEventsBtn").classList.add("active"); $("subBirthdaysBtn").classList.remove("active"); $("eventsBox").classList.remove("hidden"); $("birthdaysBox").classList.add("hidden"); };
$("subBirthdaysBtn").onclick = () => { $("subBirthdaysBtn").classList.add("active"); $("subEventsBtn").classList.remove("active"); $("birthdaysBox").classList.remove("hidden"); $("eventsBox").classList.add("hidden"); };

function renderLedger() {
  const { expected, collected, expReg, expStamp } = state.ledger;
  const totalExp = expReg + expStamp;
  $("lCollected").textContent = `₹${collected.toLocaleString("en-IN")}`;
  $("lPending").textContent = `₹${Math.max(0, expected - collected).toLocaleString("en-IN")}`;
  $("lExpReg").textContent = `₹${expReg.toLocaleString("en-IN")}`;
  $("lExpStamp").textContent = `₹${expStamp.toLocaleString("en-IN")}`;
  $("lBalance").textContent = `₹${(collected - totalExp).toLocaleString("en-IN")}`;
}
$("btnCopyLedger").onclick = () => { navigator.clipboard?.writeText(`ಜಮಾ: ₹${state.ledger.collected} | ವೆಚ್ಚ: ₹${state.ledger.expReg + state.ledger.expStamp}`); toast("ಲೆಕ್ಕಪತ್ರ ಕಾಪಿ ಆಗಿದೆ!"); };
$("btnEditLedger").onclick = () => { $("inCollected").value = state.ledger.collected; $("inExpReg").value = state.ledger.expReg; $("inExpStamp").value = state.ledger.expStamp; $("ledgerModal").classList.add("open"); };
$("btnSaveLedger").onclick = () => { state.ledger.collected = Number($("inCollected").value) || 0; state.ledger.expReg = Number($("inExpReg").value) || 0; state.ledger.expStamp = Number($("inExpStamp").value) || 0; save(); closeModal("ledgerModal"); renderLedger(); toast("ಲೆಕ್ಕಪತ್ರ ಉಳಿಸಲಾಗಿದೆ!"); };

function renderFeeds() {
  const approved = state.feeds.filter((f) => f.status === "approved");
  $("approvedFeedsList").innerHTML = approved.map((f) => `<div class="list-item"><div><strong>${f.author}</strong><div>${f.text}</div></div></div>`).join("");
}
$("btnSubmitFeed").onclick = () => {
  const text = $("feedText").value.trim();
  if (!text) return toast("ಸಂದೇಶ ಬರೆಯಿರಿ");
  state.feeds.unshift({ id: "f_" + Date.now(), author: currentUser.name, text, status: currentUser.isAdmin ? "approved" : "pending" });
  save(); $("feedText").value = ""; renderFeeds(); updateAdminBadge();
  toast(currentUser.isAdmin ? "ಫೀಡ್ ಪ್ರಕಟವಾಗಿದೆ!" : "Admin ಅನುಮೋದನೆಗೆ ಕಳುಹಿಸಲಾಗಿದೆ!");
};

function renderGallery() {
  $("galleryGrid").innerHTML = state.gallery.map((g) => `<div class="gallery-item"><img src="${g.src}" onerror="this.src='assets/logo.svg'" alt="${g.caption}" /><div class="gallery-cap"><strong>${g.caption}</strong></div></div>`).join("");
}
$("btnUploadGallery").onclick = () => {
  const f = $("galleryFileInput").files?.[0];
  if (!f) return toast("ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ");
  const reader = new FileReader();
  reader.onload = () => { state.gallery.unshift({ id: "g_" + Date.now(), caption: $("galleryCaption").value.trim() || "ಫೋಟೋ", src: reader.result, by: currentUser.name }); save(); $("galleryCaption").value = ""; $("galleryFileInput").value = ""; renderGallery(); toast("ಗ್ಯಾಲರಿಯಲ್ಲಿ ಸೇರಿಸಲಾಗಿದೆ!"); };
  reader.readAsDataURL(f);
};

// Profile modal & avatar update (success toast + close modal)
const openProfile = () => { pendingAvatarUrl = ""; applyAvatarEverywhere(state.users[currentUser.id]?.avatar || "assets/logo.png"); $("profileModal").classList.add("open"); };
$("btnProfileMenu").onclick = openProfile;
$("btnOpenProfileFromHome").onclick = openProfile;
$("profilePicInput").onchange = () => {
  const f = $("profilePicInput").files?.[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => { pendingAvatarUrl = reader.result; $("profilePreviewImg").src = pendingAvatarUrl; };
  reader.readAsDataURL(f);
};
$("btnRequestAvatar").onclick = () => {
  const applySave = (url) => {
    state.users[currentUser.id] = { ...(state.users[currentUser.id] || {}), status: "approved", avatar: url };
    save(); applyAvatarEverywhere(url); pendingAvatarUrl = ""; $("profilePicInput").value = "";
    closeModal("profileModal");
    toast("ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ!");
  };
  if (pendingAvatarUrl) return applySave(pendingAvatarUrl);
  const f = $("profilePicInput").files?.[0];
  if (!f) return toast("ಮೊದಲು ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ");
  const reader = new FileReader();
  reader.onload = () => applySave(reader.result);
  reader.readAsDataURL(f);
};
$("btnLogout").onclick = () => { currentUser = null; closeModal("profileModal"); $("mainApp").classList.add("hidden"); $("authView").classList.remove("hidden"); };

function updateAdminBadge() {
  if (!currentUser?.isAdmin) return;
  const pUsers = Object.values(state.users).filter((u) => u.status === "pending").length;
  const pFeeds = state.feeds.filter((f) => f.status === "pending").length;
  const total = pUsers + pFeeds;
  $("pendingBadge").textContent = total;
  $("pendingBadge").classList.toggle("hidden", total === 0);
}
$("btnAdminBell").onclick = () => {
  if (!currentUser?.isAdmin) return toast("Admin ಮಾತ್ರ");
  const pUsers = Object.entries(state.users).filter(([, u]) => u.status === "pending");
  $("qRegistrations").innerHTML = pUsers.length ? pUsers.map(([id, u]) => `<div class="list-item"><div><strong>${MEMBERS.find((m) => m.id === id)?.name || id}</strong><div class="muted">+91 ${u.mobile}</div></div><button type="button" class="btn btn-success btn-sm" onclick="approveUser('${id}')">Approve</button></div>`).join("") : `<p class="muted">ಬಾಕಿ ನೋಂದಣಿ ಇಲ್ಲ.</p>`;
  const pFeeds = state.feeds.filter((f) => f.status === "pending");
  $("qFeeds").innerHTML = pFeeds.length ? pFeeds.map((f) => `<div class="list-item"><div><strong>${f.author}</strong><div>${f.text}</div></div><button type="button" class="btn btn-success btn-sm" onclick="approveFeed('${f.id}')">Approve</button></div>`).join("") : `<p class="muted">ಬಾಕಿ ಫೀಡ್ ಇಲ್ಲ.</p>`;
  $("adminModal").classList.add("open");
};
window.approveUser = (id) => { state.users[id].status = "approved"; save(); updateAdminBadge(); $("btnAdminBell").click(); toast("ಅನುಮೋದನೆ ನೀಡಲಾಗಿದೆ!"); };
window.approveFeed = (id) => { const f = state.feeds.find((x) => x.id === id); if (f) f.status = "approved"; save(); renderFeeds(); updateAdminBadge(); $("btnAdminBell").click(); toast("ಫೀಡ್ ಪ್ರಕಟವಾಗಿದೆ!"); };
