import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ENDPOINTS } from "../api";

export default function Navbar() {
    const { token, logout, apiFetch } = useContext(AuthContext);
    const navigate = useNavigate();
    const [darkMode, setDarkMode] = useState(false);
    const [saving, setSaving] = useState(false);
    const [loadingPref, setLoadingPref] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        document.body.classList.toggle("dark-mode", darkMode);
    }, [darkMode]);

    useEffect(() => {
        let cancelled = false;

        if (!token) {
            setDarkMode(false);
            return;
        }

        setLoadingPref(true);
        setError(null);

        apiFetch(ENDPOINTS.preferences)
            .then((data) => {
                if (!cancelled) {
                    setDarkMode(Boolean(data.dark_mode));
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setDarkMode(false);
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoadingPref(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [token, apiFetch]);

    async function handleToggleDarkMode() {
        const previous = darkMode;
        const next = !previous;

        setDarkMode(next);
        setError(null);

        if (!token) return;

        setSaving(true);
        try {
            await apiFetch(ENDPOINTS.preferences, {
                method: "PUT",
                body: JSON.stringify({ dark_mode: next }),
            });
        } catch (err) {
            setDarkMode(previous);
            setError(err.message || "Could not save preference.");
        } finally {
            setSaving(false);
        }
    }

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <nav>
            <h2>
                <img src="/logo.png" alt="" className="logo" />
                Plotmates
            </h2>

            <button
                type="button"
                onClick={handleToggleDarkMode}
                disabled={saving || loadingPref}
            >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>

            {error && <span role="alert"> {error}</span>}

            {token ? (
                <>
                    <Link to="/feed">Grow Logs</Link>{" "}
                    <Link to="/plotmates">Plotmates</Link>{" "}
                    <Link to="/profile">Profile</Link>{" "}
                    <button onClick={handleLogout}>Logout</button>
                </>
            ) : (
                <>
                    <Link to="/signup">Sign Up</Link>{" "}
                    <Link to="/login">Login</Link>
                </>
            )}

            <hr />
        </nav>
    );
}