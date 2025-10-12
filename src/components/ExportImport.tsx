import { useState } from 'react';
import { X, Download, Upload } from 'lucide-react';
import { Entry } from '../types';

interface ExportImportProps {
  entries: Entry[];
  onClose: () => void;
  onImport: (entries: Entry[]) => Promise<void>;
}

export function ExportImport({ entries, onClose, onImport }: ExportImportProps) {
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState('');

  const exportToJSON = () => {
    const dataStr = JSON.stringify(entries, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `deutschnotes-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError('');
    setImporting(true);
    try {
      const text = await file.text();
      const importedEntries = JSON.parse(text);
      if (!Array.isArray(importedEntries)) throw new Error('Invalid file format');
      await onImport(importedEntries);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to import file');
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-center rounded-t-2xl">
          <h2 className="text-2xl font-bold">Export / Import</h2>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-lg"><X className="w-6 h-6" /></button>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Export Your Data</h3>
            <button onClick={exportToJSON} className="w-full flex items-center justify-center space-x-2 p-4 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 rounded-lg hover:bg-blue-100">
              <Download className="w-5 h-5 text-blue-600" />
              <span>Download JSON</span>
            </button>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Import Data</h3>
            {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">{error}</div>}
            <label className="flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-700 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mb-3" />
              <p className="text-gray-700 dark:text-gray-300 font-medium">{importing ? 'Importing...' : 'Click to upload'}</p>
              <input type="file" accept=".json" onChange={handleFileUpload} disabled={importing} className="hidden" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
