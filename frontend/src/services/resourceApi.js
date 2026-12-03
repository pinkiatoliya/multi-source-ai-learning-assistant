import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

export const uploadPdf = async (
  workspaceId,
  file
) => {
  const formData = new FormData();

  formData.append(
    "workspace_id",
    workspaceId
  );

  formData.append(
    "file",
    file
  );

  const response =
    await axios.post(
      `${API_BASE_URL}/process-pdf`,
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

  return response.data;
};

export const addYoutubeVideo = async (
  workspaceId,
  youtubeUrl
) => {
  const response =
    await axios.post(
      `${API_BASE_URL}/process-video`,
      {
        workspace_id:
          workspaceId,
        youtube_url:
          youtubeUrl,
      }
    );

  return response.data;
};