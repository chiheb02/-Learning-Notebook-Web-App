import { useEffect, useState } from 'react';
import { X, TrendingUp, Award, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { database } from '../lib/database';
import { UserStatistics as UserStats } from '../types';

interface StatisticsProps {
  onClose: () => void;
  totalEntries: number;
}

export function Statistics({ onClose, totalEntries }: StatisticsProps) {
  const { user } = useAuth();
  const [stats, setStats] = useState<UserStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadStatistics();
    }
  }, [user]);

  const loadStatistics = async () => {
    if (!user) return;
    try {
      const data = await database.statistics.getRecent(user.id, 30);
      setStats(data);
    } catch (error) {
      console.error('Failed to load statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalWordsLearned = stats.reduce((sum, s) => sum + s.words_learned, 0);
  const totalWordsReviewed = stats.reduce((sum, s) => sum + s.words_reviewed, 0);
  const averageQuizScore = stats.length > 0 ? Math.round(stats.reduce((sum, s) => sum + s.quiz_score, 0) / stats.length) : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-center rounded-t-2xl">
          <h2 className="text-2xl font-bold">Your Progress</h2>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-lg"><X className="w-6 h-6" /></button>
        </div>
        <div className="p-6">
          {loading ? (
            <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" /></div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
                <TrendingUp className="w-8 h-8 text-blue-600 mb-2" />
                <p className="text-3xl font-bold text-blue-900 dark:text-blue-300">{totalEntries}</p>
                <p className="text-sm text-blue-700 dark:text-blue-400">Total Words</p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6">
                <Award className="w-8 h-8 text-green-600 mb-2" />
                <p className="text-3xl font-bold text-green-900 dark:text-green-300">{totalWordsLearned}</p>
                <p className="text-sm text-green-700 dark:text-green-400">Learned</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6">
                <Award className="w-8 h-8 text-purple-600 mb-2" />
                <p className="text-3xl font-bold text-purple-900 dark:text-purple-300">{averageQuizScore}%</p>
                <p className="text-sm text-purple-700 dark:text-purple-400">Avg Score</p>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-6">
                <Calendar className="w-8 h-8 text-orange-600 mb-2" />
                <p className="text-3xl font-bold text-orange-900 dark:text-orange-300">{totalWordsReviewed}</p>
                <p className="text-sm text-orange-700 dark:text-orange-400">Reviewed</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
