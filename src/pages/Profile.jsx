import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { ENDPOINTS } from "../api";

export default function Profile() {
    const { apiFetch } = useContext(AuthContext);

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        async function loadProfile() {
            try {
                const data = await apiFetch(ENDPOINTS.profile);

                if (!ignore) {
                    setUser(data.user);
                }
            } catch (error) {
                if (!ignore) {
                    setError(error.message);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        loadProfile();

        return () => {
            ignore = true;
        };
    }, [apiFetch]);

    if (loading) return <p>Loading profile...</p>;

    if (error) return <p className="error">{error}</p>;

    if (!user) return <p>Profile not found.</p>;

    return (
        <div className="card">
            <h1>My Profile</h1>

            <p>User ID: {user.id}</p>
            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
        </div>
    );
}