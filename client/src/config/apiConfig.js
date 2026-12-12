import { create } from "axios";

const API = create({
  baseURL:
    import.meta.env.VITE_APP_MODE === "dev"
      ? import.meta.env.VITE_BACKEND_BASE_URL
      : "/resuvo/api",
    withCredentials:true
});

export default API; 