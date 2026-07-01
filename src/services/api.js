import axios from "axios";

const BASE_URL = "http://4.224.186.213/evaluation-service";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: "Bearer YOUR_ACCESS_TOKEN",
    "Content-Type": "application/json",
  },
});

export default api;