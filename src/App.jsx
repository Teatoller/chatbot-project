import { useState } from 'react'
import './App.css'
import ChatMessages from './components/ChatMessages';
import ChatInput from './components/ChatInput';

function App() {
  const [chatMessages, setChatMessages] = useState([
    { id: 1, message: "Hello chatbot", sender: "user" },
    { id: 2, message: "Hello! How can I help you?", sender: "robot" },
    { id: 3, message: "What is the weather like today?", sender: "user" },
    {
      id: 4,
      message: "The weather is sunny with a high of 75°F.",
      sender: "robot",
    },
  ]);
  return (
    <div className="chat-app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
