import { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import CircularProgress from '../components/CircularProgress';
import { getScoreColor, getScoreLabel, getBadgeClass } from '../utils/helpers';
import { HiOutlineMail, HiOutlineIdentification, HiOutlineAcademicCap, HiOutlinePhone } from 'react-icons/hi';

const StudentProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await studentAPI.getProfile();
      setProfile(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!profile) return <div className="text-slate-400">Profile not found</div>;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="glass-card p-6 text-center lg:col-span-1">
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-indigo-500/30">
            {profile.fullName?.charAt(0)}
          </div>
          <h2 className="text-xl font-bold text-white">{profile.fullName}</h2>
          <p className="text-indigo-300/60 text-sm mt-1">{profile.enrollmentNo}</p>
          <div className="mt-4">
            <span className={`badge ${getBadgeClass(getScoreLabel(profile.healthScore).toUpperCase().replace(' ', '_'))}`}>
              {getScoreLabel(profile.healthScore)}
            </span>
          </div>

          {/* Health Score */}
          <div className="mt-6">
            <CircularProgress value={profile.healthScore} size={120} label="Health Score" />
          </div>
        </div>

        {/* Details */}
        <div className="glass-card p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Academic Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: HiOutlineMail, label: 'Email', value: profile.email },
              { icon: HiOutlineIdentification, label: 'Enrollment No', value: profile.enrollmentNo },
              { icon: HiOutlineAcademicCap, label: 'Department', value: profile.department || 'N/A' },
              { icon: HiOutlineAcademicCap, label: 'Semester', value: profile.semester || 'N/A' },
              { icon: HiOutlineIdentification, label: 'Section', value: profile.section || 'N/A' },
              { icon: HiOutlinePhone, label: 'Phone', value: profile.phone || 'N/A' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-indigo-950/30">
                <item.icon className="w-5 h-5 text-indigo-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-sm text-white font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <h3 className="text-lg font-semibold text-white mt-6 mb-4">Quick Overview</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/10">
              <p className="text-2xl font-bold" style={{ color: getScoreColor(profile.attendancePercentage) }}>
                {profile.attendancePercentage}%
              </p>
              <p className="text-xs text-slate-500 mt-1">Attendance</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/10">
              <p className="text-2xl font-bold" style={{ color: getScoreColor(profile.averageMarks) }}>
                {profile.averageMarks}%
              </p>
              <p className="text-xs text-slate-500 mt-1">Avg Marks</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/10">
              <p className="text-2xl font-bold" style={{ color: getScoreColor(profile.healthScore) }}>
                {Math.round(profile.healthScore)}
              </p>
              <p className="text-xs text-slate-500 mt-1">Health Score</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
