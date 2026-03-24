import { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import { getBadgeClass, formatDate } from '../utils/helpers';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineTrash, HiOutlinePencil } from 'react-icons/hi';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', targetValue: '', currentValue: '0', unit: '%', deadline: '' });

  useEffect(() => { fetchGoals(); }, []);

  const fetchGoals = async () => {
    try {
      const res = await studentAPI.getGoals();
      setGoals(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, targetValue: Number(form.targetValue), currentValue: Number(form.currentValue) };
      if (editId) {
        await studentAPI.updateGoal(editId, payload);
        toast.success('Goal updated!');
      } else {
        await studentAPI.createGoal(payload);
        toast.success('Goal created!');
      }
      setShowForm(false);
      setEditId(null);
      setForm({ title: '', description: '', targetValue: '', currentValue: '0', unit: '%', deadline: '' });
      fetchGoals();
    } catch (_err) { toast.error('Failed to save goal'); }
  };

  const handleEdit = (goal) => {
    setForm({
      title: goal.title, description: goal.description || '',
      targetValue: goal.targetValue, currentValue: goal.currentValue,
      unit: goal.unit || '%', deadline: goal.deadline || ''
    });
    setEditId(goal.id);
    setShowForm(true);
  };

  const handleDelete = async () => {
    try {
      await studentAPI.deleteGoal(deleteId);
      toast.success('Goal deleted');
      setDeleteId(null);
      fetchGoals();
    } catch (_err) { toast.error('Failed to delete'); }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Goals</h1>
          <p className="text-slate-400">Track your academic targets</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ title: '', description: '', targetValue: '', currentValue: '0', unit: '%', deadline: '' }); }}
          className="btn-primary">
          <HiOutlinePlus /> {showForm ? 'Cancel' : 'New Goal'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="glass-card p-6 mb-6 animate-fade-in">
          <h2 className="text-lg font-semibold text-white mb-4">{editId ? 'Edit Goal' : 'Create New Goal'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm text-slate-300 mb-1">Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-field" placeholder="e.g., Achieve 90% attendance" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-slate-300 mb-1">Description</label>
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input-field" placeholder="Optional description" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Target Value</label>
              <input type="number" value={form.targetValue} onChange={(e) => setForm({ ...form, targetValue: e.target.value })}
                className="input-field" placeholder="e.g., 90" required />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Current Value</label>
              <input type="number" value={form.currentValue} onChange={(e) => setForm({ ...form, currentValue: e.target.value })}
                className="input-field" placeholder="e.g., 75" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Unit</label>
              <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="select-field">
                <option value="%">%</option>
                <option value="marks">Marks</option>
                <option value="hours">Hours</option>
                <option value="classes">Classes</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Deadline</label>
              <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className="input-field" />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="btn-primary">{editId ? 'Update Goal' : 'Create Goal'}</button>
            </div>
          </form>
        </div>
      )}

      {/* Goals List */}
      {goals.length === 0 ? (
        <EmptyState icon="🎯" title="No goals set" description="Create your first goal to start tracking progress!" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goals.map((goal, i) => {
            const progress = goal.targetValue > 0 ? Math.min((goal.currentValue / goal.targetValue) * 100, 100) : 0;
            return (
              <div key={goal.id} className="glass-card p-5" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-semibold">{goal.title}</h3>
                    {goal.description && <p className="text-slate-500 text-sm mt-0.5">{goal.description}</p>}
                  </div>
                  <span className={`badge ${getBadgeClass(goal.status)}`}>{goal.status?.replace('_', ' ')}</span>
                </div>

                {/* Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">{goal.currentValue} / {goal.targetValue} {goal.unit}</span>
                    <span className="text-indigo-400 font-semibold">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-indigo-950/50 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700 bg-gradient-to-r from-indigo-500 to-purple-600"
                      style={{ width: `${progress}%` }}></div>
                  </div>
                </div>

                {goal.deadline && (
                  <p className="text-xs text-slate-500">📅 Deadline: {formatDate(goal.deadline)}</p>
                )}

                <div className="flex gap-2 mt-3 justify-end">
                  <button onClick={() => handleEdit(goal)} className="btn-ghost py-1.5 px-3 text-xs">
                    <HiOutlinePencil className="inline w-3.5 h-3.5 mr-1" /> Edit
                  </button>
                  <button onClick={() => setDeleteId(goal.id)} className="btn-danger py-1.5 px-3 text-xs">
                    <HiOutlineTrash className="inline w-3.5 h-3.5 mr-1" /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteId} title="Delete Goal" message="Are you sure you want to delete this goal?"
        onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
};

export default Goals;
