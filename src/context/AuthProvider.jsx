import { useState, useCallback } from "react";
import { AuthContext } from "./AuthContext";
import { ENDPOINTS } from "../api";

export function AuthProvider({ children }) {
    const [token, setToken] = useState(
        () => localStorage.getItem("token")
    );

    async function login(email, password) {
        const res = await fetch(ENDPOINTS.login, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Login failed.");
        }

        if (!data.token) {
            throw new Error("No token received.");
        }

        localStorage.setItem("token", data.token);
        setToken(data.token);
    }

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        setToken(null);
    }, []);

    const apiFetch = useCallback(async (url, options = {}) => {
        const res = await fetch(url, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await res.json();

        if (res.status === 401) {
            logout();
            throw new Error("Session expired. Please log in again.");
        }

        if (!res.ok) {
            throw new Error(data.message || "Something went wrong.");
        }

        return data;
    }, [token, logout]);

    return (
        <AuthContext.Provider value={{ token, login, logout, apiFetch }}>
            {children}
        </AuthContext.Provider>
    );
}