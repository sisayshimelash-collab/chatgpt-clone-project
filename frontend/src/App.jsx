import { useState, useEffect, useRef } from "react";
import axios from "axios";

import Sidebar from "./components/Sidebar/Sidebar";
import ChatHeader from "./components/ChatHeader/ChatHeader";
import MessageList from "./components/MessageList/MessageList";
import ChatInput from "./components/ChatInput/ChatInput";

import "./App.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3777/api";

function App() {
  const [conversations, setConversations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // Auto scroll
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // Fetch conversations on first load
  useEffect(() => {
    fetchConversations();
  }, []);

  // Scroll when messages change
  useEffect(() => {
    scrollToBottom();
  }, [conversations, isLoading]);

  // GET conversations
  const fetchConversations = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/chat/conversations`);

      console.log("GET RESPONSE:", response.data);

      // Adjust this depending on your backend response
      const conversationsData = response.data?.message?.conversations || [];

      setConversations(
        Array.isArray(conversationsData) ? conversationsData : [],
      );
    } catch (error) {
      console.error("Error fetching conversations:", error);

      setConversations([]);
    }
  };

  // SEND message
  const handleSendMessage = async (question) => {
    if (!question?.trim()) return;

    // Temporary message for instant UI update
    const tempUserMessage = {
      id: Date.now(),
      role: "user",
      content: question,
    };

    // Show temp message immediately
    setConversations((prev) => [
      ...(Array.isArray(prev) ? prev : []),
      tempUserMessage,
    ]);

    setIsLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/chat/conversations`, {
        question,
      });

      console.log("POST RESPONSE:", response.data);

      if (response.data?.success) {
        // IMPORTANT:
        // Your backend likely returns "message"
        // not "data"
        const { userConversation, assistantConversation } =
          response.data.message || {};

        setConversations((prev) => {
          const safePrev = Array.isArray(prev) ? prev : [];

          // Remove temporary message
          const filtered = safePrev.filter(
            (msg) => msg.id !== tempUserMessage.id,
          );

          // Add real backend messages
          return [...filtered, userConversation, assistantConversation].filter(
            Boolean,
          );
        });
      }
    } catch (error) {
      console.error("Error posting conversation:", error);

      const errorMessage =
        error.response?.data?.message ||
        "There was an error generating a response.";

      const errorConversation = {
        id: Date.now() + 1,
        role: "assistant",
        content: errorMessage,
      };

      setConversations((prev) => [
        ...(Array.isArray(prev) ? prev : []),
        errorConversation,
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <Sidebar />

      <main className="chat">
        <ChatHeader />

        <MessageList
          conversations={conversations}
          isLoading={isLoading}
          messagesEndRef={messagesEndRef}
        />

        <ChatInput
          handleSendMessage={handleSendMessage}
          isLoading={isLoading}
        />
      </main>
    </div>
  );
}

export default App;
