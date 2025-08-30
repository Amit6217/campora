import React, { useState } from 'react';
import Chatbot from './Chatbot';

const ChatbotWithLauncher = () => {
  const [open, setOpen] = useState(false);

  const toggleChatbot = () => setOpen(!open);

  return (
    <>
      {open && (
        <div>
          <Chatbot onClose={toggleChatbot} />
        </div>
      )}
      <div>
        <div className='launcher-button2' onClick={toggleChatbot}>
        Ask Genie
      </div>
      <button className='launcher-button'
        onClick={toggleChatbot}
      >
        <img
          src="/images/magic-lamp.png"
          alt="Genie Lamp"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            padding: '8px',
          }}
        />
      </button>

      </div>
      <link rel="stylesheet" href="/css/chatbot.css" />
    </>
  );
};

export default ChatbotWithLauncher;
