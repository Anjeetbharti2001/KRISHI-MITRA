# Krishi Mitra – Project Documentation

## 1. Project Overview

**Krishi Mitra** is an AI-powered farmer assistance application designed to help farmers access useful agricultural information through a simple and user-friendly interface.

The application provides weather information, live Odisha mandi prices, and AI-powered agricultural guidance in Hindi.

**Live Demo:** https://krishi-mitra-c66c.vercel.app/

**GitHub Repository:** https://github.com/Anjeetbharti2001/KRISHI-MITRA

## 2. Problem Statement

Farmers often face difficulties accessing timely and useful agricultural information.

Some common challenges include:

- Difficulty accessing local market price information.
- Lack of easily understandable agricultural guidance.
- Difficulty finding relevant weather information.
- Language barriers when using digital agricultural services.

These challenges can affect farmers' ability to make informed decisions.

## 3. Proposed Solution

Krishi Mitra aims to provide farmers with an accessible digital assistant.

The application offers:

- Weather information through a search-based interface.
- Live Odisha mandi price information using an external mandi API.
- AI-powered agricultural assistance using Google Gemini.
- Hindi-language responses for easier understanding.
- Voice input and manual voice output for convenient interaction.

## 4. Key Features

### 4.1 Weather Information
- Search for weather information.
- View weather conditions through the application interface.

### 4.2 Live Mandi Prices
- Fetches mandi price information from an external API.
- Displays available crop prices from Odisha markets.
- Allows users to filter prices by location.

### 4.3 AI Farmer Assistant
- Provides agricultural guidance in simple Hindi.
- Uses Google Gemini API for AI-generated responses.
- Allows users to ask agricultural questions.

### 4.4 Voice Interaction
- Supports voice input through browser speech recognition.
- Supports manual text-to-speech output.
- Provides Hindi voice output where supported by the browser.

### 4.5 Chat History
- Stores chat history in browser local storage.
- Allows users to clear previous conversations.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tool |
| JavaScript | Application logic |
| HTML and CSS | Structure and styling |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Google Gemini API | AI-powered responses |
| Mandi API | Market price information |
| Browser Speech API | Voice interaction |
| Local Storage | Chat history storage |
| Vercel | Frontend deployment |

## 6. System Architecture

Krishi Mitra follows a frontend-backend architecture.

### Architecture Flow

1. The farmer interacts with the React frontend.
2. Weather and mandi information are requested through their respective data sources.
3. AI questions are sent from the frontend to the Express backend.
4. The backend communicates with the Google Gemini API.
5. Gemini generates an agricultural response.
6. The backend returns the response to the frontend.
7. The user receives the information through the application interface.

### Architecture Diagram

```text
             FARMER / USER
                   |
                   v
          REACT FRONTEND
             (Vite)
                   |
          -------------------
          |        |        |
          v        v        v
       Weather   Mandi    AI Chat
        Data     API        |
                            v
                     EXPRESS BACKEND
                            |
                            v
                      GEMINI API
                            |
                            v
                    AI RESPONSE
                            |
                            v
                     REACT FRONTEND
                            |
                            v
                         USER
```

## 7. Limitations

- Mandi information depends on the availability and accuracy of the external API.
- Currently, the mandi price feature focuses on Odisha.
- AI-generated agricultural advice may not always be completely accurate.
- Weather information depends on the configured weather data provider.
- Voice features depend on browser and device support.
- Chat history is stored locally in the user's browser.
- A working backend and valid API configuration are required for AI functionality.

## 8. Future Scope

Possible future improvements include:

- Support for more Indian states and local markets.
- More regional Indian languages.
- Crop disease identification using images.
- Improved personalized farming recommendations.
- Better mobile accessibility.
- Additional agricultural data integrations.

## 9. Project Objective

The main objective of Krishi Mitra is to make useful agricultural information more accessible to farmers through AI and web technology.

The project aims to support farmers with accessible information and easier digital interaction.

## 10. Developer

**Anjeet Bharti**

B.Tech – Computer Science Engineering

GitHub: https://github.com/Anjeetbharti2001

## 11. Conclusion

Krishi Mitra is an attempt to combine web development, AI technology, and agricultural information into one accessible platform.

It demonstrates how technology can be used to address practical problems and create useful digital solutions for farmers.
