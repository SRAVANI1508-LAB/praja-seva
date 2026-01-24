
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { User, ProblemReport } from './types';
import AuthPage from './pages/AuthPage';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ReportProblem from './pages/ReportProblem';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [reports, setReports] = useState<ProblemReport[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('ps_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    const savedReports = localStorage.getItem('ps_reports');
    if (savedReports) setReports(JSON.parse(savedReports));
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('ps_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ps_user');
  };

  const addReport = (report: ProblemReport) => {
    const newReports = [...reports, report];
    setReports(newReports);
    localStorage.setItem('ps_reports', JSON.stringify(newReports));
  };

  const updateReportStatus = (id: string, status: ProblemReport['status']) => {
    const newReports = reports.map(r => r.id === id ? { ...r, status } : r);
    setReports(newReports);
    localStorage.setItem('ps_reports', JSON.stringify(newReports));
  };

  const updateReportReply = (id: string, reply: string) => {
    const newReports = reports.map(r => r.id === id ? { 
      ...r, 
      adminReply: reply, 
      replyTimestamp: Date.now() 
    } : r);
    setReports(newReports);
    localStorage.setItem('ps_reports', JSON.stringify(newReports));
  };

  const updateReportFeedback = (id: string, feedback: string) => {
    const newReports = reports.map(r => r.id === id ? { ...r, citizenFeedback: feedback } : r);
    setReports(newReports);
    localStorage.setItem('ps_reports', JSON.stringify(newReports));
  };

  return (
    <HashRouter>
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" /> : <AuthPage onLogin={handleLogin} />} 
        />
        <Route 
          path="/dashboard" 
          element={
            user ? (
              user.role === 'USER' ? (
                <UserDashboard 
                  user={user} 
                  reports={reports} 
                  onLogout={handleLogout} 
                  onUpdateFeedback={updateReportFeedback} 
                />
              ) : (
                <AdminDashboard 
                  user={user} 
                  reports={reports} 
                  onUpdateStatus={updateReportStatus} 
                  onLogout={handleLogout} 
                  onUpdateReply={updateReportReply}
                />
              )
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
        <Route 
          path="/report/:categoryId" 
          element={
            user && user.role === 'USER' ? (
              <ReportProblem user={user} existingReports={reports} onAddReport={addReport} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
