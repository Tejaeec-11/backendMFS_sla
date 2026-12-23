//We import the three models because the controller needs them to save data into MongoDB.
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

// Common controller for all 3 tasks
// Instead of creating three separate controller files, we'll use one file.

//2. Create an async function
// - export – Makes the function available in another file.
// - async – Allows us to use await.
// - req – Contains the request data from Postman.
// - res – Sends a response to Postman.

//3. Create data
// - studentModel – Our student model.
// - .create() – Inserts a new document into MongoDB.
// - req.body – Contains the data sent from Postman.
// - await – Waits until MongoDB finishes saving the data.

//4. Send response
//- 201 – Created successfully.
//- json() – Sends a JSON response.
//- data: adding – Returns the saved document.

//5. Catch error
//If something goes wrong, it catches the error and sends a 500 response.

//Notice: Here I used req.body directly instead of extracting individual fields. This is a shorter way to insert the request data when your schema already defines the fields.