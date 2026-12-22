
import studentModel from "../models/studentModel.js";
import productModel from "../models/productModel.js";
import employeeModel from "../models/employeeModel.js";

// Student POST
export const addStudent = async (req, res) => {
    try {
        const adding = await studentModel.create(req.body);

        res.status(201).json({
            msg: "Student Added Successfully",
            data: adding
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Internal Error" });
    }
};


// Product POST
export const addProduct = async (req, res) => {
    try {
        const adding = await productModel.create(req.body);

        res.status(201).json({
            msg: "Product Added Successfully",
            data: adding
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Internal Error" });
    }
};


// Employee POST
export const addEmployee = async (req, res) => {
    try {
        const adding = await employeeModel.create(req.body);

        res.status(201).json({
            msg: "Employee Added Successfully",
            data: adding
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Internal Error" });
    }
};
