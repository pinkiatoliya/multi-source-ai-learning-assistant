import { useState } from "react";

import {
  uploadPdf,
  addYoutubeVideo,
} from "../../services/resourceApi";

const AddResourceModal = ({
  isOpen,
  onClose,
  workspaceId,
  onSuccess,
}) => {
  const [resourceType,
    setResourceType] =
    useState("pdf");

  const [file, setFile] =
    useState(null);

  const [youtubeUrl,
    setYoutubeUrl] =
    useState("");

  const [loading,
    setLoading] =
    useState(false);

  if (!isOpen) return null;

  const handleSubmit =
    async () => {

      try {

        setLoading(true);

        if (
          resourceType === "pdf"
        ) {
          await uploadPdf(
            workspaceId,
            file
          );
        }

        if (
          resourceType ===
          "youtube"
        ) {
          await addYoutubeVideo(
            workspaceId,
            youtubeUrl
          );
        }

        onSuccess();

        onClose();

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }
    };

  return (
    <div className="
      fixed
      inset-0
      bg-black/40
      flex
      items-center
      justify-center
    ">
      <div className="
        bg-white
        rounded-xl
        p-6
        w-[500px]
      ">
        <h2 className="
          text-xl
          font-semibold
          mb-4
        ">
          Add Resource
        </h2>

        <select
          value={resourceType}
          onChange={(e) =>
            setResourceType(
              e.target.value
            )
          }
          className="
            w-full
            border
            rounded-lg
            p-2
            mb-4
          "
        >
          <option value="pdf">
            PDF
          </option>

          <option value="youtube">
            YouTube Video
          </option>
        </select>

        {resourceType ===
          "pdf" && (
          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setFile(
                e.target.files[0]
              )
            }
          />
        )}

        {resourceType ===
          "youtube" && (
          <input
            type="text"
            placeholder="YouTube URL"
            value={youtubeUrl}
            onChange={(e) =>
              setYoutubeUrl(
                e.target.value
              )
            }
            className="
              w-full
              border
              rounded-lg
              p-2
            "
          />
        )}

        <div className="
          flex
          justify-end
          gap-2
          mt-6
        ">
          <button
            onClick={onClose}
            className="
              border
              rounded-lg
              px-4
              py-2
            "
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={handleSubmit}
            className="
              bg-blue-600
              text-white
              rounded-lg
              px-4
              py-2
            "
          >
            {loading
              ? "Processing..."
              : "Add Resource"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddResourceModal;