/* ========= ADMIN AUTH (DEMO) ========= */
// password = "12345"
const ADMIN_HASH = "6664d71a2a651235eaef3565818a1703fa5755ddf5bbdd1da72e282703260da9";

async function sha256(str){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
}

async function adminLogin(){
  const pass = document.getElementById("adminPass").value;
  const hash = await sha256(pass);
  if(hash === ADMIN_HASH){
    localStorage.setItem("admin", "true");
    showDash();
  } else {
    document.getElementById("adminErr").textContent = "Invalid password";
  }
}

function showDash(){
  document.getElementById("adminLogin").classList.add("hidden");
  document.getElementById("adminDash").classList.remove("hidden");
}

function adminLogout(){
  localStorage.removeItem("admin");
  location.reload();
}

if(localStorage.getItem("admin")==="true") showDash();

/* ========= LOGS ========= */
function getLogs(){
  return JSON.parse(localStorage.getItem("auditLogs")||"[]");
}

function renderLogs(){
  const tbody = document.querySelector("#logsTable tbody");
  tbody.innerHTML="";
  getLogs().forEach(l=>{
    const tr=document.createElement("tr");
    tr.innerHTML=`<td>${l.time}</td><td>${l.page}</td><td>${l.data}</td><td>${l.status}</td>`;
    tbody.appendChild(tr);
  });
}

/* ========= PDF EXPORT ========= */
function downloadPDF(){
  const w=window.open("");
  w.document.write("<pre>"+JSON.stringify(getLogs(),null,2)+"</pre>");
  w.print();
}
