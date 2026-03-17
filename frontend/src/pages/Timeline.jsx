import { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { formatDateTime } from '../utils/helpers';
import { HiOutlineClipboardList, HiOutlineAcademicCap, HiOutlineChatAlt2, HiOutlineFlag } from 'react-icons/hi';

const iconMap = {
  ATTENDANCE: { icon: HiOutlineClipboardList, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
  MARKS: { icon: HiOutlineAcademicCap, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
  REMARK: { icon: HiOutlineChatAlt2, color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
  GOAL: { icon: HiOutlineFlag, color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
};

const Timeline = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTimeline();
  }, []);

  const fetchTimeline = async () => {
    try {
      const res = await studentAPI.getTimeline();
      setActivities(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-2">Timeline</h1>
      <p className="text-slate-400 mb-6">Your recent activity feed</p>

      {activities.length === 0 ? (
        <EmptyState icon="🕐" title="No activities yet" description="Activities will appear as records are updated." />
      ) : (
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-indigo-500/10"></div>

          <div className="space-y-4">
            {activities.map((a, i) => {
              const config = iconMap[a.type] || iconMap.ATTENDANCE;
              const Icon = config.icon;
              return (
                <div key={i} className="relative flex gap-4 pl-2 animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                  {/* Dot */}
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center z-10 flex-shrink-0"
                    style={{ background: config.bg }}>
                    <Icon className="w-5 h-5" style={{ color: config.color }} />
                  </div>

                  <div className="glass-card p-4 flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: config.color }}>
                        {a.type}
                      </span>
                      <span className="text-xs text-slate-500">{formatDateTime(a.createdAt)}</span>
                    </div>
                    <p className="text-white text-sm">{a.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Timeline;
