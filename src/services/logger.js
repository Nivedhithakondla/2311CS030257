import api from "./api";

export const sendLog = async (stack, level, packageName, message) => {
  try {
    const response = await api.post("/logs", {
      stack,
      level,
      package: packageName,
      message,
    });

    return response.data;
  } catch (error) {
    console.error("Log API Error:", error);
  }
};