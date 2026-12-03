import {
  useWorkspace,
} from "../../context/WorkspaceContext";

const ResourceItem = ({ resource }) => {
  const {
    setSelectedResource,
  } = useWorkspace();

  const icon =
    resource.resource_type === "youtube"
      ? "🎥"
      : "📄";

  return (
    <button
      onClick={() =>
        setSelectedResource(resource)
      }
      className="
      w-full
      text-left
      px-3
      py-2
      rounded-md
      hover:bg-gray-100
      text-sm
      "
    >
      {icon} {resource.title}
    </button>
  );
};

export default ResourceItem;