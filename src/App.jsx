import React, { useState, useEffect } from 'react';
import { CONCEPTS_DATA } from './data/conceptsData.js';
import ShowroomHub from './components/showroom/ShowroomHub.jsx';
import PersistentConceptNav from './components/common/PersistentConceptNav.jsx';
import SelectionModal from './components/common/SelectionModal.jsx';
import InstagramGridShowroom from './components/social/InstagramGridShowroom.jsx';
import CommunicationStrategyView from './components/strategy/CommunicationStrategyView.jsx';

// Import all 10 Concept Components
import Concept01BoldCinematic from './components/concepts/Concept01BoldCinematic.jsx';
import Concept02MinimalElegant from './components/concepts/Concept02MinimalElegant.jsx';
import Concept03TropicalLifestyle from './components/concepts/Concept03TropicalLifestyle.jsx';
import Concept04InteractiveDynamic from './components/concepts/Concept04InteractiveDynamic.jsx';
import Concept05StoryDriven from './components/concepts/Concept05StoryDriven.jsx';
import Concept06DarkEditorial from './components/concepts/Concept06DarkEditorial.jsx';
import Concept07ArchitecturalMinimalism from './components/concepts/Concept07ArchitecturalMinimalism.jsx';
import Concept08ModernAbstract from './components/concepts/Concept08ModernAbstract.jsx';
import Concept09ContemporaryMauritian from './components/concepts/Concept09ContemporaryMauritian.jsx';
import Concept10BrutalistMonochrome from './components/concepts/Concept10BrutalistMonochrome.jsx';
import ConceptClientAcquisition from './components/concepts/ConceptClientAcquisition.jsx';

