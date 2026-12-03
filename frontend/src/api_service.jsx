import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000"
});

export const processVideo = async (
  youtubeUrl
) => {

  const response = await api.post(
    "/process-video",
    {
      youtube_url: youtubeUrl
    }
  );

  return response.data;
};

export const askQuestion = async (
  videoId,
  question
) => {

  const response = await api.post(
    "/ask",
    {
      video_id: videoId,
      question
    }
  );

  return response.data;
};
