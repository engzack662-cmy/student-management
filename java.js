
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// Add Student
function addStudent() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let course = document.getElementById("course").value.trim();

    if (!name || !email || !course) {
        alert("Please fill all fields!");
        return;
    }

    students.push({
        id: Date.now(),
        name: name,
        email: email,
        course: course
    });

    saveStudents();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";

    displayStudents();
}

// Save Students
function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Display Students
function displayStudents() {

    let list = document.getElementById("studentList");

    let search = document
        .getElementById("search")
        .value.toLowerCase();

    list.innerHTML = "";

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        list.textContent = "No students found.";
        return;
    }

    filtered.forEach(student => {

        let div = document.createElement("div");

        div.className =
            "border-b p-4 flex justify-between items-center gap-3";

        let info = document.createElement("div");

        let name = document.createElement("h3");
        name.className = "font-bold text-lg";
        name.textContent = student.name;

        let details = document.createElement("p");
        details.className = "text-gray-500 text-sm";
        details.textContent =
            student.email + " | " + student.course;

        info.appendChild(name);
        info.appendChild(details);

        let button = document.createElement("button");
        button.textContent = "Delete";
        button.className =
            "bg-red-500 text-white px-3 py-2 rounded";

        button.onclick = () => deleteStudent(student.id);

        div.appendChild(info);
        div.appendChild(button);

        list.appendChild(div);

    });
}

// Delete Student
function deleteStudent(id) {

    students = students.filter(
        student => student.id !== id
    );

    saveStudents();
    displayStudents();
}

// Run
displayStudents();
