import { createContext, useContext, useState } from "react";

const WorkspaceContext = createContext();

export const WorkspaceProvider = ({
  children, 
}) => {
  const [
    selectedWorkspace,
    setSelectedWorkspace,
  ] = useState(null);
  const [
  selectedPdfPage,
  setSelectedPdfPage,
] = useState(null);

  const [
    selectedResource,
    setSelectedResource,
  ] = useState(null);
const [ selectedVideoTimestamp,  setSelectedVideoTimestamp,] = useState(null);
const [workspaceResources, setWorkspaceResources] = useState([]);

const resetWorkspaceState = () => {
  setSelectedResource(null);
  setSelectedVideoTimestamp(null);
  setSelectedPdfPage(null);
};

// const navigateToCitation = (
//   citation
// ) => {

//   const resource =
//     workspaceResources.find(
//       (resource) =>
//         resource.source_id ===
//         citation.source_id
//     );

//   if (!resource) {
//     return;
//   }

//   setSelectedResource(
//     resource
//   );

//   if (
//     citation.source_type ===
//     "youtube"
//   ) {

//     setSelectedVideoTimestamp(
//       citation.start_seconds
//     );

//     setSelectedPdfPage(
//       null
//     );
//   }

// if (citation.source_type === "pdf") {

//   setSelectedPdfPage(
//     citation.page
//   );

//   setSelectedVideoTimestamp(
//     null
//   );
// }
// };

const navigateToCitation = (
  citation
) => {

  const resource =
    workspaceResources.find(
      (resource) =>
        resource.source_id ===
        citation.source_id
    );

  if (!resource) {
    return;
  }

  setSelectedResource(
    resource
  );

  if (
    citation.source_type ===
    "youtube"
  ) {

    setSelectedVideoTimestamp(
      citation.start_seconds
    );

    setSelectedPdfPage(
      null
    );
  }

  if (
    citation.source_type ===
    "pdf"
  ) {

    setSelectedPdfPage(
      citation.page
    );

    setSelectedVideoTimestamp(
      null
    );
  }
};
  return (
    <WorkspaceContext.Provider
      value={{
        selectedWorkspace,
        setSelectedWorkspace,
        selectedResource,
        setSelectedResource,

    selectedVideoTimestamp,
    setSelectedVideoTimestamp,
     resetWorkspaceState,
     workspaceResources,
    setWorkspaceResources,
    navigateToCitation,
    selectedPdfPage,
    setSelectedPdfPage,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () =>
  useContext(WorkspaceContext);