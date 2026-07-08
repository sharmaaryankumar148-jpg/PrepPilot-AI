// central place that maps a URL to the page component that should render there
import { createBrowserRouter } from "react-router"
import SignIn from "./auth/pages/SignIn"
import SignUp from "./auth/pages/SignUp"
import RequireSession from "./auth/components/RequireSession"
import SessionRoom from "./prep/pages/SessionRoom"
import Dashboard from "./prep/pages/Dashboard"
import SessionHistory from "./prep/pages/SessionHistory"

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <SignIn />
    },
    {
        path: "/register",
        element: <SignUp />
    },
    {
        path: "/",
        element: <RequireSession><Dashboard /></RequireSession>
    },
    {
        path: "/interview/:interviewId",
        element: <RequireSession><SessionRoom /></RequireSession>
    },
    {
        path: "/history",
        element: <RequireSession><SessionHistory /></RequireSession>
    }
])