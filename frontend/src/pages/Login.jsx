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
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#020617] overflow-hidden relative">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="w-full max-w-[440px] relative z-10 animate-fade-in">
        {/* Brand Header */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto mb-6 rounded-[28px] bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700 flex items-center justify-center text-white font-bold text-3xl shadow-[0_20px_50px_rgba(79,70,229,0.3)] ring-1 ring-white/20">
            S
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white">StudentOS</h1>
          <p className="mt-2 text-slate-400 font-medium tracking-wide text-sm uppercase">Nexus Intelligence Terminal</p>
        </div>

        {/* Auth Interface */}
        <div className="glass-card p-10 border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.4)]">
          {/* Interface Switcher */}
          <div className="flex mb-8 bg-black/40 rounded-2xl p-1.5 border border-white/5">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isLogin ? 'bg-white text-black shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Access
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${!isLogin ? 'bg-white text-black shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Enroll
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Identifier</label>
              <input 
                name="username" 
                value={form.username} 
                onChange={handleChange} 
                required
                className="input-field bg-black/20 border-white/5 py-4 focus:border-indigo-500/50 transition-all" 
                placeholder="Username or ID" 
              />
            </div>

            {!isLogin && (
              <div className="space-y-6 animate-slide-in">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Full Identity</label>
                  <input name="fullName" value={form.fullName} onChange={handleChange} required
                    className="input-field bg-black/20 border-white/5 py-4" placeholder="Full legal name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Neural Node (Email)</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required
                    className="input-field bg-black/20 border-white/5 py-4" placeholder="email@university.edu" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Clearance</label>
                    <select name="role" value={form.role} onChange={handleChange} className="select-field bg-black/20 border-white/5 py-4 text-xs font-bold">
                      <option value="STUDENT">Student</option>
                      <option value="FACULTY">Faculty</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Unit</label>
                    <input name="department" value={form.department} onChange={handleChange}
                      className="input-field bg-black/20 border-white/5 py-4" placeholder="Dept" />
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Security Key</label>
              <input 
                name="password" 
                type="password" 
                value={form.password} 
                onChange={handleChange} 
                required
                className="input-field bg-black/20 border-white/5 py-4 focus:border-indigo-500/50 transition-all" 
                placeholder="••••••••" 
              />
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full py-5 rounded-2xl bg-indigo-600 text-white font-black uppercase tracking-[0.3em] text-xs hover:bg-indigo-500 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_40px_rgba(79,70,229,0.3)] mt-4 flex items-center justify-center"
            >
              {loading ? <span className="spinner w-5 h-5 border-2 border-white/20 border-t-white"></span> : (isLogin ? 'Establish Connection' : 'Register Identity')}
            </button>
          </form>
        </div>
        
        <p className="text-center mt-8 text-slate-600 text-[10px] font-bold uppercase tracking-widest">
          Secure Terminal v4.0.0 // Multi-Layer Encryption Enabled
        </p>
      </div>
    </div>
  );
};

export default Login;
