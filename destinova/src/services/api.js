import axios from "axios";
import { API_URL } from "../config";

// Shared HTTP client for the Destinova backend.
// AI-generated responses can take up to a minute or two.
const api = axios.create({
  baseURL: API_URL,
  timeout: 150000,
});

// URL-encodes a value used as a path segment (e.g. a career name).
export const segment = (value) => encodeURIComponent(String(value ?? "").trim());

// Turns an API error into a message that can be shown to the user.
export const getErrorMessage = (error) => {
  if (!error?.response) {
    if (error?.code === "ECONNABORTED") {
      return "This is taking longer than expected. Please try again.";
    }
    return "We couldn't reach the Destinova server. Check your internet connection and try again.";
  }
  const { status } = error.response;
  if (status === 429) return "Lots of students are using Destinova right now. Please wait a minute and try again.";
  if (status === 404) return "We couldn't find what you were looking for.";
  if (status === 400) return "Some of the information you entered isn't valid. Please check your answers and try again.";
  return "Something went wrong on our side. Please try again in a moment.";
};

export default api;
