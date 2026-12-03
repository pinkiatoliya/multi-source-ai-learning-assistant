
// const baseURL = "http://127.0.0.1:8000/uploads/";
// import {
//   useWorkspace,
// } from "../../context/WorkspaceContext";

// const PdfViewer = ({ pdfUrl }) => {
//   const {
//     selectedPdfPage,
//   } = useWorkspace();
//   console.log(baseURL+pdfUrl,'#page=', selectedPdfPage || 1)
//   return (
//     <iframe
//       src={`${baseURL+pdfUrl}#page=${
//         selectedPdfPage || 1
//       }`}
//       title="PDF Viewer"
//       className="w-full h-full"
//     />
//   );
// };

// export default PdfViewer;

import {
  useWorkspace,
} from "../../context/WorkspaceContext";

const PdfViewer = ({
  pdfUrl,
}) => {

  const {
    selectedPdfPage
  } = useWorkspace();

  const baseURL =
    "http://127.0.0.1:8000/uploads/";

  const page =
    selectedPdfPage || 1;
  console.log(selectedPdfPage, 'selectedPdfPage')
  return (
    <iframe
    key={`${pdfUrl}-${page}`}
    src={`${baseURL}${pdfUrl}#page=${page}`}
      title="PDF Viewer"
      className="
        w-full
        h-full
        rounded-lg
      "
    />
  );
};

export default PdfViewer;