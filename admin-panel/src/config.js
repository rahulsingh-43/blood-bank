// Single point of truth for API base URL configured from environment variables
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
