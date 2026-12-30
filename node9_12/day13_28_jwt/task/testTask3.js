//Task 3 – Generate token
//Create a temporary test file named testTask3.js:

import dotenv from "dotenv";
import generateToken from "./utils/generateToken.js";

dotenv.config();

const token = generateToken({
    userId: "123",
    role: "admin"
});

console.log(token);


//node testTask3.js
//It generates a token with a 2-day expiry

//node testTask3.js
//  run command 
//You will get a JWT token with a 2-day expiry.