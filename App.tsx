
import React, { useState } from 'react';
import Header from './components/Header';
import WelcomeScreen from './components/WelcomeScreen';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { Phase } from './types';
import { QUIZ_QUESTIONS } from './constants';

const App: React.FC = () => {
  const [appState, setAppState] = useState<'welcome' | 'quiz' | 'results'>('welcome');
  const [currentPhase, setCurrentPhase] = useState<Phase | null>(null);

  const handleQuizComplete = (answers: { [key: number]: boolean }) => {
    const scores = {
      [Phase.Connect]: 0,
      [Phase.Empower]: 0,
      [Phase.Impact]: 0,
    };

    QUIZ_QUESTIONS.forEach((q, index) => {
      if (answers[index]) {
        scores[q.phase]++;
      }
    });

    let maxScore = -1;
    let resultPhase = Phase.Connect;

    for (const phase in scores) {
      if (scores[phase as Phase] > maxScore) {
        maxScore = scores[phase as Phase];
        resultPhase = phase as Phase;
      }
    }
    
    // Default to Connect if no questions answered affirmatively
    if (maxScore === 0) {
        // Find which phase has the most questions, assume that's the starting point
        const questionCounts = QUIZ_QUESTIONS.reduce((acc, q) => {
            acc[q.phase] = (acc[q.phase] || 0) + 1;
            return acc;
        }, {} as Record<Phase, number>);
        
        if (questionCounts.Connect >= questionCounts.Empower && questionCounts.Connect >= questionCounts.Impact) {
             resultPhase = Phase.Connect;
        } else if (questionCounts.Empower >= questionCounts.Impact) {
            resultPhase = Phase.Empower;
        } else {
            resultPhase = Phase.Impact;
        }
    }


    setCurrentPhase(resultPhase);
    setAppState('results');
  };

  const handleStartQuiz = () => {
    setAppState('quiz');
  };
  
  const handleRestart = () => {
    setAppState('welcome');
    setCurrentPhase(null);
  }

  const renderContent = () => {
    switch (appState) {
      case 'quiz':
        return <Quiz questions={QUIZ_QUESTIONS} onComplete={handleQuizComplete} />;
      case 'results':
        return currentPhase ? <Results phase={currentPhase} onRestart={handleRestart} /> : <div>Loading results...</div>;
      case 'welcome':
      default:
        return <WelcomeScreen onStart={handleStartQuiz} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Bytecode Sustainable Marketing Agency | July 2025</p>
      </footer>
    </div>
  );
};

export default App;
