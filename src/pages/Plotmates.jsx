import { useContext, useEffect, useState, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import { ENDPOINTS } from "../api";

export default function Plotmates() {
    const { apiFetch } = useContext(AuthContext);

    const [users, setUsers] = useState([]);
    const [plotmates, setPlotmates] = useState([]);
    const [userId, setUserId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const loadPlotmates = useCallback(async (shouldIgnore = () => false) => {
        try {
            const [usersData, plotmatesData, profileData] =
                await Promise.all([
                    apiFetch(ENDPOINTS.users),
                    apiFetch(ENDPOINTS.plotmates),
                    apiFetch(ENDPOINTS.profile),
                ]);

            if (!shouldIgnore()) {
                setUsers(usersData.users);
                setPlotmates(plotmatesData.plotmates);
                setUserId(profileData.user.id);
            }
        } catch (error) {
            if (!shouldIgnore()) {
                setError(error.message);
            }
        } finally {
            if (!shouldIgnore()) {
                setLoading(false);
            }
        }
    }, [apiFetch]);

    useEffect(() => {
        let ignore = false;

        loadPlotmates(() => ignore);

        return () => {
            ignore = true;
        };
    }, [loadPlotmates]);

    async function sendRequest(receiverId) {
        setError("");
        setBusy(true);

        try {
            await apiFetch(ENDPOINTS.plotmates, {
                method: "POST",
                body: JSON.stringify({
                    receiver_id: receiverId,
                }),
            });

            await loadPlotmates();
        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }

    async function acceptRequest(requestId) {
        setError("");
        setBusy(true);

        try {
            await apiFetch(ENDPOINTS.acceptPlotmate(requestId), {
                method: "PATCH",
            });

            await loadPlotmates();
        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }

    if (loading) return <p>Loading plotmates...</p>;

    const incomingRequests = plotmates.filter(
        (p) => p.status === "pending" && p.receiver_id === userId
    );

    const outgoingRequests = plotmates.filter(
        (p) => p.status === "pending" && p.requester_id === userId
    );

    const acceptedPlotmates = plotmates.filter(
        (p) => p.status === "accepted"
    );

    const availableUsers = users.filter(
        (user) => !plotmates.some(
            (p) =>
                p.requester_id === user.id ||
                p.receiver_id === user.id
        )
    );

    return (
        <div className="card">
            <h1>Plotmates</h1>

            {error && <p className="error">{error}</p>}

            <h2>Incoming Requests</h2>

            {incomingRequests.length === 0 && (
                <p>No incoming requests.</p>
            )}

            {incomingRequests.map((p) => (
                <div key={p.id}>
                    <span>{p.requester_username}</span>{" "}

                    <button
                        onClick={() => acceptRequest(p.id)}
                        disabled={busy}
                    >
                        Accept
                    </button>
                </div>
            ))}

            <hr />

            <h2>Outgoing Requests</h2>

            {outgoingRequests.length === 0 && (
                <p>No outgoing requests.</p>
            )}

            {outgoingRequests.map((p) => (
                <p key={p.id}>
                    {p.receiver_username} — Pending
                </p>
            ))}

            <hr />

            <h2>My Plotmates</h2>

            {acceptedPlotmates.length === 0 && (
                <p>No plotmates yet.</p>
            )}

            {acceptedPlotmates.map((p) => (
                <p key={p.id}>
                    {p.requester_id === userId
                        ? p.receiver_username
                        : p.requester_username}
                </p>
            ))}

            <hr />

            <h2>Find Gardeners</h2>

            {availableUsers.length === 0 && (
                <p>No other gardeners available.</p>
            )}

            {availableUsers.map((user) => (
                <div key={user.id}>
                    <span>{user.username}</span>{" "}

                    <button
                        onClick={() => sendRequest(user.id)}
                        disabled={busy}
                    >
                        Add Plotmate
                    </button>
                </div>
            ))}
        </div>
    );
}