// Supabase credentials (password-only auth, no OTP, persistent localStorage session)
const SUPABASE_URL = "https://gmqoncbgmeveffayydzv.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_sq0xiY8idEn5LTNyz_e_XQ_pbK-tavw";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
    flowType: "pkce",
    storage: window.localStorage
  }
});

const MEMBERS = [
  { id: "trustee_01", name: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", roleTitle: "ಸಂಸ್ಥಾಪಕ ಗೌರವ ಅಧ್ಯಕ್ಷರು", role: "admin", birthday: "ಜುಲೈ 27", mobile: "9902763780", meta: "ತಂದೆ: ಕರಿನಾಯಕ • ವಯಸ್ಸು: 37 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_02", name: "ಶ್ರೀ ಕೀರ್ತಿ.ಕೆ.ಎಸ್", roleTitle: "ಅಧ್ಯಕ್ಷರು", role: "admin", birthday: "ಮೇ 6", mobile: "7353684290", meta: "ತಂದೆ: ಲೇ|| ಸಣ್ಣನಾಯಕ • ವಯಸ್ಸು: 35 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_03", name: "ಶ್ರೀ ಚೇತನ್ ಕೆ.ಪಿ", roleTitle: "ಉಪಾಧ್ಯಕ್ಷರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಪುಟ್ಟರಾಜನಾಯಕ • ವಯಸ್ಸು: 29 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_04", name: "ಶ್ರೀ ಮೋಹನ್ ಕೆ.ವಿ", roleTitle: "ಕಾರ್ಯದರ್ಶಿ", role: "member", birthday: "ನವೆಂಬರ್ 27", mobile: "", meta: "ತಂದೆ: ವಾಸು • ವಯಸ್ಸು: 24 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_05", name: "ಶ್ರೀ ಪ್ರಸನ್ನ ಕೆ.ಎಂ", roleTitle: "ಸಹಕಾರ್ಯದರ್ಶಿ", role: "member", birthday: "ಮಾರ್ಚ್ 17", mobile: "", meta: "ತಂದೆ: ಮಂಜುನಾಥ • ವಯಸ್ಸು: 28 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_06", name: "ಶ್ರೀ ಕೆ.ಎಸ್. ಮಂಜುನಾಥ", roleTitle: "ಖಜಾಂಚಿ", role: "member", birthday: "ಜೂನ್ 5", mobile: "", meta: "ತಂದೆ: ಶಿವಣ್ಣನಾಯಕ • ವಯಸ್ಸು: 35 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_07", name: "ಶ್ರೀ ಕುಮಾರ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಸುರೇಶ • ವಯಸ್ಸು: 23 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_08", name: "ಶ್ರೀ ಮೋಹನ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಅಶ್ವಥನಾಯಕ • ವಯಸ್ಸು: 23 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_09", name: "ಶ್ರೀ ಮಂಜ.ಕೆ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಕುಳ್ಳನಾಯಕ • ವಯಸ್ಸು: 38 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_10", name: "ಶ್ರೀ ನಾಗನಾಯಕ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ತಮ್ಮಯ್ಯನಾಯಕ • ವಯಸ್ಸು: 41 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_11", name: "ಶ್ರೀ ಪುಟ್ಟನಾಯಕ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಮೇ 30", mobile: "", meta: "ತಂದೆ: ಶಿವಣ್ಣನಾಯಕ • ವಯಸ್ಸು: 30 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_12", name: "ಶ್ರೀ ಶೇಖರ.ಕೆ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಕರಿನಾಯಕ • ವಯಸ್ಸು: 41 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_13", name: "ಶ್ರೀ ಸಾಗರ್ ಕೆ.ವಿ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಡಿಸೆಂಬರ್ 27", mobile: "", meta: "ತಂದೆ: ವಾಸು • ವಯಸ್ಸು: 26 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_14", name: "ಶ್ರೀ ಸಂಜಯ್ ಕೆ.ಎಮ್", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಮಹದೇವನಾಯಕ • ವಯಸ್ಸು: 28 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_15", name: "ಶ್ರೀ ಪ್ರದೀಪ್ ಕೆ.ಎಂ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ನವೆಂಬರ್ 11", mobile: "", meta: "ತಂದೆ: ಮಂಜುನಾಥ • ವಯಸ್ಸು: 28 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_16", name: "ಶ್ರೀ ದರ್ಶನ್.ಕೆ.ಎಸ್", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಸ್ವಾಮಿನಾಯಕ • ವಯಸ್ಸು: 23 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_17", name: "ಶ್ರೀ ದೀಕ್ಷಿತ್.ಕೆ.ಎಸ್", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಡಿಸೆಂಬರ್ 28", mobile: "", meta: "ತಂದೆ: ಸುರೇಶನಾಯಕ • ವಯಸ್ಸು: 22 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_18", name: "ಶ್ರೀ ಅಭಿಷೇಕ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಶಿವಣ್ಣನಾಯಕ • ವಯಸ್ಸು: 41 • ಕೆ.ಆರ್.ನಗರ" },
  { id: "trustee_19", name: "ಶ್ರೀ ಸತೀಶ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಅಣ್ಣಯ್ಯನಾಯಕ • ವಯಸ್ಸು: 40 • ಕೆಳಗನಹಳ್ಳಿ" },
  { id: "trustee_20", name: "ಶ್ರೀ ಅಭಿಜಿತ್ ನಾಯಕ ಕೆ ಎಸ್", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ತಂದೆ: ಶಿವಣ್ಣ ನಾಯಕ • ವಯಸ್ಸು: 32 • ಕೆಳಗನಹಳ್ಳಿ" },
];

const BYLAWS = [
  ["1. ಟ್ರಸ್ಟಿನ ಹೆಸರು ಮತ್ತು ಕಾರ್ಯಕ್ಷೇತ್ರ", "ಹೆಸರು: ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಯುವಕರ ಸಂಘ. ಕಾರ್ಯಕ್ಷೇತ್ರ: ಮೈಸೂರು ಜಿಲ್ಲೆ. ಕೇಂದ್ರ ಕಛೇರಿ: ಕೆಳಗನಹಳ್ಳಿ ಗ್ರಾಮ, ರಾವಂದೂರು ಹೋಬಳಿ, ಪಿರಿಯಾಪಟ್ಟಣ ತಾ., ಮೈಸೂರು ಜಿಲ್ಲೆ."],
  ["2. ಟ್ರಸ್ಟಿನ ಸ್ವರೂಪ", "ಸಾರ್ವಜನಿಕ, ಧರ್ಮಾರ್ಥ, ಧಾರ್ಮಿಕ, ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಪ್ರತಿಷ್ಠಾನ. ಆದಾಯ ತೆರಿಗೆ ಕಾಯ್ದೆ 1961ರ ಕಲಂ 13ರಂತೆ ವೈಯಕ್ತಿಕ ಬಳಕೆ ನಿಷೇಧ."],
  ["5(ಎ). ಮಾಸಿಕ ಉಳಿತಾಯ & ₹50,000 ಸಾಲ ನಿಯಮ", "ಪ್ರತಿ ತಿಂಗಳು 10ರೊಳಗೆ ₹100 ಕಡ್ಡಾಯ ಉಳಿತಾಯ. ಒಟ್ಟು ನಿಧಿ ₹50,000 ದಾಟಿದ ನಂತರವೇ ಸಾಲ ನಿರ್ಣಯ; ₹50,000 ಮೂಲನಿಧಿ ಶಾಶ್ವತವಾಗಿ ಕಾಯ್ದಿರಿಸಬೇಕು."],
  ["6. ಸದಸ್ಯತ್ವ ರದ್ದು, 25% ದಂಡ & ಅಮಾನತು", "ವಿಳಂಬ ಶುಲ್ಕ: 25% ದಂಡದೊಂದಿಗೆ ₹125. ಸತತ 6 ತಿಂಗಳು ಬಾಕಿ: ತಾತ್ಕಾಲಿಕ ಅಮಾನತು. 12 ತಿಂಗಳಲ್ಲಿ ಪಾವತಿಸದಿದ್ದರೆ ಶಾಶ್ವತ ವಜಾ."],
  ["16. ಬ್ಯಾಂಕ್ ಜಂಟಿ ಖಾತೆ", "Bank of Baroda (ರಾವಂದೂರು ಶಾಖೆ) ಜಂಟಿ ಖಾತೆ. ಗೌರವಾಧ್ಯಕ್ಷರು, ಅಧ್ಯಕ್ಷರು ಮತ್ತು ಖಜಾಂಚಿ ಜಂಟಿ ಸಹಿ ಕಡ್ಡಾಯ."]
];

const EVENTS = [
  { title: "ಮಾಸಿಕ ಸಭೆ", date: "ಪ್ರತಿ ತಿಂಗಳು 10ನೇ ತಾರೀಖು, ಸಂಜೆ 7:00", place: "ದೇವನ ಮನೆ / ವಾಲ್ಮೀಕಿ ಭವನ, ಕೆಳಗನಹಳ್ಳಿ" },
  { title: "ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಜಯಂತಿ", date: "ಅಕ್ಟೋಬರ್", place: "ಕೆಳಗನಹಳ್ಳಿ" },
  { title: "ಶ್ರೀ ಕಾಲಭೈರವೇಶ್ವರ ಮನೆದೇವರ ಉತ್ಸವ", date: "ವಾರ್ಷಿಕ ಉತ್ಸವ", place: "ಕೆಳಗನಹಳ್ಳಿ" },
  { title: "ದೇವಮ್ಮ ಮನೆದೇವರ ಹಬ್ಬ", date: "ಕಡೆ ಕಾರ್ತಿಕ", place: "ಕೆಳಗನಹಳ್ಳಿ" },
  { title: "ಸಂಘದ ಸಂಸ್ಥಾಪನಾ ದಿನ", date: "ನವೆಂಬರ್ 12", place: "ಕೆಳಗನಹಳ್ಳಿ" }
];

const LOCAL_KEY = "valmiki_sanga_v9_local";
let pendingAvatarDataUrl = "";
function applyAvatarEverywhere(src) { const s = src || "assets/logo.png"; if ($("headerAvatar")) $("headerAvatar").src = s; if ($("homeProfilePhoto")) $("homeProfilePhoto").src = s; if ($("profilePreviewImg")) $("profilePreviewImg").src = s; }
let state = JSON.parse(localStorage.getItem(LOCAL_KEY) || "null") || {
  ledger: { expected: 20000, collected: 19000, expReg: 13650, expStamp: 1700 },
  feeds: [
    { id: "f1", memberId: "trustee_01", author: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", type: "suggestion", text: "ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಯುವಕರ ಸಂಘದ ಅಧಿಕೃತ ವೆಬ್ ಆಪ್ ಸಕ್ರಿಯವಾಗಿದೆ.", status: "approved" }
  ],
  gallery: [
    { id: "g1", caption: "ಸಂಘದ ಮುಖ್ಯ ಚಿತ್ರ", src: "assets/valme4main.jpg", fallback: "assets/hero.svg", status: "approved", uploadedBy: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ" },
    { id: "g2", caption: "ಅಧಿಕೃತ ಲಾಂಛನ", src: "assets/logo.svg", fallback: "assets/logo.svg", status: "approved", uploadedBy: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ" }
  ],
  avatars: {}
};

let membersCache = [];
let currentUser = null;

const $ = (id) => document.getElementById(id);
const saveLocal = () => localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
window.closeModal = (id) => $(id).classList.remove("open");

function toast(msg, isError = false) {
  const t = $("toast");
  t.textContent = msg;
  t.style.background = isError ? "#B3261E" : "#222";
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 2800);
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showFrontPanel(panelId) {
  $("frontActionButtons").classList.toggle("hidden", panelId !== "front");
  ["loginCard", "registerCard", "forgotCard"].forEach((id) => $(id).classList.toggle("hidden", id !== panelId));
}

function buildMergedMembers(dbRows = []) {
  const byName = new Map();
  for (const m of MEMBERS) byName.set(m.name.trim(), { ...m, email: "" });
  for (const row of dbRows) {
    const key = (row.full_name || "").trim();
    if (!key) continue;
    const base = byName.get(key) || { id: row.id, name: key, roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member", birthday: "ಅಪ್‌ಡೇಟ್ ಬಾಕಿ", mobile: "", meta: "ಕೆಳಗನಹಳ್ಳಿ" };
    byName.set(key, { ...base, ...row, name: key });
  }
  return Array.from(byName.values());
}

async function loadMembersDropdowns() {
  const { data, error } = await sb.from("members").select("id, full_name, email, role").order("full_name");
  if (error) console.error("members fetch:", error);
  membersCache = buildMergedMembers(data || []);

  const placeholder = `<option value="">-- ಹೆಸರು ಆಯ್ಕೆಮಾಡಿ --</option>`;
  $("loginMemberSelect").innerHTML = placeholder + membersCache.map((m) => {
    const val = m.email ? escapeHtml(m.email) : "";
    const label = m.email ? `${escapeHtml(m.name)} (${escapeHtml(m.roleTitle)})` : `${escapeHtml(m.name)} — ನೋಂದಣಿ ಅಗತ್ಯ`;
    return `<option value="${val}" data-name="${escapeHtml(m.name)}">${label}</option>`;
  }).join("");

  $("forgotMemberSelect").innerHTML = placeholder + membersCache.map((m) => {
    const val = m.email ? escapeHtml(m.email) : "";
    return `<option value="${val}" data-name="${escapeHtml(m.name)}">${escapeHtml(m.name)} (${escapeHtml(m.roleTitle)})</option>`;
  }).join("");

  $("regMemberSelect").innerHTML =
    placeholder +
    membersCache.map((m) => `<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)} (${escapeHtml(m.roleTitle)})</option>`).join("") +
    `<option value="__custom__">+ ಹೊಸ ಹೆಸರು ನಮೂದಿಸಿ (Other / New Member)</option>`;
}

$("btnFrontLogin").onclick = async () => { await loadMembersDropdowns(); showFrontPanel("loginCard"); };
$("btnFrontRegister").onclick = async () => { await loadMembersDropdowns(); showFrontPanel("registerCard"); };
$("btnShowForgot").onclick = async () => { await loadMembersDropdowns(); showFrontPanel("forgotCard"); };
document.querySelectorAll("[data-back-front]").forEach((btn) => { btn.onclick = () => showFrontPanel("front"); });

$("regMemberSelect").onchange = () => {
  $("regCustomNameWrap").classList.toggle("hidden", $("regMemberSelect").value !== "__custom__");
};

$("btnRegisterSubmit").onclick = async () => {
  const selName = $("regMemberSelect").value;
  const fullName = selName === "__custom__" ? $("regCustomNameInput").value.trim() : selName.trim();
  const rawEmail = ($("regEmailInput")?.value || "").trim().toLowerCase();
  const mobile = ($("regMobileInput")?.value || "").replace(/\D/g, "").slice(-10);
  const password = $("regPasswordInput").value;
  if (!fullName) return toast("ಹೆಸರು ಆಯ್ಕೆಮಾಡಿ.", true);
  if (password.length < 6) return toast("ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರ ಇರಲಿ.", true);

  const matched = MEMBERS.find((m) => m.name.trim() === fullName);
  const fallbackSlug = (matched?.id || fullName.replace(/[^a-zA-Z0-9]/g, "") || "member").toLowerCase();
  const authEmail = rawEmail || (mobile ? `m${mobile}@valmikisanga.local` : `${fallbackSlug}@valmikisanga.local`);
  const role = matched?.role || "member";

  const { data, error } = await sb.auth.signUp({ email: authEmail, password });
  if (error) return toast(error.message, true);
  if (data.user) {
    const payload = { id: data.user.id, full_name: fullName, email: authEmail, role };
    const { error: dbErr } = await sb.from("members").upsert(payload, { onConflict: "id" });
    if (dbErr) return toast("ನೋಂದಣಿ ವಿವರ ಉಳಿಸಲು ದೋಷ: " + dbErr.message, true);
  }
  if ($("regEmailInput")) $("regEmailInput").value = "";
  if ($("regMobileInput")) $("regMobileInput").value = "";
  $("regPasswordInput").value = "";
  toast("ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ಈಗ ಲಾಗಿನ್ ಮಾಡಿ.");
  await loadMembersDropdowns();
  showFrontPanel("loginCard");
};

$("btnLoginSubmit").onclick = async () => {
  const email = $("loginMemberSelect").value;
  const password = $("loginPasswordInput").value;
  if (!email) return toast("ಈ ಸದಸ್ಯರು ಇನ್ನೂ ನೋಂದಣಿಯಾಗಿಲ್ಲ. ಮೊದಲು Register ಮಾಡಿ.", true);
  if (!password) return toast("ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.", true);
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return toast("ಲಾಗಿನ್ ವಿಫಲ: " + error.message, true);
  await enterApp(data.user);
};

$("btnRequestReset").onclick = async () => {
  const selectEl = $("forgotMemberSelect");
  const email = selectEl.value;
  const name = selectEl.options[selectEl.selectedIndex]?.dataset?.name || "";
  if (!name) return toast("ಹೆಸರು ಆಯ್ಕೆಮಾಡಿ.", true);
  const member = membersCache.find((m) => (email && m.email === email) || m.name === name);
  if (member?.id) {
    const { data: existing } = await sb.from("password_reset_requests").select("*").eq("member_id", member.id).order("requested_at", { ascending: false }).limit(1);
    if (existing && existing[0]?.status === "approved") {
      $("approvedResetBox").classList.remove("hidden");
      return toast("ಅಡ್ಮಿನ್ ಅನುಮೋದಿಸಿದ್ದಾರೆ!");
    }
  }
  const { error } = await sb.from("password_reset_requests").insert({ member_id: member?.id || null, member_name: name, member_email: email || null, status: "pending" });
  if (error) return toast(error.message, true);
  toast("ವಿನಂತಿ ಅಡ್ಮಿನ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.");
};

$("btnSendResetLink").onclick = async () => {
  const email = $("forgotMemberSelect").value;
  if (!email) return toast("ಇಮೇಲ್ ಲಭ್ಯವಿಲ್ಲ.", true);
  const { error } = await sb.auth.resetPasswordForEmail(email);
  if (error) return toast(error.message, true);
  toast("Reset ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ.");
};

async function enterApp(user) {
  const { data } = await sb.from("members").select("*").eq("id", user.id).single();
  const matched = MEMBERS.find((m) => m.name.trim() === (data?.full_name || "").trim());
  const isAdmin = data?.role === "admin" || matched?.role === "admin";
  currentUser = { id: user.id, name: data?.full_name || user.email, roleTitle: matched?.roleTitle || "ಸದಸ್ಯರು", role: data?.role || matched?.role || "member", email: data?.email || user.email, isAdmin };

  $("authView").classList.add("hidden");
  $("mainApp").classList.remove("hidden");
  $("dashUserName").textContent = currentUser.name;
  $("dashUserRole").textContent = currentUser.roleTitle;
  const badge = $("dashRoleBadge");
  badge.textContent = isAdmin ? "ADMIN" : "MEMBER";
  badge.className = "role-pill" + (isAdmin ? " admin" : "");
  $("btnEditLedger").classList.toggle("hidden", !isAdmin);
  $("adminMembersCard").classList.toggle("hidden", !isAdmin);
  applyAvatarEverywhere(state.avatars[user.id] || "assets/logo.png");

  renderLedger(); renderFeeds(); renderGallery(); renderEventsAndBirthdays(); renderBylaws(); renderMembers();
  await loadCompletedSabe();
  if (isAdmin) await loadAdminQueue();
}

$("btnProfileMenu").onclick = () => {
  if (!currentUser) return;
  $("profileInfoBox").innerHTML = `<div><strong>${escapeHtml(currentUser.name)}</strong></div><div class="muted">${escapeHtml(currentUser.roleTitle)}</div><div class="muted">${escapeHtml(currentUser.email || "")}</div>`;
  $("profileModal").classList.add("open");
};
$("btnRequestAvatar").onclick = () => {
  const f = $("profilePicInput").files[0];
  if (!f || !currentUser) return toast("ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ.", true);
  const reader = new FileReader();
  reader.onload = () => { state.avatars[currentUser.id] = reader.result; saveLocal(); $("headerAvatar").src = reader.result; closeModal("profileModal"); toast("ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ!"); };
  reader.readAsDataURL(f);
};
$("btnLogout").onclick = async () => {
  closeModal("profileModal");
  await sb.auth.signOut();
  currentUser = null;
  $("mainApp").classList.add("hidden");
  $("authView").classList.remove("hidden");
  showFrontPanel("front");
  toast("ಲಾಗ್ ಔಟ್ ಆಗಿದೆ.");
};

async function loadCompletedSabe() {
  const { data } = await sb.from("completed_sabe").select("*").order("year_num", { ascending: false }).order("month_num", { ascending: false });
  $("completedSabeList").innerHTML = (data && data.length) ? data.map((s) => `<div class="list-item"><div><strong>${s.month_num}/${s.year_num}</strong> • ${escapeHtml(s.location)}<div class="muted">${escapeHtml(s.summary_update)}</div></div><span class="muted">${s.meeting_date}</span></div>`).join("") : `<p class="muted">ಇನ್ನೂ ದಾಖಲೆ ಇಲ್ಲ.</p>`;
}
$("completedSabeForm").onsubmit = async (e) => {
  e.preventDefault();
  const payload = { year_num: Number($("sabeYear").value), month_num: Number($("sabeMonth").value), meeting_date: $("sabeDate").value, location: $("sabeLocation").value.trim(), summary_update: $("sabeSummary").value.trim(), created_by: currentUser?.id };
  const { error } = await sb.from("completed_sabe").upsert(payload, { onConflict: "year_num,month_num" });
  if (error) return toast(error.message, true);
  $("sabeSummary").value = "";
  toast("ಸಭೆ ಉಳಿಸಲಾಗಿದೆ!");
  await loadCompletedSabe();
};

$("btnSubmitFeed").onclick = () => {
  const text = $("feedText").value.trim();
  if (!text || !currentUser) return toast("ಸಂದೇಶ ಬರೆಯಿರಿ.", true);
  state.feeds.unshift({ id: "f_" + Date.now(), memberId: currentUser.id, author: currentUser.name, type: $("feedType").value, text, status: "approved" });
  saveLocal(); $("feedText").value = ""; renderFeeds(); toast("ಫೀಡ್ ಪ್ರಕಟವಾಗಿದೆ!");
};
$("btnUploadGallery").onclick = () => {
  const f = $("galleryFileInput").files[0];
  const cap = $("galleryCaption").value.trim() || "ಸಂಘದ ಫೋಟೋ";
  if (!f || !currentUser) return toast("ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ.", true);
  const reader = new FileReader();
  reader.onload = () => { state.gallery.unshift({ id: "g_" + Date.now(), caption: cap, src: reader.result, fallback: "assets/hero.svg", status: "approved", uploadedBy: currentUser.name }); saveLocal(); renderGallery(); toast("ಗ್ಯಾಲರಿಯಲ್ಲಿ ಸೇರಿಸಲಾಗಿದೆ!"); };
  reader.readAsDataURL(f);
};

$("btnEditLedger").onclick = () => { $("inCollected").value = state.ledger.collected; $("inExpReg").value = state.ledger.expReg; $("inExpStamp").value = state.ledger.expStamp; $("ledgerModal").classList.add("open"); };
$("btnSaveLedger").onclick = () => { state.ledger.collected = Number($("inCollected").value) || 0; state.ledger.expReg = Number($("inExpReg").value) || 0; state.ledger.expStamp = Number($("inExpStamp").value) || 0; saveLocal(); closeModal("ledgerModal"); renderLedger(); toast("ಲೆಕ್ಕಪತ್ರ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ."); };
$("btnCopyLedger").onclick = () => { const { collected, expReg, expStamp } = state.ledger; const total = expReg + expStamp; navigator.clipboard?.writeText(`ಜಮಾ: ₹${collected} | ವೆಚ್ಚ: ₹${total} | ಉಳಿಕೆ: ₹${collected - total}`); toast("ಕಾಪಿ ಆಗಿದೆ."); };

function renderLedger() {
  const { expected, collected, expReg, expStamp } = state.ledger;
  const total = expReg + expStamp;
  const pct = Math.min(100, Math.round((collected / expected) * 100));
  $("ledgerProgress").style.width = pct + "%";
  $("ledgerPctText").textContent = `${pct}% ಜಮಾ ಆಗಿದೆ`;
  $("lCollected").textContent = `₹${collected.toLocaleString("en-IN")}`;
  $("lPending").textContent = `₹${Math.max(0, expected - collected).toLocaleString("en-IN")}`;
  $("lExpReg").textContent = `₹${expReg.toLocaleString("en-IN")}`;
  $("lExpStamp").textContent = `₹${expStamp.toLocaleString("en-IN")}`;
  $("lExpTotal").textContent = `₹${total.toLocaleString("en-IN")}`;
  $("lBalance").textContent = `₹${(collected - total).toLocaleString("en-IN")}`;
}
function renderFeeds() {
  const mine = state.feeds.filter((f) => f.memberId === currentUser?.id);
  $("myFeedsList").innerHTML = mine.length ? mine.map((f) => `<div class="list-item"><div>${escapeHtml(f.text)}</div><span class="status-pill st-approved">ACTIVE</span></div>`).join("") : `<p class="muted">ಇಲ್ಲ</p>`;
  $("approvedFeedsList").innerHTML = state.feeds.map((f) => `<div class="list-item"><div><strong>${escapeHtml(f.author)}</strong><div>${escapeHtml(f.text)}</div></div><span class="role-pill">${escapeHtml(f.type)}</span></div>`).join("");
}
function renderGallery() {
  $("galleryGrid").innerHTML = state.gallery.map((g) => `<div class="gallery-item"><img src="${escapeHtml(g.src)}" onerror="this.src='assets/hero.svg'" alt="${escapeHtml(g.caption)}"/><div class="gallery-cap"><strong>${escapeHtml(g.caption)}</strong><div class="muted">${escapeHtml(g.uploadedBy)}</div></div></div>`).join("");
}
function renderEventsAndBirthdays() {
  $("eventsBox").innerHTML = `<h2>ಕಾರ್ಯಕ್ರಮಗಳು</h2>` + EVENTS.map((e) => `<div class="list-item"><div><strong>${escapeHtml(e.title)}</strong><div class="muted">${escapeHtml(e.date)} | ${escapeHtml(e.place)}</div></div></div>`).join("");
  $("birthdaysBox").innerHTML = `<h2>ಹುಟ್ಟುಹಬ್ಬ (20)</h2>` + MEMBERS.map((m) => `<div class="list-item"><div><strong>${escapeHtml(m.name)}</strong><div class="muted">${escapeHtml(m.roleTitle)}</div></div><strong>🎂 ${escapeHtml(m.birthday)}</strong></div>`).join("");
}
function renderBylaws() {
  $("bylawsAccordion").innerHTML = `<h2>📜 ಬೈಲಾ</h2>` + BYLAWS.map(([t, b]) => `<button class="accordion-header" onclick="this.nextElementSibling.classList.toggle('open')">${escapeHtml(t)} <span>▼</span></button><div class="accordion-body">${escapeHtml(b)}</div>`).join("");
}
function renderMembers() {
  const regNames = new Set(membersCache.filter((m) => m.email).map((m) => m.name));
  $("membersDirectory").innerHTML = MEMBERS.map((m, i) => `<div class="list-item"><div><strong>${i+1}. ${escapeHtml(m.name)}</strong><div class="muted">${escapeHtml(m.roleTitle)} • ${escapeHtml(m.meta)}</div></div><span class="status-pill ${regNames.has(m.name) ? "st-approved" : "st-pending"}">${regNames.has(m.name) ? "Active" : "Pending"}</span></div>`).join("");
  if (currentUser?.isAdmin) $("adminActiveMembersList").innerHTML = MEMBERS.map((m) => `<div class="list-item"><div><strong>${escapeHtml(m.name)}</strong></div><div class="muted">${m.mobile ? "+91 " + m.mobile : "—"}</div></div>`).join("");
}
async function loadAdminQueue() {
  const { data: reqs } = await sb.from("password_reset_requests").select("*").order("requested_at", { ascending: false });
  const pending = (reqs || []).filter((r) => r.status === "pending");
  $("pendingBadge").textContent = pending.length;
  $("pendingBadge").classList.toggle("hidden", pending.length === 0);
  $("adminNotifBar").classList.toggle("hidden", pending.length === 0);
  $("adminNotifText").textContent = `🔔 ಬಾಕಿ ವಿನಂತಿಗಳು: ${pending.length}`;
  $("qResetRequests").innerHTML = pending.length ? pending.map((r) => `<div class="list-item"><div><strong>${escapeHtml(r.member_name)}</strong></div><div style="display:flex;gap:4px;"><button class="btn btn-success btn-sm" onclick="actReset('${r.id}','approved')">Approve</button><button class="btn btn-muted btn-sm" onclick="actReset('${r.id}','rejected')">Reject</button></div></div>`).join("") : `<p class="muted">ಇಲ್ಲ</p>`;
}
window.actReset = async (id, status) => { await sb.from("password_reset_requests").update({ status, approved_at: new Date().toISOString(), approved_by: currentUser.id }).eq("id", id); toast("ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ."); await loadAdminQueue(); };
$("btnAdminBell").onclick = async () => { await loadAdminQueue(); $("adminModal").classList.add("open"); };
$("btnOpenQueueFromBar").onclick = async () => { await loadAdminQueue(); $("adminModal").classList.add("open"); };
function switchTab(tabId) {
  const sections = document.querySelectorAll("#mainApp > section");
  sections.forEach((s) => s.classList.add("hidden"));
  const target = $(tabId);
  if (target) target.classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
  const mainEl = document.querySelector("#mainApp .content");
  if (mainEl) mainEl.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: "instant" });

  if (tabId === "tab-home") { renderLedger(); loadCompletedSabe(); }
  else if (tabId === "tab-feeds") { renderFeeds(); }
  else if (tabId === "tab-gallery") { renderGallery(); }
  else if (tabId === "tab-events") { renderEventsAndBirthdays(); }
  else if (tabId === "tab-bylaws") { renderBylaws(); }
  else if (tabId === "tab-members") { renderMembers(); }
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});
$("subEventsBtn").onclick = () => { $("subEventsBtn").classList.add("active"); $("subBirthdaysBtn").classList.remove("active"); $("eventsBox").classList.remove("hidden"); $("birthdaysBox").classList.add("hidden"); };
$("subBirthdaysBtn").onclick = () => { $("subBirthdaysBtn").classList.add("active"); $("subEventsBtn").classList.remove("active"); $("birthdaysBox").classList.remove("hidden"); $("eventsBox").classList.add("hidden"); };

sb.auth.onAuthStateChange(async (event, session) => {
  if (event === "SIGNED_OUT") { currentUser = null; $("mainApp").classList.add("hidden"); $("authView").classList.remove("hidden"); showFrontPanel("front"); await loadMembersDropdowns(); }
  else if ((event === "SIGNED_IN" || event === "INITIAL_SESSION") && session?.user) await enterApp(session.user);
});
(async () => {
  await loadMembersDropdowns();
  const { data: { session } } = await sb.auth.getSession();
  if (session?.user) await enterApp(session.user);
})();
