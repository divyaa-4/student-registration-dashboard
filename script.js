const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const countDisplay = document.getElementById("studentCount");
const searchInput = document.getElementById("search");
const emptyMessage = document.getElementById("emptyMessage");
const successMessage = document.getElementById("successMessage");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

/* ================= SAVE TO LOCAL STORAGE ================= */
function saveToLocal() {
    localStorage.setItem("students", JSON.stringify(students));
}

/* ================= RENDER TABLE ================= */
function renderTable(data = students) {
    table.innerHTML = "";

    if (data.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    data.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.gender}</td>
            <td>${student.course}</td>
            <td>${student.dob}</td>
            <td>
                <button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
                <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;
    });

    countDisplay.textContent = students.length;
}

/* ================= VALIDATION ================= */
function validate() {
    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const gender = document.querySelector("input[name='gender']:checked");
    const course = document.getElementById("course");
    const dob = document.getElementById("dob");

    document.querySelectorAll(".error").forEach(e => e.textContent = "");

    if (!name.value.trim()) {
        document.getElementById("nameError").textContent = "Name required";
        valid = false;
    }

    if (!email.value.match(/^\S+@\S+\.\S+$/)) {
        document.getElementById("emailError").textContent = "Invalid email";
        valid = false;
    }

    if (!phone.value.match(/^\d{10}$/)) {
        document.getElementById("phoneError").textContent = "Phone must be 10 digits";
        valid = false;
    }

    if (!gender) {
        document.getElementById("genderError").textContent = "Select gender";
        valid = false;
    }

    if (!course.value) {
        document.getElementById("courseError").textContent = "Select course";
        valid = false;
    }

    if (!dob.value) {
        document.getElementById("dobError").textContent = "Select DOB";
        valid = false;
    }

    return valid;
}

/* ================= FORM SUBMIT ================= */
form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (!validate()) return;

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        gender: document.querySelector("input[name='gender']:checked").value,
        course: document.getElementById("course").value,
        dob: document.getElementById("dob").value
    };

    if (editIndex === null) {
        students.push(student);
        showSuccess("Student Registered Successfully!");
    } else {
        students[editIndex] = student;
        editIndex = null;
        form.querySelector("button").textContent = "Register";
        showSuccess("Student Updated Successfully!");
    }

    saveToLocal();
    renderTable();
    form.reset();
});

/* ================= DELETE ================= */
function deleteStudent(index) {
    if (confirm("Are you sure you want to delete?")) {
        students.splice(index, 1);
        saveToLocal();
        renderTable();
        showSuccess("Student Deleted Successfully!");
    }
}

/* ================= EDIT ================= */
function editStudent(index) {
    const s = students[index];

    document.getElementById("name").value = s.name;
    document.getElementById("email").value = s.email;
    document.getElementById("phone").value = s.phone;
    document.querySelector(`input[value="${s.gender}"]`).checked = true;
    document.getElementById("course").value = s.course;
    document.getElementById("dob").value = s.dob;

    editIndex = index;

    form.querySelector("button").textContent = "Update Student";
}

/* ================= SEARCH ================= */
searchInput.addEventListener("keyup", function() {
    const filtered = students.filter(s =>
        s.name.toLowerCase().includes(this.value.toLowerCase())
    );
    renderTable(filtered);
});

/* ================= SUCCESS MESSAGE ================= */
function showSuccess(message) {
    successMessage.textContent = message;
    successMessage.style.display = "block";

    setTimeout(() => {
        successMessage.style.display = "none";
    }, 3000);
}

/* ================= INITIAL LOAD ================= */
renderTable();