// sets up the express app: middleware + route mounting
// (the actual server.listen happens in index.js so this file stays easy to test)
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const accountRoutes = require("./routes/account.routes");
const prepReportRoutes = require("./routes/prepReport.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use("/api/auth", accountRoutes);
app.use("/api/interview", prepReportRoutes);

module.exports = app;
