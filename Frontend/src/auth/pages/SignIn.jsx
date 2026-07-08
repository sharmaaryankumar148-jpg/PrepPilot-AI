import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useSession } from "../hooks/useSession";
import Spinner from "../../utils/Spinner";

function ScoreRing({ score = 85 }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-28 h-28 shrink-0">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#34d399"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-slate-900">{score}</span>
        <span className="text-[10px] text-slate-400 -mt-0.5">ATS Score</span>
        <span className="mt-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5">
          Excellent
        </span>
      </div>
    </div>
  );
}

function MetricBar({ label, value, color }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1">
        <span className="text-slate-600">{label}</span>
        <span className="text-slate-400">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

// login page with a small brand/score panel on the left and the form on the right
const SignIn = () => {
  const { loading, handleLogin } = useSession();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin({ email, password });
    navigate("/");
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col lg:flex-row bg-slate-50">
      {/* Left: brand panel */}
      <div className="hidden lg:flex lg:w-1/2 h-full px-14 flex-col justify-center relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />

        <div className="relative max-w-md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-fuchsia-600 flex items-center justify-center text-white text-lg font-bold">
              P
            </div>
            <p className="text-lg font-bold text-slate-900">
              Prep<span className="text-teal-600">Pilot</span>
            </p>
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">
            Understand your resume.
            <br />
            Improve your <span className="text-teal-600">future</span>.
          </h1>
          <p className="mt-4 text-slate-500 text-[15px] leading-relaxed max-w-sm">
            Get your ATS score, personalized feedback, interview questions and a roadmap to land
            your dream job.
          </p>

          {/* Score card */}
          <div className="mt-7 bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
            <p className="text-sm font-semibold text-slate-700 mb-5">Your Resume Score</p>
            <div className="flex items-center gap-6">
              <ScoreRing score={85} />
              <div className="flex-1 space-y-3">
                <MetricBar label="Content" value={90} color="bg-teal-500" />
                <MetricBar label="Formatting" value={80} color="bg-blue-500" />
                <MetricBar label="Skills Match" value={85} color="bg-emerald-500" />
                <MetricBar label="Keywords" value={75} color="bg-amber-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: form panel */}
      <div className="flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm px-8 py-9">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
            <p className="mt-1 text-sm text-slate-500">Login to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="Enter your email"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[15px] text-slate-800 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 pr-12 text-[15px] text-slate-800 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Login
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link to="/register" className="font-medium text-teal-700 hover:text-teal-800 no-underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;