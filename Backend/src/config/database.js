const mongoose = require("mongoose");

// connects to MongoDB using the URI from .env - called once when the server starts
async function connectDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connected to database successfully");
    } catch (error) {
        console.error(error);
    }
}

module.exports = connectDatabase;
