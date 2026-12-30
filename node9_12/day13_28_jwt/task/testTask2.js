//Task 2 – Authentication middleware
//Generate a test token with the same mySecretKey:

import jwt from "jsonwebtoken";

const token = jwt.sign(
    { userId: "123", role: "admin" },
    "mySecretKey"
);

console.log(token);

//run-------------------
// node testTask2.js   output token experied in 1 hr

//after run---------------
// In Thunder Client:
// Setting	Value
// Method	GET
// URL	http://localhost:5000/api/task2
// Auth	Bearer Token
// Token	Paste generated token
// Expected result:
// {
//     "message": "Task 2 authentication successful",
//     "user": {
//         "userId": "123",
//         "role": "admin",
//         "iat": 1798631293
//     }
// }


// The actual iat will be a timestamp.


//output

// Because JWT authentication does not automatically store data in MongoDB.

// Your Task 2 probably:
// 1. Generates a JWT token.
// 2. Sends the token through Thunder Client.
// 3. Verifies the token using authentication middleware.
// 4. Returns the decoded user information.
// It doesn't insert a document into MongoDB.