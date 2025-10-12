import { useState, useEffect } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { Entry } from '../types';
import { storage } from '../lib/storage';
import { getBotpressSuggestions } from '../lib/botpress';
import { SearchBar } from './SearchBar';
import { EntryCard } from './EntryCard';
import { EntryModal } from './EntryModal';

export function Dashboard() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<Entry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');
  const [themeFilter, setThemeFilter] = useState('All');
  const [modalEntry, setModalEntry] = useState<Entry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [suggestionEntry, setSuggestionEntry] = useState<Entry | null>(null);
  const [suggestions, setSuggestions] = useState('');
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  useEffect(() => {
    loadEntries();
  }, []);

  useEffect(() => {
    filterEntries();
  }, [entries, searchTerm, levelFilter, themeFilter]);

  const loadEntries = () => {
    const loadedEntries = storage.getEntries();
    setEntries(loadedEntries);
  };

  const filterEntries = () => {
    let filtered = [...entries];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.word.toLowerCase().includes(term) ||
          e.translation.toLowerCase().includes(term) ||
          e.context?.toLowerCase().includes(term) ||
          e.notes?.toLowerCase().includes(term)
      );
    }

    if (levelFilter !== 'All') {
      filtered = filtered.filter((e) => e.level === levelFilter);
    }

    if (themeFilter !== 'All') {
      filtered = filtered.filter((e) => e.theme === themeFilter);
    }

    filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    setFilteredEntries(filtered);
  };

  const getUniqueThemes = (): string[] => {
    const themes = entries.map((e) => e.theme).filter((t): t is string => !!t);
    return Array.from(new Set(themes)).sort();
  };

  const handleSave = (entryData: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (modalEntry) {
      const updatedEntries = entries.map((e) =>
        e.id === modalEntry.id
          ? { ...e, ...entryData, updatedAt: new Date() }
          : e
      );
      setEntries(updatedEntries);
      storage.saveEntries(updatedEntries);
    } else {
      const newEntry: Entry = {
        id: crypto.randomUUID(),
        ...entryData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const updatedEntries = [...entries, newEntry];
      setEntries(updatedEntries);
      storage.saveEntries(updatedEntries);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      const updatedEntries = entries.filter((e) => e.id !== id);
      setEntries(updatedEntries);
      storage.saveEntries(updatedEntries);
    }
  };

  const handleGetSuggestions = async (entry: Entry) => {
    setSuggestionEntry(entry);
    setLoadingSuggestions(true);
    setSuggestions('');

    try {
      const result = await getBotpressSuggestions(entry.word, entry.context);
      setSuggestions(result);
    } catch (error) {
      setSuggestions('Unable to fetch suggestions. Please try again later.');
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const openModal = (entry: Entry | null = null) => {
    setModalEntry(entry);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setModalEntry(null);
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">My German Notes</h2>
            <p className="text-gray-600 mt-1">
              {entries.length} {entries.length === 1 ? 'entry' : 'entries'} saved
            </p>
          </div>
          <button
            onClick={() => openModal()}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 shadow-md hover:shadow-lg"
          >
            <Plus className="w-5 h-5" />
            <span>Add Entry</span>
          </button>
        </div>

        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          levelFilter={levelFilter}
          onLevelChange={setLevelFilter}
          themeFilter={themeFilter}
          onThemeChange={setThemeFilter}
          themes={getUniqueThemes()}
        />
      </div>

      {suggestionEntry && (
        <div className="mb-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-6 border border-blue-200">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-900">
                AI Suggestions for "{suggestionEntry.word}"
              </h3>
            </div>
            <button
              onClick={() => setSuggestionEntry(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              <Plus className="w-5 h-5 rotate-45" />
            </button>
          </div>
          {loadingSuggestions ? (
            <div className="flex items-center space-x-2 text-gray-600">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600" />
              <span>Generating suggestions...</span>
            </div>
          ) : (
            <div className="text-gray-700 whitespace-pre-wrap">{suggestions}</div>
          )}
        </div>
      )}

      {filteredEntries.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-gray-400 mb-4">
            <Plus className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            {entries.length === 0
              ? 'No entries yet'
              : 'No entries match your filters'}
          </h3>
          <p className="text-gray-500">
            {entries.length === 0
              ? 'Start building your German vocabulary by adding your first entry'
              : 'Try adjusting your search or filters'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              onEdit={openModal}
              onDelete={handleDelete}
              onGetSuggestions={handleGetSuggestions}
            />
          ))}
        </div>
      )}

      {isModalOpen && (
        <EntryModal entry={modalEntry} onClose={closeModal} onSave={handleSave} />
      )}
    </div>
  );
}
