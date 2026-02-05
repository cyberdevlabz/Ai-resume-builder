
// DISPLAY LOGGED-IN USER NAME
document.addEventListener("DOMContentLoaded", () => {
  const name = localStorage.getItem("username");
  const nameEl = document.getElementById("dashboardUsername");

  if (name && nameEl) {
    nameEl.textContent = name;
  }
});


// LOGOUT
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}

// PROFILE DROPDOWN
const profile = document.querySelector(".profile");
const dropdown = document.querySelector(".profile-dropdown");

profile.addEventListener("click", () => {
  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
});

// SIDEBAR NAVIGATION
const sidebarLinks = document.querySelectorAll(".sidebar nav a[data-view]");
const views = document.querySelectorAll(".view");

sidebarLinks.forEach(link => {
  link.addEventListener("click", () => {
    sidebarLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    const target = "view-" + link.dataset.view;

    views.forEach(view => {
      view.classList.toggle("hidden", view.id !== target);
    });
  });
});

// QUICK ACTION CARDS
document.querySelectorAll(".action-card").forEach(card => {
  card.addEventListener("click", () => {
    const target = "view-" + card.dataset.view;

    sidebarLinks.forEach(l =>
      l.classList.toggle("active", "view-" + l.dataset.view === target)
    );

    views.forEach(view => {
      view.classList.toggle("hidden", view.id !== target);
    });
  });
});

// ACCORDION LOGIC (Resume Editor)
document.querySelectorAll(".accordion").forEach(btn => {
  btn.addEventListener("click", () => {
    const panel = btn.nextElementSibling;
    panel.style.display =
      panel.style.display === "block" ? "none" : "block";
  });
});

// LIVE PREVIEW BINDING
document.querySelectorAll("[data-bind]").forEach(input => {
  input.addEventListener("input", () => {
    if (input.dataset.bind === "name") {
      document.getElementById("pv-name").textContent =
        input.value || "Your Name";
    }

    if (input.dataset.bind === "email" || input.dataset.bind === "phone") {
      const email = document.querySelector('[data-bind="email"]').value;
      const phone = document.querySelector('[data-bind="phone"]').value;
      document.getElementById("pv-contact").textContent =
        `${email} | ${phone}`;
    }
  });
});

// TEMPLATE SELECTION (UI ONLY FOR NOW)
document.querySelectorAll(".template-card button").forEach(btn => {
  btn.addEventListener("click", e => {
    const card = e.target.closest(".template-card");
    const template = card.dataset.template;

    alert(`Template "${template}" selected.\n(Will apply to live preview later)`);
  });
});

// MY RESUMES ACTIONS
document.querySelectorAll(".resume-card").forEach(card => {
  const title = card.querySelector("h4").textContent;

  card.querySelector(".edit").addEventListener("click", () => {
    alert(`Editing: ${title}`);
    // later: open Resume Editor with this data
  });

  card.querySelector(".ai").addEventListener("click", () => {
    alert(`AI Enhancing: ${title}`);
  });

  card.querySelector(".download").addEventListener("click", () => {
    alert("Download options: PDF / PNG / JPG / JPEG");
  });

  card.querySelector(".delete").addEventListener("click", () => {
    const confirmDelete = confirm(`Are you sure you want to delete "${title}"?`);
    if (confirmDelete) {
      card.remove();
    }
  });
});

/* ============================
   RESUME SAVE & LOAD LOGIC
============================ */

// Utility
function getResumes() {
  return JSON.parse(localStorage.getItem("resumes") || "[]");
}

function saveResumes(resumes) {
  localStorage.setItem("resumes", JSON.stringify(resumes));
}

// Collect editor data
function collectResumeData() {
  return {
    id: Date.now(),
    name: document.querySelector('[data-bind="name"]')?.value || "",
    email: document.querySelector('[data-bind="email"]')?.value || "",
    phone: document.querySelector('[data-bind="phone"]')?.value || "",
    address: document.querySelector('[data-bind="address"]')?.value || "",
    updatedAt: new Date().toLocaleString()
  };
}

// SAVE resume
document.querySelector(".finish-btn")?.addEventListener("click", () => {
  const resumes = getResumes();
  const data = collectResumeData();

  resumes.push(data);
  saveResumes(resumes);

  alert("Resume saved successfully ✅");
  renderResumes();
});

