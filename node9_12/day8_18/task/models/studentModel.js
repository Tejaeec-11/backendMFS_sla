
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    age: Number,
    course: String,
    skills: [String],
    admissionDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

const studentModel = mongoose.model("students", studentSchema);

export default studentModel;

//Requirement: Create a student schema containing name, email, age, course, skills and admission date.
// Explanation
// Code	Explanation
// mongoose.Schema()	Creates a schema.
// name: String	Stores student name.
// required: true	Name must be provided.
// trim: true	Removes extra spaces at the beginning and end.
// email: String	Stores student email.
// age: Number	Stores student age.
// course: String	Stores course name.
// skills: [String]	Stores multiple skills in an array.
// type: Date	Stores admission date.
// default: Date.now	Automatically sets the current date if no date is provided.
// timestamps: true	Automatically adds createdAt and updatedAt.
// Important: [String] means an array of strings.

// Example:
// skills: ["React", "Node.js", "MongoDB"]