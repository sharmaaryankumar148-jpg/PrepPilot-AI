import React from 'react'
import { useNavigate, Link } from 'react-router'
import { useSession } from '../hooks/useSession'
import { useState } from 'react'
import Spinner from '../../utils/Spinner'

// registration page - same two-panel layout as sign in, with a quick feature list instead of the score card
const SignUp = () => {

    const { loading, handleRegister } = useSession()
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault();
        await handleRegister({ username, email, password })
        navigate('/')
    };

    if (loading) {
        return <Spinner />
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
                        Prep smarter.
                        <br />
                        Interview <span className="text-teal-600">better.</span>
                    </h1>
                    <p className="mt-4 text-slate-500 text-[15px] leading-relaxed max-w-sm">
                        Create your account to upload resumes, receive AI-powered
                        feedback, and get everything you need to walk into your
                        next interview ready.
                    </p>

                    {/* Feature cards */}
                    <div className="mt-7 space-y-3">
                        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl px-5 py-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-lg">
                                💻
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700">Technical Questions</p>
                                <p className="text-sm text-slate-500">
                                    Practice role-specific technical Q&amp;A
                                </p>
                            </div>
                        </div>

                        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl px-5 py-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-lg">
                                🗣️
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700">Behavioral Questions</p>
                                <p className="text-sm text-slate-500">
                                    Prepare answers using your own experience
                                </p>
                            </div>
                        </div>

                        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl px-5 py-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-lg">
                                🗺️
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700">Personalized Roadmap</p>
                                <p className="text-sm text-slate-500">
                                    A step-by-step plan to land the role
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: form panel */}
            <div className="flex flex-1 items-center justify-center px-6">
                <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm px-8 py-9">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Create Account
                        </h2>
                        <p className="mt-2 text-gray-500">
                            Register to start analyzing your resume
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        {/* Username */}
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Username
                            </label>
                            <input
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value)
                                }}
                                type="text"
                                placeholder="Enter your username"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-cyan-500"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value)
                                }}
                                type="email"
                                placeholder="Enter your email"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-cyan-500"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <input
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value)
                                }}
                                type="password"
                                placeholder="Create a password"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-cyan-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-teal-600 to-cyan-500 text-white py-3 rounded-lg font-medium hover:opacity-90 transition"
                        >
                            Register
                        </button>
                    </form>

                    <p className="mt-6 text-center text-gray-600">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-cyan-600 font-medium no-underline"
                        >
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SignUp