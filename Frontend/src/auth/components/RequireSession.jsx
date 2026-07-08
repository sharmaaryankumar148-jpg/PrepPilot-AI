import { useSession } from "../hooks/useSession";
import Spinner from "../../utils/Spinner";
import { Navigate } from "react-router";
import React from 'react';

// route guard - shows a spinner while we check the session, bounces to /login
// if there's no user, otherwise renders whatever page it's wrapping
const RequireSession = ({ children }) => {
    const { loading, user } = useSession();

    if (loading) {
        return <Spinner />;
    }

    if (!user) {
        return <Navigate to={"/login"} />;
    }

    return children;
};

export default RequireSession;
