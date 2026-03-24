import { useState, useEffect } from 'react';
import { studentAPI, exportAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { downloadCSV, getScoreColor, formatDate } from '../utils/helpers';
import { useAuth } from '../context/useContextHooks';
import toast from 'react-hot-toast';

const StudentMarks = () => {
  const { user } = useAuth();
  const [marks, setMarks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [marksRes, statsRes] = await Promise.all([
        studentAPI.getMarks(),
        studentAPI.getMarksStats()
      ]);
      setMarks(marksRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const res = await exportAPI.marks(user.studentId);
      downloadCSV(res.data, 'marks.csv');
      toast.success('Marks exported!');
    } catch (_err) {
      toast.error('Export failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Marks</h1>
          <p className="text-slate-400">Your examination results and analysis</p>
        </div>
        <button onClick={handleExport} className="btn-ghost text-sm">📥 Export CSV</button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          <div className="glass-card p-6 text-center">
            <p className="text-4xl font-bold" style={{ color: getScoreColor(stats.averagePercentage) }}>
              {stats.averagePercentage}%
            </p>
            <p className="text-slate-400 text-sm mt-1">Average Score</p>
          </div>
          <div className="glass-card p-6 text-center">
            <p className="text-4xl font-bold text-indigo-400">{stats.totalExams}</p>
            <p className="text-slate-400 text-sm mt-1">Total Exams</p>
          </div>
        </div>
      )}

      {/* Subject-wise */}
      {stats?.subjectWise?.length > 0 && (
        <div className="glass-card p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">Subject-wise Analysis</h2>
          <div className="space-y-3">
            {stats.subjectWise.map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/10">
                <div className="flex-1">
                  <p className="text-white font-medium">{item.subject}</p>
                  <p className="text-xs text-slate-500">{item.examCount} exam(s) • {item.totalObtained}/{item.totalMax}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold" style={{ color: getScoreColor(item.percentage) }}>
                    {item.percentage}%
                  </p>
                </div>
                <div className="w-32 h-2 bg-indigo-950/50 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(item.percentage, 100)}%`, background: getScoreColor(item.percentage) }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Marks Table */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">All Marks</h2>
        {marks.length === 0 ? (
          <EmptyState icon="📝" title="No marks recorded yet" />
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Exam Type</th>
                  <th>Obtained</th>
                  <th>Max</th>
                  <th>Percentage</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {marks.map((m, i) => {
                  const pct = m.maxMarks > 0 ? (m.obtainedMarks / m.maxMarks * 100).toFixed(1) : 0;
                  return (
                    <tr key={i}>
                      <td className="text-white">{m.subject?.name}</td>
                      <td>{m.examType}</td>
                      <td className="font-medium" style={{ color: getScoreColor(pct) }}>{m.obtainedMarks}</td>
                      <td className="text-slate-400">{m.maxMarks}</td>
                      <td>
                        <span className="font-semibold" style={{ color: getScoreColor(pct) }}>{pct}%</span>
                      </td>
                      <td className="text-slate-500 text-sm">{formatDate(m.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentMarks;
