import { createContext, useState } from "react";

// holds the logged-in user + a loading flag while we check the session on first load
export const SessionContext = createContext();

export const SessionProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    return (
        <SessionContext.Provider value={{ user, setUser, loading, setLoading }}>
            {children}
        </SessionContext.Provider>
    );
};
