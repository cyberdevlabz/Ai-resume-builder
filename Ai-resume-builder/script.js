function goToLogin() {
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = "login.html";
  }, 400);
}

function toggleStudentPanel() {
  document.getElementById("studentPanel").classList.toggle("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.querySelector(".student-login-trigger");
  if (trigger) {
    trigger.addEventListener("click", toggleStudentPanel);
  }
});


// ================================
// STUDENT / FACULTY LOGIN VALIDATION
// ================================

async function handleStudentFacultyLogin() {
  const name = document.getElementById("sf-name").value.trim();
  const rollInput = document.getElementById("sf-roll").value.trim();
  const branch = document.getElementById("sf-branch").value;

  if (!branch) {
    alert("Please select a branch");
    return;
  }

  const response = await fetch("student-login.json");
  const data = await response.json();

  const branchData = data.branches[branch];
  if (!branchData) {
    alert("Invalid branch selected");
    return;
  }

  // ======================
  // FACULTY LOGIN
  // ======================
  if (branchData.type === "faculty") {
    if (!name) {
      alert("Faculty name is required");
      return;
    }

    const facultyNames = branchData.names.map(n => n.toLowerCase());
    if (facultyNames.includes(name.toLowerCase())) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("loginType", "faculty");
      localStorage.setItem("username", name);

      window.location.href = "dashboard.html";
    } else {
      alert("Faculty name not recognized");
    }
    return;
  }

  // ======================
  // STUDENT LOGIN
  // ======================
  if (!rollInput) {
    alert("Roll number is required for students");
    return;
  }

  // Extract last 3–4 digits from roll number
  const digits = rollInput.replace(/\D/g, "");
  const rollNumber = parseInt(digits.slice(-4));

  const { start, end } = branchData.rollRange;

  if (rollNumber >= start && rollNumber <= end) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("loginType", "student");
    localStorage.setItem("branch", branch);
    localStorage.setItem("rollNumber", rollNumber);
    localStorage.setItem("username", name || "Student");

    window.location.href = "dashboard.html";
  } else {
    alert("Invalid roll number for selected branch");
  }
}

// Attach to button
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".student-login-btn");
  if (btn) {
    btn.addEventListener("click", handleStudentFacultyLogin);
  }
});


function logAttempt({page, data, status}){
  const now = new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"});
  const logs = JSON.parse(localStorage.getItem("auditLogs")||"[]");
  logs.push({ time: now, page, data: JSON.stringify(data), status });
  localStorage.setItem("auditLogs", JSON.stringify(logs));
}

logAttempt({
  page:"login",
  data:{ email: emailInput.value || "", branch: selectedBranch || "" },
  status: isValid ? "success":"failed"
});

logAttempt({
  page:"signup",
  data:{ email: emailInput.value || "" },
  status: isValid ? "success":"failed"
});
