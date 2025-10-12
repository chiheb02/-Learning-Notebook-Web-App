import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  levelFilter: string;
  onLevelChange: (level: string) => void;
  themeFilter: string;
  onThemeChange: (theme: string) => void;
  themes: string[];
}

export function SearchBar({
  value,
  onChange,
  levelFilter,
  onLevelChange,
  themeFilter,
  onThemeChange,
  themes,
}: SearchBarProps) {
  const levels = ['All', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search words, translations, or context..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <select
          value={levelFilter}
          onChange={(e) => onLevelChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {levels.map((level) => (
            <option key={level} value={level}>
              {level === 'All' ? 'All Levels' : level}
            </option>
          ))}
        </select>

        <select
          value={themeFilter}
          onChange={(e) => onThemeChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="All">All Themes</option>
          {themes.map((theme) => (
            <option key={theme} value={theme}>
              {theme}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
