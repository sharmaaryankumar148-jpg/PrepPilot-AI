const prepReportModel = require("../models/prepReport.model");
const pdfParse = require("pdf-parse");
const { generatePrepReport, generateTailoredResumePdf } = require("../services/gemini.service");

// core flow: pull text out of the uploaded resume PDF, send it + the job/self
// description to Gemini, and save everything as one report document
async function generatePrepReportController(req, res) {

    if (!req.file) {
        return res.status(400).json({ message: "Please upload your resume as a PDF." });
    }
    if (!req.body.jobDescription) {
        return res.status(400).json({ message: "Job description is required." });
    }

    // pdf-parse v2 takes an options object ({ data }) and should be destroyed afterwards
    const parser = new pdfParse.PDFParse({ data: new Uint8Array(req.file.buffer) });
    let resumeContent;
    try {
        resumeContent = await parser.getText();
    } finally {
        await parser.destroy();
    }
    const { selfDescription, jobDescription } = req.body;

    const aiGeneratedReport = await generatePrepReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    });

    const prepReport = await prepReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...aiGeneratedReport
    });

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport: prepReport
    });
}

// fetch a single report, scoped to the logged-in user so people can't peek at others' reports
async function getPrepReportByIdController(req, res) {

    const { interviewId } = req.params;

    const prepReport = await prepReportModel.findOne({ _id: interviewId, user: req.user.id });

    if (!prepReport) {
        return res.status(404).json({
            message: "Interview report not found."
        });
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport: prepReport
    });
}

// lightweight list for the history page - trims out the heavy AI fields we don't need there
async function getAllPrepReportsController(req, res) {
    const prepReports = await prepReportModel
        .find({ user: req.user.id })
        .sort({ createdAt: -1 })
        .select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGap -preperationPlan");

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports: prepReports
    });
}

// re-generates a tailored resume as an actual downloadable PDF, based on a saved report
async function generateTailoredResumePdfController(req, res) {
    const { interviewReportId } = req.params;

    // scoped to the logged-in user, otherwise anyone could download someone else's resume
    const prepReport = await prepReportModel.findOne({ _id: interviewReportId, user: req.user.id });

    if (!prepReport) {
        return res.status(404).json({
            message: "Interview report not found."
        });
    }

    const { resume, jobDescription, selfDescription } = prepReport;

    const pdfBuffer = await generateTailoredResumePdf({ resume, jobDescription, selfDescription });

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    });

    res.send(pdfBuffer);
}

module.exports = {
    generatePrepReportController,
    getPrepReportByIdController,
    getAllPrepReportsController,
    generateTailoredResumePdfController
};
