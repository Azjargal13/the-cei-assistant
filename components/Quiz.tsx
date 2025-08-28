
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (answers: { [key: number]: boolean }) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [answers, setAnswers] = useState<{ [key: number]: boolean }>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleAnswer = (answer: boolean) => {
    const newAnswers = { ...answers, [currentQuestionIndex]: answer };
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onComplete(newAnswers);
    }
  };
  
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-200">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-emerald-600 mb-2">Question {currentQuestionIndex + 1} of {questions.length}</h3>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.3s ease-in-out' }}></div>
        </div>
      </div>

      <p className="text-2xl font-medium text-gray-700 mb-8 min-h-[6rem] flex items-center">
        {questions[currentQuestionIndex].text}
      </p>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => handleAnswer(true)}
          className="w-32 text-lg bg-emerald-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-emerald-600 transition-all transform hover:scale-105"
        >
          Yes
        </button>
        <button
          onClick={() => handleAnswer(false)}
          className="w-32 text-lg bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition-all transform hover:scale-105"
        >
          No
        </button>
      </div>
    </div>
  );
};

export default Quiz;
