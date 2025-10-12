import { CreditCard as Edit2, Trash2, Lightbulb, Clock } from 'lucide-react';
import { Entry } from '../types';

interface EntryCardProps {
  entry: Entry;
  onEdit: (entry: Entry) => void;
  onDelete: (id: string) => void;
  onGetSuggestions: (entry: Entry) => void;
}

export function EntryCard({ entry, onEdit, onDelete, onGetSuggestions }: EntryCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };
  const speakWord = (word) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "de-DE"; // ici allemand, tu peux changer en "fr-FR" ou "en-US"
    speechSynthesis.speak(utterance);
  };
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-1">{entry.word}</h3>
          <p className="text-gray-600">{entry.translation}</p>
          
        </div>
        <div className="flex space-x-2">
          <button onClick={() => speakWord(entry.word)}>🔊</button>
          <button
            onClick={() => onGetSuggestions(entry)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Get AI suggestions"
          >
            <Lightbulb className="w-5 h-5" />
          </button>
          <button
            onClick={() => onEdit(entry)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(entry.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {entry.context && (
        <div className="mb-3 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700 italic">"{entry.context}"</p>
          <button onClick={() => speakWord(entry.context)}>🔊</button>
        </div>
      )}

      {entry.notes && (
        <div className="mb-3">
          <p className="text-sm text-gray-600">{entry.notes}</p>
        </div>
      )}

      <div className="flex flex-wrap gap-2 items-center text-sm">
        {entry.level && (
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
            {entry.level}
          </span>
        )}
        {entry.theme && (
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
            {entry.theme}
          </span>
        )}
        <div className="flex items-center text-gray-500 ml-auto">
          <Clock className="w-4 h-4 mr-1" />
          <span>{formatDate(entry.createdAt)}</span>
        </div>
      </div>
    </div>
  );
}
