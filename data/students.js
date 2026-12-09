
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "students.json");

// Load students from JSON file
const students = JSON.parse(
    fs.readFileSync(filePath, "utf8")
);

// Save students to JSON file
const saveStudents = () => {
    fs.writeFileSync(
        filePath,
        JSON.stringify(students, null, 4)
    );
};

module.exports = students;
module.exports.saveStudents = saveStudents;
