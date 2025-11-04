import React, { useState } from 'react'
import {Chatbot} from '../utils/chatbot';
import './ChatInput.css';

const ChatInput = ({ chatMessages, setChatMessages }) => {
    const [inputText, setInputText] = useState("");

    function saveInputText(event) {
        setInputText(event.target.value);
    }

    function sendMessage() {
        const newChatMessages = [
            ...chatMessages,
            {
                id: crypto.randomUUID(),
                message: inputText,
                sender: "user",
            },
        ];
        setChatMessages(newChatMessages);

        const response = Chatbot.getResponse(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                id: crypto.randomUUID(),
                message: response,
                sender: "robot",
            },
        ]);

        saveInputText({ target: { value: "" } });
    }

    return (
        <div className="chat-input-container">
            <input
                type="text"
                placeholder="Type your message..."
                size="30"
                onChange={saveInputText}
                value={inputText}
            />
            <button className="send-button" onClick={sendMessage}>
                Send
            </button>
        </div>
    );
}

export default ChatInput
