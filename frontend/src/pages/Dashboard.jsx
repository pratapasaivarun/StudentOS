import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dashboardAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { HiOutlineUsers, HiOutlineClipboardList, HiOutlineStar, HiOutlineExclamation } from 'react-icons/hi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const CHART_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await dashboardAPI.getData();
      setData(res.data);
    } catch (err) {
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  const stats = [
    { label: 'Total Students', value: data?.totalStudents || 0, icon: HiOutlineUsers, color: 'from-indigo-500 to-blue-600', glow: 'shadow-indigo-500/20' },
    { label: 'Avg Attendance', value: `${data?.averageAttendance || 0}%`, icon: HiOutlineClipboardList, color: 'from-emerald-500 to-teal-600', glow: 'shadow-emerald-500/20' },
    { label: 'Top Performer', value: data?.topPerformer?.name || 'N/A', icon: HiOutlineStar, color: 'from-amber-500 to-orange-600', glow: 'shadow-amber-500/20', sub: data?.topPerformer ? `Score: ${data.topPerformer.score}` : '' },
    { label: 'At-Risk Students', value: data?.atRiskStudents || 0, icon: HiOutlineExclamation, color: 'from-red-500 to-rose-600', glow: 'shadow-red-500/20' },
  ];

  const chartData = data?.subjectAttendance?.map(s => ({
    name: s.subjectName?.length > 12 ? s.subjectName.substring(0, 12) + '...' : s.subjectName,
    attendance: s.attendancePercentage
  })) || [];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Welcome back, {user?.fullName} 👋</h1>
        <p className="text-slate-400 mt-1">Here's what's happening across your institution</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className={`glass-card p-5 relative overflow-hidden`} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                {stat.sub && <p className="text-xs text-slate-500 mt-1">{stat.sub}</p>}
              </div>
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg ${stat.glow}`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            {/* Decorative gradient */}
            <div className={`absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br ${stat.color} rounded-full opacity-5 blur-xl`}></div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Attendance Bar Chart */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Subject-wise Attendance</h2>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: 'rgba(99,102,241,0.1)' }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: 'rgba(99,102,241,0.1)' }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: 'rgba(30,27,75,0.95)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '12px', color: '#e2e8f0' }}
                  formatter={(v) => [`${v}%`, 'Attendance']}
                />
                <Bar dataKey="attendance" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state py-10">
              <p className="text-slate-500">No attendance data available</p>
            </div>
          )}
        </div>

        {/* Student Distribution Pie Chart */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Performance Distribution</h2>
          <div className="flex items-center justify-center" style={{ height: 280 }}>
            {data?.totalStudents > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Excellent', value: Math.max((data?.totalStudents || 0) - (data?.atRiskStudents || 0), 0) },
                      { name: 'At Risk', value: data?.atRiskStudents || 0 },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    <Cell fill="#6366f1" />
                    <Cell fill="#ef4444" />
                  </Pie>
                  <Tooltip contentStyle={{ background: 'rgba(30,27,75,0.95)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '12px', color: '#e2e8f0' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-state">
                <p className="text-slate-500">No students registered yet</p>
              </div>
            )}
          </div>
          <div className="flex gap-6 justify-center mt-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
              <span className="text-sm text-slate-400">On Track</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-sm text-slate-400">At Risk</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
