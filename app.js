// Supabase project credentials:
const SUPABASE_URL = "https://gmqoncbgmeveffayydzv.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_sq0xiY8idEn5LTNyz_e_XQ_pbK-tavw";

// Persistent session in localStorage until explicit Logout (password-only login, no OTP)
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
    flowType: "pkce",
    storage: window.localStorage
  }
});

// Hardcoded 20 founding trustees from Trust Deed & Bye-Laws (12-11-2026)
const SANGHA_TRUSTEES = [
  { name: "ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ", roleTitle: "ಸಂಸ್ಥಾಪಕ ಗೌರವ ಅಧ್ಯಕ್ಷರು", role: "admin" },
  { name: "ಶ್ರೀ ಕೀರ್ತಿ.ಕೆ.ಎಸ್", roleTitle: "ಅಧ್ಯಕ್ಷರು", role: "admin" },
  { name: "ಶ್ರೀ ಚೇತನ್ ಕೆ.ಪಿ", roleTitle: "ಉಪಾಧ್ಯಕ್ಷರು", role: "member" },
  { name: "ಶ್ರೀ ಮೋಹನ್ ಕೆ.ವಿ", roleTitle: "ಕಾರ್ಯದರ್ಶಿ", role: "member" },
  { name: "ಶ್ರೀ ಪ್ರಸನ್ನ ಕೆ.ಎಂ", roleTitle: "ಸಹಕಾರ್ಯದರ್ಶಿ", role: "member" },
  { name: "ಶ್ರೀ ಕೆ.ಎಸ್. ಮಂಜುನಾಥ", roleTitle: "ಖಜಾಂಚಿ", role: "member" },
  { name: "ಶ್ರೀ ಕುಮಾರ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಮೋಹನ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಮಂಜ.ಕೆ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ನಾಗನಾಯಕ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಪುಟ್ಟನಾಯಕ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಶೇಖರ.ಕೆ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಸಾಗರ್ ಕೆ.ವಿ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಸಂಜಯ್ ಕೆ.ಎಮ್", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಪ್ರದೀಪ್ ಕೆ.ಎಂ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ದರ್ಶನ್.ಕೆ.ಎಸ್", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ದೀಕ್ಷಿತ್.ಕೆ.ಎಸ್", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಅಭಿಷೇಕ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಸತೀಶ", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
  { name: "ಶ್ರೀ ಅಭಿಜಿತ್ ನಾಯಕ ಕೆ ಎಸ್", roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" },
];

const KANNADA_MONTHS = [
  "ಜನವರಿ (Jan)", "ಫೆಬ್ರವರಿ (Feb)", "ಮಾರ್ಚ್ (Mar)", "ಏಪ್ರಿಲ್ (Apr)",
  "ಮೇ (May)", "ಜೂನ್ (Jun)", "ಜುಲೈ (Jul)", "ಆಗಸ್ಟ್ (Aug)",
  "ಸೆಪ್ಟೆಂಬರ್ (Sep)", "ಅಕ್ಟೋಬರ್ (Oct)", "ನವೆಂಬರ್ (Nov)", "ಡಿಸೆಂಬರ್ (Dec)"
];

let membersCache = [];
let currentUserProfile = null;

const $ = (id) => document.getElementById(id);

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showBanner(msg, isError = false) {
  const b = $("status-banner");
  b.textContent = msg;
  b.classList.remove("hidden", "error");
  if (isError) b.classList.add("error");
  setTimeout(() => b.classList.add("hidden"), 5000);
}

function showView(viewId) {
  ["launch-view", "register-view", "login-view", "forgot-view", "app-view"]
    .forEach((id) => $(id).classList.toggle("hidden", id !== viewId));
}

// Merge hardcoded Trust Deed trustees with Supabase members (Supabase email takes precedence)
function buildMergedMembers(dbRows = []) {
  const byName = new Map();

  for (const t of SANGHA_TRUSTEES) {
    byName.set(t.name.trim(), {
      id: null,
      full_name: t.name.trim(),
      roleTitle: t.roleTitle,
      role: t.role,
      email: ""
    });
  }

  for (const row of dbRows) {
    const key = (row.full_name || "").trim();
    if (!key) continue;
    const existing = byName.get(key) || { roleTitle: "ಕಾರ್ಯಕಾರಿ ಮಂಡಳಿ ಸದಸ್ಯರು", role: "member" };
    byName.set(key, {
      ...existing,
      ...row,
      full_name: key
    });
  }

  return Array.from(byName.values());
}

// Load available member names into login, forgot-password, and register dropdowns
async function loadMembersDropdown() {
  const { data, error } = await sb
    .from("members")
    .select("id, full_name, email, role")
    .order("full_name");

  if (error) {
    console.error("loadMembersDropdown error:", error);
    showBanner("Supabase ಪಟ್ಟಿ ಲೋಡ್ ಆಗಿಲ್ಲ; ಸಂಘದ ಟ್ರಸ್ಟಿ ಪಟ್ಟಿ ತೋರಿಸಲಾಗುತ್ತಿದೆ.", true);
  }

  membersCache = buildMergedMembers(data || []);

  const placeholder = `<option value="">-- ಹೆಸರು ಆಯ್ಕೆಮಾಡಿ --</option>`;

  const loginRows = membersCache.map((m) => {
    const val = m.email ? escapeHtml(m.email) : "";
    const label = m.email
      ? `${escapeHtml(m.full_name)} (${escapeHtml(m.roleTitle)})`
      : `${escapeHtml(m.full_name)} — ನೋಂದಣಿ ಅಗತ್ಯ`;
    return `<option value="${val}" data-name="${escapeHtml(m.full_name)}">${label}</option>`;
  }).join("");

  const forgotRows = membersCache.map((m) => {
    const val = m.email ? escapeHtml(m.email) : "";
    const label = `${escapeHtml(m.full_name)} (${escapeHtml(m.roleTitle)})`;
    return `<option value="${val}" data-name="${escapeHtml(m.full_name)}">${label}</option>`;
  }).join("");

  $("login-member-select").innerHTML = placeholder + loginRows;
  $("forgot-member-select").innerHTML = placeholder + forgotRows;

  const regRows = membersCache.map((m) =>
    `<option value="${escapeHtml(m.full_name)}">${escapeHtml(m.full_name)} (${escapeHtml(m.roleTitle)})</option>`
  ).join("");

  $("reg-member-select").innerHTML =
    placeholder +
    regRows +
    `<option value="__custom__">+ ಹೊಸ ಹೆಸರು ನಮೂದಿಸಿ (Other / New Member)</option>`;

  toggleRegisterCustomName();
}

function toggleRegisterCustomName() {
  const sel = $("reg-member-select");
  const wrap = $("reg-custom-name-wrap");
  const input = $("reg-name");
  const isCustom = sel.value === "__custom__";
  wrap.classList.toggle("hidden", !isCustom);
  input.required = isCustom;
  if (!isCustom) input.value = "";
}

$("reg-member-select").onchange = toggleRegisterCustomName;

// Navigation
$("btn-show-register").onclick = async () => {
  await loadMembersDropdown();
  showView("register-view");
};
$("btn-show-login").onclick = async () => {
  await loadMembersDropdown();
  showView("login-view");
};
document.querySelectorAll(".back-to-launch").forEach((btn) => {
  btn.onclick = () => showView("launch-view");
});
$("btn-show-forgot").onclick = async () => {
  await loadMembersDropdown();
  showView("forgot-view");
};
$("btn-back-to-login").onclick = () => showView("login-view");
$("btn-brand-home").onclick = () => {
  document.querySelector('.nav-btn[data-tab="tab-events"]').click();
};

// 1. Register Flow (Dropdown + Optional Custom Name, password-only auth)
$("register-form").onsubmit = async (e) => {
  e.preventDefault();
  const selectedName = $("reg-member-select").value;
  const fullName = selectedName === "__custom__"
    ? $("reg-name").value.trim()
    : selectedName.trim();

  if (!fullName) {
    return showBanner("ದಯವಿಟ್ಟು ಪಟ್ಟಿಯಿಂದ ಹೆಸರು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಹೊಸ ಹೆಸರು ನಮೂದಿಸಿ.", true);
  }

  const email = $("reg-email").value.trim().toLowerCase();
  const password = $("reg-password").value;

  const matchedTrustee = SANGHA_TRUSTEES.find((t) => t.name.trim() === fullName);
  const defaultRole = matchedTrustee?.role || "member";

  const { data, error } = await sb.auth.signUp({ email, password });
  if (error) return showBanner(error.message, true);

  if (data.user) {
    const { error: dbErr } = await sb.from("members").upsert({
      id: data.user.id,
      full_name: fullName,
      email,
      role: defaultRole
    }, { onConflict: "id" });
    if (dbErr) return showBanner("ನೋಂದಣಿ ವಿವರ ಉಳಿಸಲು ದೋಷ: " + dbErr.message, true);
  }
  showBanner("ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ಈಗ ಪಾಸ್‌ವರ್ಡ್ ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ.");
  await loadMembersDropdown();
  showView("login-view");
};

// 2. Password-Only Login (Name Dropdown, NO OTP)
$("btn-password-login").onclick = async () => {
  const selectEl = $("login-member-select");
  const email = selectEl.value;
  const password = $("login-password").value;

  if (!email) {
    return showBanner("ಈ ಸದಸ್ಯರು ಇನ್ನೂ ನೋಂದಣಿಯಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೊದಲು Register ಮಾಡಿ.", true);
  }
  if (!password) return showBanner("ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.", true);

  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return showBanner("ಲಾಗಿನ್ ವಿಫಲ: " + error.message, true);
  await enterApp(data.user);
};

// 3. Forgot Password -> Admin Approval Queue
$("btn-request-reset").onclick = async () => {
  const selectEl = $("forgot-member-select");
  const email = selectEl.value;
  const selectedName = selectEl.options[selectEl.selectedIndex]?.dataset?.name || "";
  if (!selectedName) return showBanner("ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ಆಯ್ಕೆಮಾಡಿ.", true);

  const member = membersCache.find((m) => (email && m.email === email) || m.full_name === selectedName);
  if (!member) return showBanner("ಸದಸ್ಯರ ವಿವರ ಸಿಗಲಿಲ್ಲ.", true);

  if (member.id) {
    const { data: existing } = await sb
      .from("password_reset_requests")
      .select("*")
      .eq("member_id", member.id)
      .order("requested_at", { ascending: false })
      .limit(1);

    if (existing && existing[0]?.status === "approved") {
      $("approved-reset-box").classList.remove("hidden");
      showBanner("ಅಡ್ಮಿನ್ ಈಗಾಗಲೇ ಅನುಮೋದಿಸಿದ್ದಾರೆ!");
      return;
    }
  }

  const { error } = await sb.from("password_reset_requests").insert({
    member_id: member.id,
    member_name: member.full_name,
    member_email: member.email || email || null,
    status: "pending"
  });
  if (error) return showBanner("ವಿನಂತಿ ಕಳುಹಿಸಲು ದೋಷ: " + error.message, true);
  showBanner("ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ವಿನಂತಿ ಅಡ್ಮಿನ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.");
};

$("btn-send-reset-link").onclick = async () => {
  const email = $("forgot-member-select").value;
  if (!email) return showBanner("ನೋಂದಾಯಿತ ಇಮೇಲ್ ಲಭ್ಯವಿಲ್ಲ.", true);
  const { error } = await sb.auth.resetPasswordForEmail(email);
  if (error) return showBanner(error.message, true);
  showBanner("ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.");
};

// Enter Dashboard (Home Page)
async function enterApp(user) {
  const { data } = await sb
    .from("members")
    .select("*")
    .eq("id", user.id)
    .single();

  const matchedTrustee = SANGHA_TRUSTEES.find(
    (t) => t.name.trim() === (data?.full_name || "").trim()
  );

  currentUserProfile = data || { full_name: user.email, role: "member" };
  $("current-user-name").textContent = currentUserProfile.full_name;
  $("current-user-role-title").textContent = matchedTrustee?.roleTitle || "ಸದಸ್ಯರು";
  $("current-user-role").textContent = currentUserProfile.role;

  const isAdmin = currentUserProfile.role === "admin" || matchedTrustee?.role === "admin";
  $("nav-admin-btn").classList.toggle("hidden", !isAdmin);

  showView("app-view");
  renderMasikaSabeTree();
  renderTrusteesList();
  await loadCompletedSabe();
  if (isAdmin) await loadAdminRequests();
}

// Explicit Logout clears persistent session and returns to login options
$("btn-logout").onclick = async () => {
  await sb.auth.signOut();
  currentUserProfile = null;
  $("login-password").value = "";
  showView("launch-view");
  showBanner("ಯಶಸ್ವಿಯಾಗಿ ಲಾಗ್ ಔಟ್ ಮಾಡಲಾಗಿದೆ.");
};

// Dashboard Navigation
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.tab;
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("hidden", p.id !== target);
    });
  };
});

