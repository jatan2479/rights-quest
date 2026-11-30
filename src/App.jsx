import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeHero from './components/HomeHero';
import CategoryPicker from './components/CategoryPicker';
import GrammarModal from './components/GrammarModal';
import EmergencyModal from './components/EmergencyModal';
import ArchitectureAuditModal from './components/ArchitectureAuditModal';
import LegalDrawer from './components/LegalDrawer';
import LearnNormally from './components/ModeA/LearnNormally';
import QuestGame from './components/ModeB/QuestGame';
import { ISSUE_CATEGORIES } from './data/categories';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  // Navigation states: 'home' | 'category_picker' | 'mode_a' | 'mode_b'
  const [currentView, setCurrentView] = useState('home');
  const [chosenMode, setChosenMode] = useState('mode_a');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [customDescription, setCustomDescription] = useState('');
  const [customAnalysis, setCustomAnalysis] = useState(null);

  // Global Trilingual State
  const { language: currentLanguage, toggleLanguage } = useLanguage();

  // PII Scrubbing Metrics
  const [piiScrubCount, setPiiScrubCount] = useState(0);

  // Modals
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [isGrammarOpen, setIsGrammarOpen] = useState(false);
  const [grammarTextToPolish, setGrammarTextToPolish] = useState('');
  const [grammarCallback, setGrammarCallback] = useState(null);

  // Global Legal Drawer
  const [globalCitationId, setGlobalCitationId] = useState(null);
  const [isGlobalDrawerOpen, setIsGlobalDrawerOpen] = useState(false);

  const handlePiiScrubbed = (count) => setPiiScrubCount(prev => prev + count);

  const handleDirectHelpWithText = (text, categoryId, analyzedData = null) => {
    if (text) setCustomDescription(text);
    if (analyzedData) {
      setCustomAnalysis(analyzedData);
      const cat = ISSUE_CATEGORIES.find(c => c.id === categoryId) || {
        id: analyzedData.id || categoryId || 'other_issue',
        title: analyzedData.customTitle || analyzedData.title || 'Custom Situation Assessment',
        badge: analyzedData.badge || 'Verified Indian Law',
        hasFictionalQuest: true
      };
      setSelectedCategory(cat);
    } else {
      setCustomAnalysis(null);
      const cat = categoryId
        ? (ISSUE_CATEGORIES.find(c => c.id === categoryId) || ISSUE_CATEGORIES.find(c => c.id === 'other_issue'))
        : null;
      setSelectedCategory(cat);
    }
    setChosenMode('mode_a');
    setCurrentView('mode_a');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuestWithText = (text, categoryId, analyzedData = null) => {
    setCustomDescription(text || '');
    if (analyzedData) {
      setCustomAnalysis(analyzedData);
      const cat = ISSUE_CATEGORIES.find(c => c.id === categoryId) || {
        id: analyzedData.id || categoryId || 'other_issue',
        title: analyzedData.customTitle || analyzedData.title || 'Custom Situation Assessment',
        badge: analyzedData.badge || 'Verified Indian Law',
        hasFictionalQuest: true
      };
      setSelectedCategory(cat);
    } else {
      setCustomAnalysis(null);
      const cat = categoryId
        ? (ISSUE_CATEGORIES.find(c => c.id === categoryId) || ISSUE_CATEGORIES.find(c => c.id === 'other_issue'))
        : null;
      setSelectedCategory(cat);
    }
    setChosenMode('mode_b');
    setCurrentView('mode_b');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryProceed = (customText) => {
    if (customText) setCustomDescription(customText);
    setCurrentView(chosenMode === 'mode_a' ? 'mode_a' : 'mode_b');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scenario index launches direct help for a category
  const handleLaunchScenario = (categoryId) => {
    const cat = ISSUE_CATEGORIES.find(c => c.id === categoryId) || ISSUE_CATEGORIES[0];
    setSelectedCategory(cat);
    setChosenMode('mode_a');
    setCurrentView('mode_a');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGrammarModal = (text, onApproved) => {
    setGrammarTextToPolish(text);
    setGrammarCallback(() => onApproved);
    setIsGrammarOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#111827] flex flex-col selection:bg-[#1B365D] selection:text-white overflow-x-hidden">

      {/* Sticky header - Hidden when inside The Rights Quest for true 100% immersive theater mode */}
      {currentView !== 'mode_b' && (
        <div className="sticky top-0 z-40">
          <Navbar
            currentView={currentView}
            currentLanguage={currentLanguage}
            onToggleLanguage={toggleLanguage}
            onNavigate={(view) => {
              if (view === 'home') setCurrentView('home');
              else if (view === 'categories_direct') {
                setSelectedCategory(null);
                setChosenMode('mode_a');
                setCurrentView('mode_a');
              } else if (view === 'categories_quest') {
                setCustomDescription('');
                setChosenMode('mode_b');
                setCurrentView('mode_b');
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenEmergency={() => setIsEmergencyOpen(true)}
          />
        </div>
      )}

      {/* Main content */}
      <main className="flex-1">

        {/* HOME — Streamlined: Asymmetric Hero */}
        {currentView === 'home' && (
          <div>
            <HomeHero
              currentLanguage={currentLanguage}
              onDirectHelpWithText={handleDirectHelpWithText}
              onQuestWithText={handleQuestWithText}
              onOpenEmergency={() => setIsEmergencyOpen(true)}
              onPiiScrubbed={handlePiiScrubbed}
            />
          </div>
        )}

        {/* CATEGORY PICKER (Used if explicitly routed) */}
        {currentView === 'category_picker' && (
          <CategoryPicker
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onProceed={handleCategoryProceed}
            chosenMode={chosenMode}
            onOpenGrammarModal={handleOpenGrammarModal}
          />
        )}

        {/* MODE A: Direct Help Workspace */}
        {currentView === 'mode_a' && (
          <LearnNormally
            selectedCategory={selectedCategory}
            customDescription={customDescription}
            initialAnalysis={customAnalysis}
            onSwitchToQuest={() => {
              setChosenMode('mode_b');
              setCurrentView('mode_b');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBackToCategories={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* MODE B: Interactive Quest */}
        {currentView === 'mode_b' && (
          <QuestGame
            selectedCategory={selectedCategory}
            customDescription={customDescription}
            initialAnalysis={customAnalysis}
            onExitQuest={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSwitchToModeA={() => {
              setChosenMode('mode_a');
              setCurrentView('mode_a');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

      </main>

      {/* Footer - Hidden when inside The Rights Quest */}
      {currentView !== 'mode_b' && <Footer isHomePage={currentView === 'home'} />}

      {/* Global Legal Citation Drawer */}
      <LegalDrawer
        isOpen={isGlobalDrawerOpen}
        citationId={globalCitationId}
        onClose={() => setIsGlobalDrawerOpen(false)}
      />

      {/* Emergency Modal */}
      <EmergencyModal isOpen={isEmergencyOpen} onClose={() => setIsEmergencyOpen(false)} />

      {/* AWS Architecture & Legal Audit Modal */}
      <ArchitectureAuditModal
        isOpen={isAuditModalOpen}
        piiScrubCount={piiScrubCount}
        onClose={() => setIsAuditModalOpen(false)}
      />

      {/* Grammar Correction Modal */}
      <GrammarModal
        isOpen={isGrammarOpen}
        originalText={grammarTextToPolish}
        onClose={() => setIsGrammarOpen(false)}
        onApprove={(polishedText) => {
          if (grammarCallback) grammarCallback(polishedText);
        }}
      />

    </div>
  );
}
