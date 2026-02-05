// ACCORDION TOGGLE
document.querySelectorAll(".accordion").forEach(btn => {
  btn.addEventListener("click", () => {
    const panel = btn.nextElementSibling;
    panel.style.display = panel.style.display === "block" ? "none" : "block";
  });
});

// LIVE PREVIEW BINDING
const previewMap = {
  name: "pv-name",
  email: "pv-contact",
  phone: "pv-contact",
  edu1: "pv-edu",
  edu2: "pv-edu",
  edu3: "pv-edu",
  exp1: "pv-exp",
  exp2: "pv-exp",
  exp3: "pv-exp"
};

document.querySelectorAll("[data-bind]").forEach(input => {
  input.addEventListener("input", () => {
    const key = input.dataset.bind;
    const targetId = previewMap[key];
    if (!targetId) return;

    const target = document.getElementById(targetId);
    if (targetId === "pv-contact") {
      const email = document.querySelector('[data-bind="email"]').value;
      const phone = document.querySelector('[data-bind="phone"]').value;
      target.textContent = `${email} | ${phone}`;
    } else {
      target.textContent = input.value || "—";
    }
  });
});

// SKILLS LIST
["skill1","skill2","skill3"].forEach(k => {
  document.querySelector(`[data-bind="${k}"]`).addEventListener("input", () => {
    const list = document.getElementById("pv-skills");
    list.innerHTML = "";
    ["skill1","skill2","skill3"].forEach(s => {
      const val = document.querySelector(`[data-bind="${s}"]`).value;
      if (val) {
        const li = document.createElement("li");
        li.textContent = val;
        list.appendChild(li);
      }
    });
  });
});