// Trustees Directory (20 Founding Members)
function renderTrusteesList() {
  $("trustees-list").innerHTML = SANGHA_TRUSTEES.map((t, idx) => `
    <div class="trustee-item">
      <strong>${idx + 1}. ${escapeHtml(t.name)}</strong>
      <div class="muted">ಹುದ್ದೆ: ${escapeHtml(t.roleTitle)}</div>
    </div>
  `).join("");
}

// Masika Sabe Tree
function renderMasikaSabeTree() {
  const years = [2026, 2027];
  const html = years.map((yr, idx) => {
    const monthsHtml = KANNADA_MONTHS.map((mName, mIdx) => `
      <details>
        <summary>${mName} ${yr}</summary>
        <div class="tree-leaf">
          <strong>ಮಾಸಿಕ ಸಭೆ:</strong> ${yr}-${String(mIdx + 1).padStart(2, "0")}-10<br/>
          <strong>ಸಮಯ:</strong> ಸಂಜೆ 7:00 ಗಂಟೆಗೆ<br/>
          <strong>ಸ್ಥಳ:</strong> ದೇವನ ಮನೆ (Devana Mane)
        </div>
      </details>
    `).join("");
    return `
      <details ${idx === 0 ? "open" : ""}>
        <summary>📁 ${yr} ಮಾಸಿಕ ಸಭೆಗಳು (Masika Sabe)</summary>
        ${monthsHtml}
      </details>
    `;
  }).join("");
  $("masika-sabe-tree").innerHTML = html;
}

