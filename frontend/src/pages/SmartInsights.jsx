import { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getBadgeClass } from '../utils/helpers';

const SmartInsights = () => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const res = await studentAPI.getInsights();
      setInsights(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const grouped = {
    ATTENDANCE: insights.filter(i => i.category === 'ATTENDANCE'),
    MARKS: insights.filter(i => i.category === 'MARKS'),
    PERFORMANCE: insights.filter(i => i.category === 'PERFORMANCE'),
    GENERAL: insights.filter(i => i.category === 'GENERAL'),
  };

  const categoryLabels = {
    ATTENDANCE: { label: 'Attendance Insights', emoji: '📋' },
    MARKS: { label: 'Marks Insights', emoji: '📊' },
    PERFORMANCE: { label: 'Performance Insights', emoji: '🎯' },
    GENERAL: { label: 'General Insights', emoji: '💡' },
  };

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-2">Smart Insights</h1>
      <p className="text-slate-400 mb-6">AI-powered analysis of your academic performance</p>

      {insights.length === 0 ? (
        <EmptyState icon="🔍" title="No insights yet" description="Insights will appear as more data is recorded." />
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([category, items]) => {
            if (items.length === 0) return null;
            const cat = categoryLabels[category];
            return (
              <div key={category}>
                <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span>{cat.emoji}</span> {cat.label}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((insight, i) => (
                    <div key={i} className="glass-card p-5" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{insight.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`badge ${getBadgeClass(insight.severity)}`}>{insight.severity}</span>
                          </div>
                          <p className="text-white font-medium">{insight.message}</p>
                          {insight.actionSuggestion && (
                            <p className="text-sm text-indigo-300/60 mt-2 flex items-center gap-1">
                              💡 {insight.actionSuggestion}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SmartInsights;
