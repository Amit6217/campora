const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

const CHAT_BOT = process.env.CHAT_BOT;

router.post('/chatbot', async (req, res) => {
  const userMessage = req.body.message;

  if (!CHAT_BOT) {
    console.error('CHAT_BOT environment variable not defined');
    return res.status(500).json({ reply: 'Server misconfiguration. Try again later.' });
  }

  if (!userMessage) {
    return res.status(400).json({ reply: 'Question is required.' });
  }

  try {
    const response = await axios.post(
      CHAT_BOT,
      { question: userMessage },
      { timeout: 60000 }
    );
    console.log('User:', userMessage);
    // console.log('Chatbot response:', response.data);
    const answer = response.data?.answer;
    console.log('Genie:', answer);

    if (!answer) {
      return res.status(500).json({ reply: 'No answer returned from chatbot.' });
    }

    return res.json({ reply: answer });
  } catch (error) {
    console.error('Chatbot error:', error.response?.data || error.message);
    return res.status(500).json({ reply: 'Error processing your request. Please try again later.' });
  }
});

module.exports = router;
