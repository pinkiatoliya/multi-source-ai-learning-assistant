import PdfCitation from "./PdfCitation";
import VideoCitation from "./VideoCitation";

const CitationList = ({ citations }) => {
  if (!citations?.length) {
    return null;
  }

  return (
    <div className="mt-3 space-y-2">
      <h4 className="text-sm font-semibold text-gray-600">
        Sources
      </h4>

      {citations.map((citation, index) => {
        if (
          citation.source_type ===
          "youtube"
        ) {
          return (
            <VideoCitation
              key={index}
              citation={citation}
            />
          );
        }

        if (
          citation.source_type ===
          "pdf"
        ) {
          return (
            <PdfCitation
              key={index}
              citation={citation}
            />
          );
        }

        return null;
      })}
    </div>
  );
};

export default CitationList;