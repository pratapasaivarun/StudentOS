import { useState, useEffect } from 'react';
import { facultyAPI, subjectAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const AddMarks = () => {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({ studentId: '', subjectId: '', examType: '', maxMarks: '', obtainedMarks: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [studRes, subRes] = await Promise.all([facultyAPI.getAllStudents(), subjectAPI.getAll()]);
      setStudents(studRes.data);
      setSubjects(subRes.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Number(form.obtainedMarks) > Number(form.maxMarks)) {
      toast.error('Obtained marks cannot exceed max marks');
      return;
    }
    setSubmitting(true);
    try {
      await facultyAPI.addMark({
        studentId: Number(form.studentId),
        subjectId: Number(form.subjectId),
        examType: form.examType,
        maxMarks: Number(form.maxMarks),
        obtainedMarks: Number(form.obtainedMarks)
      });
      toast.success('Marks added successfully!');
      setForm({ ...form, examType: '', maxMarks: '', obtainedMarks: '' });
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add marks');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-6">Add Marks</h1>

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
            <label className="block text-sm text-slate-300 mb-1">Subject</label>
            <select value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
              className="select-field" required>
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">Exam Type</label>
            <select value={form.examType} onChange={(e) => setForm({ ...form, examType: e.target.value })}
              className="select-field" required>
              <option value="">Select Type</option>
              <option value="Quiz 1">Quiz 1</option>
              <option value="Quiz 2">Quiz 2</option>
              <option value="Midterm">Midterm</option>
              <option value="Assignment">Assignment</option>
              <option value="Final">Final</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Max Marks</label>
              <input type="number" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })}
                className="input-field" placeholder="e.g., 100" required min="1" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Obtained Marks</label>
              <input type="number" value={form.obtainedMarks} onChange={(e) => setForm({ ...form, obtainedMarks: e.target.value })}
                className="input-field" placeholder="e.g., 85" required min="0" />
            </div>
          </div>

          {form.maxMarks && form.obtainedMarks && (
            <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-500/10 text-center">
              <span className="text-slate-400 text-sm">Percentage: </span>
              <span className="text-xl font-bold text-indigo-400">
                {((Number(form.obtainedMarks) / Number(form.maxMarks)) * 100).toFixed(1)}%
              </span>
            </div>
          )}

          <button type="submit" disabled={submitting} className="btn-primary py-3 w-full justify-center">
            {submitting ? 'Adding...' : '📊 Add Marks'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMarks;
