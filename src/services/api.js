import axios from "axios";

export const API_URL = (
  import.meta.env.VITE_API_URL || "https://rubium-backened.onrender.com"
).replace(/\/$/, "");

export async function submitContactEnquiry(payload) {
  const response = await axios.post(`${API_URL}/submit`, payload, {
    headers: {
      "Content-Type": "application/json",
    },
    timeout: 15000,
  });
  return response.data;
}
