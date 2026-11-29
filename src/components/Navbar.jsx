import React from 'react';
import { Shield, BookOpen, Compass, PhoneCall, Languages } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';

export default function Navbar({ onNavigate, currentView, onOpenEmergency, currentLanguage = 'en', onToggleLanguage }) {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <header className="bg-white border-b border-[#DFD9CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Wordmark — no rounded box icon */}
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-[#1B365D] flex items-center justify-center group-hover:bg-[#132845] transition-colors">
              <Shield className="w-4 h-4 text-[#FAF8F5]" />
            </div>
            <div>
              <span className="font-editorial text-lg font-bold tracking-tight text-[#111827]">
                RIGHTS QUEST
              </span>
              <span className="hidden sm:inline ml-2.5 text-[10px] font-mono text-[#9CA3AF]">
                Educational Guidance — Not Legal Counsel
              </span>
            </div>
          </div>

          {/* Center navigation — hairline underline active state */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`text-xs font-semibold transition-colors pb-0.5 ${
                currentView === 'home'
                  ? 'text-[#1B365D] border-b-2 border-[#1B365D]'
                  : 'text-[#6B7280] hover:text-[#111827] border-b-2 border-transparent'
              }`}
            >
              {t.home}
            </button>
            <button
              onClick={() => onNavigate('categories_direct')}
              className={`flex items-center gap-1.5 text-xs font-semibold transition-colors pb-0.5 ${
                currentView === 'mode_a'
                  ? 'text-[#1B365D] border-b-2 border-[#1B365D]'
                  : 'text-[#6B7280] hover:text-[#111827] border-b-2 border-transparent'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              {t.directHelp}
            </button>
            <button
              onClick={() => onNavigate('categories_quest')}
              className={`flex items-center gap-1.5 text-xs font-semibold transition-colors pb-0.5 ${
                currentView === 'mode_b'
                  ? 'text-[#1B365D] border-b-2 border-[#1B365D]'
                  : 'text-[#6B7280] hover:text-[#111827] border-b-2 border-transparent'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-[#C2592B]" />
              {t.theRightsQuest}
            </button>
          </nav>

          {/* Right: Language toggle + Emergency */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#FAF8F5] hover:bg-[#F3EFE8] border border-[#DFD9CE] text-xs font-mono font-bold text-[#1B365D] transition-colors"
              title="Switch language between English and Hindi"
            >
              <Languages className="w-3.5 h-3.5 text-[#C2592B]" />
              <span>{currentLanguage === 'en' ? 'EN | हि' : 'हि | EN'}</span>
            </button>

            <button
              onClick={onOpenEmergency}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-bold transition-colors active:scale-95"
              title="Emergency Helplines: 112 / 1930 / 1800-180-5522"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">112 / 1930</span>
              <span className="sm:hidden">112</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
