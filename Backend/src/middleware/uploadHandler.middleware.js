const multer = require("multer");

// resumes get parsed straight from memory (no need to write to disk), capped at 3MB
const uploadHandler = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 3 * 1024 * 1024
    }
});

module.exports = uploadHandler;
