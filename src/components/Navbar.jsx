import React from 'react';
import { Shield, BookOpen, Compass, PhoneCall, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ onNavigate, currentView, onOpenEmergency }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="bg-white border-b border-[#E5DFD5]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16 gap-2">

          {/* Wordmark */}
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#1B365D] flex items-center justify-center rounded-md group-hover:bg-[#132845] transition-colors">
              <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FAF8F5]" />
            </div>
            <div>
              <span className="font-editorial text-base sm:text-lg font-bold tracking-tight text-[#111827]">
                RIGHTS QUEST
              </span>
              <span className="hidden lg:inline ml-2.5 text-xs text-[#6B7280] font-medium">
                {t.portalSub}
              </span>
            </div>
          </div>

          {/* Center navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm font-semibold transition-colors pb-0.5 cursor-pointer ${
                currentView === 'home'
                  ? 'text-[#1B365D] border-b-2 border-[#1B365D]'
                  : 'text-[#6B7280] hover:text-[#111827] border-b-2 border-transparent'
              }`}
            >
              {t.home}
            </button>
            <button
              onClick={() => onNavigate('categories_direct')}
              className={`flex items-center gap-1.5 text-sm font-semibold transition-colors pb-0.5 cursor-pointer ${
                currentView === 'mode_a'
                  ? 'text-[#1B365D] border-b-2 border-[#1B365D]'
                  : 'text-[#6B7280] hover:text-[#111827] border-b-2 border-transparent'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              {t.directHelp}
            </button>
            <button
              onClick={() => onNavigate('categories_quest')}
              className={`flex items-center gap-1.5 text-sm font-semibold transition-colors pb-0.5 cursor-pointer ${
                currentView === 'mode_b'
                  ? 'text-[#1B365D] border-b-2 border-[#1B365D]'
                  : 'text-[#6B7280] hover:text-[#111827] border-b-2 border-transparent'
              }`}
            >
              <Compass className="w-4 h-4 text-[#C2592B]" />
              {t.theRightsQuest}
            </button>
          </nav>

          {/* Right: 3-Language Switcher (EN | हिंदी | मराठी) + Emergency */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div
              className="inline-flex items-center bg-[#FAF8F5] border border-[#E5DFD5] rounded-lg p-0.5"
              role="group"
              aria-label="Language Switcher"
            >
              <Languages className="w-3.5 h-3.5 text-[#C2592B] ml-2 mr-1 hidden sm:inline" />
              {[
                { code: 'en', label: 'EN' },
                { code: 'hi', label: 'हिंदी' },
                { code: 'mr', label: 'मराठी' }
              ].map((item) => {
                const isActive = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage(item.code)}
                    className={`px-1.5 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1B365D] text-white shadow-xs'
                        : 'text-[#4B5563] hover:text-[#111827] hover:bg-white/60'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={onOpenEmergency}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white text-[11px] sm:text-xs font-bold rounded-lg transition-colors active:scale-95 cursor-pointer shrink-0"
              title={t.emergencyTitle}
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{t.emergencyShort}</span>
              <span className="sm:hidden">112</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
