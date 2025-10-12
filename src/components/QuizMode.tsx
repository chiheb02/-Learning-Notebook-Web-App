import { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { Entry } from '../types';

interface QuizModeProps {
  entries: Entry[];
  onClose: () => void;
  onComplete: (results: { correct: number; total: number }) => void;
}

export function QuizMode({ entries, onClose, onComplete }: QuizModeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [quizEntries, setQuizEntries] = useState<Entry[]>([]);

  useEffect(() => {
    const shuffled = [...entries].sort(() => Math.random() - 0.5);
    setQuizEntries(shuffled.slice(0, Math.min(10, shuffled.length)));
  }, [entries]);

  const currentEntry = quizEntries[currentIndex];
  const isComplete = currentIndex >= quizEntries.length;

  const handleAnswer = (correct: boolean) => {
    setResults([...results, correct]);
    if (currentIndex + 1 >= quizEntries.length) {
      const correctCount = [...results, correct].filter(r => r).length;
      onComplete({ correct: correctCount, total: quizEntries.length });
    } else {
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        setShowAnswer(false);
      }, 1000);
    }
  };

  if (quizEntries.length === 0) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">No entries available</p>
          <button onClick={onClose} className="px-6 py-2 bg-blue-600 text-white rounded-lg">Close</button>
        </div>
      </div>
    );
  }

  if (isComplete) {
    const correctCount = results.filter(r => r).length;
    const percentage = Math.round((correctCount / results.length) * 100);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full p-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-center">Quiz Complete!</h2>
          <div className="grid grid-cols-3 gap-4 text-center mb-6">
            <div><p className="text-3xl font-bold text-blue-600">{correctCount}</p><p className="text-sm">Correct</p></div>
            <div><p className="text-3xl font-bold">{results.length}</p><p className="text-sm">Total</p></div>
            <div><p className="text-3xl font-bold text-green-600">{percentage}%</p><p className="text-sm">Score</p></div>
          </div>
          <button onClick={onClose} className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg">Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full">
        <div className="bg-blue-600 text-white p-6 flex justify-between items-center rounded-t-2xl">
          <h2 className="text-2xl font-bold">Quiz {currentIndex + 1}/{quizEntries.length}</h2>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-lg"><X className="w-6 h-6" /></button>
        </div>
        <div className="p-8">
          <h3 className="text-4xl font-bold text-center mb-8">{currentEntry.translation}</h3>
          {!showAnswer ? (
            <button onClick={() => setShowAnswer(true)} className="w-full py-4 bg-blue-600 text-white rounded-lg">Show Answer</button>
          ) : (
            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 rounded-xl p-6 text-center">
                <p className="text-3xl font-bold text-green-900 dark:text-green-300">{currentEntry.word}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => handleAnswer(false)} className="py-3 bg-red-100 text-red-700 rounded-lg">Incorrect</button>
                <button onClick={() => handleAnswer(true)} className="py-3 bg-green-100 text-green-700 rounded-lg">Correct</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
