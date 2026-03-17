import { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getBadgeClass, formatDateTime } from '../utils/helpers';

const StudentRemarks = () => {
  const [remarks, setRemarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRemarks();
  }, []);

  const fetchRemarks = async () => {
    try {
      const res = await studentAPI.getRemarks();
      setRemarks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-2">Remarks</h1>
      <p className="text-slate-400 mb-6">Faculty remarks and feedback</p>

      {remarks.length === 0 ? (
        <EmptyState icon="💬" title="No remarks yet" description="Check back once faculty add remarks." />
      ) : (
        <div className="space-y-4">
          {remarks.map((r, i) => (
            <div key={i} className="glass-card p-5 animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="flex items-start justify-between mb-2">
                <span className={`badge ${getBadgeClass(r.type)}`}>{r.type}</span>
                <span className="text-xs text-slate-500">{formatDateTime(r.createdAt)}</span>
              </div>
              <p className="text-white mt-2">{r.content}</p>
              <p className="text-xs text-slate-500 mt-2">By: {r.createdBy?.fullName || 'Faculty'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentRemarks;
