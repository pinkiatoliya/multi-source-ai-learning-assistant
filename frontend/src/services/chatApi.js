import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

export const askWorkspace = async (
  workspaceId,
  question
) => {

  const response = await axios.post(
    `${API_BASE_URL}/workspace/${workspaceId}/ask`,
    {
      question
    }
  );

  return response.data;
};