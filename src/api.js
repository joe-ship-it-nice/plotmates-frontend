const API_URL = import.meta.env.VITE_API_URL;

export const ENDPOINTS = {
    signup: `${API_URL}/signup`,
    login: `${API_URL}/login`,
    profile: `${API_URL}/profile`,
    preferences: `${API_BASE}/preferences`,
    users: `${API_URL}/users`,
    growLogs: `${API_URL}/grow_logs`,
    plotmates: `${API_URL}/plotmates`,
    acceptPlotmate: (id) => `${API_URL}/plotmates/${id}/accept`,
};