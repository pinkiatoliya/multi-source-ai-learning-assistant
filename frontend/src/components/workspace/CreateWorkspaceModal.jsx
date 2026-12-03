import { useState } from "react";
import { createWorkspace } from "../../services/workspaceApi";

const CreateWorkspaceModal = ({
  isOpen,
  onClose,
  onWorkspaceCreated,
}) => {
  const [workspaceName, setWorkspaceName] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  if (!isOpen) {
    return null;
  }

  const handleCreate = async () => {
    if (!workspaceName.trim()) {
      return;
    }

    try {
      setLoading(true);

      const workspace =
        await createWorkspace(
          workspaceName
        );

      onWorkspaceCreated(workspace);

      setWorkspaceName("");

      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
      fixed
      inset-0
      bg-black/40
      flex
      items-center
      justify-center
      "
    >
      <div
        className="
        bg-white
        rounded-xl
        p-6
        w-[400px]
        "
      >
        <h2
          className="
          text-xl
          font-semibold
          mb-4
          "
        >
          Create Workspace
        </h2>

        <input
          type="text"
          value={workspaceName}
          onChange={(e) =>
            setWorkspaceName(
              e.target.value
            )
          }
          placeholder="Workspace Name"
          className="
          w-full
          border
          rounded-lg
          px-3
          py-2
          mb-4
          "
        />

        <div
          className="
          flex
          justify-end
          gap-2
          "
        >
          <button
            onClick={onClose}
            className="
            px-4
            py-2
            border
            rounded-lg
            "
          >
            Cancel
          </button>

          <button
            onClick={handleCreate}
            disabled={loading}
            className="
            px-4
            py-2
            bg-blue-600
            text-white
            rounded-lg
            "
          >
            {loading
              ? "Creating..."
              : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateWorkspaceModal;