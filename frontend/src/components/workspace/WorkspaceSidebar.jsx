import { useEffect, useState } from "react";
import { getWorkspaces } from "../../services/workspaceApi";
import WorkspaceAccordion from "./WorkspaceAccordion";
import CreateWorkspaceModal from "./CreateWorkspaceModal";

const WorkspaceSidebar = () => {
  const [workspaces, setWorkspaces] =
    useState([]);
const [showCreateModal,
  setShowCreateModal] =
  useState(false);
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadWorkspaces = async () => {
      try {
        const data =
          await getWorkspaces();

        setWorkspaces(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadWorkspaces();
  }, []);
  const handleWorkspaceCreated =
  (newWorkspace) => {

    setWorkspaces((prev) => [
      ...prev,
      newWorkspace,
    ]);
  };

  return (
    <>
    <aside
      className="
      w-[280px]
      border-r
      border-gray-200
      p-4
      flex
      flex-col
      "
    >
      <h2
        className="
        text-xl
        font-semibold
        mb-4
        "
      >
        Workspaces
      </h2>

      <div
        className="
        flex-1
        overflow-y-auto
        "
      >
        {loading && (
          <div>Loading...</div>
        )}

        {!loading &&
          workspaces.map(
            (workspace) => (
              <WorkspaceAccordion
                key={
                  workspace.workspace_id
                }
                workspace={workspace}
              />
            )
          )}
      </div>

      <button
        onClick={() =>
          setShowCreateModal(true)
        }
        className="
        mt-4
        bg-blue-600
        text-white
        py-2
        rounded-lg
        hover:bg-blue-700
        "
      >
        + New Workspace
      </button>
    </aside>
    <CreateWorkspaceModal
  isOpen={showCreateModal}
  onClose={() =>
    setShowCreateModal(false)
  }
  onWorkspaceCreated={
    handleWorkspaceCreated
  }
/>
</>
  );
  
};

export default WorkspaceSidebar;