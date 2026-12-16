
import express from 'express'

const router = express.Router()

let students = [
    {
        id: 1,name: "Arun",age: 21,course: "MERN"
    },
    {
        id: 2,name: "Priya",age: 22,course: "Java"
    },
    {
        id: 3,name: "Karthik",age: 20,course: "Python"
    }
]

// GET - Get all students o/p= student data
router.get("/", (req, res) => {
    res.json(students)
})

// POST - Add a new student o/p  add in post method paste link in body send new student deltails then run post body add this { "name": "Divya", "age": 21, "course": "React"}
router.post("/", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    }

    students.push(newStudent)

    res.json({
        message: "Student added successfully",
        student: newStudent
    })
})

// GET - Get student by ID o/p get particular data by students/1 by id ,1,2,3,
router.get("/:id", (req, res) => {
    const id = Number(req.params.id)

    const student = students.find((s) => s.id === id)

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    res.json(student)
})

// DELETE - Delete student by ID o/p delete study by id students/1 
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id)

    const student = students.find((s) => s.id === id)

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    students = students.filter((s) => s.id !== id)

    res.json({
        message: "Student deleted successfully"
    })
})

export default router
