import { useState, useEffect } from 'react';
import { useAuth } from '../context/useContextHooks';
import { dashboardAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { HiOutlineUsers, HiOutlineClipboardList, HiOutlineStar, HiOutlineExclamation } from 'react-icons/hi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const CHART_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

const EmptyState = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-2 opacity-50">
    <HiOutlineClipboardList className="w-12 h-12" />
    <p className="text-sm font-medium">{title}</p>
  </div>
);

const Dashboard = () => {
  const { user, isStudent, isFaculty, isAdmin } = useAuth();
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

  if (loading) return <LoadingSpinner text="Initializing Dashboard..." />;

  // Theme based on role
  const themeClass = isStudent ? 'theme-student' : isFaculty ? 'theme-faculty' : 'theme-admin';
  const roleTheme = isStudent ? 'var(--theme-student)' : isFaculty ? 'var(--theme-faculty)' : 'var(--theme-admin)';

  const studentStats = [
    { label: 'Attendance', value: `${data?.averageAttendance || 0}%`, icon: HiOutlineClipboardList, color: 'bg-indigo-500' },
    { label: 'Avg Marks', value: `${data?.topPerformer?.score || 0}%`, icon: HiOutlineStar, color: 'bg-purple-500' },
    { label: 'Active Goals', value: '4', icon: HiOutlineExclamation, color: 'bg-blue-500' },
  ];

  const facultyStats = [
    { label: 'My Students', value: data?.totalStudents || 0, icon: HiOutlineUsers, color: 'bg-teal-500' },
    { label: 'Class Avg', value: `${data?.averageAttendance || 0}%`, icon: HiOutlineClipboardList, color: 'bg-emerald-500' },
    { label: 'At Risk', value: data?.atRiskStudents || 0, icon: HiOutlineExclamation, color: 'bg-rose-500' },
  ];

  const adminStats = [
    { label: 'Total Users', value: data?.totalStudents || 0, icon: HiOutlineUsers, color: 'bg-amber-500' },
    { label: 'System Health', value: '98%', icon: HiOutlineStar, color: 'bg-yellow-600' },
    { label: 'Alerts', value: data?.atRiskStudents || 0, icon: HiOutlineExclamation, color: 'bg-orange-500' },
  ];

  const stats = isStudent ? studentStats : isFaculty ? facultyStats : adminStats;

  const chartData = data?.subjectAttendance?.map(s => ({
    name: s.subjectName?.length > 10 ? s.subjectName.substring(0, 10) + '..' : s.subjectName,
    attendance: s.attendancePercentage
  })) || [];

  return (
    <div className={`space-y-8 ${themeClass}`}>
      {/* Dynamic Role Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
            {isStudent ? 'Student Space' : isFaculty ? 'Faculty Hub' : 'Admin Nexus'}
          </h1>
          <p className="text-muted mt-1 flex items-center gap-2">
            Welcome back, <span className="text-white font-medium">{user?.fullName}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 flex items-center gap-3 text-sm">
            <span className="text-muted">Semester</span>
            <span className="text-white font-bold">{user?.semester || 'N/A'}</span>
          </div>
          <div className="glass-card px-4 py-2 flex items-center gap-3 text-sm">
            <span className="text-muted">Section</span>
            <span className="text-white font-bold">{user?.section || 'A'}</span>
          </div>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-6 relative group overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 blur-3xl rounded-full transition-all group-hover:scale-150 ${stat.color}`}></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm font-medium text-muted tracking-wide uppercase">{stat.label}</p>
                <p className="text-4xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`w-14 h-14 rounded-2xl ${stat.color} bg-opacity-20 flex items-center justify-center text-white shadow-xl shadow-black/20 ring-1 ring-white/10 group-hover:rotate-12 transition-transform`}>
                <stat.icon className="w-7 h-7" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Chart Area */}
        <div className="lg:col-span-8 glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white">Performance Analytics</h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-indigo-500"></span>
              <span className="w-3 h-3 rounded-full bg-purple-500"></span>
            </div>
          </div>
          
          <div className="h-[300px]">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={isStudent ? '#6366f1' : isFaculty ? '#14b8a6' : '#f59e0b'} stopOpacity={1}/>
                      <stop offset="100%" stopColor={isStudent ? '#818cf8' : isFaculty ? '#2dd4bf' : '#fbbf24'} stopOpacity={0.4}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{fill: '#94a3b8', fontSize: 10}} axisLine={{stroke: 'rgba(255,255,255,0.1)'}} />
                  <YAxis tick={{fill: '#94a3b8', fontSize: 10}} axisLine={{stroke: 'rgba(255,255,255,0.1)'}} />
                  <Tooltip contentStyle={{background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px'}} />
                  <Bar dataKey="attendance" fill="url(#barGrad)" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : <EmptyState title="No analytics yet" />}
          </div>
        </div>

        {/* Sidebar Cards */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-6 overflow-hidden">
            <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <HiOutlineExclamation className="text-indigo-400" />
              Pulse Feed
            </h4>
            <div className="space-y-6">
              {(data?.recentActivities || []).length > 0 ? data.recentActivities.slice(0, 4).map((activity, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
                      <HiOutlineClipboardList className="w-5 h-5 text-indigo-400" />
                    </div>
                    {i !== (data?.recentActivities?.length || 0) - 1 && <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-10 bg-white/5"></div>}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white leading-tight">{activity.type}</p>
                    <p className="text-xs text-muted mt-1 leading-relaxed">{activity.description}</p>
                  </div>
                </div>
              )) : <p className="text-xs text-muted italic">No recent activity detected</p>}
            </div>
          </div>

          <div className="glass-card p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
            <h4 className="text-lg font-bold text-white mb-2">Smart Suggestion</h4>
            <div className="flex items-start gap-3 mt-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <HiOutlineStar className="text-yellow-400 animate-spin-slow" />
              </div>
              <p className="text-sm text-slate-300 leading-relaxed italic">
                "{isStudent ? 'Your math attendance is at 82%. A 5% boost could secure your semester bonus!' : 
                  isFaculty ? '3 students are below 50% attendance this week. Consider sending an automated alert.' :
                  'System throughput is normal. Analytics batch scheduled for 10 PM IST.'}"
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .animate-spin-slow { animation: spin 4s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Dashboard;
