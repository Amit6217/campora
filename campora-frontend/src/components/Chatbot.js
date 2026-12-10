import React, { useState, useRef, useEffect } from 'react';

const Chatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: Date.now(),
      from: 'bot',
      text: "Poof! I'm Genie, your magical Campora assistant. I know everything about MNIT campus, academics, and student life. Ask me anything!",
      timestamp: new Date(),
    },
  ]);
  const messagesEndRef = useRef(null); // for scrolling
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  const sendMessage = async (e) => {
    e.preventDefault();
    const trimmedMessage = input.trim();
    if (!trimmedMessage) return;
    setInput(''); // clear input
    scrollToBottom(); // scroll to bottom

    const userMsg = {
      id: Date.now(),
      from: 'user',
      text: trimmedMessage,
      timestamp: new Date(),
    };

    setMessages((msgs) => [...msgs, userMsg]);
    setLoading(true);

    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/bot/chatbot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmedMessage }),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      const replyText =
        data.reply ||
        data.error ||
        data.message ||
        (res.ok ? 'No response received from Genie.' : 'Error contacting Genie. Please try again.');

      const botMsg = {
        id: Date.now() + 1,
        from: 'bot',
        text: replyText,
        timestamp: new Date(),
      };

      setMessages((msgs) => [...msgs, botMsg]);
    } catch (err) {
      setMessages((msgs) => [
        ...msgs,
        {
          id: Date.now() + 1,
          from: 'bot',
          text: 'Error contacting Genie. Please try again.',
          timestamp: new Date(),
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <span id="chatbot-avatar">
          <img src="/images/genie (1).png" alt="Genie" style={{ width: 32, height: 32 }} />
        </span>
        <span>Genie</span>
        <button className="chatbot-close" onClick={onClose}>
          &times;
        </button>
      </div>

      <div id="chatbot-body">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.from}`}>
            <div className="message-content">{message.text}</div>
            <div className="message-time">{new Date(message.timestamp).toLocaleTimeString()}</div>
          </div>
        ))}
        {loading && <div className="message bot">Genie is thinking...</div>}
        <div ref={messagesEndRef} />
      </div>

      <div className="chatbot-footer">
        <input
          type="text"
          id="chatbot-input"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage(e)}
        />
        <button onClick={sendMessage}>
          <i className="fas fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
