import { useState, useEffect } from 'react';
import { facultyAPI, exportAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getScoreColor, downloadCSV } from '../utils/helpers';
import toast from 'react-hot-toast';
import { HiOutlineSearch, HiOutlineDownload } from 'react-icons/hi';

const FacultyStudents = () => {
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [sortField, setSortField] = useState('fullName');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const perPage = 10;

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
      result = result.filter(s =>
        s.fullName.toLowerCase().includes(search.toLowerCase()) ||
        s.enrollmentNo.toLowerCase().includes(search.toLowerCase()) ||
        (s.department || '').toLowerCase().includes(search.toLowerCase())
      );
    }
    result.sort((a, b) => {
      let va = a[sortField] || '', vb = b[sortField] || '';
      if (typeof va === 'string') va = va.toLowerCase();
      if (typeof vb === 'string') vb = vb.toLowerCase();
      if (sortDir === 'asc') return va > vb ? 1 : -1;
      return va < vb ? 1 : -1;
    });
    setFiltered(result);
    setPage(1);
  }, [search, sortField, sortDir, students]);

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const handleExport = async () => {
    try {
      const res = await exportAPI.students();
      downloadCSV(res.data, 'students.csv');
      toast.success('Students exported!');
    } catch (_err) { toast.error('Export failed'); }
  };

  const totalPages = Math.ceil(filtered.length / perPage);
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  if (loading) return <LoadingSpinner />;

  const SortIcon = ({ field }) => (
    <span className="ml-1 text-xs">{sortField === field ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}</span>
  );

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Students</h1>
          <p className="text-slate-400">{students.length} total students</p>
        </div>
        <button onClick={handleExport} className="btn-ghost text-sm">
          <HiOutlineDownload className="inline mr-1" /> Export CSV
        </button>
      </div>

      {/* Search */}
      <div className="glass-card p-4 mb-6 flex items-center gap-3">
        <HiOutlineSearch className="w-5 h-5 text-slate-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent border-none outline-none text-white flex-1 placeholder:text-slate-500"
          placeholder="Search by name, enrollment no, or department..." />
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        {pageData.length === 0 ? (
          <EmptyState icon="👥" title="No students found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="cursor-pointer" onClick={() => handleSort('fullName')}>Name <SortIcon field="fullName" /></th>
                  <th className="cursor-pointer" onClick={() => handleSort('enrollmentNo')}>Enrollment <SortIcon field="enrollmentNo" /></th>
                  <th className="cursor-pointer" onClick={() => handleSort('department')}>Department <SortIcon field="department" /></th>
                  <th>Semester</th>
                  <th className="cursor-pointer" onClick={() => handleSort('attendancePercentage')}>Attendance <SortIcon field="attendancePercentage" /></th>
                  <th className="cursor-pointer" onClick={() => handleSort('averageMarks')}>Avg Marks <SortIcon field="averageMarks" /></th>
                  <th className="cursor-pointer" onClick={() => handleSort('healthScore')}>Health <SortIcon field="healthScore" /></th>
                </tr>
              </thead>
              <tbody>
                {pageData.map((s, _i) => (
                  <tr key={s.id}>
                    <td className="text-white font-medium">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/30 to-purple-600/30 flex items-center justify-center text-indigo-300 text-sm font-semibold">
                          {s.fullName?.charAt(0)}
                        </div>
                        {s.fullName}
                      </div>
                    </td>
                    <td className="text-slate-400">{s.enrollmentNo}</td>
                    <td className="text-slate-400">{s.department || '-'}</td>
                    <td className="text-slate-400">{s.semester || '-'}</td>
                    <td><span className="font-semibold" style={{ color: getScoreColor(s.attendancePercentage) }}>{s.attendancePercentage}%</span></td>
                    <td><span className="font-semibold" style={{ color: getScoreColor(s.averageMarks) }}>{s.averageMarks}%</span></td>
                    <td><span className="font-bold" style={{ color: getScoreColor(s.healthScore) }}>{Math.round(s.healthScore)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-slate-500">
            Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost text-sm py-1.5 px-3">Previous</button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`py-1.5 px-3 rounded-lg text-sm ${page === p ? 'bg-indigo-600 text-white' : 'btn-ghost'}`}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-ghost text-sm py-1.5 px-3">Next</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyStudents;
