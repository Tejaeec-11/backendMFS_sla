//Objective: Perform CRUD operations on a text file

import fs from "node:fs";

// CREATE
fs.writeFileSync("student.txt", "Name: Arun");

console.log("File Created");

// READ
let data = fs.readFileSync("student.txt", "utf-8");

console.log("Original Content:");
console.log(data);

// UPDATE (Append)
fs.appendFileSync("student.txt", "\nCourse: MERN");

console.log("Content Updated");

// READ UPDATED CONTENT
let updatedData = fs.readFileSync("student.txt", "utf-8");

console.log("Updated Content:");
console.log(updatedData);

// DELETE
fs.unlinkSync("student.txt");

console.log("File Deleted");


// Concepts:
// Method	Purpose
// fs.writeFileSync()	Creates or overwrites a file
// fs.readFileSync()	Reads file content
// fs.appendFileSync()	Adds new content
// fs.unlinkSync()	Deletes a file