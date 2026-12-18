// ==========================================
// STUDENT MANAGEMENT SYSTEM
// FRONTEND + JAVA SPRING BOOT + MYSQL
// ==========================================

const API_URL = "http://localhost:8080/api/students";

const defaultStudents = [
    { rollNo: "101", name: "Arun Kumar", email: "arun@gmail.com", department: "CSE", year: "3rd Year", status: "Active" },
    { rollNo: "102", name: "Priya Sharma", email: "priya@gmail.com", department: "IT", year: "2nd Year", status: "Active" },
    { rollNo: "103", name: "Rahul Raj", email: "rahul@gmail.com", department: "ECE", year: "4th Year", status: "Inactive" },
    { rollNo: "104", name: "Sneha Devi", email: "sneha@gmail.com", department: "CSE", year: "1st Year", status: "Active" },
    { rollNo: "105", name: "Vijay Kumar", email: "vijay@gmail.com", department: "MECH", year: "3rd Year", status: "Active" },
    { rollNo: "106", name: "Divya S", email: "divya@gmail.com", department: "EEE", year: "2nd Year", status: "Inactive" }
];

let students = [];


// ==========================================
// API REQUEST
// ==========================================

async function apiRequest(url, method = "GET", data = null) {

    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);
    const responseText = await response.text();

    if (!response.ok) {
        throw new Error(
            responseText || `Request failed: ${response.status}`
        );
    }

    if (!responseText) {
        return null;
    }

    try {
        return JSON.parse(responseText);
    } catch {
        return responseText;
    }
}


// ==========================================
// LOAD STUDENTS
// ==========================================

async function loadStudents() {

    try {

        const databaseStudents = await apiRequest(API_URL);

        if (!Array.isArray(databaseStudents)) {
            throw new Error("Invalid student data received from server.");
        }

        students = databaseStudents;

        // FIRST TIME SAMPLE DATA MIGRATION

        if (students.length === 0) {

            const oldData = JSON.parse(
                localStorage.getItem("studentHubData") || "null"
            );

            const initialData =
                Array.isArray(oldData) && oldData.length > 0
                    ? oldData
                    : defaultStudents;

            for (const student of initialData) {

                const { id, ...studentData } = student;

                await apiRequest(API_URL, "POST", studentData);

            }

            students = await apiRequest(API_URL);

        }

        updateDashboard();
        displayStudents();
        displayDepartments();

    } catch (error) {

        console.error("Database Error:", error);

        alert("Unable to load students: " + error.message);

    }

}


// ==========================================
// DEPARTMENTS
// ==========================================

const departments = [
    { code: "CSE", name: "Computer Science", icon: "fa-laptop-code" },
    { code: "IT", name: "Information Technology", icon: "fa-computer" },
    { code: "ECE", name: "Electronics", icon: "fa-microchip" },
    { code: "EEE", name: "Electrical", icon: "fa-bolt" },
    { code: "MECH", name: "Mechanical", icon: "fa-gears" },
    { code: "CIVIL", name: "Civil", icon: "fa-building" }
];


// ==========================================
// ELEMENTS
// ==========================================

const studentForm = document.getElementById("studentForm");

const rollNo = document.getElementById("rollNo");
const studentName = document.getElementById("studentName");
const email = document.getElementById("email");
const department = document.getElementById("department");
const year = document.getElementById("year");
const status = document.getElementById("status");
const editId = document.getElementById("editId");


// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active-page");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }

    document.querySelectorAll(".nav-link[data-page]").forEach(link => {
        link.classList.remove("active");
    });

    const activeLink = document.querySelector(
        `.nav-link[data-page="${pageId}"]`
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }

    document.getElementById("sidebar").classList.remove("show-sidebar");

    if (pageId === "dashboard") updateDashboard();
    if (pageId === "students") displayStudents();
    if (pageId === "departments") displayDepartments();

}


// ==========================================
// SIDEBAR
// ==========================================

document.querySelectorAll(".nav-link[data-page]").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const page = this.getAttribute("data-page");

        if (page === "addStudent") resetForm();

        showPage(page);

    });

});


// ==========================================
// QUICK ACTIONS
// ==========================================

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", function() {

        const page = this.getAttribute("data-go");

        if (page === "addStudent") resetForm();

        showPage(page);

    });

});


// ==========================================
// MOBILE MENU
// ==========================================

document.getElementById("menuToggle").addEventListener("click", function() {

    document.getElementById("sidebar").classList.toggle("show-sidebar");

});


// ==========================================
// ADD / UPDATE STUDENT
// WITH FORM VALIDATION
// ==========================================

studentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const student = {

        rollNo: rollNo.value.trim(),

        name: studentName.value.trim(),

        email: email.value.trim(),

        department: department.value,

        year: year.value,

        status: status.value

    };


    // EMPTY FIELD VALIDATION

    if (!student.rollNo) {
        alert("Please enter Roll Number!");
        rollNo.focus();
        return;
    }

    if (!student.name) {
        alert("Please enter Student Name!");
        studentName.focus();
        return;
    }

    if (!student.email) {
        alert("Please enter Email Address!");
        email.focus();
        return;
    }

    if (!student.department) {
        alert("Please select Department!");
        department.focus();
        return;
    }

    if (!student.year) {
        alert("Please select Year!");
        year.focus();
        return;
    }

    if (!student.status) {
        alert("Please select Status!");
        status.focus();
        return;
    }


    // EMAIL FORMAT VALIDATION

    const emailPattern =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(student.email)) {
        alert("Please enter a valid Email Address!");
        email.focus();
        return;
    }


    // DUPLICATE ROLL NUMBER VALIDATION

    const duplicate = students.some(s =>

        String(s.rollNo).toLowerCase() ===
        student.rollNo.toLowerCase() &&

        String(s.id) !== String(editId.value)

    );

    if (duplicate) {
        alert("This Roll Number already exists!");
        rollNo.focus();
        return;
    }


    // SAVE TO DATABASE

    try {

        if (editId.value) {

            await apiRequest(
                `${API_URL}/${editId.value}`,
                "PUT",
                student
            );

            alert("Student updated successfully!");

        } else {

            await apiRequest(
                API_URL,
                "POST",
                student
            );

            alert("Student added successfully!");

        }

        resetForm();

        await loadStudents();

        showPage("students");

    } catch (error) {

        console.error("Save Error:", error);

        alert("Unable to save student: " + error.message);

    }

});


// ==========================================
// RESET FORM
// ==========================================

function resetForm() {

    studentForm.reset();

    editId.value = "";

    document.getElementById("formTitle").textContent = "Add Student";

}


// ==========================================
// CANCEL BUTTON
// ==========================================

document.getElementById("cancelBtn").addEventListener("click", function() {

    resetForm();

    showPage("students");

});


// ==========================================
// DISPLAY STUDENTS
// ==========================================

function displayStudents(searchText = "") {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    const search = searchText.toLowerCase();

    const filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(search) ||
            student.rollNo.toLowerCase().includes(search) ||
            student.email.toLowerCase().includes(search) ||
            student.department.toLowerCase().includes(search)
        );

    });

    filteredStudents.forEach(student => {

        const row = document.createElement("tr");

        const statusClass = student.status === "Active"
            ? "active"
            : "inactive";

        row.innerHTML = `

            <td>${student.rollNo}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.department}</td>
            <td>${student.year}</td>

            <td>
                <span class="status ${statusClass}">
                    ${student.status}
                </span>
            </td>

            <td>
                <button class="action-btn edit-btn"
                    onclick="editStudent(${student.id})"
                    title="Edit">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="action-btn delete-btn"
                    onclick="deleteStudent(${student.id})"
                    title="Delete">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>

        `;

        table.appendChild(row);

    });

    document.getElementById("emptyMessage").hidden =
        filteredStudents.length !== 0;

}


// ==========================================
// EDIT STUDENT
// ==========================================

function editStudent(id) {

    const student = students.find(
        s => String(s.id) === String(id)
    );

    if (!student) return;

    editId.value = student.id;

    rollNo.value = student.rollNo;
    studentName.value = student.name;
    email.value = student.email;
    department.value = student.department;
    year.value = student.year;
    status.value = student.status;

    document.getElementById("formTitle").textContent = "Edit Student";

    showPage("addStudent");

}


// ==========================================
// DELETE STUDENT
// ==========================================

async function deleteStudent(id) {

    const student = students.find(
        s => String(s.id) === String(id)
    );

    if (!student) {
        alert("Student not found. Please refresh the page.");
        await loadStudents();
        return;
    }

    const confirmDelete = confirm(
        `Are you sure you want to delete ${student.name}?`
    );

    if (!confirmDelete) return;

    try {

        await apiRequest(`${API_URL}/${id}`, "DELETE");

        students = students.filter(
            s => String(s.id) !== String(id)
        );

        updateDashboard();
        displayStudents();
        displayDepartments();

        alert(`${student.name} deleted successfully!`);

        // REFRESH DATA FROM DATABASE

        try {

            const freshStudents = await apiRequest(API_URL);

            if (Array.isArray(freshStudents)) {
                students = freshStudents;
                updateDashboard();
                displayStudents();
                displayDepartments();
            }

        } catch (refreshError) {

            console.error("Refresh Error:", refreshError);

        }

    } catch (error) {

        console.error("Delete Error:", error);

        alert("Unable to delete student: " + error.message);

    }

}


