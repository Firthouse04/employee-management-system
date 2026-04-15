const API_URL = "http://localhost:8081/employees";

let allEmployees = [];
let editId = null;


if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}


function showToast(msg) {
    let toast = document.getElementById("toast");
    toast.innerText = msg;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2000);
}


function showError(msg) {
    document.getElementById("errorMsg").innerText = msg;

    setTimeout(() => {
        document.getElementById("errorMsg").innerText = "";
    }, 2000);
}


function loadEmployees() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            allEmployees = data;
            displayEmployees(data);
        });
}


function displayEmployees(data) {
    let rows = "";

    data.forEach(emp => {
        rows += `
        <tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.role}</td>
            <td>${emp.salary}</td>
            <td>
                <button onclick="editEmployee(${emp.id}, '${emp.name}', '${emp.role}', ${emp.salary})">
                    
                </button>
                <button onclick="deleteEmployee(${emp.id})">
                    
                </button>
            </td>
        </tr>`;
    });

    document.getElementById("tableBody").innerHTML = rows;
}

document.getElementById("empForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let role = document.getElementById("role").value.trim();
    let salary = document.getElementById("salary").value;

    
    if (name === "") {
        return showError("Name required");
    }

    if (salary <= 0) {
        return showError("Salary must be > 0");
    }

    const emp = { name, role, salary };

    let method = "POST";
    let url = API_URL;

    if (editId !== null) {
        method = "PUT";
        url = `${API_URL}/${editId}`;
    }

    fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emp)
    })
    .then(() => {
        document.getElementById("empForm").reset();
        loadEmployees();

        if (editId !== null) {
            showToast("Updated ✏️");
        } else {
            showToast("Employee Added ✅");
        }

        editId = null;
    });
});


function editEmployee(id, name, role, salary) {
    document.getElementById("name").value = name;
    document.getElementById("role").value = role;
    document.getElementById("salary").value = salary;

    editId = id;
}


function deleteEmployee(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => {
            loadEmployees();
            showToast("Deleted ❌");
        });
}


function searchEmployee() {
    let val = document.getElementById("search").value.toLowerCase();

    let filtered = allEmployees.filter(emp =>
        emp.name.toLowerCase().includes(val)
    );

    displayEmployees(filtered);
}


function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}


window.onload = loadEmployees;
