// Objective: Display operating system and hardware information.


import os from "node:os";

// Platform
console.log("Platform:", os.platform());

// Machine Name
console.log("Machine Name:", os.hostname());

// Home Directory
console.log("Home Directory:", os.homedir());

// Total RAM in GiB
const totalRAM = os.totalmem() / (1024 ** 3);

// Free RAM in GiB
const freeRAM = os.freemem() / (1024 ** 3);

console.log("Total RAM:", totalRAM.toFixed(2), "GiB");

console.log("Free RAM:", freeRAM.toFixed(2), "GiB");

// Concepts:
// Method	Purpose
// os.platform()	Operating system platform
// os.hostname()	Machine name
// os.homedir()	User home directory
// os.totalmem()	Total RAM in bytes
// os.freemem()	Free RAM in bytes
// toFixed(2)	Rounds to two decimal places


// Important difference to remember for interviews:
// - path → Works with file and folder paths.
// - fs → Works with files (create, read, update, delete).
// - os → Gives information about your computer.
// These three are built-in Node.js modules. You don't need to install them using npm.