import { useContext, useEffect } from "react";
import { SessionContext } from "../session.context";
import { login, register, logout, getME } from "../services/account.api";

// wraps the session context with the actual login/register/logout actions,
// and auto-checks for an existing session as soon as the app mounts
export const useSession = () => {

    const context = useContext(SessionContext);
    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {
        try {
            setLoading(true);
            const data = await login({ email, password });
            setUser(data.user);
        } catch (err) {
            // errors are surfaced via the page's own form state, nothing to do here
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        try {
            setLoading(true);
            const data = await register({ username, email, password });
            setUser(data.user);
        } catch (err) {
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            setLoading(true);
            await logout();
            setUser(null);
        } catch (err) {
        } finally {
            setLoading(false);
        }
    };

    // on first mount, ask the backend "am I still logged in?" using the cookie
    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getME();
                setUser(data.user);
            } catch (err) {
            } finally {
                setLoading(false);
            }
        };
        getAndSetUser();
    }, []);

    return { user, loading, handleLogin, handleLogout, handleRegister };
};
