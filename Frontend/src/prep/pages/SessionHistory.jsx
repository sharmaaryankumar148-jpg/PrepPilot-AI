import React from "react";
import { useNavigate } from "react-router";
import { usePrepReport } from "../hooks/usePrepReport";
import Spinner from "../../utils/Spinner";

const severityDot = {
  high: "bg-rose-500",
  medium: "bg-amber-500",
  low: "bg-emerald-500",
};

function ScoreBadge({ score }) {
  const tone =
    score >= 80
      ? "bg-emerald-50 text-emerald-700 border-emerald-100"
      : score >= 50
      ? "bg-amber-50 text-amber-700 border-amber-100"
      : "bg-rose-50 text-rose-600 border-rose-100";

  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tone}`}>
      {score ?? "—"}% match
    </span>
  );
}

function ReportCard({ report, onOpen }) {
  const createdAt = report.createdAt
    ? new Date(report.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const topGaps = (report.skillGap || []).slice(0, 3);

  return (
    <button
      onClick={() => onOpen(report._id)}
      className="w-full text-left bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md hover:border-teal-100 transition-all"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-slate-900 truncate">
            {report.title || "Untitled Analysis"}
          </h3>
          {createdAt && <p className="text-xs text-slate-400 mt-1">{createdAt}</p>}
        </div>
        <ScoreBadge score={report.matchScore} />
      </div>

      {topGaps.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {topGaps.map((g, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-100"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${severityDot[g.severity] || severityDot.medium}`} />
              {g.skill}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
        <span>{report.technicalQuestions?.length || 0} technical</span>
        <span>{report.behavioralQuestions?.length || 0} behavioral</span>
        <span className="ml-auto text-teal-700 font-medium">View report →</span>
      </div>
    </button>
  );
}

function EmptyState({ onAnalyze }) {
  return (
    <div className="border-2 border-dashed border-teal-200 rounded-2xl bg-white flex flex-col items-center justify-center text-center px-8 py-20">
      <div className="w-16 h-16 rounded-xl bg-teal-50 flex items-center justify-center mb-6 text-3xl">
        🗂️
      </div>
      <h2 className="text-xl font-bold">No analyses yet</h2>
      <p className="mt-2 text-sm text-slate-500 max-w-sm">
        Run your first resume analysis and it'll show up here for you to revisit anytime.
      </p>
      <button
        onClick={onAnalyze}
        className="mt-6 inline-block bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors"
      >
        Analyze a Resume
      </button>
    </div>
  );
}

// lists every past report the user has generated, newest first
export default function SessionHistory() {
  const { reports, loading } = usePrepReport();
  const navigate = useNavigate();

  const handleOpen = (id) => navigate(`/interview/${id}`);

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-teal-50/60 via-white to-white text-slate-900">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-slate-100 bg-white/70 backdrop-blur">
        <div className="flex items-center gap-10">
          <span className="text-2xl font-bold text-teal-700">PrepPilot</span>
          <nav className="hidden sm:flex items-center gap-8 text-[15px] text-slate-600">
            <a href="/" className="hover:text-slate-900">Dashboard</a>
            <a href="/history" className="text-slate-900 font-medium border-b-2 border-teal-700 pb-1">
              History
            </a>
            <a href="#" className="hover:text-slate-900">Pricing</a>
          </nav>
        </div>
        <button
          onClick={() => navigate("/")}
          className="bg-teal-700 hover:bg-teal-800 text-white text-[15px] font-medium px-5 py-2.5 rounded-full transition-colors"
        >
          New Analysis
        </button>
      </header>

      {/* Main */}
      <main className="px-8 pt-12 pb-24 max-w-[1500px] mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight">Your Analysis History</h1>
        <p className="mt-3 text-slate-600 text-lg max-w-2xl">
          Revisit past resume analyses and their interview prep reports.
        </p>

        <div className="mt-10">
          {reports && reports.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {reports.map((report) => (
                <ReportCard key={report._id} report={report} onOpen={handleOpen} />
              ))}
            </div>
          ) : (
            <EmptyState onAnalyze={() => navigate("/")} />
          )}
        </div>
      </main>
    </div>
  );
}