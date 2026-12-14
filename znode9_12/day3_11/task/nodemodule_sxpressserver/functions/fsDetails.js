//FS = File System .env
//Used to create, read, update and delete files.

import fs from "node:fs";
import path from "node:path";

function fsDetails() {

    const filePath = path.join(process.cwd(), "sample.txt");

    fs.writeFileSync(filePath, "Welcome to Node.js");

    const data = fs.readFileSync(filePath, "utf8");

    return {
        message: "File System Details",
        fileContent: data,
        fileExists: fs.existsSync(filePath)
    };
}

export default fsDetails;
