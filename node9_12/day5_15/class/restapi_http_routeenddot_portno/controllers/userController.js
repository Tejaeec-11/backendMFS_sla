let arr = []
export const resgiterProcess = (req,res)=>{// console.log(req.body); 
const {name,age,email,mobile} = req.body
let obj = {name,age,email,mobile}
 arr.push(obj)//console.log(arr);console.log(res);
res.status(201).json({msg:"Successfully added in the array",myarr:arr})    
 }

export const getDatas = (req,res)=>{
res.status(200).json({datas:arr})
}

// Line-by-line explanation

// 1. Create an empty array
// let arr = []
// Creates an empty array to store registered users.

// Initially:
// arr = []
// 2. Registration function
// export const resgiterProcess = (req, res) => {
// - req = Request from Thunder Client.
// - res = Response sent back to Thunder Client.
// 3. Destructuring
// const { name, age, email, mobile } = req.body
// Suppose Thunder Client sends:
// {
//     "name": "Teja",
//     "age": 20,
//     "email": "react@gmail.com",
//     "mobile": "876756453"
// }
// Then JavaScript extracts those four properties from req.body.

// 4. Create an object
// let obj = { name, age, email, mobile }
// Creates one user object:
// {
//     name: "Teja",
//     age: 20,
//     email: "react@gmail.com",
//     mobile: "876756453"
// }
// 5. Push into array
// arr.push(obj)
// Adds the newly created user object to the array.

// For example:
// arr = [
//     {
//         name: "Teja",
//         age: 20,
//         email: "react@gmail.com",
//         mobile: "876756453"
//     }
// ]
// 6. Send response
// res.status(201).json({
//     msg: "Successfully added in the array",
//     myarr: arr
// })
// - 201 = Created successfully.
// - .json() = Sends JSON response.
// - msg = Success message.
// - myarr = Current array containing users.
// 7. Get data function
// export const getDatas = (req, res) => {
//     res.status(200).json({
//         datas: arr
//     })
// }
// - 200 = Request successful.
// - datas: arr = Sends all stored users.
// Notice the difference:
// Method	Purpose
// POST	Add user to array
// GET	Retrieve users from array
// 5. How to run in Thunder Client
// First, start your server in VS Code terminal:
// npm run dev
// Expected terminal output:
// server running http://localhost:3000
// Now open Thunder Client.
// Test 1: Register user (POST)
// POST
// Register API
// http://localhost:3000/api/users/register

// Thunder Client settings
// - Method: POST
// - Body → JSON
// - Enter this data:
// {
//   "name": "Teja",
//   "age": 20,
//   "email": "react@gmail.com",
//   "mobile": "876756453"
// }
// EXPECTED RESPONSE
// {
//   "msg": "Successfully added in the array",
//   "myarr": [
//     {
//       "name": "Teja",
//       "age": 20,
//       "email": "react@gmail.com",
//       "mobile": "876756453"
//     }
//   ]
// }
// Status: 201 Created
// Click Send.
// Test 2: Register another user
// Use the same POST URL.

// Change the JSON body:
// {
//   "name": "Arun",
//   "age": 22,
//   "email": "arun@gmail.com",
//   "mobile": "9876543210"
// }
// Click Send again.

// Now your array contains two users:
// {
//   "msg": "Successfully added in the array",
//   "myarr": [
//     {
//       "name": "Teja",
//       "age": 20,
//       "email": "react@gmail.com",
//       "mobile": "876756453"
//     },
//     {
//       "name": "Arun",
//       "age": 22,
//       "email": "arun@gmail.com",
//       "mobile": "9876543210"
//     }
//   ]
// }
// Test 3: Get all users (GET)
// GET
// Get Data API
// http://localhost:3000/api/users/getdata
// - Method: GET
// - Body: No need to enter anything.
// - Click Send.
// EXPECTED RESPONSE
// {
//   "datas": [
//     {
//       "name": "Teja",
//       "age": 20,
//       "email": "react@gmail.com",
//       "mobile": "876756453"
//     },
//     {
//       "name": "Arun",
//       "age": 22,
//       "email": "arun@gmail.com",
//       "mobile": "9876543210"
//     }
//   ]
// }
// Status: 200 OK

// Thunder Client

// Sends POST request with JSON body
// index.js

// Express server + middleware
// routes/addFile.js

// Matches the API URL
// controllers/userController.js

// Processes request and stores data in array
// JSON Response

// Sends result back to Thunder Client
// Remember these three concepts for your Node.js class:
// - index.js → Server creation.
// - routes → API path management.
// - controllers → Actual functionality.
// Once you understand this flow, creating Student APIs, Product APIs and User APIs becomes much easier.
// Do you like this personality?