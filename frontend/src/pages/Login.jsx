import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/useContextHooks';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';
import ThemeToggle from '../components/ThemeToggle';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    username: '', password: '', email: '', fullName: '', role: 'STUDENT',
    department: '', enrollmentNo: '', semester: 1, section: 'A'
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let res;
      if (isLogin) {
        res = await authAPI.login({ username: form.username, password: form.password });
      } else {
        res = await authAPI.register(form);
      }
      login(res.data);
      toast.success(`Welcome, ${res.data.fullName}!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Theme Toggle Positioned Top Right */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/30">
            S
          </div>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text-main)' }}>StudentOS</h1>
          <p className="mt-1" style={{ color: 'var(--text-muted)' }}>Smart Student Intelligence Platform</p>
        </div>

        {/* Form Card */}
        <div className="glass-card p-8">
          {/* Toggle */}
          <div className="flex mb-6 bg-indigo-950/50 rounded-xl p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${isLogin ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${!isLogin ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Username</label>
              <input name="username" value={form.username} onChange={handleChange} required
                className="input-field" placeholder="Enter username" />
            </div>

            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Full Name</label>
                  <input name="fullName" value={form.fullName} onChange={handleChange} required
                    className="input-field" placeholder="Enter full name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required
                    className="input-field" placeholder="Enter email" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Role</label>
                  <select name="role" value={form.role} onChange={handleChange} className="select-field">
                    <option value="STUDENT">Student</option>
                    <option value="FACULTY">Faculty</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Department</label>
                  <input name="department" value={form.department} onChange={handleChange}
                    className="input-field" placeholder="e.g., Computer Science" />
                </div>
                {form.role === 'STUDENT' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Enrollment No</label>
                      <input name="enrollmentNo" value={form.enrollmentNo} onChange={handleChange}
                        className="input-field" placeholder="e.g., CS2024001" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Semester</label>
                        <input name="semester" type="number" value={form.semester} onChange={handleChange}
                          className="input-field" min="1" max="8" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Section</label>
                        <input name="section" value={form.section} onChange={handleChange}
                          className="input-field" placeholder="A" />
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Password</label>
              <input name="password" type="password" value={form.password} onChange={handleChange} required
                className="input-field" placeholder="Enter password" minLength={6} />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 mt-2">
              {loading ? <span className="spinner w-5 h-5 border-2"></span> : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
