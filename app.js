// Supabase project credentials:
const SUPABASE_URL = "https://gmqoncbgmeveffayydzv.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_sq0xiY8idEn5LTNyz_e_XQ_pbK-tavw";

// Persistent session in localStorage until explicit Logout
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: window.localStorage
  }
});

const KANNADA_MONTHS = [
  "ಜನವರಿ (Jan)", "ಫೆಬ್ರವರಿ (Feb)", "ಮಾರ್ಚ್ (Mar)", "ಏಪ್ರಿಲ್ (Apr)",
  "ಮೇ (May)", "ಜೂನ್ (Jun)", "ಜುಲೈ (Jul)", "ಆಗಸ್ಟ್ (Aug)",
  "ಸೆಪ್ಟೆಂಬರ್ (Sep)", "ಅಕ್ಟೋಬರ್ (Oct)", "ನವೆಂಬರ್ (Nov)", "ಡಿಸೆಂಬರ್ (Dec)"
];

let membersCache = [];
let currentUserProfile = null;

const $ = (id) => document.getElementById(id);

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

// Load available member names into dropdowns
async function loadMembersDropdown() {
  const { data, error } = await sb
    .from("members")
    .select("id, full_name, email, role")
    .order("full_name");

  if (error) {
    showBanner("ಸದಸ್ಯರ ಪಟ್ಟಿ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.", true);
    return;
  }
  membersCache = data || [];
  const options = `<option value="">-- ಹೆಸರು ಆಯ್ಕೆಮಾಡಿ --</option>` +
    membersCache
      .filter((m) => m.email)
      .map((m) => `<option value="${m.email}">${m.full_name}</option>`)
      .join("");
  $("login-member-select").innerHTML = options;
  $("forgot-member-select").innerHTML = options;
}

// Navigation
$("btn-show-register").onclick = () => showView("register-view");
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

// 1. Register Flow
$("register-form").onsubmit = async (e) => {
  e.preventDefault();
  const fullName = $("reg-name").value.trim();
  const email = $("reg-email").value.trim().toLowerCase();
  const password = $("reg-password").value;

  const { data, error } = await sb.auth.signUp({ email, password });
  if (error) return showBanner(error.message, true);

  if (data.user) {
    const { error: dbErr } = await sb.from("members").insert({
      id: data.user.id,
      full_name: fullName,
      email,
      role: "member"
    });
    if (dbErr) return showBanner("ನೋಂದಣಿ ವಿವರ ಉಳಿಸಲು ದೋಷ: " + dbErr.message, true);
  }
  showBanner("ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ಈಗ ಲಾಗಿನ್ ಮಾಡಿ.");
  await loadMembersDropdown();
  showView("login-view");
};

// 2. Password-Only Login (Name Dropdown)
$("btn-password-login").onclick = async () => {
  const email = $("login-member-select").value;
  const password = $("login-password").value;
  if (!email || !password) return showBanner("ಹೆಸರು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.", true);

  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return showBanner("ಲಾಗಿನ್ ವಿಫಲ: " + error.message, true);
  await enterApp(data.user);
};

// 3. Forgot Password -> Admin Approval Queue
$("btn-request-reset").onclick = async () => {
  const email = $("forgot-member-select").value;
  if (!email) return showBanner("ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ಆಯ್ಕೆಮಾಡಿ.", true);
  const member = membersCache.find((m) => m.email === email);
  if (!member) return;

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

  const { error } = await sb.from("password_reset_requests").insert({
    member_id: member.id,
    member_name: member.full_name,
    member_email: member.email,
    status: "pending"
  });
  if (error) return showBanner("ವಿನಂತಿ ಕಳುಹಿಸಲು ದೋಷ: " + error.message, true);
  showBanner("ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ವಿನಂತಿ ಅಡ್ಮಿನ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.");
};

$("btn-send-reset-link").onclick = async () => {
  const email = $("forgot-member-select").value;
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

  currentUserProfile = data || { full_name: user.email, role: "member" };
  $("current-user-name").textContent = currentUserProfile.full_name;
  $("current-user-role").textContent = currentUserProfile.role;

  const isAdmin = currentUserProfile.role === "admin";
  $("nav-admin-btn").classList.toggle("hidden", !isAdmin);

  showView("app-view");
  renderMasikaSabeTree();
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
      <p style="margin:0.4rem 0 0;">${s.summary_update}</p>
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
      <strong>${r.member_name}</strong> (${r.member_email}) — <span class="badge">${r.status}</span>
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