// ==========================================
// DASHBOARD
// ==========================================

function updateDashboard() {

    const total = students.length;

    const active = students.filter(
        s => s.status === "Active"
    ).length;

    const inactive = students.filter(
        s => s.status === "Inactive"
    ).length;

    document.getElementById("totalStudents").textContent = total;

    document.getElementById("activeStudents").textContent = active;

    document.getElementById("inactiveStudents").textContent = inactive;

    document.getElementById("totalDepartments").textContent =
        departments.length;

    displayRecentStudents();

    displayDepartmentChart();

}


// ==========================================
// RECENT STUDENTS
// ==========================================

function displayRecentStudents() {

    const table = document.getElementById("recentStudents");

    table.innerHTML = "";

    const recent = [...students].reverse().slice(0, 5);

    recent.forEach(student => {

        const statusClass = student.status === "Active"
            ? "active"
            : "inactive";

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${student.rollNo}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.department}</td>

            <td>
                <span class="status ${statusClass}">
                    ${student.status}
                </span>
            </td>

        `;

        table.appendChild(row);

    });

}


// ==========================================
// DEPARTMENT CHART
// ==========================================

function displayDepartmentChart() {

    const chart = document.getElementById("departmentChart");

    chart.innerHTML = "";

    const counts = departments.map(dept => ({

        name: dept.code,

        count: students.filter(
            student => student.department === dept.code
        ).length

    }));

    const maxCount = Math.max(
        1,
        ...counts.map(item => item.count)
    );

    counts.forEach(item => {

        const percentage = (item.count / maxCount) * 100;

        const row = document.createElement("div");

        row.className = "chart-row";

        row.innerHTML = `

            <span>${item.name}</span>

            <div class="chart-track">
                <div class="chart-fill"
                    style="width:${percentage}%">
                </div>
            </div>

            <span class="chart-count">${item.count}</span>

        `;

        chart.appendChild(row);

    });

}


// ==========================================
// DEPARTMENT CARDS
// ==========================================

function displayDepartments() {

    const container = document.getElementById("departmentCards");

    container.innerHTML = "";

    departments.forEach(dept => {

        const count = students.filter(
            student => student.department === dept.code
        ).length;

        const card = document.createElement("div");

        card.className = "department-card";

        card.innerHTML = `

            <div class="department-icon">
                <i class="fa-solid ${dept.icon}"></i>
            </div>

            <h3>${dept.name}</h3>
            <p>${dept.code}</p>
            <p>${count} Students</p>

        `;

        container.appendChild(card);

    });

}


// ==========================================
// SEARCH
// ==========================================

document.getElementById("studentSearch").addEventListener(
    "input",
    function() {
        displayStudents(this.value);
    }
);


document.getElementById("globalSearch").addEventListener(
    "input",
    function() {

        showPage("students");

        document.getElementById("studentSearch").value = this.value;

        displayStudents(this.value);

    }
);


// ==========================================
// SETTINGS
// ==========================================

const darkMode = document.getElementById("darkMode");

const notifications = document.getElementById("notifications");

const autoSave = document.getElementById("autoSave");

darkMode.checked = localStorage.getItem("darkMode") === "true";

notifications.checked =
    localStorage.getItem("notifications") !== "false";

autoSave.checked =
    localStorage.getItem("autoSave") !== "false";

document.body.classList.toggle("dark-mode", darkMode.checked);


// DARK MODE

darkMode.addEventListener("change", function() {

    document.body.classList.toggle("dark-mode", this.checked);

    localStorage.setItem("darkMode", this.checked);

});


// NOTIFICATIONS

notifications.addEventListener("change", function() {

    localStorage.setItem("notifications", this.checked);

    alert(
        this.checked
            ? "Notifications Enabled!"
            : "Notifications Disabled!"
    );

});


// AUTO SAVE

autoSave.addEventListener("change", function() {

    localStorage.setItem("autoSave", this.checked);

    alert(
        this.checked
            ? "Auto Save Enabled!"
            : "Auto Save Disabled!"
    );

});


// ==========================================
// LOGOUT
// ==========================================

document.getElementById("logoutBtn").addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            alert("You have logged out successfully!");

            location.reload();

        }

    }
);


// ==========================================
// NOTIFICATION BUTTON
// ==========================================

document.getElementById("notificationBtn").addEventListener(
    "click",
    function() {

        if (notifications.checked) {

            alert("Welcome to Student Management System! You are all caught up.");

        } else {

            alert("Notifications are currently disabled.");

        }

    }
);


// ==========================================
// CURRENT DATE
// ==========================================

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });


// ==========================================
// INITIAL LOAD
// ==========================================

showPage("dashboard");

loadStudents();