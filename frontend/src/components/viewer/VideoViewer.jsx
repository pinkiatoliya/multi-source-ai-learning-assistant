import YouTube from "react-youtube";
import { useEffect, useRef } from "react";

import {
  useWorkspace,
} from "../../context/WorkspaceContext";

const VideoViewer = ({ videoId }) => {
  const playerRef = useRef(null);
  const pendingSeekRef = useRef(null);

  const {
    selectedVideoTimestamp,
  } = useWorkspace();


useEffect(() => {

  if (
    playerRef.current &&
    selectedVideoTimestamp !== null
  ) {

    playerRef.current.seekTo(
      selectedVideoTimestamp,
      true
    );

    playerRef.current.playVideo();

  } else {

    pendingSeekRef.current =
      selectedVideoTimestamp;
  }

}, [selectedVideoTimestamp]);

const handleReady = (event) => {

  playerRef.current =
    event.target;

  if (
    pendingSeekRef.current !== null
  ) {

    playerRef.current.seekTo(
      pendingSeekRef.current,
      true
    );

    playerRef.current.playVideo();
  }
};

  return (
    <div className="h-full">
      <YouTube
        videoId={videoId}
        onReady={handleReady}
        className="w-full h-full"
      />
    </div>
  );
};

export default VideoViewer;