import { useState, useEffect } from 'react';
import { facultyAPI, exportAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getScoreColor, downloadCSV } from '../utils/helpers';
import toast from 'react-hot-toast';
import { HiOutlineSearch, HiOutlineDownload, HiOutlineChartBar } from 'react-icons/hi';

const FacultyStudents = () => {
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'

  useEffect(() => { fetchStudents(); }, []);

  const fetchStudents = async () => {
    try {
      const res = await facultyAPI.getAllStudents();
      setStudents(res.data);
      setFiltered(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    let result = [...students];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s =>
        (s.fullName || '').toLowerCase().includes(q) ||
        (s.enrollmentNo || '').toLowerCase().includes(q) ||
        (s.department || '').toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [search, students]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8 animate-fade-in theme-faculty">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Student Matrix</h1>
          <p className="text-muted mt-1 uppercase tracking-widest text-[10px] font-bold">Managing {students.length} active researchers</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2.5 rounded-xl border transition-all ${viewMode === 'grid' ? 'bg-teal-500/20 border-teal-500/40 text-teal-400' : 'bg-white/5 border-white/10 text-slate-400'}`}
          >
            <HiOutlineChartBar className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setViewMode('table')}
            className={`p-2.5 rounded-xl border transition-all ${viewMode === 'table' ? 'bg-teal-500/20 border-teal-500/40 text-teal-400' : 'bg-white/5 border-white/10 text-slate-400'}`}
          >
            <HiOutlineSearch className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="glass-card p-4 flex items-center gap-4 border-white/5 focus-within:border-teal-500/50 transition-colors">
        <HiOutlineSearch className="w-6 h-6 text-slate-400" />
        <input 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent border-none outline-none text-white flex-1 placeholder:text-slate-500 text-lg"
          placeholder="Search by name, ID, or department..." 
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState 
          title="No researchers found" 
          description={search ? `No student matches "${search}" in our database.` : "No students are currently enrolled in this department."} 
        />
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((s) => (
            <div key={s.id} className="glass-card p-8 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/10 blur-3xl rounded-full"></div>
              
              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-teal-500/20 flex items-center justify-center text-teal-400 font-bold text-xl border border-teal-500/20">
                    {s.fullName?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">{s.fullName}</h3>
                    <p className="text-xs text-muted font-bold tracking-tighter uppercase">{s.enrollmentNo}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${s.attendancePercentage >= 75 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                  {s.attendancePercentage}% ATTENDANCE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-3 rounded-2xl bg-black/20 border border-white/5">
                  <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Avg Marks</p>
                  <p className="text-xl font-bold text-white mt-1">{s.averageMarks}%</p>
                </div>
                <div className="p-3 rounded-2xl bg-black/20 border border-white/5">
                  <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Health Score</p>
                  <p className="text-xl font-bold text-teal-400 mt-1">{Math.round(s.healthScore)}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-muted">
                <span>{s.department || 'N/A'}</span>
                <span>Sem {s.semester || '1'} • Sec {s.section || 'A'}</span>
              </div>

              <div className="mt-8 flex gap-2">
                <button className="flex-1 py-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 font-bold hover:bg-teal-500/20 transition-all text-xs">
                  VIEW ANALYTICS
                </button>
                <button className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
                  <HiOutlineDownload className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card overflow-hidden border-white/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-[10px] text-muted font-bold uppercase tracking-widest">
                <th className="px-8 py-5">Researcher</th>
                <th className="px-6 py-5">Metrics</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map(s => (
                <tr key={s.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-teal-400 font-bold border border-white/10">{s.fullName?.charAt(0)}</div>
                      <div>
                        <p className="font-bold text-white">{s.fullName}</p>
                        <p className="text-[10px] text-muted">{s.enrollmentNo}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex gap-4 text-xs font-bold">
                      <span className="text-teal-400">MARK: {s.averageMarks}%</span>
                      <span className="text-indigo-400">ATTND: {s.attendancePercentage}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${s.healthScore > 60 ? 'bg-emerald-500 ring-4 ring-emerald-500/20' : 'bg-rose-500 ring-4 ring-rose-500/20'}`}></div>
                      <span className="text-xs font-bold text-white uppercase tracking-tighter">
                        {s.healthScore > 60 ? 'On Track' : 'Critically Low'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <button className="p-2 rounded-lg bg-teal-500/10 text-teal-400 hover:bg-teal-500/20 transition-all border border-teal-500/20">
                      <HiOutlineSearch className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default FacultyStudents;
