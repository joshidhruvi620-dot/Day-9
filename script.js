
let employees = [];

const employeeForm = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");
const message = document.getElementById("message");

// Form submit event
employeeForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Read form values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let department = document.getElementById("department").value;
    let salary = Number(document.getElementById("salary").value);

    // Validation
    if (name === "") {
        showMessage("Please enter employee name!", "red");
        return;
    }

    if (email === "") {
        showMessage("Please enter email!", "red");
        return;
    }

    if (department === "") {
        showMessage("Please select department!", "red");
        return;
    }

    if (salary <= 0 || !Number.isFinite(salary)) {
        showMessage("Salary must be greater than 0!", "red");
        return;
    }

    // Create employee object
    let employee = {
        name: name,
        email: email,
        department: department,
        salary: salary
    };

    // Store object in array
    employees.push(employee);

    showMessage("Employee registered successfully!", "green");

    // Refresh employee list and statistics
    displayEmployees();
    displayStatistics();

    // Reset form
    employeeForm.reset();
});

// Show message
function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}

// Display employees
function displayEmployees() {

    employeeList.innerHTML = "";

    if (employees.length === 0) {
        employeeList.innerHTML =
            '<p class="empty-message">No employees registered yet.</p>';
        return;
    }

    employees.forEach(function(employee, index) {

        let card = document.createElement("div");
        card.className = "employee-card";

        card.innerHTML = `
            <h3>${employee.name}</h3>
            <p><strong>Email:</strong> ${employee.email}</p>
            <p><strong>Department:</strong> ${employee.department}</p>
            <p><strong>Salary:</strong> ₹${employee.salary.toLocaleString("en-IN")}</p>
            <button class="delete-btn" data-index="${index}">
                Delete
            </button>
        `;

        employeeList.appendChild(card);
    });
}

// Delete employee using click event
employeeList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        let index = Number(event.target.dataset.index);

        employees.splice(index, 1);

        displayEmployees();
        displayStatistics();

        showMessage("Employee deleted successfully!", "green");
    }
});

// Display statistics
function displayStatistics() {

    let total = employees.length;

    let totalSalary = employees.reduce(function(sum, employee) {
        return sum + employee.salary;
    }, 0);

    let average = total > 0 ? totalSalary / total : 0;

    let highest = total > 0
        ? Math.max(...employees.map(employee => employee.salary))
        : 0;

    document.getElementById("totalEmployees").textContent = total;

    document.getElementById("averageSalary").textContent =
        "₹" + Math.round(average).toLocaleString("en-IN");

    document.getElementById("highestSalary").textContent =
        "₹" + highest.toLocaleString("en-IN");
}

// Initial display
displayEmployees();
displayStatistics();
