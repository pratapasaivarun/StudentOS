import { useState, useEffect } from 'react';
import { facultyAPI, subjectAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const MarkAttendance = () => {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [studRes, subRes] = await Promise.all([
        facultyAPI.getAllStudents(),
        subjectAPI.getAll()
      ]);
      setStudents(studRes.data);
      setSubjects(subRes.data);
      // Initialize all as PRESENT
      const init = {};
      studRes.data.forEach(s => { init[s.id] = 'PRESENT'; });
      setAttendance(init);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const toggleAttendance = (studentId) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: prev[studentId] === 'PRESENT' ? 'ABSENT' : 'PRESENT'
    }));
  };

  const markAll = (status) => {
    const updated = {};
    students.forEach(s => { updated[s.id] = status; });
    setAttendance(updated);
  };

  const handleSubmit = async () => {
    if (!selectedSubject) { toast.error('Please select a subject'); return; }
    setSubmitting(true);
    try {
      const entries = Object.entries(attendance).map(([studentId, status]) => ({
        studentId: Number(studentId), status
      }));
      await facultyAPI.markAttendance({
        subjectId: Number(selectedSubject), date, entries
      });
      toast.success('Attendance marked successfully!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to mark attendance');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const presentCount = Object.values(attendance).filter(s => s === 'PRESENT').length;
  const absentCount = Object.values(attendance).filter(s => s === 'ABSENT').length;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">Mark Attendance</h1>

      {/* Controls */}
      <div className="glass-card p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1">Subject</label>
            <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className="select-field">
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-field" />
          </div>
          <div className="flex items-end gap-2">
            <button onClick={() => markAll('PRESENT')} className="btn-ghost text-sm flex-1">✅ All Present</button>
            <button onClick={() => markAll('ABSENT')} className="btn-ghost text-sm flex-1">❌ All Absent</button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-4 mb-4">
        <span className="badge badge-success">Present: {presentCount}</span>
        <span className="badge badge-danger">Absent: {absentCount}</span>
        <span className="badge badge-info">Total: {students.length}</span>
      </div>

      {/* Students */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Enrollment</th>
                <th>Section</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={s.id}>
                  <td className="text-slate-500">{i + 1}</td>
                  <td className="text-white font-medium">{s.fullName}</td>
                  <td className="text-slate-400">{s.enrollmentNo}</td>
                  <td className="text-slate-400">{s.section || '-'}</td>
                  <td>
                    <button
                      onClick={() => toggleAttendance(s.id)}
                      className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                        attendance[s.id] === 'PRESENT'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/25'
                          : 'bg-red-500/15 text-red-400 border border-red-500/20 hover:bg-red-500/25'
                      }`}
                    >
                      {attendance[s.id]}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={handleSubmit} disabled={submitting || !selectedSubject} className="btn-primary py-3 px-8">
          {submitting ? 'Submitting...' : '📝 Submit Attendance'}
        </button>
      </div>
    </div>
  );
};

export default MarkAttendance;
