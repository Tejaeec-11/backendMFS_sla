//PATH = Path Module .env
//Used to work with file and folder paths.

import path from "node:path";

function pathDetails() {

    const fileName = "index.js";

    return {
        message: "Path Details",
        fileName: path.basename(fileName),
        extension: path.extname(fileName),
        directory: path.dirname(fileName),
        joinedPath: path.join("backend", "class", fileName),
        absolutePath: path.resolve(fileName)
    };
}

export default pathDetails;