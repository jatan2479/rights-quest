import React, { useState, useEffect } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';

export default function VoiceInput({ onTranscript, currentLanguage = 'en' }) {
  const [isListening, setIsListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognizer = new SpeechRecognition();
      recognizer.continuous = false;
      recognizer.interimResults = true;
      recognizer.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN';

      recognizer.onstart = () => {
        setIsListening(true);
        setErrorMsg('');
      };

      recognizer.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('');
        if (event.results[0].isFinal) {
          onTranscript(transcript);
        }
      };

      recognizer.onerror = (event) => {
        console.warn('[Web Speech API] Error:', event.error);
        if (event.error === 'not-allowed') {
          setErrorMsg('Microphone access denied. Please enable microphone permissions in your browser.');
        } else {
          setErrorMsg('Voice input paused. You can also type your situation directly.');
        }
        setIsListening(false);
      };

      recognizer.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognizer);
    }
  }, [currentLanguage, onTranscript]);

  const toggleListening = () => {
    if (!recognition) {
      setErrorMsg('Voice input is not supported in this browser. Please use Chrome, Edge, or Brave.');
      setTimeout(() => setErrorMsg(''), 4500);
      return;
    }

    if (isListening) {
      recognition.stop();
    } else {
      try {
        recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN';
        recognition.start();
      } catch (err) {
        console.warn('Recognition start error:', err);
      }
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={toggleListening}
        className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all border ${
          isListening
            ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#B91C1C] animate-pulse ring-2 ring-[#B91C1C]/20'
            : 'bg-white hover:bg-[#FAF8F5] border-[#E2DDD5] text-[#1B365D]'
        }`}
        title={isListening ? 'Stop listening' : 'Speak your issue using microphone'}
      >
        {isListening ? (
          <>
            <span className="w-2 h-2 rounded-full bg-[#B91C1C] animate-ping"></span>
            <Mic className="w-3.5 h-3.5 text-[#B91C1C]" />
            <span className="font-bold">Listening (Speak now)...</span>
          </>
        ) : (
          <>
            <Mic className="w-3.5 h-3.5 text-[#1B365D]" />
            <span>{currentLanguage === 'hi' ? 'बोलकर बताएं' : 'Speak Your Problem'}</span>
          </>
        )}
      </button>

      {errorMsg && (
        <span className="text-[11px] text-[#B91C1C] flex items-center gap-1 animate-fadeIn">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{errorMsg}</span>
        </span>
      )}
    </div>
  );
}
