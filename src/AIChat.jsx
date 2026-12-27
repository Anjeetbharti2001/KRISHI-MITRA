
import { useState, useRef, useEffect } from 'react';

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

function AIChat() {
  const [question, setQuestion] = useState('');

  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem('krishiChatMessages');

    try {
      return savedMessages ? JSON.parse(savedMessages) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const speechRef = useRef(null);
  const speakingRef = useRef(false);
  const chatEndRef = useRef(null);

  // Stop AI Voice
  function stopSpeaking() {
    speakingRef.current = false;

    if (speechRef.current) {
      speechRef.current.onend = null;
      speechRef.current.onerror = null;
      speechRef.current = null;
    }

    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }

  // Start AI Voice
  function speakAnswer(text) {
    if (!('speechSynthesis' in window)) {
      alert('Voice is not supported in this browser.');
      return;
    }

    stopSpeaking();

    const speech = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();

    speech.voice = voices.find(
      (voice) => voice.lang === 'hi-IN'
    );

    speech.lang = 'hi-IN';
    speech.rate = 0.85;
    speech.volume = 1;
    speech.pitch = 1;

    speechRef.current = speech;
    speakingRef.current = true;

    speech.onstart = () => {
      if (speechRef.current === speech) {
        setIsSpeaking(true);
      }
    };

    speech.onend = () => {
      if (speechRef.current === speech) {
        speechRef.current = null;
        speakingRef.current = false;
        setIsSpeaking(false);
      }
    };

    speech.onerror = (event) => {
      console.log('Voice Error:', event.error);

      if (speechRef.current === speech) {
        speechRef.current = null;
        speakingRef.current = false;
        setIsSpeaking(false);
      }
    };

    window.speechSynthesis.speak(speech);
  }

  // Toggle Listen / Stop
  function toggleSpeech(text) {
    if (speakingRef.current) {
      stopSpeaking();
    } else {
      speakAnswer(text);
    }
  }

  // Voice Input
  function startListening() {
    if (!SpeechRecognition) {
      alert('Voice recognition is not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = 'hi-IN';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert('Voice recognition failed. Please try again.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }

  // Auto Scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages, loading]);

  // Save Chat History
  useEffect(() => {
    localStorage.setItem(
      'krishiChatMessages',
      JSON.stringify(messages)
    );
  }, [messages]);

  // Ask AI Question
  async function askQuestion() {
    if (!question.trim() || loading) return;

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: userQuestion }
    ]);

    setQuestion('');
    setLoading(true);

    try {
      const response = await fetch(
        'https://krishi-mitra-backend-qu51.onrender.com/ask-ai',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            question: userQuestion
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Something went wrong'
        );
      }

      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: data.answer }
      ]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: 'Error: ' + error.message
        }
      ]);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai-chat">

      <h2>🤖 Krishi Mitra AI Assistant</h2>

      <button
        className="clear-chat"
        onClick={() => {
          const confirmClear = window.confirm(
            'Are you sure you want to clear all chat messages?'
          );

          if (confirmClear) {
            stopSpeaking();
            setMessages([]);
            localStorage.removeItem('krishiChatMessages');
          }
        }}
      >
        🗑️ Clear Chat
      </button>

      <div className="chat-messages">

        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.role}`}
          >

            <strong>
              {message.role === 'user'
                ? 'You'
                : '🌾 Krishi Mitra'}
            </strong>

            <p>{message.text}</p>

            {message.role === 'ai' && (
              <button
                onClick={() => toggleSpeech(message.text)}
              >
                {isSpeaking
                  ? '⏹ Stop'
                  : '🔊 Listen'}
              </button>
            )}

          </div>
        ))}

        {loading && (
          <div className="message ai">
            <strong>🌾 Krishi Mitra</strong>

            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}

        <div ref={chatEndRef}></div>

      </div>

      <div className="chat-input">

        <input
          type="text"
          placeholder="Ask your farming question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') askQuestion();
          }}
        />

        <button
          onClick={askQuestion}
          disabled={loading}
        >
          {loading ? 'Wait...' : 'Send'}
        </button>

        <button
          className="voice-button"
          onClick={startListening}
          disabled={loading || isListening}
        >
          {isListening
            ? '🎙️ Listening...'
            : '🎤 Voice'}
        </button>

      </div>
    </div>
  );
}

export default AIChat;
