const getEnv = (val) => (val && val !== "undefined") ? val : null;

const BASE_URL = getEnv(import.meta.env.VITE_BACKEND_URL) || getEnv(import.meta.env.VITE_BASE_URL) || "http://localhost:5000";
const CHATBOT_URL = getEnv(import.meta.env.VITE_CHATBOT_URL) || "http://localhost:8000";
const PYTHON_SERVER_URL = getEnv(import.meta.env.VITE_PYTHON_SERVER_URL) || "http://localhost:5000";

export { BASE_URL, CHATBOT_URL, PYTHON_SERVER_URL };
export default BASE_URL;