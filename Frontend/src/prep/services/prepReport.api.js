import axios from "axios";

// axios instance pointed at the backend - credentials:true so the auth cookie
// gets sent along with every request automatically
const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
});

// uploads the resume file + text fields, backend runs it through Gemini and
// returns the full generated report
export const createPrepReport = async ({ jobDescription, selfDescription, resumeFile }) => {
    const formData = new FormData();
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    formData.append("resume", resumeFile);

    const response = await api.post("/api/interview/", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });

    return response.data;
};

export const getPrepReportById = async (interviewId) => {
    const response = await api.get(`/api/interview/report/${interviewId}`);
    return response.data;
};

export const getAllPrepReports = async () => {
    const response = await api.get("/api/interview/");
    return response.data;
};

// backend streams back a PDF blob here, which the caller turns into a download
export const generateTailoredResumePdf = async ({ interviewReportId }) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, null, {
        responseType: "blob"
    });

    return response.data;
};
