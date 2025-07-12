import React, { useState, useEffect } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [showGenie, setShowGenie] = useState(false);

  useEffect(() => {
    // Add welcome message when chatbot is first opened
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 1,
          text: "Hello! I'm your MNIT Hub assistant. How can I help you today?",
          sender: 'bot',
          timestamp: new Date().toISOString()
        }
      ]);
    }
  }, [isOpen, messages.length]);

  const toggleChatbot = () => {
    if (!isOpen) {
      setShowGenie(true);
      setTimeout(() => {
        setShowGenie(false);
        setIsOpen(true);
      }, 800);
    } else {
      setIsOpen(false);
    }
  };

  const sendMessage = () => {
    if (input.trim() === '') return;

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: "Thanks for your message! This is a demo chatbot. In a real implementation, this would connect to a backend service.",
        sender: 'bot',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Chatbot Widget */}
      <div id="chatbot-container" className={isOpen ? 'open' : ''}>
        {/* Genie Entrance Animation Element */}
        {showGenie && (
          <>
            <div id="veil" style={{ display: 'block' }}></div>
            <div id="genie-entrance" style={{ display: 'block' }}>
              <img src="/images/genie (1).png" alt="Genie" style={{ width: '64px', height: '64px', filter: 'brightness(0) invert(1)' }} />
            </div>
          </>
        )}
        
        {isOpen && (
          <>
            <div className="chatbot-header">
              <span id="chatbot-avatar">
                <img src="/images/genie (1).png" alt="Genie" style={{ width: '32px', height: '32px', filter: 'brightness(0) invert(1)' }} />
              </span>
              <span>Genie</span>
              <button className="chatbot-close" onClick={() => setIsOpen(false)}>&times;</button>
            </div>
            <div id="chatbot-body">
              {messages.map(message => (
                <div key={message.id} className={`message ${message.sender}`}>
                  <div className="message-content">
                    {message.text}
                  </div>
                  <div className="message-time">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
            <div className="chatbot-footer">
              <input
                type="text"
                id="chatbot-input"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button onClick={sendMessage}>
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </>
        )}
      </div>
      
      {/* Floating Button */}
      <button id="chatbot-toggle-btn" className="chatbot-toggle" onClick={toggleChatbot}>
        <img src="/images/magic-lamp (1).png" alt="Lamp" style={{ width: '32px', height: '32px', filter: 'brightness(0) invert(1)' }} />
      </button>
    </>
  );
};

export default Chatbot;
