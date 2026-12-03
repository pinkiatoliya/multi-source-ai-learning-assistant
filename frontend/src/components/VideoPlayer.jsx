import { useEffect, useRef } from "react";
import YouTube from "react-youtube";

function VideoPlayer({
  videoId,
  seekTime
}) {
  const playerRef = useRef(null);

  const onReady = (event) => {
    playerRef.current = event.target;
  };

  useEffect(() => {

    if (
      playerRef.current &&
      seekTime >= 0
    ) {

      playerRef.current.seekTo(
        seekTime,
        true
      );

      playerRef.current.playVideo();
    }

  }, [seekTime]);

  const opts = {
    width: "100%",
    height: "100%",
    playerVars: {
      autoplay: 0,
      rel: 0,
      modestbranding: 1,
    },
  };

  return (
    <div
      className="
 bg-white
  rounded-2xl
  shadow-md
  p-4
  h-full
  flex
  flex-col
  overflow-hidden
      "
    >
      <h2
        className="
        text-lg
        font-semibold
        mb-4
        "
      >
        Learning Video
      </h2>

      <div
        className="
        flex-1
        overflow-hidden
        rounded-xl
        "
      >
        <YouTube
          videoId={videoId}
          opts={opts}
          onReady={onReady}
          className="w-full h-full"
        />
      </div>
    </div>
  );
}

export default VideoPlayer;