import { useState } from "react";

const ChatInput = ({
  onSend,
  loading
}) => {

  const [question, setQuestion] =
    useState("");

  const handleSubmit = () => {

    if (!question.trim()) {
      return;
    }

    onSend(question);

    setQuestion("");
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        placeholder="Ask a question..."
        className="
          flex-1
          border
          rounded-lg
          px-3
          py-2
        "
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="
          bg-blue-600
          text-white
          px-4
          rounded-lg
        "
      >
        Send
      </button>
    </div>
  );
};

export default ChatInput;
