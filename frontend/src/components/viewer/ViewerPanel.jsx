import {
  useWorkspace,
} from "../../context/WorkspaceContext";

import EmptyViewer from "./EmptyViewer";
import PdfViewer from "./PdfViewer";
import VideoViewer from "./VideoViewer";

const ViewerPanel = () => {
  const { selectedResource } =
    useWorkspace();

  if (!selectedResource) {
    return (
      <div className="flex-1 p-4">
        <EmptyViewer />
      </div>
    );
  }

  const isYoutube =
    selectedResource.resource_type ===
    "youtube_video";

  const isPdf =
    selectedResource.resource_type ===
    "pdf";

  return (
    <div className="flex-1 p-4">
      <div className="h-full">
        {isYoutube && (
          <VideoViewer
            videoId={
              selectedResource.source_id
            }
          />
        )}

        {isPdf && (
          <PdfViewer
            pdfUrl={
              selectedResource.title
            }
          />
        )}
      </div>
    </div>
  );
};

export default ViewerPanel;