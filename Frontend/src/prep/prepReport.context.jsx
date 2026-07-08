import { createContext, useState } from "react";

// shared state for the "prep report" feature: the current report being viewed,
// the full history list, and loading/error flags used across the prep pages
export const PrepContext = createContext();

export const PrepProvider = ({ children }) => {
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)
    const [reports, setReports] = useState([])
    const [error, setError] = useState(null)

    return (
        <PrepContext.Provider value={{ loading, setLoading, report, setReport, reports, setReports, error, setError }}>
            {children}
        </PrepContext.Provider>
    )
}