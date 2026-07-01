import axios from "axios";

const BASE_URL = "http://4.224.186.213/evaluation-service";
const TOKEN = "YOUR_ACCESS_TOKEN";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    "Content-Type": "application/json",
  },
});

export const getNotifications = async () => {
  const response = await api.get("/notifications");
  return response.data;
};

export default api;