import { useState } from "react";
import { Send } from "lucide-react";
import { askQuestion } from "../api_service";

function ChatWindow({ videoId, onCitationClick }) {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");

  const handleSend = async () => {
    if (!question.trim()) return;

    const userMessage = question;

    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: userMessage,
      },
    ]);

    setQuestion("");

    try {
      const response = await askQuestion(videoId, userMessage);

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: response.answer,
          citations: response.citations,
        },
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className="
          bg-white
  rounded-2xl
  shadow-md
  h-full
  flex
  flex-col
  overflow-hidden
      "
    >
      {/* Header */}
      <div className="p-4 border-b">
        <h2 className="font-semibold text-lg">AI Assistant</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div key={index}>
            {message.type === "user" ? (
              <div
                className="
                  bg-indigo-600
                  text-white
                  p-3
                  rounded-xl
                  ml-auto
                  w-fit
                  max-w-[80%]
                  mb-3
                "
              >
                {message.text}
              </div>
            ) : (
              <div
                className="
                  bg-slate-100
                  p-4
                  rounded-xl
                  max-w-[90%]
                  mb-4
                "
              >
                <p className="whitespace-pre-wrap">{message.text}</p>

                {/* {message.citations?.length > 0 && (
                  <div className="mt-4">
                    <div className="text-xs font-semibold text-slate-500 mb-2">
                      Sources
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {message.citations.map(
                        (citation, idx) => (
                          <a
                            key={idx}
                            href={citation.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                              text-xs
                              px-3
                              py-1
                              rounded-full
                              bg-indigo-100
                              text-indigo-700
                              hover:bg-indigo-200
                            "
                          >
                            🎥 {citation.timestamp}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                )} */}
                {message.citations.map((citation, idx) => (
                  <button
                    key={idx}
                    onClick={() => onCitationClick(citation.start)}
                    className="
      px-3
      py-1
      rounded-full
      bg-indigo-100
      text-indigo-700
      text-sm
      hover:bg-indigo-200
      "
                  >
                    🎥 {citation.timestamp}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="border-t p-4 flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          type="text"
          placeholder="Ask a question..."
          className="
            flex-1
            border
            rounded-lg
            px-4
            py-3
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button
          onClick={handleSend}
          className="
            bg-indigo-600
            text-white
            px-4
            rounded-lg
            hover:bg-indigo-700
          "
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}

export default ChatWindow;