// RENDER resumes in My Resumes
function renderResumes() {
  const container = document.querySelector(".resumes-grid");
  if (!container) return;

  container.innerHTML = "";
  const resumes = getResumes();

  if (resumes.length === 0) {
    container.innerHTML = "<p>No resumes saved yet.</p>";
    return;
  }

  resumes.forEach(resume => {
    const card = document.createElement("div");
    card.className = "resume-card";
    card.innerHTML = `
      <h4>${resume.name || "Untitled Resume"}</h4>
      <p class="role">Email: ${resume.email}</p>
      <p class="updated">Last updated: ${resume.updatedAt}</p>
      <div class="resume-actions">
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;

    // EDIT
    card.querySelector(".edit").addEventListener("click", () => {
      loadResumeIntoEditor(resume);
      switchToView("builder");
    });

    // DELETE
    card.querySelector(".delete").addEventListener("click", () => {
      if (confirm("Delete this resume?")) {
        const updated = getResumes().filter(r => r.id !== resume.id);
        saveResumes(updated);
        renderResumes();
      }
    });

    container.appendChild(card);
  });
}

// LOAD resume back to editor
function loadResumeIntoEditor(resume) {
  document.querySelector('[data-bind="name"]').value = resume.name;
  document.querySelector('[data-bind="email"]').value = resume.email;
  document.querySelector('[data-bind="phone"]').value = resume.phone;
  document.querySelector('[data-bind="address"]').value = resume.address;

  document.getElementById("pv-name").textContent = resume.name || "Your Name";
  document.getElementById("pv-contact").textContent =
    `${resume.email} | ${resume.phone}`;
}

// VIEW SWITCH helper (reused)
function switchToView(viewName) {
  document.querySelectorAll(".view").forEach(v =>
    v.classList.toggle("hidden", v.id !== "view-" + viewName)
  );

  document.querySelectorAll(".sidebar nav a[data-view]").forEach(l =>
    l.classList.toggle("active", l.dataset.view === viewName)
  );
}

// Initial render
renderResumes();

/* ============================
   RESUME SCORE / ATS LOGIC
============================ */

function calculateScore() {
  const resumes = getResumes();
  if (resumes.length === 0) return;

  const r = resumes[resumes.length - 1];
  let score = 0;

  if (r.name) { score += 20; document.getElementById("chk-name").textContent = "✅ Name provided"; }
  if (r.email) { score += 20; document.getElementById("chk-email").textContent = "✅ Email provided"; }
  if (r.phone) { score += 20; document.getElementById("chk-phone").textContent = "✅ Phone provided"; }
  if (r.address) { score += 20; document.getElementById("chk-exp").textContent = "✅ Experience added"; }

  // Skills simulated
  score += 20;
  document.getElementById("chk-skills").textContent = "✅ Skills added";

  document.getElementById("score-value").textContent = score + "%";

  // Progress ring
  const circumference = 2 * Math.PI * 65;
  const offset = circumference - (score / 100) * circumference;
  const ring = document.querySelector(".score-fill");

  ring.style.stroke = "var(--accent)";
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = offset;
}

// Recalculate when Score view opens
document.querySelector('[data-view="score"]')
  ?.addEventListener("click", calculateScore);


  /* ============================
   SETTINGS LOGIC
============================ */

function saveProfile() {
  const username = document.getElementById("set-username").value;
  const email = document.getElementById("set-email").value;

  if (username) localStorage.setItem("username", username);
  if (email) localStorage.setItem("email", email);

  alert("Profile updated successfully ✅");
}

function changePassword() {
  alert("Password updated (demo mode) 🔒");
}

/* ============================
   EXPORT LOGIC (UI STAGE)
============================ */

function openExport() {
  document.getElementById("exportModal").classList.remove("hidden");
}

function closeExport() {
  document.getElementById("exportModal").classList.add("hidden");
}

// Hook export buttons (from My Resumes or Preview)
document.addEventListener("click", e => {
  if (e.target.classList.contains("download")) {
    openExport();
  }

  if (e.target.dataset.format) {
    alert(`Exporting resume as ${e.target.dataset.format} (demo mode)`);
    closeExport();
  }
});


/* ============================
   AI ENHANCEMENTS (LOGIC-BASED)
============================ */

document.querySelectorAll(".ai-card button").forEach(btn => {
  btn.addEventListener("click", e => {
    const type = e.target.closest(".ai-card").dataset.ai;

    const messages = {
      summary: "Summary enhanced with clearer career focus.",
      bullets: "Bullet points rewritten for stronger impact.",
      keywords: "Job-role keywords optimized for ATS.",
      tone: "Resume tone converted to professional."
    };

    alert(messages[type] + " (demo logic)");
  });
});

document.querySelector(".brand")?.addEventListener("dblclick", ()=>{
  window.location.href="admin.html";
});
