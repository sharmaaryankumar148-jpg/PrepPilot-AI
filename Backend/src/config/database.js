const mongoose = require("mongoose");
const dns = require("dns");

// some home routers/ISPs refuse the SRV lookup that mongodb+srv:// needs (ECONNREFUSED querySrv),
// so resolve through public DNS instead
dns.setServers(["8.8.8.8", "1.1.1.1"]);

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
