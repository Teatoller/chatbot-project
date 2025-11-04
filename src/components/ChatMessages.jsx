import React, { useRef } from 'react'
import ChatMessage from './ChatMessage';

const ChatMessages = ({chatMessages}) => {
    const chatMessageRef = useRef(null);

    React.useEffect(() => {
        const containerElement = chatMessageRef.current;

        if (containerElement)
            chatMessageRef.current.scrollTop =
                chatMessageRef.current.scrollHeight;
    }, [chatMessages]);

    return (
        <div
            className="chat-messages-container"
            ref={chatMessageRef}
            style={{ flexGrow: 1, overflowY: "auto", marginBottom: "16px" }}
        >
            {chatMessages.map((msg) => (
                <ChatMessage
                    key={msg.id}
                    message={msg.message}
                    sender={msg.sender}
                />
            ))}
        </div>
    );
}

export default ChatMessages