import { getAllPrepReports, createPrepReport, getPrepReportById, generateTailoredResumePdf } from "../services/prepReport.api"
import { useContext, useEffect } from "react"
import { PrepContext } from "../prepReport.context"
import { useParams } from "react-router"

// central hook for everything related to a prep report: generating a new one,
// loading a single report, loading the full history list, and downloading the PDF
export const usePrepReport = () => {

    const context = useContext(PrepContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("usePrepReport must be used within an PrepProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports, error, setError } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        setError(null)
        try {
            const response = await createPrepReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)

            return response.interviewReport
        } catch (error) {
            console.log(error)
            setError(getErrorMessage(error, "We couldn't generate your report. Please try again."))
        } finally {
            setLoading(false)
        }
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        setError(null)

        try {
            const response = await getPrepReportById(interviewId)
            setReport(response.interviewReport)

            return response.interviewReport
        } catch (error) {
            console.log(error)
            setReport(null)
            setError(getErrorMessage(error, "We couldn't load this report."))
        } finally {
            setLoading(false)
        }
    }

    const getReports = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await getAllPrepReports()
            setReports(response.interviewReports)
            return response.interviewReports
        } catch (error) {
            console.log(error)
            setError(getErrorMessage(error, "We couldn't load your history."))
        } finally {
            setLoading(false)
        }
    }

    // triggers the PDF download by turning the returned blob into a temporary <a> click
    const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        setError(null)
        let response = null
        try {
            response = await generateTailoredResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
        catch (error) {
            console.log(error)
            setError(getErrorMessage(error, "We couldn't generate the PDF."))
        } finally {
            setLoading(false)
        }
    }

    // decides what to fetch on mount: a single report if we're on a report page, else the whole list
    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [interviewId])

    return { loading, report, reports, error, generateReport, getReportById, getReports, getResumePdf }
}

// turns raw axios/network errors into something readable in the UI
function getErrorMessage(error, fallback) {
    if (error?.response?.status === 404) {
        return "This report doesn't exist or may have been removed."
    }
    if (error?.response?.status === 401) {
        return "Your session has expired. Please log in again."
    }
    if (error?.response?.data?.message) {
        return error.response.data.message
    }
    if (error?.message === "Network Error") {
        return "Can't reach the server. Check your connection and try again."
    }
    return fallback
}
