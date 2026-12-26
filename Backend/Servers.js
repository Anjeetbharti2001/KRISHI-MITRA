
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get('/', (req, res) => {
  res.send('Krishi Mitra Backend is Running!');
});


app.get('/mandi-prices', async (req, res) => {
  try {
    const response = await fetch(
      'https://api.dharun.dev/v1/mandi?state=Odisha&limit=100'
    );

    if (!response.ok) {
      throw new Error('Mandi API is not responding');
    }

    const data = await response.json();

    res.json(data);

  } catch (error) {
    console.error('Mandi API Error:', error.message);

    res.status(500).json({
      error: 'Unable to fetch mandi prices.'
    });
  }
});


app.post('/ask-ai', async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        error: 'Please enter your question.'
      });
    }

    const response = await ai.models.generateContent({
     model: 'gemini-3.5-flash-lite',
      contents: `You are Krishi Mitra, an agricultural assistant.
      Give helpful farming advice in simple Hindi.
      Farmer's question: ${question}`
    });

    res.json({
      answer: response.text
    });

  } catch (error) {
    console.error('AI Error:', error.message);

    res.status(500).json({
      error: 'AI response could not be generated.'
    });

    
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
