import React from 'react'
import Robot from '../assets/robot.png'
import User from '../assets/user.png'
import './ChatMessage.css';

const ChatMessage = ({ message, sender }) => {
    return (
        <div
            className={
                sender === "user" ? "chat-message-user" : "chat-message-robot"
            }
        >
            {sender === "robot" && (
                <img
                    src={Robot}
                    alt="robot Icon"
                    className="chat-message-profile"
                />
            )}
            <div className="chat-message-text">{message}</div>
            {sender === "user" && (
                <img
                    src={User}
                    alt="user Icon"
                    className="chat-message-profile"
                />
            )}
        </div>
    );
}

export default ChatMessage
