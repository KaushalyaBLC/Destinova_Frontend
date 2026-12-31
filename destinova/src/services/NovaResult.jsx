import api from "./api";

// Sends the Nova questionnaire to the backend and returns the AI guidance.
// The backend takes the visitor's IP from the request itself.
const fetchNovaResult = async (personalData, educationDetails, answers) => {
  const { data } = await api.post("/nova", { personalData, educationDetails, answers });
  return data;
};

export default fetchNovaResult;
