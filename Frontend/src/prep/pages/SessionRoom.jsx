import React, { useState , useEffect} from "react";
import { usePrepReport } from "../hooks/usePrepReport";
import { useNavigate, useParams } from "react-router";
import Spinner from "../../utils/Spinner";

const severityStyles = {
  high: "bg-rose-50 text-rose-600 border border-rose-100",
  medium: "bg-amber-50 text-amber-700 border border-amber-100",
  low: "bg-emerald-50 text-emerald-700 border border-emerald-100",
};

function MatchScoreRing({ score }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="7" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#4338ca"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-slate-900">{score}</span>
        <span className="text-xs text-slate-400">%</span>
      </div>
    </div>
  );
}

function QuestionCard({ index, item, isOpen, onToggle }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-3 text-left px-6 py-4 hover:bg-slate-50/70 transition-colors"
      >
        <span className="mt-0.5 text-[11px] font-semibold text-teal-700 bg-teal-50 rounded px-1.5 py-0.5 shrink-0">
          Q{index + 1}
        </span>
        <span className="flex-1 text-[15px] font-medium text-slate-800">{item.question}</span>
        <span className={`text-slate-400 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}>▾</span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 pt-1 space-y-4 border-t border-slate-100">
          <div>
            <span className="inline-block text-[11px] font-semibold tracking-wide uppercase text-teal-700 bg-teal-50 rounded px-2 py-0.5 mb-2 mt-4">
              Intention
            </span>
            <p className="text-sm text-slate-500 leading-relaxed">{item.intention}</p>
          </div>
          <div>
            <span className="inline-block text-[11px] font-semibold tracking-wide uppercase text-emerald-700 bg-emerald-50 rounded px-2 py-0.5 mb-2">
              Model Answer
            </span>
            <p className="text-sm text-slate-600 leading-relaxed">{item.answer}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-teal-50/60 via-white to-white text-slate-900 flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center bg-white rounded-2xl border border-slate-100 shadow-sm p-10">
        <div className="w-14 h-14 rounded-xl bg-rose-50 flex items-center justify-center mx-auto mb-5 text-2xl">
          ⚠️
        </div>
        <h2 className="text-lg font-bold text-slate-900">Couldn't load this report</h2>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">{message}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={onRetry}
            className="bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
          >
            Try again
          </button>
          <a
            href="/history"
            className="text-sm font-medium text-slate-500 hover:text-slate-800 px-5 py-2.5 rounded-full transition-colors"
          >
            Back to history
          </a>
        </div>
      </div>
    </div>
  );
}

// the actual interview-prep report view: match score, technical/behavioral
// questions, skill gaps, and the day-by-day preparation plan
export default function SessionRoom() {

    const {report, getReportById, loading, error,getResumePdf} = usePrepReport()
    const {interviewId} = useParams()
    const [activeSection, setActiveSection] = useState("technical");
    const [openIndex, setOpenIndex] = useState(0);

    if (loading) {
        return <Spinner />
    }

    if (error) {
        return <ErrorState message={error} onRetry={() => getReportById(interviewId)} />
    }

    if (!report) {
        return <ErrorState message="This report doesn't exist or may have been removed." onRetry={() => getReportById(interviewId)} />
    }

  const sections = [
    { id: "technical", label: "Technical Questions", icon: "</>", count: report.technicalQuestions?.length },
    { id: "behavioral", label: "Behavioral Questions", icon: "◈", count: report.behavioralQuestions?.length },
    { id: "roadmap", label: "Road Map", icon: "➤", count: report.preperationPlan?.length },
  ];



  const activeList =
    activeSection === "technical" ? report.technicalQuestions : activeSection === "behavioral" ? report.behavioralQuestions : [];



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
        onClick={()=>{getResumePdf(interviewId)}}
        className="bg-teal-700 hover:bg-teal-800 text-white text-[15px] font-medium px-5 py-2.5 rounded-full transition-colors">
          ✨ Generate AI Resume
        </button>
      </header>

      <div className="flex max-w-[1500px] mx-auto">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 px-6 py-8 hidden md:block">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Sections</p>
          <nav className="space-y-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setActiveSection(s.id);
                  setOpenIndex(0);
                }}
                className={`w-full flex items-center gap-2.5 text-sm px-3 py-2.5 rounded-lg transition-colors ${
                  activeSection === s.id
                    ? "bg-teal-50 text-teal-700 font-medium"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                <span className="text-xs opacity-70">{s.icon}</span>
                {s.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 px-6 md:px-8 py-8">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {activeSection === "roadmap"
                  ? "Road Map"
                  : activeSection === "behavioral"
                  ? "Behavioral Questions"
                  : "Technical Questions"}
              </h1>
              <p className="text-sm text-slate-400 mt-1 truncate max-w-md">{report.title}</p>
            </div>
            {activeSection !== "roadmap" && (
              <span className="text-xs font-medium text-slate-500 bg-slate-100 rounded-full px-3 py-1">
                {activeList?.length} questions
              </span>
            )}
          </div>

          {activeSection !== "roadmap" ? (
            <div className="space-y-3">
              {activeList?.map((item, i) => (
                <QuestionCard
                  key={i}
                  index={i}
                  item={item}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {report.preperationPlan?.map((d) => (
                <div key={d.day} className="rounded-2xl border border-slate-100 bg-white shadow-sm p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 rounded px-2 py-0.5">
                      Day {d.day}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-800">{d.focus}</h3>
                  </div>
                  <ul className="space-y-1.5">
                    {d.tasks.map((t, i) => (
                      <li key={i} className="text-sm text-slate-500 flex gap-2">
                        <span className="text-slate-300">—</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* Right panel */}
        <aside className="w-72 shrink-0 px-6 py-8 hidden lg:block">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">Match Score</p>
            <MatchScoreRing score={report.matchScore} />
            <p className="text-center text-sm text-teal-700 mt-3 font-medium">Strong match for this role</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mt-6">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">Skill Gaps</p>
            <div className="space-y-2">
              {report.skillGap?.map((g, i) => (
                <div
                  key={i}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${severityStyles[g.severity] || severityStyles.medium}`}
                >
                  {g.skill}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}