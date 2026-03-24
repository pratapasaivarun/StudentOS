import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/useContextHooks';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StudentProfile from './pages/StudentProfile';
import HealthScore from './pages/HealthScore';
import SmartInsights from './pages/SmartInsights';
import StudentAttendance from './pages/StudentAttendance';
import StudentMarks from './pages/StudentMarks';
import StudentRemarks from './pages/StudentRemarks';
import Timeline from './pages/Timeline';
import Goals from './pages/Goals';
import FacultyStudents from './pages/FacultyStudents';
import MarkAttendance from './pages/MarkAttendance';
import AddMarks from './pages/AddMarks';
import AddRemarks from './pages/AddRemarks';
import AdminUsers from './pages/AdminUsers';

const AppRoutes = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />

      <Route path="/" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />

        {/* Student Routes */}
        <Route path="student/profile" element={
          <ProtectedRoute roles={['STUDENT']}><StudentProfile /></ProtectedRoute>
        } />
        <Route path="student/health-score" element={
          <ProtectedRoute roles={['STUDENT']}><HealthScore /></ProtectedRoute>
        } />
        <Route path="student/insights" element={
          <ProtectedRoute roles={['STUDENT']}><SmartInsights /></ProtectedRoute>
        } />
        <Route path="student/attendance" element={
          <ProtectedRoute roles={['STUDENT']}><StudentAttendance /></ProtectedRoute>
        } />
        <Route path="student/marks" element={
          <ProtectedRoute roles={['STUDENT']}><StudentMarks /></ProtectedRoute>
        } />
        <Route path="student/remarks" element={
          <ProtectedRoute roles={['STUDENT']}><StudentRemarks /></ProtectedRoute>
        } />
        <Route path="student/timeline" element={
          <ProtectedRoute roles={['STUDENT']}><Timeline /></ProtectedRoute>
        } />
        <Route path="student/goals" element={
          <ProtectedRoute roles={['STUDENT']}><Goals /></ProtectedRoute>
        } />

        {/* Faculty Routes */}
        <Route path="faculty/students" element={
          <ProtectedRoute roles={['FACULTY', 'ADMIN']}><FacultyStudents /></ProtectedRoute>
        } />
        <Route path="faculty/attendance" element={
          <ProtectedRoute roles={['FACULTY', 'ADMIN']}><MarkAttendance /></ProtectedRoute>
        } />
        <Route path="faculty/marks" element={
          <ProtectedRoute roles={['FACULTY', 'ADMIN']}><AddMarks /></ProtectedRoute>
        } />
        <Route path="faculty/remarks" element={
          <ProtectedRoute roles={['FACULTY', 'ADMIN']}><AddRemarks /></ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="admin/users" element={
          <ProtectedRoute roles={['ADMIN']}><AdminUsers /></ProtectedRoute>
        } />
        <Route path="admin/settings" element={
          <ProtectedRoute roles={['ADMIN']}>
            <div className="animate-fade-in">
              <h1 className="text-2xl font-bold text-white mb-4">Settings</h1>
              <div className="glass-card p-6">
                <p className="text-slate-400">System settings and configuration options will appear here.</p>
              </div>
            </div>
          </ProtectedRoute>
        } />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'var(--sidebar-bg)',
                border: '1px solid var(--card-border)',
                color: 'var(--text-main)',
                backdropFilter: 'blur(20px)',
                borderRadius: '12px',
              },
              success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
          <AppRoutes />
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
