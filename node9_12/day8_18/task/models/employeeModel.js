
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


// Requirement: Create an employee schema containing name, department, salary, skills and employment status.
// Explanation
// Code	Explanation
// name	Employee name.
// department	Department name, such as HR or IT.
// salary	Employee salary.
// skills: [String]	Stores multiple employee skills.
// employmentStatus	Stores employment status.
// enum	Allows only the specified values.
// "default: ""Active"""	Automatically sets Active if no status is provided.
// Why use enum?

// For example:
// enum: ["Active", "Inactive"]


// Allowed:
// - Active
// - Inactive
// Other values will fail schema validation.