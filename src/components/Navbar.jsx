import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [darkMode, setDarkMode] = useState(false);
    useEffect(() => {
        document.body.classList.toggle("dark-mode", darkMode);
    }, [darkMode]);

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
                onClick={() => setDarkMode(!darkMode)}
            >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>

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