import React from 'react'

// simple full-screen spinner we show whenever we're waiting on the backend
// (auth check, report generation, pdf export, etc.)
const Spinner = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-cyan-600 border-t-transparent"></div>

        <h2 className="text-xl font-semibold text-gray-700">
          Loading...
        </h2>

        <p className="text-gray-500">
          Please wait while we prepare everything.
        </p>
      </div>
    </div>
  )
}

export default Spinner
