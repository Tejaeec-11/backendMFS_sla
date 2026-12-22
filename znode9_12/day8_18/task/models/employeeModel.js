
import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    department: String,
    salary: Number,
    skills: [String],
    employmentStatus: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    }
}, { timestamps: true });

const employeeModel = mongoose.model("employees", employeeSchema);

export default employeeModel;
