import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";
import "./chat_page.css";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = React.useRef(null);

  const loadMessages = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/features/chats`);
      const data = await res.json();
      setMessages(data);
    } catch (e) { console.error(e); }
  };

  const clearChat = async () => {
    if (!window.confirm("Are you sure you want to clear the chat history?")) return;
    try {
      await fetch(`${API_BASE_URL}/api/features/chats`, { method: "DELETE" });
      setMessages([]);
    } catch (e) { console.error(e); }
  };

  const sendMessage = async () => {
    if (!msg.trim()) return;
    const currentMsg = msg;
    setMsg("");
    // Optimistic UI update
    setMessages(prev => [...prev, { id: Date.now(), sender: "User", text: currentMsg }]);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/features/chats`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sender: "User", text: currentMsg }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages(prev => {
          // Remove optimistic msg if needed, or just append bot response
          // We'll just reload to be safe and sync with server ID
          return [...prev.filter(m => m.sender !== "User" || m.text !== currentMsg), data.msg, data.bot];
        });
      }
    } catch (e) { console.error(e); }

    setLoading(false);
    loadMessages();
  };

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 5000); // Poll for updates
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="chat-page-container">
      <div className="chat-header">
        <h2 className="mb-0">
          <span role="img" aria-label="bot">🤖</span> AI Study Assistant
        </h2>
        <button className="btn btn-outline-danger btn-sm" onClick={clearChat}>
          Clear History
        </button>
      </div>

      <div className="chat-window">
        <div className="messages-area">
          {messages.length === 0 && (
            <div className="text-center text-muted mt-5">
              <p>👋 Hi! I'm your AI assistant.</p>
              <p>Ask me anything about your studies!</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`message-wrapper ${m.sender === "User" ? "user" : "bot"}`}>
              <div className="message-bubble">
                <div className="message-sender">{m.sender}</div>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="message-wrapper bot">
              <div className="message-bubble">
                <div className="message-sender">Gemini</div>
                <span className="typing-indicator">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="input-area">
          <input
            className="form-control chat-input"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Type your question..."
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            disabled={loading}
          />
          <button className="btn btn-primary send-btn" onClick={sendMessage} disabled={loading || !msg.trim()}>
            <i className="bi bi-send-fill"></i> ➤
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
