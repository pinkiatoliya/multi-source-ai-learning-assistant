const WorkspaceItem = ({
  workspace,
  selected,
  onSelect,
}) => {
  return (
    <button
      onClick={() => onSelect(workspace)}
      className={`w-full text-left px-4 py-3 rounded-lg transition-colors
      ${
        selected
          ? "bg-blue-100 text-blue-700"
          : "hover:bg-gray-100"
      }`}
    >
      {workspace.workspace_name}
    </button>
  );
};

export default WorkspaceItem;