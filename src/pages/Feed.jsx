import { useContext, useEffect, useState, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import { ENDPOINTS } from "../api";

export default function Feed() {
    const { apiFetch } = useContext(AuthContext);

    const [growLogs, setGrowLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [visibility, setVisibility] = useState("public");
    const [submitting, setSubmitting] = useState(false);

    const loadGrowLogs = useCallback(async (shouldIgnore = () => false) => {
        try {
            const data = await apiFetch(ENDPOINTS.growLogs);

            if (!shouldIgnore()) {
                setGrowLogs(data.grow_logs);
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

        loadGrowLogs(() => ignore);

        return () => {
            ignore = true;
        };
    }, [loadGrowLogs]);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await apiFetch(ENDPOINTS.growLogs, {
                method: "POST",
                body: JSON.stringify({
                    title,
                    content,
                    visibility,
                }),
            });

            setTitle("");
            setContent("");
            setVisibility("public");

            await loadGrowLogs();
        } catch (error) {
            setError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div>
            <h1>Grow Logs</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        maxLength={200}
                        required
                    />
                </div>

                <div>
                    <textarea
                        placeholder="Share your gardening experience..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        maxLength={5000}
                        required
                    />
                </div>

                <div>
                    <select
                        value={visibility}
                        onChange={(e) => setVisibility(e.target.value)}
                    >
                        <option value="public">Public</option>
                        <option value="plotmates-only">Plotmates Only</option>
                    </select>
                </div>

                <button type="submit" disabled={submitting || loading}>
                    {submitting ? "Publishing..." : "Publish"}
                </button>
            </form>

            {error && <p className="error">{error}</p>}

            <hr />

            {loading ? (
                <p>Loading grow logs...</p>
            ) : growLogs.length === 0 ? (
                <p>No grow logs available.</p>
            ) : (
                growLogs.map((log) => (
                    <article key={log.id}>
                        <h2>{log.title}</h2>
                        <p>{log.content}</p>
                        <p>Posted by: {log.username}</p>
                        <p>Visibility: {log.visibility}</p>
                        <p>
                            {new Date(log.created_at).toLocaleString()}
                        </p>
                        <hr />
                    </article>
                ))
            )}
        </div>
    );
}