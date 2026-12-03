import MessageBubble from "./MessageBubble";

const MessageList = ({
  messages
}) => {
  return (
    <div className="space-y-4">
      {messages.map(
        (message, index) => (
          <MessageBubble
                key={index}
                type={message.type}
                content={message.content}
                citations={message.citations}
/>
        )
      )}
    </div>
  );
};

export default MessageList;