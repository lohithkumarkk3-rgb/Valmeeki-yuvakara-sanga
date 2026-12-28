
const LOCAL_KEY = "valmiki_sanga_v12_state";
const ADMINS = { "trustee_01": "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", "trustee_02": "ಶ್ರೀ ಕೀರ್ತಿ.ಕೆ.ಎಸ್" };
const MEMBERS = [
  { id: "trustee_01", name: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", role: "ಸಂಸ್ಥಾಪಕ ಗೌರವ ಅಧ್ಯಕ್ಷರು", group: "office", info: "ಬಿನ್ ಶ್ರೀ ಕರಿನಾಯಕ (37) • ಕೆಳಗನಹಳ್ಳಿ", phone: "9902763780" },
  { id: "trustee_02", name: "ಶ್ರೀ ಕೀರ್ತಿ.ಕೆ.ಎಸ್", role: "ಅಧ್ಯಕ್ಷರು", group: "office", info: "ಬಿನ್ ಲೇ|| ಸಣ್ಣನಾಯಕ (35) • ಕೆಳಗನಹಳ್ಳಿ", phone: "7353684290" },
  { id: "trustee_03", name: "ಶ್ರೀ ಚೇತನ್ ಕೆ.ಪಿ", role: "ಉಪಾಧ್ಯಕ್ಷರು", group: "office", info: "ಬಿನ್ ಶ್ರೀ ಪುಟ್ಟರಾಜನಾಯಕ (29) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_04", name: "ಶ್ರೀ ಮೋಹನ್ ಕೆ.ವಿ", role: "ಕಾರ್ಯದರ್ಶಿ", group: "office", info: "ಬಿನ್ ಶ್ರೀ ವಾಸು (24) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_05", name: "ಶ್ರೀ ಪ್ರಸನ್ನ ಕೆ.ಎಂ", role: "ಸಹಕಾರ್ಯದರ್ಶಿ", group: "office", info: "ಬಿನ್ ಶ್ರೀ ಮಂಜುನಾಥ (28) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_06", name: "ಶ್ರೀ ಕೆ.ಎಸ್. ಮಂಜುನಾಥ", role: "ಖಜಾಂಚಿ", group: "office", info: "ಬಿನ್ ಶ್ರೀ ಶಿವಣ್ಣನಾಯಕ (35) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_07", name: "ಶ್ರೀ ಕುಮಾರ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಸುರೇಶ (23) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_08", name: "ಶ್ರೀ ಮೋಹನ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಅಶ್ವಥನಾಯಕ (23) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_09", name: "ಶ್ರೀ ಮಂಜ.ಕೆ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಕುಳ್ಳನಾಯಕ (38) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_10", name: "ಶ್ರೀ ನಾಗನಾಯಕ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ತಮ್ಮಯ್ಯನಾಯಕ (41) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_11", name: "ಶ್ರೀ ಪುಟ್ಟನಾಯಕ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಶಿವಣ್ಣನಾಯಕ (30) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_12", name: "ಶ್ರೀ ಶೇಖರ.ಕೆ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಕರಿನಾಯಕ (41) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_13", name: "ಶ್ರೀ ಸಾಗರ್ ಕೆ.ವಿ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ವಾಸು (26) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_14", name: "ಶ್ರೀ ಸಂಜಯ್ ಕೆ.ಎಮ್", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಮಹದೇವನಾಯಕ (28) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_15", name: "ಶ್ರೀ ಪ್ರದೀಪ್ ಕೆ.ಎಂ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಮಂಜುನಾಥ (28) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_16", name: "ಶ್ರೀ ದರ್ಶನ್.ಕೆ.ಎಸ್", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಸ್ವಾಮಿನಾಯಕ (23) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_17", name: "ಶ್ರೀ ದೀಕ್ಷಿತ್.ಕೆ.ಎಸ್", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಸುರೇಶನಾಯಕ (22) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_18", name: "ಶ್ರೀ ಅಭಿಷೇಕ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಶಿವಣ್ಣನಾಯಕ (41) • ಕೆ.ಆರ್. ನಗರ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_19", name: "ಶ್ರೀ ಸತೀಶ", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಅಣ್ಣಯ್ಯನಾಯಕ (40) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" },
  { id: "trustee_20", name: "ಶ್ರೀ ಅಭಿಜಿತ್ ನಾಯಕ ಕೆ ಎಸ್", role: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", group: "exec", info: "ಬಿನ್ ಶ್ರೀ ಶಿವಣ್ಣ ನಾಯಕ (32) • ಕೆಳಗನಹಳ್ಳಿ", phone: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ" }
];
const BYLAWS = [
  ["1. ಟ್ರಸ್ಟಿನ ಹೆಸರು ಮತ್ತು ಕಾರ್ಯಕ್ಷೇತ್ರ", "ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಯುವಕರ ಸಂಘ, ಕೆಳಗನಹಳ್ಳಿ ಗ್ರಾಮ, ರಾವಂದೂರು ಹೋಬಳಿ, ಪಿರಿಯಾಪಟ್ಟಣ ತಾ., ಮೈಸೂರು - 571108. ನೋಂದಣಿ: 09-12-2026 (ಕೃಷ್ಣರಾಜ ನಗರ)."],
  ["2. ಟ್ರಸ್ಟಿನ ಸ್ವರೂಪ", "ಸಾರ್ವಜನಿಕ, ಧರ್ಮಾರ್ಥ, ಧಾರ್ಮಿಕ, ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಪ್ರತಿಷ್ಠಾನ (IT Act 1961 ಕಲಂ 13 ಪ್ರಕಾರ ವೈಯಕ್ತಿಕ ಬಳಕೆ ನಿಷೇಧ)."],
  ["3. ಉದ್ದೇಶಗಳು (1–17)", "ಧಾರ್ಮಿಕ ಪರಂಪರೆ, ಶಾಲೆ/ಯೋಗ/ಧ್ಯಾನ ಕೇಂದ್ರ, ಸಮುದಾಯ ಭವನ, ಗ್ರಂಥಾಲಯ, ರಕ್ತದಾನ & ಆರೋಗ್ಯ ಶಿಬಿರ, ಜಯಂತಿ, ಸಾಮೂಹಿಕ ವಿವಾಹ, ರಂಗಮಂಟಪ."],
  ["4. ರಚನೆ ಮತ್ತು ಅವಧಿ", "20 ಸಂಸ್ಥಾಪಕ ಟ್ರಸ್ಟಿಗಳು (6 ಪದಾಧಿಕಾರಿಗಳು + 14 ಕಾರ್ಯಕಾರಿ ಸದಸ್ಯರು). ಮೊದಲ ಅವಧಿ 5 ವರ್ಷ."],
  ["5 & 5(ಎ). ಸದಸ್ಯತ್ವ ಶುಲ್ಕ & ಮಾಸಿಕ ಉಳಿತಾಯ", "ಪೋಷಕರು: ₹5,000 | ಆಜೀವ: ₹1,000 | ಸಾಮಾನ್ಯ: ₹250/ವರ್ಷ. ಮಾಸಿಕ ₹100 ಉಳಿತಾಯ (10ರೊಳಗೆ). ₹50,000 ಮೂಲನಿಧಿ ನಂತರ ಸಾಲ ನಿರ್ಣಯ."],
  ["6–10. ದಂಡ, ಅಮಾನತು & ಆಡಳಿತ", "ವಿಳಂಬಕ್ಕೆ 25% ದಂಡ (₹125). 6 ತಿಂಗಳು ಬಾಕಿ ಅಮಾನತು, 12 ತಿಂಗಳು ವಜಾ. ಕೋರಂ 2/3. ವೈಯಕ್ತಿಕ ಹಣಕಾಸು ನಿರ್ಧಾರ ನಿಷೇಧ."],
  ["11–16. ಪದಾಧಿಕಾರಿಗಳು, ಆಡಿಟ್ & ಬ್ಯಾಂಕ್", "Bank of Baroda (ರಾವಂದೂರು ಶಾಖೆ) ಜಂಟಿ ಖಾತೆ; ಗೌರವಾಧ್ಯಕ್ಷರು, ಅಧ್ಯಕ್ಷರು ಮತ್ತು ಖಜಾಂಚಿ ಜಂಟಿ ಸಹಿ ಕಡ್ಡಾಯ. ವಾರ್ಷಿಕ CA ಆಡಿಟ್. ವಿಘಟನೆ ವೇಳೆ ಸದಸ್ಯರಿಗೆ ಹಂಚಿಕೆ ಇಲ್ಲ."]
];
const EVENTS = [
  { title: "ಮಾಸಿಕ ಸಭೆ", date: "ಪ್ರತಿ ತಿಂಗಳು 10ನೇ ತಾರೀಖು • ರಾತ್ರಿ 7:00", place: "ದೇವರ ಮನೆ, ಕೆಳಗನಹಳ್ಳಿ" },
  { title: "ಭೈರವೇಶ್ವರ ಮನೆದೇವರ ಉತ್ಸವ", date: "ದಿನಾಂಕ ಅಪ್‌ಡೇಟ್ ಮಾಡಲಾಗುವುದು", place: "ಆದಿಚುಂಚನಗಿರಿ" },
  { title: "ದೇವಮ್ಮ ಮನೆದೇವರ ಉತ್ಸವ", date: "ಪ್ರತಿ ವರ್ಷ ಕಡೆ ಕಾರ್ತಿಕ ಸೋಮವಾರ", place: "ಬೆಳವಾಡಿ, ಮೈಸೂರು" },
  { title: "ಟ್ರಸ್ಟ್ ನೋಂದಣಿ ದಿನ", date: "09-12-2026", place: "ಕೃಷ್ಣರಾಜ ನಗರ" },
  { title: "ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಜಯಂತಿ", date: "ಅಕ್ಟೋಬರ್", place: "ಕೆಳಗನಹಳ್ಳಿ" }
];
const BIRTHDAYS = [
  { name: "ಶ್ರೀ ಪ್ರಸನ್ನ ಕೆ.ಎಂ", date: "ಮಾರ್ಚ್ 17" },
  { name: "ಶ್ರೀ ಕೀರ್ತಿ.ಕೆ.ಎಸ್", date: "ಮೇ 6" },
  { name: "ಶ್ರೀ ಪುಟ್ಟನಾಯಕ", date: "ಮೇ 30" },
  { name: "ಶ್ರೀ ಕೆ.ಎಸ್. ಮಂಜುನಾಥ", date: "ಜೂನ್ 5" },
  { name: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", date: "ಜುಲೈ 27" },
  { name: "ಶ್ರೀ ಪ್ರದೀಪ್ ಕೆ.ಎಂ", date: "ನವೆಂಬರ್ 11" },
  { name: "ಶ್ರೀ ಮೋಹನ್ ಕೆ.ವಿ", date: "ನವೆಂಬರ್ 27" },
  { name: "ಶ್ರೀ ಸಾಗರ್ ಕೆ.ವಿ", date: "ಡಿಸೆಂಬರ್ 27" },
  { name: "ಶ್ರೀ ದೀಕ್ಷಿತ್.ಕೆ.ಎಸ್", date: "ಡಿಸೆಂಬರ್ 28" }
];
const defaultState = {
  users: {
    trustee_01: { mobile: "9902763780", password: "", status: "approved", avatar: "assets/logo.png", pendingAvatar: "" },
    trustee_02: { mobile: "7353684290", password: "", status: "approved", avatar: "assets/logo.png", pendingAvatar: "" }
  },
  ledger: { expected: 20000, collected: 19000, expReg: 13650, expStamp: 1700 },
  feeds: [{ id: "f1", type: "useful", author: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", text: "ಪ್ರತಿ ತಿಂಗಳು 10ನೇ ತಾರೀಖು ರಾತ್ರಿ 7:00 ಗಂಟೆಗೆ ದೇವರ ಮನೆ, ಕೆಳಗನಹಳ್ಳಿಯಲ್ಲಿ ಮಾಸಿಕ ಸಭೆ ನಡೆಯುತ್ತದೆ.", status: "approved" }],
  gallery: [{ id: "g1", caption: "ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಯುವಕರ ಸಂಘ", src: "assets/valmiki-master.jpg", by: "ಸಂಘ" }]
};
let state = JSON.parse(localStorage.getItem(LOCAL_KEY) || "null") || defaultState;
let currentUser = null;
const SESSION_KEY = "valmiki_sanga_v14_session_uid";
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

// Logo click refreshes & navigates to home (Req 11)
document.querySelectorAll("[data-logo-home]").forEach((btn) => {
  btn.onclick = () => {
    if (currentUser) {
      renderAll();
      switchTab("tab-home");
      toast("ಮುಖಪುಟ ರಿಫ್ರೆಶ್ ಆಗಿದೆ");
    } else {
      $("mainApp").classList.add("hidden");
      $("authView").classList.remove("hidden");
    }
  };
});

$("btnEnterAuth").onclick = () => { $("welcomeView").classList.add("hidden"); $("authView").classList.remove("hidden"); };

function initAuthSelects() {
  const lSel = $("loginMemberSelect");
  const rSel = $("regMemberSelect");
  const fpSel = $("fpMemberSelect");
  if (lSel) {
    lSel.innerHTML = "";
    MEMBERS.forEach((m) => lSel.add(new Option(`${m.name} (${m.role})`, m.id)));
  }
  if (rSel) {
    rSel.innerHTML = "";
    MEMBERS.forEach((m) => {
      if (m.id !== "trustee_01") rSel.add(new Option(`${m.name} (${m.role})`, m.id));
    });
  }
  if (fpSel) {
    fpSel.innerHTML = "";
    MEMBERS.forEach((m) => fpSel.add(new Option(`${m.name} (${m.role})`, m.id)));
  }
}
initAuthSelects();

$("modeLoginBtn").onclick = () => { $("modeLoginBtn").classList.add("active"); $("modeRegisterBtn").classList.remove("active"); $("loginCard").classList.remove("hidden"); $("registerCard").classList.add("hidden"); };
$("modeRegisterBtn").onclick = () => { $("modeRegisterBtn").classList.add("active"); $("modeLoginBtn").classList.remove("active"); $("registerCard").classList.remove("hidden"); $("loginCard").classList.add("hidden"); };

function normalizeKey(v) {
  return (v || "").toString().trim().toLowerCase().replace(/\s+/g, " ");
}

function findMemberByInput(raw) {
  const cleaned = normalizeKey(raw);
  if (!cleaned) return null;
  const byId = MEMBERS.find((m) => normalizeKey(m.id) === cleaned);
  if (byId) return byId;
  const byName = MEMBERS.find((m) => normalizeKey(m.name) === cleaned);
  if (byName) return byName;
  const withoutSri = cleaned.replace(/^ಶ್ರೀ\s+/u, "");
  return MEMBERS.find((m) => normalizeKey(m.name).replace(/^ಶ್ರೀ\s+/u, "") === withoutSri) || null;
}

$("btnRegisterSubmit").onclick = () => {
  const mid = $("regMemberSelect")?.value || "";
  if (!mid) return toast("ದಯವಿಟ್ಟು ಸದಸ್ಯರ ಹೆಸರು ಆಯ್ಕೆ ಮಾಡಿ");
  const mobile = $("regMobileInput").value.replace(/\D/g, "").slice(-10);
  const pwd = $("regPasswordInput").value;
  const confirmPwd = $("regConfirmPasswordInput")?.value ?? "";
  if (mobile.length !== 10) return toast("10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ");
  if (pwd.length < 6) return toast("ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರ ಇರಲಿ");
  if (pwd !== confirmPwd) return toast("ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ (Passwords do not match)");

  const isAdmin = Boolean(ADMINS[mid]);
  const existing = state.users[mid] || {};
  state.users[mid] = {
    ...existing,
    mobile,
    password: pwd,
    status: isAdmin ? "approved" : "pending",
    avatar: existing.avatar || "assets/logo.png",
    pendingAvatar: ""
  };
  save();
  $("regMobileInput").value = "";
  $("regPasswordInput").value = "";
  if ($("regConfirmPasswordInput")) $("regConfirmPasswordInput").value = "";
  if ($("loginMemberSelect")) $("loginMemberSelect").value = mid;
  $("loginPasswordInput").value = "";
  updateAdminBadge();
  toast(isAdmin ? "ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ಈಗ ಲಾಗಿನ್ ಮಾಡಿ." : "ನೋಂದಣಿ ಸಲ್ಲಿಸಲಾಗಿದೆ! Admin ಅನುಮೋದನೆಗಾಗಿ ಕಾಯಿರಿ.");
  $("modeLoginBtn").click();
};

$("btnLoginSubmit").onclick = () => {
  const selectedVal = $("loginMemberSelect")?.value || "";
  if (!selectedVal) return toast("ದಯವಿಟ್ಟು ಸದಸ್ಯರ ಹೆಸರು ಆಯ್ಕೆ ಮಾಡಿ");
  const member = findMemberByInput(selectedVal);
  const mid = member ? member.id : selectedVal;
  const pwd = $("loginPasswordInput").value;
  const rec = state.users[mid];

  if (!pwd) return toast("ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ");

  // Pre-approved admins can set their initial password on first login if not yet registered
  if (!rec && ADMINS[mid]) {
    if (pwd.length < 6) return toast("ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರ ಇರಲಿ");
    state.users[mid] = {
      mobile: mid === "trustee_01" ? "9902763780" : "7353684290",
      password: pwd,
      status: "approved",
      avatar: "assets/logo.png",
      pendingAvatar: ""
    };
    save();
    $("loginPasswordInput").value = "";
    return enterApp(mid);
  }

  if (!rec) return toast("ಈ ಸದಸ್ಯರ ನೋಂದಣಿ ಇನ್ನೂ ಇಲ್ಲ. ಮೊದಲು ನೋಂದಣಿ ಮಾಡಿ.");
  if (rec.status === "pending" && !ADMINS[mid]) return toast("ನಿಮ್ಮ ನೋಂದಣಿ Admin ಅನುಮೋದನೆಗೆ ಬಾಕಿಯಿದೆ");
  if (!rec.password) return toast("ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಲಾಗಿಲ್ಲ. 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?' ಬಳಸಿ.");
  if (rec.password !== pwd) return toast("ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್ (Incorrect password)");

  $("loginPasswordInput").value = "";
  enterApp(mid);
};

function enterApp(mid) {
  localStorage.setItem(SESSION_KEY, mid);
  const m = MEMBERS.find((x) => x.id === mid) || MEMBERS[0];
  currentUser = { ...m, isAdmin: Boolean(ADMINS[mid]) };
  $("authView").classList.add("hidden");
  $("mainApp").classList.remove("hidden");
  $("dashUserName").textContent = `ನಮಸ್ಕಾರ, ${m.name.replace(/^ಶ್ರೀ\s*/, "")}!`;
  $("dashUserRole").textContent = `✓ ${m.role}`;
  $("btnEditLedger").classList.toggle("hidden", !currentUser.isAdmin);
  applyAvatarEverywhere(state.users[mid]?.avatar || "assets/logo.png");
  renderAll();
  switchTab("tab-home");
}

function switchTab(tabId) {
  document.querySelectorAll("#mainApp .tab-section").forEach((s) => s.classList.add("hidden"));
  const target = $(tabId);
  if (target) target.classList.remove("hidden");
  document.querySelectorAll(".bottom-nav .nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelector("#mainApp .content").scrollTop = 0;
  if (tabId === "tab-home") renderHome();
  else if (tabId === "tab-feeds") renderFeeds();
  else if (tabId === "tab-gallery") renderGallery();
  else if (tabId === "tab-events") renderEvents();
  else if (tabId === "tab-bylaws") renderBylaws();
  else if (tabId === "tab-members") renderMembers();
  else if (tabId === "tab-accounts") renderLedger();
  updateAdminBadge();
}

document.querySelectorAll(".bottom-nav .nav-btn").forEach((btn) => { btn.onclick = () => switchTab(btn.dataset.tab); });
document.querySelectorAll("[data-jump-tab]").forEach((btn) => { btn.onclick = () => switchTab(btn.dataset.jumpTab); });

function renderAll() { renderHome(); renderLedger(); renderFeeds(); renderGallery(); renderEvents(); renderBylaws(); renderMembers(); updateAdminBadge(); }

function renderHome() {
  const { expected, collected, expReg, expStamp } = state.ledger;
  const rem = collected - (expReg + expStamp);
  const pct = Math.min(100, Math.round((collected / expected) * 100));
  $("corpusCollected").textContent = `₹${collected.toLocaleString("en-IN")}`;
  $("corpusPctLabel").textContent = `${pct}% ಜಮಾ ಆಗಿದೆ`;
  $("corpusRemaining").textContent = `₹${rem.toLocaleString("en-IN")}`;
  $("corpusExpense").textContent = `₹${(expReg + expStamp).toLocaleString("en-IN")}`;
  $("corpusRing").style.setProperty("--pct", pct);

  const approved = state.feeds.filter((f) => f.status === "approved").slice(0, 3);
  $("homeLatestFeeds").innerHTML = approved.length
    ? approved.map((f) => `<div class="list-item"><div><strong>${f.author}</strong> • <span class="muted">${f.type || "post"}</span><div>${f.text}</div></div></div>`).join("")
    : `<p class="muted">ಯಾವುದೇ ಫೀಡ್‌ಗಳು ಇಲ್ಲ.</p>`;
}
if ($("btnDismissGreenNotice")) {
  $("btnDismissGreenNotice").onclick = () => $("homeGreenNotification").classList.add("hidden");
}

function renderLedger() {
  const { expected, collected, expReg, expStamp } = state.ledger;
  const totalExp = expReg + expStamp;
  $("lCollected").textContent = `₹${collected.toLocaleString("en-IN")}`;
  $("lPending").textContent = `₹${Math.max(0, expected - collected).toLocaleString("en-IN")}`;
  $("lExpReg").textContent = `₹${expReg.toLocaleString("en-IN")}`;
  $("lExpStamp").textContent = `₹${expStamp.toLocaleString("en-IN")}`;
  $("lExpTotal").textContent = `₹${totalExp.toLocaleString("en-IN")}`;
  $("lBalance").textContent = `₹${(collected - totalExp).toLocaleString("en-IN")}`;
}

$("btnCopyLedger").onclick = () => {
  const { collected, expReg, expStamp } = state.ledger;
  const total = expReg + expStamp;
  navigator.clipboard?.writeText(`ಜಮಾ: ₹${collected} | ಬಾಕಿ (ಅಭಿಜಿತ್ ನಾಯಕ್): ₹1,000 | ವೆಚ್ಚ: ₹${total} | ಖಜಾಂಚಿ ಬಳಿ ಉಳಿಕೆ: ₹${collected - total}`);
  toast("ಲೆಕ್ಕಪತ್ರ ಕಾಪಿ ಆಗಿದೆ!");
};
$("btnEditLedger").onclick = () => { $("inCollected").value = state.ledger.collected; $("inExpReg").value = state.ledger.expReg; $("inExpStamp").value = state.ledger.expStamp; $("ledgerModal").classList.add("open"); };
$("btnSaveLedger").onclick = () => { state.ledger.collected = Number($("inCollected").value) || 0; state.ledger.expReg = Number($("inExpReg").value) || 0; state.ledger.expStamp = Number($("inExpStamp").value) || 0; save(); closeModal("ledgerModal"); renderHome(); renderLedger(); toast("ಲೆಕ್ಕಪತ್ರ ಉಳಿಸಲಾಗಿದೆ!"); };

function renderAttachmentHtml(att) {
  if (!att || !att.dataUrl) return "";
  if ((att.mime || "").startsWith("image/")) {
    return `<div class="feed-attachment"><img src="${att.dataUrl}" alt="${att.name || "attachment"}" /></div>`;
  }
  return `<div class="feed-attachment"><a class="feed-file-link" href="${att.dataUrl}" download="${att.name || "attachment"}">📎 ${att.name || "ಲಗತ್ತು ಡೌನ್‌ಲೋಡ್"}</a></div>`;
}

function renderFeeds() {
  const approved = state.feeds.filter((f) => f.status === "approved");
  if (!approved.length) {
    $("approvedFeedsList").innerHTML = `<p class="muted">ಯಾವುದೇ ಫೀಡ್‌ಗಳು ಇಲ್ಲ.</p>`;
    return;
  }
  $("approvedFeedsList").innerHTML = approved.map((f) => {
    const delBtn = currentUser?.isAdmin
      ? `<button type="button" class="btn btn-danger btn-sm" onclick="deleteFeed('${f.id}')">Delete</button>`
      : "";
    return `<div class="list-item">
      <div style="flex:1;">
        <strong>${f.author}</strong> • <span class="muted">${f.type || "post"}</span>
        <div>${f.text}</div>
        ${renderAttachmentHtml(f.attachment)}
      </div>
      <div class="feed-actions">${delBtn}</div>
    </div>`;
  }).join("");
}

window.deleteFeed = (id) => {
  if (!currentUser?.isAdmin) return toast("Admin ಮಾತ್ರ ಅಳಿಸಬಹುದು");
  state.feeds = state.feeds.filter((f) => f.id !== id);
  save();
  renderFeeds();
  updateAdminBadge();
  toast("ಫೀಡ್ ಅಳಿಸಲಾಗಿದೆ!");
};

$("btnSubmitFeed").onclick = () => {
  const text = $("feedText").value.trim();
  const file = $("feedAttachmentInput")?.files?.[0];
  if (!text && !file) return toast("ಸಂದೇಶ ಅಥವಾ ಲಗತ್ತು ಸೇರಿಸಿ");

  const finishSave = (attachment) => {
    state.feeds.unshift({
      id: "f_" + Date.now(),
      type: $("feedType").value,
      author: currentUser.name,
      text,
      attachment,
      status: currentUser.isAdmin ? "approved" : "pending"
    });
    save();
    $("feedText").value = "";
    if ($("feedAttachmentInput")) $("feedAttachmentInput").value = "";
    renderFeeds();
    updateAdminBadge();
    toast(currentUser.isAdmin ? "ಫೀಡ್ ಪ್ರಕಟವಾಗಿದೆ!" : "Admin ಅನುಮೋದನೆಗೆ ಸಲ್ಲಿಸಲಾಗಿದೆ!");
  };

  if (!file) return finishSave(null);
  const reader = new FileReader();
  reader.onload = () => finishSave({ name: file.name, mime: file.type, dataUrl: reader.result });
  reader.readAsDataURL(file);
};

function renderGallery() {
  $("galleryGrid").innerHTML = state.gallery.map((g) => `<div class="gallery-item"><img src="${g.src}" onerror="this.src='assets/logo.svg'" alt="${g.caption}" onclick="openLightbox(this.src)" style="cursor:pointer;" /><div class="gallery-cap"><strong>${g.caption}</strong></div></div>`).join("");
}
$("btnUploadGallery").onclick = () => {
  const f = $("galleryFileInput").files?.[0];
  if (!f) return toast("ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ");
  const reader = new FileReader();
  reader.onload = () => { state.gallery.unshift({ id: "g_" + Date.now(), caption: $("galleryCaption").value.trim() || "ಫೋಟೋ", src: reader.result, by: currentUser.name }); save(); $("galleryCaption").value = ""; $("galleryFileInput").value = ""; renderGallery(); toast("ಗ್ಯಾಲರಿಯಲ್ಲಿ ಸೇರಿಸಲಾಗಿದೆ!"); };
  reader.readAsDataURL(f);
};

function renderEvents() {
  $("eventsBox").innerHTML = EVENTS.map((e) => `<div class="event-row"><div class="event-ico">📅</div><div><strong>${e.title}</strong><div class="muted">${e.date} • ${e.place}</div></div></div>`).join("");
  if ($("birthdaysBox")) {
    $("birthdaysBox").innerHTML = `<h2>🎂 ಸದಸ್ಯರ ಹುಟ್ಟುಹಬ್ಬದ ಪಟ್ಟಿ</h2>` + BIRTHDAYS.map((b) => `<div class="list-item"><strong>${b.name}</strong><span>${b.date}</span></div>`).join("");
  }
}
if ($("subEventsBtn") && $("subBirthdaysBtn")) {
  $("subEventsBtn").onclick = () => { $("subEventsBtn").classList.add("active"); $("subBirthdaysBtn").classList.remove("active"); $("eventsBox").classList.remove("hidden"); $("birthdaysBox").classList.add("hidden"); };
  $("subBirthdaysBtn").onclick = () => { $("subBirthdaysBtn").classList.add("active"); $("subEventsBtn").classList.remove("active"); $("birthdaysBox").classList.remove("hidden"); $("eventsBox").classList.add("hidden"); };
}

function renderBylaws() {
  $("bylawsAccordion").innerHTML = `<h2>ಟ್ರಸ್ಟ್ ಪತ್ರ &amp; ಬೈಲಾ ನಿಯಮಾವಳಿಗಳು</h2>` + BYLAWS.map(([t, b]) => `<button type="button" class="accordion-header" onclick="this.nextElementSibling.classList.toggle('open')">${t}</button><div class="accordion-body">${b}</div>`).join("");
}
$("btnToggleDeedPreview").onclick = () => $("deedDocSummary").classList.toggle("hidden");

function renderMembers() {
  const q = ($("memberSearchInput")?.value || "").toLowerCase();
  const rows = MEMBERS.filter((m) => (memberFilter === "all" || m.group === memberFilter) && (m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q)));
  $("membersList").innerHTML = rows.map((m, i) => {
    const u = state.users[m.id] || {};
    const photo = u.avatar || "assets/logo.png";
    const phone = u.mobile ? `+91 ${u.mobile}` : m.phone;
    return `<div class="member-card">
      <img src="${photo}" onerror="this.src='assets/logo.svg'" alt="${m.name}" class="member-photo" onclick="openLightbox(this.src)" style="cursor:pointer;" />
      <div class="member-meta">
        <div><strong>${i + 1}. ${m.name}</strong></div>
        <div class="muted">${m.role}</div>
        <div class="muted">${m.info}</div>
        <div class="member-phone">📞 ${phone}</div>
      </div>
    </div>`;
  }).join("");
}
$("memberSearchInput").oninput = renderMembers;
document.querySelectorAll("[data-member-filter]").forEach((btn) => {
  btn.onclick = () => { document.querySelectorAll("[data-member-filter]").forEach((b) => b.classList.remove("active")); btn.classList.add("active"); memberFilter = btn.dataset.memberFilter; renderMembers(); };
});

// Profile modal & Admin approval for profile photos (Req 3)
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
  const submitPhoto = (url) => {
    if (currentUser.isAdmin) {
      state.users[currentUser.id] = { ...(state.users[currentUser.id] || {}), status: "approved", avatar: url, pendingAvatar: "" };
      applyAvatarEverywhere(url);
      toast("ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ!");
    } else {
      state.users[currentUser.id] = { ...(state.users[currentUser.id] || {}), pendingAvatar: url };
      toast("ಪ್ರೊಫೈಲ್ ಫೋಟೋ Admin ಅನುಮೋದನೆಗೆ ಕಳುಹಿಸಲಾಗಿದೆ!");
    }
    save(); pendingAvatarUrl = ""; $("profilePicInput").value = ""; updateAdminBadge(); closeModal("profileModal");
  };
  if (pendingAvatarUrl) return submitPhoto(pendingAvatarUrl);
  const f = $("profilePicInput").files?.[0];
  if (!f) return toast("ಮೊದಲು ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ");
  const reader = new FileReader();
  reader.onload = () => submitPhoto(reader.result);
  reader.readAsDataURL(f);
};
$("btnLogout").onclick = () => { currentUser = null; localStorage.removeItem(SESSION_KEY); closeModal("profileModal"); $("mainApp").classList.add("hidden"); $("authView").classList.remove("hidden"); };

function updateAdminBadge() {
  if (!currentUser?.isAdmin) return;
  const pUsers = Object.values(state.users).filter((u) => u.status === "pending").length;
  const pAvs = Object.values(state.users).filter((u) => u.pendingAvatar).length;
  const pFeeds = state.feeds.filter((f) => f.status === "pending").length;
  const total = pUsers + pAvs + pFeeds;
  $("pendingBadge").textContent = total;
  $("pendingBadge").classList.toggle("hidden", total === 0);
}
$("btnAdminBell").onclick = () => {
  if (!currentUser?.isAdmin) return toast("Admin ಮಾತ್ರ");
  const pUsers = Object.entries(state.users).filter(([, u]) => u.status === "pending");
  $("qRegistrations").innerHTML = pUsers.length ? pUsers.map(([id, u]) => `<div class="list-item"><div><strong>${MEMBERS.find((m) => m.id === id)?.name || id}</strong><div class="muted">+91 ${u.mobile}</div></div><button type="button" class="btn btn-success btn-sm" onclick="approveUser('${id}')">Approve</button></div>`).join("") : `<p class="muted">ಇಲ್ಲ</p>`;
  const pAvs = Object.entries(state.users).filter(([, u]) => u.pendingAvatar);
  $("qAvatars").innerHTML = pAvs.length ? pAvs.map(([id, u]) => `<div class="list-item"><div style="display:flex;gap:8px;align-items:center;"><img src="${u.pendingAvatar}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;"/><strong>${MEMBERS.find((m) => m.id === id)?.name || id}</strong></div><button type="button" class="btn btn-success btn-sm" onclick="approveAvatar('${id}')">Approve</button></div>`).join("") : `<p class="muted">ಇಲ್ಲ</p>`;
  const pFeeds = state.feeds.filter((f) => f.status === "pending");
  $("qFeeds").innerHTML = pFeeds.length ? pFeeds.map((f) => `<div class="list-item"><div><strong>${f.author}</strong><div>${f.text}</div>${renderAttachmentHtml(f.attachment)}</div><div class="feed-actions"><button type="button" class="btn btn-success btn-sm" onclick="approveFeed('${f.id}')">Approve</button><button type="button" class="btn btn-danger btn-sm" onclick="deleteFeed('${f.id}'); $('btnAdminBell').click();">Delete</button></div></div>`).join("") : `<p class="muted">ಇಲ್ಲ</p>`;
  $("adminModal").classList.add("open");
};
window.approveUser = (id) => { state.users[id].status = "approved"; save(); renderMembers(); updateAdminBadge(); $("btnAdminBell").click(); toast("ನೋಂದಣಿ ಅನುಮೋದಿಸಲಾಗಿದೆ!"); };
window.approveAvatar = (id) => { state.users[id].avatar = state.users[id].pendingAvatar; state.users[id].pendingAvatar = ""; save(); renderMembers(); updateAdminBadge(); $("btnAdminBell").click(); toast("ಫೋಟೋ ಅನುಮೋದಿಸಲಾಗಿದೆ!"); };
window.approveFeed = (id) => { const f = state.feeds.find((x) => x.id === id); if (f) f.status = "approved"; save(); renderFeeds(); updateAdminBadge(); $("btnAdminBell").click(); toast("ಫೀಡ್ ಪ್ರಕಟವಾಗಿದೆ!"); };

(function restoreSession(){ const saved = localStorage.getItem(SESSION_KEY); if (saved && (state.users[saved] || ADMINS[saved])) { enterApp(saved); } })();

window.openLightbox = (src) => {
  if (!src) return;
  $("lightboxImg").src = src;
  $("photoLightbox").classList.add("open");
};
if ($("btnCloseLightbox")) {
  $("btnCloseLightbox").onclick = () => $("photoLightbox").classList.remove("open");
}
if ($("photoLightbox")) {
  $("photoLightbox").onclick = (e) => { if (e.target === $("photoLightbox")) $("photoLightbox").classList.remove("open"); };
}

(function initForgotPassword() {
  const fpSel = $("fpMemberSelect");
  if (fpSel && fpSel.options.length === 0) {
    MEMBERS.forEach((m) => fpSel.add(new Option(`${m.name} (${m.role})`, m.id)));
  }
  if ($("btnOpenForgotPassword")) {
    $("btnOpenForgotPassword").onclick = () => {
      const curLogin = $("loginMemberSelect")?.value;
      if (curLogin && fpSel) fpSel.value = curLogin;
      if ($("fpMobileInput")) $("fpMobileInput").value = "";
      if ($("fpNewPasswordInput")) $("fpNewPasswordInput").value = "";
      if ($("fpConfirmPasswordInput")) $("fpConfirmPasswordInput").value = "";
      $("forgotPasswordModal").classList.add("open");
    };
  }
  if ($("btnResetPasswordSubmit")) {
    $("btnResetPasswordSubmit").onclick = () => {
      const mid = $("fpMemberSelect")?.value || "";
  if (!mid) return toast("ದಯವಿಟ್ಟು ಸದಸ್ಯರ ಹೆಸರು ಆಯ್ಕೆ ಮಾಡಿ");
      const mobile = ($("fpMobileInput").value || "").replace(/\D/g, "").slice(-10);
      const newPwd = $("fpNewPasswordInput").value || "";
      const confirmPwd = $("fpConfirmPasswordInput")?.value || "";
      if (mobile.length !== 10) return toast("10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ");
      if (newPwd.length < 6) return toast("ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರ ಇರಲಿ");
      if (newPwd !== confirmPwd) return toast("ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ");

      const rec = state.users[mid];
      if (!rec) {
        return toast("ಈ ಸದಸ್ಯರ ನೋಂದಣಿ ಇನ್ನೂ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಮೊದಲು ನೋಂದಣಿ ಮಾಡಿ.");
      }
      if (rec.mobile && rec.mobile !== mobile) {
        return toast("ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.");
      }
      state.users[mid] = { ...rec, mobile, password: newPwd };
      save();
      closeModal("forgotPasswordModal");
      if ($("loginMemberSelect")) $("loginMemberSelect").value = mid;
      if ($("loginPasswordInput")) $("loginPasswordInput").value = "";
      toast("ಪಾಸ್‌ವರ್ಡ್ ಯಶಸ್ವಿಯಾಗಿ ಮರುಹೊಂದಿಸಲಾಗಿದೆ! ಈಗ ಲಾಗಿನ್ ಮಾಡಿ.");
    };
  }
})();


function populateMemberDropdowns() {
  if (typeof MEMBERS === "undefined" || !Array.isArray(MEMBERS)) return;
  const targets = [
    { id: "loginMemberSelect", skipFirstAdmin: false },
    { id: "regMemberSelect", skipFirstAdmin: true },
    { id: "fpMemberSelect", skipFirstAdmin: false }
  ];
  targets.forEach(({ id, skipFirstAdmin }) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "-- ಸದಸ್ಯರ ಹೆಸರು ಆಯ್ಕೆ ಮಾಡಿ --";
    sel.appendChild(placeholder);
    MEMBERS.forEach((m) => {
      if (skipFirstAdmin && m.id === "trustee_01") return;
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = `${m.name} (${m.role})`;
      sel.appendChild(opt);
    });
    if (prev && Array.from(sel.options).some((o) => o.value === prev)) {
      sel.value = prev;
    }
  });
}

document.addEventListener("DOMContentLoaded", populateMemberDropdowns);
setTimeout(populateMemberDropdowns, 0);
