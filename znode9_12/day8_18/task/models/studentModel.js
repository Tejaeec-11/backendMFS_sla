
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
