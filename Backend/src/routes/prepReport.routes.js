const express = require("express");
const prepReportRouter = express.Router();

const { verifyToken } = require("../middleware/verifyToken.middleware");
const uploadHandler = require("../middleware/uploadHandler.middleware");
const prepReportController = require("../controllers/prepReport.controller");

prepReportRouter.post("/", verifyToken, uploadHandler.single("resume"), prepReportController.generatePrepReportController);

prepReportRouter.get("/", verifyToken, prepReportController.getAllPrepReportsController);

prepReportRouter.get("/report/:interviewId", verifyToken, prepReportController.getPrepReportByIdController);

prepReportRouter.post("/resume/pdf/:interviewReportId", verifyToken, prepReportController.generateTailoredResumePdfController);

module.exports = prepReportRouter;
