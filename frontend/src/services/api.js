import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Add JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

// Faculty
export const facultyAPI = {
  markAttendance: (data) => api.post('/faculty/attendance', data),
  getStudentAttendance: (id) => api.get(`/faculty/attendance/student/${id}`),
  getAttendanceStats: (id) => api.get(`/faculty/attendance/stats/${id}`),
  addMark: (data) => api.post('/faculty/marks', data),
  getStudentMarks: (id) => api.get(`/faculty/marks/student/${id}`),
  addRemark: (data) => api.post('/faculty/remarks', data),
  getStudentRemarks: (id) => api.get(`/faculty/remarks/student/${id}`),
  getAllStudents: () => api.get('/faculty/students'),
  searchStudents: (q) => api.get(`/faculty/students/search?q=${q}`),
};

// Student
export const studentAPI = {
  getProfile: () => api.get('/student/profile'),
  getProfileById: (id) => api.get(`/student/profile/${id}`),
  getAttendance: () => api.get('/student/attendance'),
  getAttendanceStats: () => api.get('/student/attendance/stats'),
  getMarks: () => api.get('/student/marks'),
  getMarksStats: () => api.get('/student/marks/stats'),
  getRemarks: () => api.get('/student/remarks'),
  getHealthScore: () => api.get('/student/health-score'),
  getInsights: () => api.get('/student/insights'),
  getTimeline: () => api.get('/student/timeline'),
  getGoals: () => api.get('/student/goals'),
  createGoal: (data) => api.post('/student/goals', data),
  updateGoal: (id, data) => api.put(`/student/goals/${id}`, data),
  deleteGoal: (id) => api.delete(`/student/goals/${id}`),
};

// Dashboard
export const dashboardAPI = {
  getData: () => api.get('/dashboard'),
};

// Subjects
export const subjectAPI = {
  getAll: () => api.get('/subjects'),
  create: (data) => api.post('/subjects', data),
};

// Admin
export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  getStats: () => api.get('/admin/stats'),
  createUser: (data) => api.post('/admin/users', data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
};

// Export
export const exportAPI = {
  students: () => api.get('/export/students', { responseType: 'blob' }),
  attendance: (id) => api.get(`/export/attendance/${id}`, { responseType: 'blob' }),
  marks: (id) => api.get(`/export/marks/${id}`, { responseType: 'blob' }),
};

export default api;