// Completed Sabe Archive
async function loadCompletedSabe() {
  const { data, error } = await sb
    .from("completed_sabe")
    .select("*")
    .order("year_num", { ascending: false })
    .order("month_num", { ascending: false });

  if (error) return;
  if (!data || data.length === 0) {
    $("completed-sabe-list").innerHTML = `<p class="muted">ಇನ್ನೂ ಯಾವುದೇ ನಡೆದ ಸಭೆಗಳ ದಾಖಲೆ ಇಲ್ಲ.</p>`;
    return;
  }
  $("completed-sabe-list").innerHTML = data.map((s) => `
    <div class="sabe-item">
      <strong>${KANNADA_MONTHS[s.month_num - 1]} ${s.year_num}</strong>
      <div class="muted">ದಿನಾಂಕ: ${s.meeting_date} • ಸ್ಥಳ: ${s.location}</div>
      <p style="margin:0.4rem 0 0;">${escapeHtml(s.summary_update)}</p>
    </div>
  `).join("");
}

$("completed-sabe-form").onsubmit = async (e) => {
  e.preventDefault();
  const payload = {
    year_num: Number($("sabe-year").value),
    month_num: Number($("sabe-month").value),
    meeting_date: $("sabe-date").value,
    location: $("sabe-location").value.trim(),
    summary_update: $("sabe-summary").value.trim(),
    created_by: currentUserProfile?.id
  };
  const { error } = await sb
    .from("completed_sabe")
    .upsert(payload, { onConflict: "year_num,month_num" });

  if (error) return showBanner("ಉಳಿಸಲು ದೋಷ: " + error.message, true);
  $("sabe-summary").value = "";
  showBanner("ಸಭೆಯ ಅಪ್‌ಡೇಟ್ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!");
  await loadCompletedSabe();
};

