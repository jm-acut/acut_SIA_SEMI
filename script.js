const API = "http://localhost:3000";

async function addStudent() {
  const name = document.getElementById("studentName").value;

  await fetch(`${API}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name })
  });

  document.getElementById("studentName").value = "";
  loadStudents();
}

async function loadStudents() {
  const res = await fetch(`${API}/students`);
  const data = await res.json();

  const list = document.getElementById("studentList");
  list.innerHTML = "";

  data.forEach(s => {
    const li = document.createElement("li");
    li.textContent = `${s.id} - ${s.name}`;
    list.appendChild(li);
  });
}

loadStudents();