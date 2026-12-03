import { GraduationCap } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {processVideo} from "../api_service"


function LandingPage() {
  const [youtubeUrl, setYoutubeUrl] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleProcessVideo =  async () => {

    if (!youtubeUrl) return;

    try {

      setLoading(true);
      console.log(youtubeUrl);
      
      const data =
        await processVideo(youtubeUrl);

      navigate(
        `/workspace/${data.video_id}`
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed to process video"
      );

    } finally {

      setLoading(false);
    }
};
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <GraduationCap size={50} className="text-indigo-600" />
          </div>

          <h1 className="text-5xl font-bold text-slate-900">
            AI Learning Companion
          </h1>

          <p className="mt-6 text-xl text-slate-600">
            Learn from YouTube videos with AI
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-12">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <input
              onChange={(e)=>setYoutubeUrl(e.target.value)}
              onBlur={(e)=>setYoutubeUrl(e.target.value)}

              type="text"
              placeholder="Paste YouTube URL..."
              className="w-full border rounded-lg px-4 py-3"
            />

            <button
              className="
              mt-4
              w-full
              bg-indigo-600
              text-white
              py-3
              rounded-lg
              hover:bg-indigo-700
              "
              onClick={()=>handleProcessVideo()}
            >
              Process Video
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
