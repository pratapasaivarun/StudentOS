import { useState, useEffect } from 'react';
import { studentAPI, exportAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { downloadCSV, getScoreColor } from '../utils/helpers';
import { useAuth } from '../context/useContextHooks';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import toast from 'react-hot-toast';

const StudentAttendance = () => {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [attRes, statsRes] = await Promise.all([
        studentAPI.getAttendance(),
        studentAPI.getAttendanceStats()
      ]);
      setAttendance(attRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const res = await exportAPI.attendance(user.studentId);
      downloadCSV(res.data, 'attendance.csv');
      toast.success('Attendance exported!');
    } catch (_err) {
      toast.error('Export failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  const pieData = stats ? [
    { name: 'Present', value: stats.present },
    { name: 'Absent', value: stats.absent },
  ] : [];

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Attendance</h1>
          <p className="text-slate-400">Your attendance records and statistics</p>
        </div>
        <button onClick={handleExport} className="btn-ghost text-sm">📥 Export CSV</button>
      </div>

      {/* Overall Stats */}
      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="glass-card p-6 text-center">
            <p className="text-4xl font-bold" style={{ color: getScoreColor(stats.percentage) }}>
              {stats.percentage}%
            </p>
            <p className="text-slate-400 text-sm mt-1">Overall Attendance</p>
          </div>
          <div className="glass-card p-6 flex items-center justify-center">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value">
                  <Cell fill="#10b981" />
                  <Cell fill="#ef4444" />
                </Pie>
                <Tooltip contentStyle={{ background: 'rgba(30,27,75,0.95)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '12px', color: '#e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="ml-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-sm text-slate-400">Present: {stats.present}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm text-slate-400">Absent: {stats.absent}</span>
              </div>
            </div>
          </div>
          <div className="glass-card p-6 text-center">
            <p className="text-4xl font-bold text-indigo-400">{stats.total}</p>
            <p className="text-slate-400 text-sm mt-1">Total Classes</p>
          </div>
        </div>
      )}

      {/* Subject-wise */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Subject-wise Breakdown</h2>
        {attendance.length === 0 ? (
          <EmptyState icon="📋" title="No attendance data" />
        ) : (
          <div className="space-y-3">
            {attendance.map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/10">
                <div className="flex-1">
                  <p className="text-white font-medium">{item.subjectName}</p>
                  <p className="text-xs text-slate-500">{item.subjectCode} • {item.present}/{item.total} classes</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold" style={{ color: getScoreColor(item.percentage) }}>
                    {item.percentage}%
                  </p>
                </div>
                <div className="w-32 h-2 bg-indigo-950/50 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${item.percentage}%`, background: getScoreColor(item.percentage) }}></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentAttendance;
