import { useState, useEffect } from 'react';
import { facultyAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const AddRemarks = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ studentId: '', content: '', type: 'NEUTRAL' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchStudents(); }, []);

  const fetchStudents = async () => {
    try {
      const res = await facultyAPI.getAllStudents();
      setStudents(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await facultyAPI.addRemark({
        studentId: Number(form.studentId),
        content: form.content,
        type: form.type
      });
      toast.success('Remark added successfully!');
      setForm({ ...form, content: '', type: 'NEUTRAL' });
    } catch (_err) { toast.error('Failed to add remark'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">Add Remark</h1>

      <div className="glass-card p-6 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1">Student</label>
            <select value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              className="select-field" required>
              <option value="">Select Student</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.fullName} ({s.enrollmentNo})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">Type</label>
            <div className="flex gap-3">
              {['POSITIVE', 'NEUTRAL', 'NEGATIVE'].map(type => (
                <button key={type} type="button" onClick={() => setForm({ ...form, type })}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                    form.type === type
                      ? type === 'POSITIVE' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                        : type === 'NEGATIVE' ? 'bg-red-500/15 text-red-400 border-red-500/30'
                        : 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                      : 'bg-transparent text-slate-500 border-indigo-500/10 hover:border-indigo-500/30'
                  }`}>
                  {type === 'POSITIVE' ? '👍' : type === 'NEGATIVE' ? '👎' : '💬'} {type}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">Remark</label>
            <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="input-field min-h-[120px] resize-y" placeholder="Write your remark..." required />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary py-3 w-full justify-center">
            {submitting ? 'Adding...' : '💬 Add Remark'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRemarks;
