//OS = Operating System .env
//Used to get computer and operating system information.

import os from "node:os";

function osDetails() {

    return {
        message: "Operating System Details",
        platform: os.platform(),
        architecture: os.arch(),
        hostname: os.hostname(),
        totalMemory: os.totalmem(),
        freeMemory: os.freemem(),
        cpu: os.cpus().length,
        user: os.userInfo().username
    };
}

export default osDetails;