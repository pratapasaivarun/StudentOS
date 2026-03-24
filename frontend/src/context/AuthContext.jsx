import { useState } from 'react';
import { AuthContext } from './AppContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      try {
        return JSON.parse(userData);
      } catch {
        localStorage.clear();
      }
    }
    return null;
  });
  const loading = false; // No longer loading since we check synchronously

  const login = (authResponse) => {
    localStorage.setItem('token', authResponse.token);
    const userData = {
      userId: authResponse.userId,
      username: authResponse.username,
      fullName: authResponse.fullName,
      email: authResponse.email,
      role: authResponse.role,
      studentId: authResponse.studentId,
    };
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  const isAuthenticated = !!user;
  const isStudent = user?.role === 'STUDENT';
  const isFaculty = user?.role === 'FACULTY';
  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated, isStudent, isFaculty, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};
