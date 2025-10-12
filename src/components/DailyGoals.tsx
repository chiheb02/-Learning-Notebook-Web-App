import { useState, useEffect } from 'react';
import { X, Target, Flame } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { database } from '../lib/database';
import { UserSettings } from '../types';

interface DailyGoalsProps {
  onClose: () => void;
  totalEntries: number;
}

export function DailyGoals({ onClose, totalEntries }: DailyGoalsProps) {
  const { user } = useAuth();
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [newGoal, setNewGoal] = useState(10);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;
    try {
      const userSettings = await database.settings.get(user.id);
      setSettings(userSettings);
      setNewGoal(userSettings.daily_goal);
    } catch (error) {
      console.error('Failed to load goals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveGoal = async () => {
    if (!user) return;
    try {
      await database.settings.update(user.id, { daily_goal: newGoal });
      await loadData();
    } catch (error) {
      console.error('Failed to save goal:', error);
    }
  };

  if (loading) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full">
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6 flex justify-between items-center rounded-t-2xl">
          <h2 className="text-2xl font-bold">Daily Goals</h2>
          <button onClick={onClose} className="p-2 hover:bg-green-700 rounded-lg"><X className="w-6 h-6" /></button>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
              <Target className="w-8 h-8 text-blue-600 mb-2" />
              <p className="text-3xl font-bold">{totalEntries}</p>
              <p className="text-sm">Total Words</p>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-6">
              <Flame className="w-8 h-8 text-orange-600 mb-2" />
              <p className="text-3xl font-bold">{settings?.daily_goal || 10}</p>
              <p className="text-sm">Daily Goal</p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Adjust Your Goal</h3>
            <div className="flex items-center space-x-4">
              <input type="range" min="1" max="50" value={newGoal} onChange={(e) => setNewGoal(Number(e.target.value))} className="flex-1" />
              <span className="text-2xl font-bold w-16 text-center">{newGoal}</span>
            </div>
          </div>
          <div className="flex justify-end space-x-3">
            <button onClick={onClose} className="px-6 py-2 border border-gray-300 rounded-lg">Cancel</button>
            <button onClick={handleSaveGoal} className="px-6 py-2 bg-green-600 text-white rounded-lg">Save Goal</button>
          </div>
        </div>
      </div>
    </div>
  );
}
