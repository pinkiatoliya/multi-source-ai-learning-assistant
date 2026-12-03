import {
  useWorkspace,
} from "../../context/WorkspaceContext";

const VideoCitation = ({
  citation,
}) => {

  const {
    navigateToCitation,
  } = useWorkspace();

  return (
    <button
      onClick={() =>
        navigateToCitation(
          citation
        )
      }
      className="
        w-full
        text-left
        border
        rounded-lg
        p-2
        bg-gray-50
        hover:bg-blue-50
        transition
      "
    >
      <div className="font-medium">
        🎥 {citation.source_id}
      </div>

      <div className="text-sm text-gray-500">
        {citation.clip_start}
        {" - "}
        {citation.clip_end}
      </div>
    </button>
  );
};

export default VideoCitation;