// Admin Password Reset Queue
async function loadAdminRequests() {
  const { data } = await sb
    .from("password_reset_requests")
    .select("*")
    .order("requested_at", { ascending: false });

  const container = $("admin-requests-list");
  if (!data || data.length === 0) {
    container.innerHTML = `<p class="muted">ಯಾವುದೇ ಬಾಕಿ ವಿನಂತಿಗಳಿಲ್ಲ.</p>`;
    return;
  }
  container.innerHTML = data.map((r) => `
    <div class="req-item">
      <strong>${escapeHtml(r.member_name)}</strong> (${escapeHtml(r.member_email || "—")}) — <span class="badge">${escapeHtml(r.status)}</span>
      ${r.status === "pending" ? `
        <div class="req-actions">
          <button class="btn success small" onclick="updateResetStatus('${r.id}', 'approved')">ಅನುಮೋದಿಸಿ (Approve)</button>
          <button class="btn secondary small" onclick="updateResetStatus('${r.id}', 'rejected')">ತಿರಸ್ಕರಿಸಿ (Reject)</button>
        </div>
      ` : ""}
    </div>
  `).join("");
}

window.updateResetStatus = async (reqId, status) => {
  const { error } = await sb
    .from("password_reset_requests")
    .update({ status, approved_at: new Date().toISOString(), approved_by: currentUserProfile.id })
    .eq("id", reqId);
  if (error) return showBanner(error.message, true);
  showBanner(`ವಿನಂತಿ ${status} ಮಾಡಲಾಗಿದೆ.`);
  await loadAdminRequests();
};

// Persistent Login Listener: keep user on Home page until explicit Logout
sb.auth.onAuthStateChange(async (event, session) => {
  if (event === "SIGNED_OUT") {
    currentUserProfile = null;
    showView("launch-view");
  } else if ((event === "SIGNED_IN" || event === "INITIAL_SESSION") && session?.user) {
    await enterApp(session.user);
  }
});

// Immediate check on page load
(async () => {
  const { data: { session } } = await sb.auth.getSession();
  if (session?.user) {
    await enterApp(session.user);
  } else {
    showView("launch-view");
  }
})();
