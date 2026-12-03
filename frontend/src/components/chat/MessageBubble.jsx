import CitationList from "./CitationList";

const MessageBubble = ({
  type,
  content,
  citations,
}) => {
  const isUser =
    type === "user";

  return (
    <div
      className={`flex ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`
        max-w-[85%]
        rounded-lg
        px-4
        py-3
        ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-gray-100"
        }
      `}
      >
        <div>{content}</div>

        {!isUser && (
          <CitationList
            citations={citations}
          />
        )}
      </div>
    </div>
  );
};

export default MessageBubble;