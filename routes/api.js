const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.API_KEY;
const AI_MODEL = process.env.AI_MODEL;

router.post('/chatbot', async (req, res) => {
  const userMessage = req.body.message;

  // If this is the first message, send a custom introduction
  const isFirstMessage = req.body.isFirstMessage;
  if (isFirstMessage) {
    return res.json({ reply: "Poof! I'm Genie, your magical MNIT assistant. I know everything about MNIT campus, academics, and student life. Ask me anything!" });
  }

  if (!userMessage) {
    return res.status(400).json({ reply: 'Message is required.' });
  }

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: AI_MODEL,
        messages: [
          { role: 'system', content: 'You are Genie, a magical assistant who knows everything about MNIT. You help students with any question about campus, academics, and student life. Always be friendly, magical, and helpful.' },
          { role: 'user', content: userMessage },
        ],
      },
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000', // change to your site domain if deployed
          'X-Title': 'MNIT Chatbot',
        },
      }
    );

    const reply = response.data.choices[0].message.content.trim();
    res.json({ reply });

  } catch (error) {
    console.error('OpenRouter Error:', error?.response?.data || error.message);
    res.status(500).json({ reply: 'Failed to get response from AI.' });
  }
});

module.exports = router;
