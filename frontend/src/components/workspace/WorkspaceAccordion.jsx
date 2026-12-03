import { useEffect, useState } from "react";
import {
  useWorkspace,
} from "../../context/WorkspaceContext";
import {
  getWorkspaceResources,
} from "../../services/workspaceApi";
import ResourceItem from "./ResourceItem";
import AddResourceModal from "./AddResourceModal"
const WorkspaceAccordion = ({
  workspace,
}) => {
  const [expanded, setExpanded] =
    useState(false);

  const [resources, setResources] =
    useState([]);


  const [loading, setLoading] =
    useState(false);
    const [showAddModal,
  setShowAddModal] =
  useState(false);
  
const {
setSelectedWorkspace, resetWorkspaceState, setWorkspaceResources
} = useWorkspace();
// resetWorkspaceState();

  useEffect(() => {
    if (!expanded) return;



    loadResources();
  }, [
    expanded,
    workspace.workspace_id,
  ]);

      const loadResources = async () => {
      try {
        setLoading(true);

        const data =
          await getWorkspaceResources(
            workspace.workspace_id
          );

        setResources(data);
        setWorkspaceResources(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
  return (
    <div className="mb-2">
      <button
        onClick={() => {
  setSelectedWorkspace(workspace);
  setExpanded(!expanded);
}}
        className="
        w-full
        flex
        items-center
        gap-2
        px-3
        py-3
        rounded-lg
        hover:bg-gray-100
        font-medium
        "
      >
        <span>
          {expanded ? "▼" : "▶"}
        </span>

        <span>
          {workspace.workspace_name}
        </span>
      </button>

      {expanded && (
        <div className="ml-6 mt-1 space-y-1">
          {loading && (
            <div className="text-sm text-gray-500">
              Loading...
            </div>
          )}

          {!loading &&
            resources.map((resource) => (
              <ResourceItem
                key={
                  resource.resource_id
                }
                resource={resource}
              />
            ))}
            <button
  onClick={() =>
    setShowAddModal(true)
  }
  className="
    text-blue-600
    text-sm
    px-3
    py-2
  "
>
  + Add Resource
</button>
        </div>
        
      )}

      <AddResourceModal
  isOpen={showAddModal}
  workspaceId={
    workspace.workspace_id
  }
  onClose={() =>
    setShowAddModal(false)
  }
  onSuccess={loadResources}
/>
    </div>

  );
};

export default WorkspaceAccordion;