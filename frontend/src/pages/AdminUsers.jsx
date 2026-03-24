import { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmDialog from '../components/ConfirmDialog';
import toast from 'react-hot-toast';
import { HiOutlineTrash, HiOutlinePlus } from 'react-icons/hi';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '', fullName: '', role: 'STUDENT', department: '' });

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const res = await adminAPI.getAllUsers();
      setUsers(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.createUser(form);
      toast.success('User created!');
      setShowAdd(false);
      setForm({ username: '', email: '', password: '', fullName: '', role: 'STUDENT', department: '' });
      fetchUsers();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const handleDelete = async () => {
    try {
      await adminAPI.deleteUser(deleteId);
      toast.success('User deleted');
      setDeleteId(null);
      fetchUsers();
    } catch (_err) { toast.error('Failed to delete'); }
  };

  if (loading) return <LoadingSpinner />;

  const roleColors = { ADMIN: 'badge-danger', FACULTY: 'badge-warning', STUDENT: 'badge-primary' };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Manage Users</h1>
        <button onClick={() => setShowAdd(!showAdd)} className="btn-primary">
          <HiOutlinePlus /> {showAdd ? 'Cancel' : 'Add User'}
        </button>
      </div>

      {showAdd && (
        <div className="glass-card p-6 mb-6 animate-fade-in">
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-sm text-slate-300 mb-1">Username</label>
              <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="input-field" required /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Full Name</label>
              <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="input-field" required /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" required /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field" required minLength={6} /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="select-field">
                <option value="STUDENT">Student</option><option value="FACULTY">Faculty</option><option value="ADMIN">Admin</option>
              </select></div>
            <div><label className="block text-sm text-slate-300 mb-1">Department</label>
              <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="input-field" /></div>
            <div className="md:col-span-2"><button type="submit" className="btn-primary">Create User</button></div>
          </form>
        </div>
      )}

      <div className="glass-card overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th><th>Username</th><th>Email</th><th>Role</th><th>Department</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td className="text-white font-medium">{u.fullName}</td>
                <td className="text-slate-400">{u.username}</td>
                <td className="text-slate-400">{u.email}</td>
                <td><span className={`badge ${roleColors[u.role]}`}>{u.role}</span></td>
                <td className="text-slate-400">{u.department || '-'}</td>
                <td>
                  <button onClick={() => setDeleteId(u.id)} className="btn-danger py-1 px-3 text-xs">
                    <HiOutlineTrash className="inline w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog isOpen={!!deleteId} title="Delete User" message="This action cannot be undone."
        onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
};

export default AdminUsers;
