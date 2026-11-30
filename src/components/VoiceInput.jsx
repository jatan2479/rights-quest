import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SPEECH_LANGS = [
  { code: 'en', bcp47: 'en-IN', label: 'EN' },
  { code: 'hi', bcp47: 'hi-IN', label: 'हिं' },
  { code: 'mr', bcp47: 'mr-IN', label: 'मरा' }
];

export default function VoiceInput({ onTranscript, currentText = '', currentLanguage }) {
  const { language, t } = useLanguage();
  const activeSiteLang = currentLanguage || language || 'en';

  const [speechLang, setSpeechLang] = useState(activeSiteLang);
  const [isListening, setIsListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [interimPreview, setInterimPreview] = useState('');

  const recognitionRef = useRef(null);
  const baseTextRef = useRef('');
  const isListeningRef = useRef(false);
  const onTranscriptRef = useRef(onTranscript);
  const currentTextRef = useRef(currentText);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    currentTextRef.current = currentText;
  }, [currentText]);

  // Sync speech language when site language changes (if not currently listening)
  useEffect(() => {
    if (!isListeningRef.current) {
      setSpeechLang(activeSiteLang);
    }
  }, [activeSiteLang]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognizer = new SpeechRecognition();
    recognizer.continuous = true;
    recognizer.interimResults = true;
    recognizer.maxAlternatives = 1;

    const selected = SPEECH_LANGS.find((l) => l.code === speechLang) || SPEECH_LANGS[0];
    recognizer.lang = selected.bcp47;

    recognizer.onstart = () => {
      isListeningRef.current = true;
      setIsListening(true);
      setErrorMsg('');
      setInterimPreview('');
    };

    recognizer.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        const piece = result[0]?.transcript || '';
        if (result.isFinal) {
          finalTranscript += piece;
        } else {
          interimTranscript += piece;
        }
      }

      setInterimPreview(interimTranscript.trim());

      const sessionCombined = `${finalTranscript}${interimTranscript}`.trim();
      const base = baseTextRef.current;
      const fullText = base
        ? sessionCombined
          ? `${base} ${sessionCombined}`
          : base
        : sessionCombined;

      if (onTranscriptRef.current) {
        onTranscriptRef.current(fullText, {
          isStreaming: true,
          hasInterim: interimTranscript.length > 0
        });
      }
    };

    recognizer.onerror = (event) => {
      if (event.error === 'no-speech') return; // ignore brief silence in continuous mode
      console.warn('[VoiceInput] Speech recognition error:', event.error);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setErrorMsg(t.voiceMicDenied);
      } else {
        setErrorMsg(t.voicePaused);
      }
      isListeningRef.current = false;
      setIsListening(false);
      setInterimPreview('');
    };

    recognizer.onend = () => {
      isListeningRef.current = false;
      setIsListening(false);
      setInterimPreview('');
    };

    recognitionRef.current = recognizer;

    return () => {
      try {
        recognizer.abort();
      } catch {
        // Ignore cleanup abort errors
      }
    };
  }, [speechLang, t.voiceMicDenied, t.voicePaused]);

  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition || !recognitionRef.current) {
      setErrorMsg(t.voiceNotSupported);
      setTimeout(() => setErrorMsg(''), 4500);
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current.stop();
      } catch {
        isListeningRef.current = false;
        setIsListening(false);
      }
    } else {
      try {
        // Snapshot existing textarea content before starting new streaming dictation
        baseTextRef.current = (currentTextRef.current || '').trim();
        const selected = SPEECH_LANGS.find((l) => l.code === speechLang) || SPEECH_LANGS[0];
        recognitionRef.current.lang = selected.bcp47;
        recognitionRef.current.start();
      } catch (err) {
        console.warn('Recognition start error:', err);
      }
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      {/* Compact Speech Language Selector (EN / हिं / मरा) */}
      <div
        className="inline-flex items-center bg-[#FAF8F5] border border-[#E5DFD5] rounded-md p-0.5"
        title="Speech dictation language (English/Hinglish, Hindi, Marathi)"
      >
        {SPEECH_LANGS.map((lang) => {
          const active = speechLang === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              disabled={isListening}
              onClick={() => setSpeechLang(lang.code)}
              className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
                active
                  ? 'bg-[#1B365D] text-white'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              {lang.label}
            </button>
          );
        })}
      </div>

      {/* Live Streaming Mic Button */}
      <button
        type="button"
        onClick={toggleListening}
        className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all border cursor-pointer ${
          isListening
            ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#B91C1C] ring-2 ring-[#B91C1C]/20 shadow-xs'
            : 'bg-white hover:bg-[#FAF8F5] border-[#E5DFD5] text-[#1B365D]'
        }`}
        title={isListening ? 'Stop dictation' : t.speakButton}
      >
        {isListening ? (
          <>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B91C1C] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#B91C1C]"></span>
            </span>
            <MicOff className="w-3.5 h-3.5 text-[#B91C1C]" />
            <span className="font-bold">{t.listening}</span>
          </>
        ) : (
          <>
            <Mic className="w-3.5 h-3.5 text-[#1B365D]" />
            <span>{t.speakButton}</span>
          </>
        )}
      </button>

      {isListening && interimPreview && (
        <span className="text-[11px] text-[#6B7280] italic max-w-[160px] truncate">
          “{interimPreview}”
        </span>
      )}

      {errorMsg && (
        <span className="text-[11px] text-[#B91C1C] flex items-center gap-1 animate-fadeIn">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{errorMsg}</span>
        </span>
      )}
    </div>
  );
}
