import { useState, useEffect } from "react";

import {
  useWorkspace
} from "../../context/WorkspaceContext";

import {
  askWorkspace
} from "../../services/chatApi";

import MessageList from "./MessageList";
import ChatInput from "./ChatInput";

const ChatPanel = () => {

  const {
    selectedWorkspace
  } = useWorkspace();

  const [messages, setMessages] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

    useEffect(() => {
  setMessages([]);
}, [selectedWorkspace]);

  const handleSend =
    async (question) => {

      if (!selectedWorkspace) {
        alert(
          "Please select a workspace first."
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          type: "user",
          content: question
        }
      ]);

      try {

        setLoading(true);

        const response =
          await askWorkspace(
            selectedWorkspace.workspace_id,
            question
          );

        setMessages((prev) => [
          ...prev,
          {            
          type: "assistant",
          content: response.answer,
          citations: response.citations || []

          }
        ]);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }
    };

  return (
    <section
      className="
      w-[400px]
      border-l
      border-gray-200
      flex
      flex-col
      "
    >
      <div
        className="
        p-4
        border-b
        "
      >
        <h2 className="font-semibold">
          AI Assistant
        </h2>
      </div>

      <div
        className="
        flex-1
        overflow-y-auto
        p-4
        "
      >
        <MessageList
          messages={messages}
        />
      </div>

      <div className="p-4">
        <ChatInput
          onSend={handleSend}
          loading={loading}
        />
      </div>
    </section>
  );
};

export default ChatPanel;