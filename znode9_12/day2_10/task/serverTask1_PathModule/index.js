
import path from "node:path";

//Join paths
const fullPath = path.join("documents", "reports", "students.csv");

// Get parent folder
 const parentPath = path.dirname(fullPath);

// Get filename
const fileName = path.basename(fullPath);

// Get extension
const extension = path.extname(fullPath);

console.log("Full Path:", fullPath);
console.log("Parent Folder:", parentPath);
console.log("File Name:", fileName);
console.log("Extension:", extension);


// Concepts:
// Method	Purpose
// path.join()	Joins multiple paths
// path.dirname()	Gets parent folder
// path.basename()	Gets filename
// path.extname()	Gets file extension
