// let userForm = document.getElementById("userForm");
// let nameInput = document.getElementById("name");
// let emailInput = document.getElementById("email");
// let userList = document.getElementById("userList");

// let users = JSON.parse(localStorage.getItem("users")) || [];

// function saveToLocal() {
//   localStorage.setItem("users", JSON.stringify(users));
// }

// function renderUsers() {
//   userList.innerHTML = "";
//   users.forEach((user, index) => {
//     let li = document.createElement("li");
//     li.innerHTML = `
//       ${user.name} - ${user.email}
//       <span>
//         <button class="edit" onclick="editUser(${index})">Edit</button>
//         <button class="delete" onclick="deleteUser(${index})">Delete</button>
//       </span>
//     `;
//     userList.appendChild(li);
//   });
// }

// userForm.addEventListener("submit", function (e) {
//   e.preventDefault();
//   let name = nameInput.value.trim();
//   let email = emailInput.value.trim();

//   if (!name || !email) return;

//   users.push({ name, email });
//   saveToLocal();
//   renderUsers();
//   userForm.reset();
// });

// function deleteUser(index) {
//   users.splice(index, 1);
//   saveToLocal();
//   renderUsers();
// }

// function editUser(index) {
//   let user = users[index];
//   let newName = prompt("Edit Name", user.name);
//   let newEmail = prompt("Edit Email", user.email);

//   if (newName && newEmail) {
//     users[index] = { name: newName, email: newEmail };
//     saveToLocal();
//     renderUsers();
//   }
// }

// // Initial render
// renderUsers();

const form = document.getElementById("empForm");
const list = document.getElementById("empList");
const API = "http://localhost:3000/employees";

// 🔁 Load All Employees
async function loadEmployees() {
  const res = await fetch(API);
  const data = await res.json();
  list.innerHTML = "";
  data.forEach((emp) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <b>${emp.name}</b> (${emp.email}) - ${emp.dept}
      <button onclick="editEmp(${emp.id})">Edit</button>
      <button onclick="deleteEmp(${emp.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}
loadEmployees();

// ➕ Create Employee
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const gender = document.querySelector("input[name='gender']:checked").value;
  const skills = [...document.querySelectorAll(".skills:checked")].map(
    (el) => el.value
  );

  const emp = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    gender,
    skills,
    dept: document.getElementById("dept").value,
    date: document.getElementById("date").value,
    comments: document.getElementById("comments").value,
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(emp),
  });

  form.reset();
  loadEmployees();
});

// 🗑️ Delete
async function deleteEmp(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadEmployees();
}

// ✏️ Edit
async function editEmp(id) {
  const res = await fetch(`${API}/${id}`);
  const data = await res.json();

  document.getElementById("name").value = data.name;
  document.getElementById("email").value = data.email;
  document.getElementById("phone").value = data.phone;
  document.querySelector(
    `input[name="gender"][value="${data.gender}"]`
  ).checked = true;
  document.querySelectorAll(".skills").forEach((el) => {
    el.checked = data.skills.includes(el.value);
  });
  document.getElementById("dept").value = data.dept;
  document.getElementById("date").value = data.date;
  document.getElementById("comments").value = data.comments;

  form.removeEventListener("submit", createHandler); // avoid stacking
  form.addEventListener(
    "submit",
    async function updateHandler(e) {
      e.preventDefault();

      const updatedEmp = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        gender: document.querySelector("input[name='gender']:checked").value,
        skills: [...document.querySelectorAll(".skills:checked")].map(
          (el) => el.value
        ),
        dept: document.getElementById("dept").value,
        date: document.getElementById("date").value,
        comments: document.getElementById("comments").value,
      };

      await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedEmp),
      });

      form.reset();
      loadEmployees();
      form.removeEventListener("submit", updateHandler);
      form.addEventListener("submit", createHandler); // restore original
    },
    { once: true }
  );
}

function createHandler(e) {
  e.preventDefault();
  // handled in original form submit listener
}
