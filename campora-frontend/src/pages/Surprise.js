import React, { useState } from 'react';

const Surprise = () => {
  const [showOverlay] = useState(true);
  return (
    <div>
      <div className="navbar-spacer"></div>

      {showOverlay && (
        <div
          style={{
            position: 'fixed',
            zIndex: 9999,
            top: '70px', // match navbar height
            left: 0,
            width: '100vw',
            height: 'calc(100vh - 70px)',
            background: 'rgba(0,0,0,0.975)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 'clamp(1.2rem, 5vw, 2.5rem)',
            fontWeight: 'bold',
            letterSpacing: '2px',
            textShadow: '0 2px 16px #000',
            transition: 'opacity 0.5s',
          }}
        >
          Will be revealed soon
        </div>
      )}
    </div>
  );
};

export default Surprise;