export default function App() {
  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('concept') || urlParams.get('view') === 'acquisition') {
        return 'concept';
      }
      if (urlParams.get('view') === 'strategy' || window.location.hash === '#strategy') {
        return 'strategy';
      }
      if (urlParams.get('view') === 'instagram' || urlParams.get('section') === 'post01' || window.location.hash === '#instagram') {
        return 'instagram';
      }
    }
    return 'hub'; // Default to the 10-concept website showroom hub
  });

  const [activeConceptIndex, setActiveConceptIndex] = useState(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('view') === 'acquisition') {
        const acqIdx = CONCEPTS_DATA.findIndex((c) => c.id === 'concept-acquisition');
        if (acqIdx !== -1) return acqIdx;
      }
      const c = urlParams.get('concept');
      if (c) {
        const idx = CONCEPTS_DATA.findIndex((item) => item.id === c || item.number === c || item.number === `0${c}` || (c === 'acquisition' && item.id === 'concept-acquisition'));
        if (idx !== -1) return idx;
      }
    }
    return 0;
  });
  const [selectedConceptId, setSelectedConceptId] = useState(() => {
    return localStorage.getItem('nxt_lvl_selected_concept') || null;
  });
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem('nxt_lvl_concept_comments');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  // Sync selection to localStorage
  useEffect(() => {
    if (selectedConceptId) {
      localStorage.setItem('nxt_lvl_selected_concept', selectedConceptId);
    } else {
      localStorage.removeItem('nxt_lvl_selected_concept');
    }
  }, [selectedConceptId]);

  // Sync comments to localStorage
  useEffect(() => {
    localStorage.setItem('nxt_lvl_concept_comments', JSON.stringify(comments));
  }, [comments]);

  // Keyboard navigation for concept preview
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (currentView !== 'concept') return;
      if (e.key === 'ArrowLeft') {
        setActiveConceptIndex((prev) => (prev - 1 + CONCEPTS_DATA.length) % CONCEPTS_DATA.length);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'ArrowRight') {
        setActiveConceptIndex((prev) => (prev + 1) % CONCEPTS_DATA.length);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'Escape') {
        setCurrentView('hub');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentView]);

  const handleSelectConcept = (id) => {
    setSelectedConceptId((prev) => (prev === id ? null : id));
  };

  const handleSaveComment = (id, text) => {
    setComments((prev) => ({
      ...prev,
      [id]: text
    }));
  };

  const handleExploreConceptById = (id) => {
    const idx = CONCEPTS_DATA.findIndex((c) => c.id === id);
    if (idx !== -1) {
      setActiveConceptIndex(idx);
      setCurrentView('concept');
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', `?concept=${id}`);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleNavigateIndex = (newIndex) => {
    setActiveConceptIndex(newIndex);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `?concept=${CONCEPTS_DATA[newIndex].id}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const currentConcept = CONCEPTS_DATA[activeConceptIndex];

  // Render the corresponding active concept component
  const renderActiveConceptComponent = () => {
    const props = {
      concept: currentConcept,
      isSelected: selectedConceptId === currentConcept.id,
      onToggleSelect: handleSelectConcept,
      comment: comments[currentConcept.id] || '',
      onSaveComment: handleSaveComment,
      onPrevConcept: () => handleNavigateIndex((activeConceptIndex - 1 + CONCEPTS_DATA.length) % CONCEPTS_DATA.length),
      onNextConcept: () => handleNavigateIndex((activeConceptIndex + 1) % CONCEPTS_DATA.length),
      onBackToHub: () => {
        setCurrentView('hub');
        if (typeof window !== 'undefined') {
          window.history.replaceState(null, '', window.location.pathname);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onOpenSummary: () => setIsSummaryOpen(true)
    };

    switch (currentConcept.id) {
      case 'concept-01': return <Concept01BoldCinematic {...props} />;
      case 'concept-02': return <Concept02MinimalElegant {...props} />;
      case 'concept-03': return <Concept03TropicalLifestyle {...props} />;
      case 'concept-04': return <Concept04InteractiveDynamic {...props} />;
      case 'concept-05': return <Concept05StoryDriven {...props} />;
      case 'concept-06': return <Concept06DarkEditorial {...props} />;
      case 'concept-07': return <Concept07ArchitecturalMinimalism {...props} />;
      case 'concept-08': return <Concept08ModernAbstract {...props} />;
      case 'concept-09': return <Concept09ContemporaryMauritian {...props} />;
      case 'concept-10': return <Concept10BrutalistMonochrome {...props} />;
      case 'concept-acquisition': return <ConceptClientAcquisition {...props} />;
      default: return <Concept01BoldCinematic {...props} />;
    }
  };

  const handleOpenPost01Comparison = () => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '?view=instagram&igGrid=dir-trans-01-editorial-layer&section=post01');
    }
    setCurrentView('instagram');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen">
      {currentView === 'strategy' ? (
        <CommunicationStrategyView
          onBackToHub={() => {
            setCurrentView('hub');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenInstagram={() => {
            setCurrentView('instagram');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenPost01Comparison={handleOpenPost01Comparison}
        />
      ) : currentView === 'instagram' ? (
        <InstagramGridShowroom
          onBackToWebsite={() => {
            setCurrentView('hub');
            if (typeof window !== 'undefined') {
              window.history.replaceState(null, '', window.location.pathname);
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenStrategy={() => {
            setCurrentView('strategy');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : currentView === 'hub' ? (
        <ShowroomHub
          concepts={CONCEPTS_DATA}
          selectedConceptId={selectedConceptId}
          onSelectConcept={handleSelectConcept}
          onExploreConcept={handleExploreConceptById}
          onOpenSummary={() => setIsSummaryOpen(true)}
          onOpenInstagram={() => {
            setCurrentView('instagram');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenPost01Comparison={handleOpenPost01Comparison}
          onOpenStrategy={() => {
            setCurrentView('strategy');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          comments={comments}
        />
      ) : (
        <div>
          {/* Persistent Concept Navigation Bar on top of every concept page */}
          <PersistentConceptNav
            concepts={CONCEPTS_DATA}
            currentIndex={activeConceptIndex}
            onSelectConcept={handleSelectConcept}
            onNavigateIndex={handleNavigateIndex}
            onBackToHub={() => {
              setCurrentView('hub');
              if (typeof window !== 'undefined') {
                window.history.replaceState(null, '', window.location.pathname);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenInstagram={() => {
              setCurrentView('instagram');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            selectedConceptId={selectedConceptId}
            onToggleSelect={handleSelectConcept}
            onOpenFeedback={() => setIsSummaryOpen(true)}
            notesCount={comments[currentConcept.id] ? 1 : 0}
          />

          {/* Active Concept Full Landing Page */}
          <main>
            {renderActiveConceptComponent()}
          </main>
        </div>
      )}

      {/* Client Selection & Handover Summary Modal */}
      <SelectionModal
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
        concepts={CONCEPTS_DATA}
        selectedConceptId={selectedConceptId}
        onSelectConcept={handleSelectConcept}
        comments={comments}
        onSaveComment={handleSaveComment}
        onViewConcept={handleExploreConceptById}
      />
    </div>
  );
}
