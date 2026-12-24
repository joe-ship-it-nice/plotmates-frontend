import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ENDPOINTS } from "../api";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    async function handleSignup(e) {
        e.preventDefault();
        setError("");

        try {
            const res = await fetch(ENDPOINTS.signup, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    email,
                    password,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Signup failed.");
                return;
            }

            navigate("/login");
        } catch {
            setError("Unable to connect to the server.");
        }
    }

    return (
        <div className="auth-container">
            <h1>Sign Up</h1>

            <form onSubmit={handleSignup}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    minLength={3}
                    maxLength={30}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                />

                <button type="submit">Sign Up</button>
            </form>

            {error && <p className="error">{error}</p>}

            <p>
                Already have an account?
                <Link to="/login"> Log in</Link>
            </p>
        </div>
    );
}