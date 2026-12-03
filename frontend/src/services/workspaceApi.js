import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

export const getWorkspaces = async () => {
  const response = await axios.get(
    `${API_BASE_URL}/workspaces_list`
  );

  return response.data;
};

export const getWorkspaceResources = async (
  workspaceId
) => {
  const response = await axios.get(
    `${API_BASE_URL}/workspace/${workspaceId}/resources`
  );

  return response.data;
};

export const createWorkspace = async (
  workspaceName
) => {
  const response = await axios.post(
    `${API_BASE_URL}/workspace`,
    {
      name: workspaceName,
    }
  );

  return response.data;
};