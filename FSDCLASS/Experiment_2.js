const fs = require("fs");

const fileName = "students.json";

function readStudents() {
    if (!fs.existsSync(fileName)) {
        return [];
    }

    const data = fs.readFileSync(fileName, "utf8");

    return data ? JSON.parse(data) : [];
}

function writeStudents(students) {
    fs.writeFileSync(
        fileName,
        JSON.stringify(students, null, 2)
    );
}

// CREATE
function createStudent(student) {
    const students = readStudents();

    students.push(student);

    writeStudents(students);

    console.log("Student created.");
}

// READ
function getStudents() {
    console.log(readStudents());
}

// UPDATE
function updateStudent(id, updatedData) {
    const students = readStudents();

    const index = students.findIndex(
        student => student.id === id
    );

    if (index === -1) {
        console.log("Student not found.");
        return;
    }

    students[index] = {
        ...students[index],
        ...updatedData
    };

    writeStudents(students);

    console.log("Student updated.");
}

// DELETE
function deleteStudent(id) {
    const students = readStudents();

    const filteredStudents = students.filter(
        student => student.id !== id
    );

    if (filteredStudents.length === students.length) {
        console.log("Student not found.");
        return;
    }

    writeStudents(filteredStudents);

    console.log("Student deleted.");
}

// Testing CRUD

createStudent({
    id: 1,
    name: "Piyush",
    course: "B.Tech CSE"
});

createStudent({
    id: 2,
    name: "Rahul",
    course: "B.Tech CSE"
});

console.log("\nAfter CREATE:");
getStudents();

updateStudent(1, {
    course: "Computer Science"
});

console.log("\nAfter UPDATE:");
getStudents();

deleteStudent(2);

console.log("\nAfter DELETE:");
getStudents();