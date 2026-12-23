let arr = []

// TASK 1 - GET API

// Get all students GET – Backend to Frontend,Suppose your backend already has student details:
export const getStudents = (req, res) => {

    let students = [
        { id: 1, name: "Teja", course: "MERN Stack" },
        { id: 2, name: "Arun", course: "Java" },
        { id: 3, name: "Priya", course: "Python" }
    ]

    res.status(200).json({ students: students })//When frontend requests /students, backend sends the student details.
}
 
// Get student by ID
export const getStudentById = (req, res) => {

    const id = req.params.id

    let students = [
        { id: 1, name: "Teja", course: "MERN Stack" },
        { id: 2, name: "Arun", course: "Java" },
        { id: 3, name: "Priya", course: "Python" }
    ]

    const student = students.find((item) => item.id == id)

    if (student) {
        res.status(200).json({ student: student })
    }
    else {
        res.status(404).json({ msg: "Student not found" })
    }
}


// TASK 2 - POST API =Suppose frontend sends a new student's details:

export const addStudent = (req, res) => {
//Backend receives it using:
    const { name, age, course } = req.body//req.body receives frontend data.

    let obj = { name, age, course }

    arr.push(obj)//arr.push(obj) adds the student to the backend array.

    res.status(201).json({//res.json() sends the response back to frontend.
        msg: "Student successfully added",
        student: obj
    })
}

// Remember this flow
// GET
// Frontend <=> Request <=>Backend=>Student data response

// POST
// Frontend<=>Student details<=>Backend<=>Success response