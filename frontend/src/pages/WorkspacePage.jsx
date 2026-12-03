import WorkspaceSidebar from "../components/workspace/WorkspaceSidebar";
import ViewerPanel from "../components/viewer/ViewerPanel";
import ChatPanel from "../components/chat/ChatPanel";

const WorkspacePage = () => {
  return (
    <div className="workspace-layout">
      <WorkspaceSidebar />

      <ViewerPanel />

      <ChatPanel />
    </div>
  );
};

export default WorkspacePage;