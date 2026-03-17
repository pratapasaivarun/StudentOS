import { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import CircularProgress from '../components/CircularProgress';
import { getScoreColor, getScoreLabel, getBadgeClass } from '../utils/helpers';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const HealthScore = () => {
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScore();
  }, []);

  const fetchScore = async () => {
    try {
      const res = await studentAPI.getHealthScore();
      setScore(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!score) return <div className="text-slate-400">Could not load health score</div>;

  const breakdown = [
    { name: 'Attendance', score: score.attendanceScore, weight: '35%', color: '#6366f1' },
    { name: 'Marks', score: score.marksScore, weight: '40%', color: '#8b5cf6' },
    { name: 'Consistency', score: score.consistencyScore, weight: '25%', color: '#06b6d4' },
  ];

  const subjectData = Object.entries(score.subjectWiseScores || {}).map(([name, value]) => ({
    name: name.length > 15 ? name.substring(0, 15) + '...' : name,
    score: value
  }));

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">Health Score</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Score */}
        <div className="glass-card p-8 text-center">
          <CircularProgress value={score.overallScore} size={180} strokeWidth={14} />
          <div className="mt-4">
            <span className={`badge ${getBadgeClass(score.status)} text-base px-4 py-2`}>
              {getScoreLabel(score.overallScore)}
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-3">
            Your overall academic health score based on attendance, marks, and consistency.
          </p>
        </div>

        {/* Breakdown */}
        <div className="glass-card p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-white mb-4">Score Breakdown</h2>
          <div className="space-y-4">
            {breakdown.map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/10">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <span className="text-white font-medium">{item.name}</span>
                    <span className="text-xs text-slate-500 ml-2">(Weight: {item.weight})</span>
                  </div>
                  <span className="text-lg font-bold" style={{ color: item.color }}>
                    {Math.round(item.score)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-indigo-950/50 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${item.score}%`, background: item.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject-wise Chart */}
      {subjectData.length > 0 && (
        <div className="glass-card p-6 mt-6">
          <h2 className="text-lg font-semibold text-white mb-4">Subject-wise Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: 'rgba(30,27,75,0.95)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '12px', color: '#e2e8f0' }}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {subjectData.map((entry, index) => (
                  <Cell key={index} fill={getScoreColor(entry.score)} />
                ))}
              </Bar>
              <defs>
                {subjectData.map((entry, index) => (
                  <linearGradient key={index} id={`color-${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={getScoreColor(entry.score)} />
                    <stop offset="100%" stopColor={getScoreColor(entry.score)} stopOpacity={0.5} />
                  </linearGradient>
                ))}
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};



export default HealthScore;
