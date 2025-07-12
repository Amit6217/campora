document.addEventListener('DOMContentLoaded', function () {
    const chatbotToggleBtn = document.querySelector('.chatbot-toggle');
    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotCloseBtn = document.querySelector('.chatbot-close');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSendBtn = chatbotContainer ? chatbotContainer.querySelector('.chatbot-footer button') : null;
    let introShown = false;
  
    // Toggle open
    if (chatbotToggleBtn && chatbotContainer) {
      chatbotToggleBtn.addEventListener('click', function () {
        chatbotContainer.style.display = 'flex';
        chatbotInput.focus();
        if (!introShown) {
          fetch('/api/chatbot', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ isFirstMessage: true, message: '' })
          })
            .then(res => res.json())
            .then(data => {
              appendMessage(data.reply || 'Hello! I am Genie, your magical MNIT assistant.', 'bot');
              introShown = true;
            })
            .catch(() => {
              appendMessage('Hello! I am Genie, your magical MNIT assistant.', 'bot');
              introShown = true;
            });
        }
      });
    }
  
    // Close button
    if (chatbotCloseBtn && chatbotContainer) {
      chatbotCloseBtn.addEventListener('click', function () {
        chatbotContainer.style.display = 'none';
      });
    }
  
    // Enter key send
    if (chatbotInput) {
      chatbotInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') sendMessage();
      });
    }
  
    // Send button
    if (chatbotSendBtn) {
      chatbotSendBtn.addEventListener('click', sendMessage);
    }
  });
  
  function sendMessage() {
    const input = document.getElementById('chatbot-input');
    const body = document.getElementById('chatbot-body');
    const text = input.value.trim();
    if (!text) return;
  
    // Show user message
    appendMessage(text, 'user');
  
    // Typing indicator
    const typing = document.createElement('div');
    typing.className = 'chatbot-msg bot-msg typing';
    typing.innerHTML = '<span class="typing-dots">...</span>';
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
  
    // Clear input
    input.value = '';
  
    // Send to backend
    fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    })
      .then(res => res.json())
      .then(data => {
        typing.remove();
        appendMessage(data.reply || 'No response received.', 'bot');
      })
      .catch(err => {
        typing.remove();
        appendMessage('Sorry, something went wrong.', 'bot');
        console.error(err);
      });
  }
  
  // Append message bubble
  function appendMessage(msg, sender) {
    const body = document.getElementById('chatbot-body');
    const div = document.createElement('div');
    div.className = `chatbot-msg ${sender}-msg`;
    div.textContent = msg;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }
  