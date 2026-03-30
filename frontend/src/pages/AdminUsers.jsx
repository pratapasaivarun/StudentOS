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
      toast.success('User registered in Nexus database!');
      setShowAdd(false);
      setForm({ username: '', email: '', password: '', fullName: '', role: 'STUDENT', department: '' });
      fetchUsers();
    } catch (err) { toast.error(err.response?.data?.error || 'Registration failed'); }
  };

  const handleDelete = async () => {
    try {
      await adminAPI.deleteUser(deleteId);
      toast.success('User purged from system');
      setDeleteId(null);
      fetchUsers();
    } catch (_err) { toast.error('Purge failed'); }
  };

  if (loading) return <LoadingSpinner />;

  const roleColors = { 
    ADMIN: 'bg-amber-500/20 text-amber-500 border-amber-500/20', 
    FACULTY: 'bg-teal-500/20 text-teal-400 border-teal-500/20', 
    STUDENT: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/20' 
  };

  return (
    <div className="space-y-8 animate-fade-in theme-admin">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Identity & Access</h1>
          <p className="text-muted mt-1 uppercase tracking-widest text-[10px] font-bold">Managing {users.length} system entities</p>
        </div>
        <button 
          onClick={() => setShowAdd(!showAdd)} 
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${showAdd ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-amber-500 text-black hover:bg-amber-400'}`}
        >
          {showAdd ? <HiOutlinePlus className="rotate-45" /> : <HiOutlinePlus />}
          {showAdd ? 'Abort Operation' : 'Initialize New User'}
        </button>
      </div>

      {showAdd && (
        <div className="glass-card p-10 border-amber-500/20 animate-slide-in">
          <h2 className="text-xl font-bold text-white mb-8 border-b border-white/5 pb-4">User Provisioning</h2>
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted uppercase tracking-widest px-1">Access Identity (Username)</label>
              <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="input-field py-4" required placeholder="e.g. jdoe_admin" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted uppercase tracking-widest px-1">Legal Name</label>
              <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="input-field py-4" required placeholder="Full Name" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted uppercase tracking-widest px-1">Communications (Email)</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field py-4" required placeholder="email@university.edu" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted uppercase tracking-widest px-1">Secure Key (Password)</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field py-4" required minLength={6} placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted uppercase tracking-widest px-1">Privilege Level (Role)</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="select-field py-4">
                <option value="STUDENT">Student</option>
                <option value="FACULTY">Faculty</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted uppercase tracking-widest px-1">Organizational Unit (Department)</label>
              <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="input-field py-4" placeholder="Comp-Sci, Arts, etc." />
            </div>
            <div className="md:col-span-2 pt-4">
              <button type="submit" className="w-full py-4 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400 shadow-xl shadow-amber-500/20 transition-all uppercase tracking-widest text-sm">
                Commit to Database
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-card overflow-hidden border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-[10px] text-muted font-bold uppercase tracking-widest">
                <th className="px-8 py-5">Identity</th>
                <th className="px-6 py-5">Security</th>
                <th className="px-6 py-5">Privileges</th>
                <th className="px-6 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-black font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                        {u.fullName?.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white">{u.fullName}</p>
                        <p className="text-[10px] text-muted font-mono tracking-tighter">{u.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <p className="text-sm text-slate-300">{u.email}</p>
                    <p className="text-[10px] text-muted uppercase mt-1">{u.department || 'GLOBAL'}</p>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold border ${roleColors[u.role] || 'bg-slate-500/20 text-slate-400 border-white/5'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <button 
                      onClick={() => setDeleteId(u.id)} 
                      className="p-3 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all scale-90 group-hover:scale-100"
                    >
                      <HiOutlineTrash className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog 
        isOpen={!!deleteId} 
        title="Revoke Access?" 
        message="This user will be permanently purged from the system. Secure files may be archived."
        onConfirm={handleDelete} 
        onCancel={() => setDeleteId(null)} 
      />
    </div>
  );
};

export default AdminUsers;
