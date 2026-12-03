const EmptyViewer = () => {
  return (
    <div className="h-full flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold">
          No Resource Selected
        </h2>

        <p className="mt-2 text-gray-500">
          Select a PDF or YouTube video from the workspace.
        </p>
      </div>
    </div>
  );
};

export default EmptyViewer;