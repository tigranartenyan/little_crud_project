const express = require("express");
const fs = require("fs");

const auth = require("../middlewares/auth");

const router = express.Router();

const FILE = "students.json";

router.use(auth);

function readStudents() {
    return JSON.parse(fs.readFileSync(FILE));
}

function writeStudents(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

router.get("/", (req, res) => {

    const students = readStudents();

    res.json(students);

});

router.get("/:id", (req, res) => {

    const students = readStudents();

    const student = students.find(
        s => s.id == req.params.id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);

});

router.post("/", (req, res) => {

    const students = readStudents();

    students.push(req.body);

    writeStudents(students);

    res.status(201).json(req.body);

});

router.put("/:id", (req, res) => {

    const students = readStudents();

    const index = students.findIndex(
        s => s.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students[index] = req.body;

    writeStudents(students);

    res.json(req.body);

});

router.delete("/:id", (req, res) => {

    const students = readStudents();

    const filtered = students.filter(
        s => s.id != req.params.id
    );

    if (filtered.length === students.length) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    writeStudents(filtered);

    res.json({
        message: "Student deleted"
    });

});

module.exports = router;