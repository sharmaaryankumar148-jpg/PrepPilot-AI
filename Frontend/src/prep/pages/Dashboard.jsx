import React, { useState } from "react";
import { usePrepReport } from "../hooks/usePrepReport";
import { useNavigate } from "react-router";
import Spinner from "../../utils/Spinner";
import { useSession } from "../../auth/hooks/useSession";

// main landing page after login - lets the user upload a resume, describe themselves
// and paste a job description, then kicks off report generation
export default function Dashboard() {

    const { loading, generateReport, error } = usePrepReport()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    // keep the file in state (not just in the <input>) so it survives the loading spinner remount
    const [resumeFile, setResumeFile] = useState(null)
    const { handleLogout } = useSession()
    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        if (!resumeFile) {
            alert("Please select your resume (PDF) first.")
            return
        }
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        if (data) navigate(`/interview/${data._id}`)
    }

    const Logout = async () => {
        await handleLogout()
    }

    if (loading) {
        return <Spinner />
    }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-teal-50/60 via-white to-white text-slate-900">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-slate-100 bg-white/70 backdrop-blur">
        <div className="flex items-center gap-10">
          <span className="text-2xl font-bold text-teal-700">PrepPilot</span>
          <nav className="hidden sm:flex items-center gap-8 text-[15px] text-slate-600">
            <a href="#" className="text-slate-900 font-medium border-b-2 border-teal-700 pb-1">
              Dashboard
            </a>
            <a href="/history" className="hover:text-slate-900">History</a>
            <a href="#" className="hover:text-slate-900">Pricing</a>
          </nav>
        </div>
        <button 
         onClick={Logout}
        className="bg-red-500 hover:bg-red-800 text-white text-[15px] font-medium px-5 py-2.5 rounded-full transition-colors">
          Logout 
        </button>
      </header>

      {/* Main */}
      <main className="px-8 pt-12 pb-24 max-w-[1500px] mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight">Elevate Your Career Intelligence</h1>
        <p className="mt-3 text-slate-600 text-lg max-w-2xl">
          Align your profile with the market using AI-driven resume analysis and gap detection.
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upload card */}
          <div className="lg:row-span-2 border-2 border-dashed border-teal-200 rounded-2xl bg-white flex flex-col items-center justify-center text-center px-8 py-16">
            <div className="w-16 h-16 rounded-xl bg-teal-50 flex items-center justify-center mb-6 text-3xl">
              📄
            </div>
            <h2 className="text-xl font-bold">Upload Resume</h2>
            <p className="mt-2 text-sm text-slate-500">
              PDF only. Max 3MB.
              <br />
              Drag and drop or click to browse.
            </p>
            <label className="mt-6 inline-block bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium px-6 py-2.5 rounded-full cursor-pointer transition-colors">
              {resumeFile ? "Change File" : "Select File"}
              <input type="file" className="hidden" accept=".pdf,application/pdf"
                onChange={(e) => setResumeFile(e.target.files[0] || null)} />
            </label>
            {resumeFile && <p className="mt-3 text-sm font-medium text-teal-700">Selected: {resumeFile.name}</p>}
          </div>

          {/* About yourself */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <div className="text-slate-500 text-xs font-semibold tracking-wide uppercase mb-4">
              Tell us about yourself
            </div>
            <textarea
                onChange={(e)=>{setSelfDescription(e.target.value)}}
              rows={6}
              placeholder="Highlight your key achievements, career goals, or professional philosophy..."
              className="w-full resize-none text-slate-700 placeholder:text-slate-400 outline-none border-b border-slate-200 focus:border-teal-400 pb-2 text-[15px] leading-relaxed"
            />
          </div>

          {/* Job description */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <div className="text-slate-500 text-xs font-semibold tracking-wide uppercase mb-4">
              Job description
            </div>
            <textarea
               onChange={(e)=>{setJobDescription(e.target.value)}}  
              rows={6}
              placeholder="Paste the target job description here to analyze alignment and skill gaps..."
              className="w-full resize-none text-slate-700 placeholder:text-slate-400 outline-none border-b border-slate-200 focus:border-teal-400 pb-2 text-[15px] leading-relaxed"
            />
          </div>

          {error && (
            <div className="lg:col-span-3 rounded-xl bg-red-50 border border-red-200 text-red-700 px-5 py-3 text-sm">
              {error}
            </div>
          )}

          {/* Ready to analyze */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex items-center justify-between gap-6 flex-wrap">
            <div className="flex-1 min-w-[280px]">
              <h3 className="text-2xl font-bold">Ready to Analyze?</h3>
              <p className="mt-2 text-slate-600 max-w-lg">
                Our AI will process your data against 2M+ market benchmarks to provide a compatibility
                score and optimization report.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <span className="text-xs font-medium px-4 py-1.5 rounded-full bg-teal-50 text-teal-700">
                  ATS Compatibility
                </span>
                <span className="text-xs font-medium px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-700">
                  Skill Gap Map
                </span>
              </div>
            </div>

            <div className="w-32 h-32 rounded-full border-[6px] border-teal-100 flex flex-col items-center justify-center shrink-0">
              <span className="text-3xl font-bold text-teal-200">?</span>
              <span className="text-[11px] font-semibold tracking-wide text-slate-400 mt-1">MATCH</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 px-8 py-8 flex items-center justify-between flex-wrap gap-4">
        <p className="text-lg font-bold text-teal-700">PrepPilot</p>
        <div className="flex items-center gap-6 text-xs text-slate-500">
          <a href="#" className="hover:text-slate-800">Privacy Policy</a>
          <a href="#" className="hover:text-slate-800">Terms</a>
        </div>
      </footer>

      {/* Floating CTA */}
      <button 
      onClick={handleGenerateReport}
      className="fixed bottom-8 right-8 bg-teal-700 hover:bg-teal-800 text-white font-semibold px-7 py-4 rounded-full shadow-lg shadow-teal-700/30 transition-colors">
        Analyze Profile
      </button>
    </div>
  );
}