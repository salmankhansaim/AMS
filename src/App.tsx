import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';

// Auth pages
import Login from './pages/auth/Login';
import Profile from './pages/profile/Profile';
import PublicVerification from './pages/public/PublicVerification';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOverview from './pages/admin/AdminOverview';
import UserManagement from './pages/admin/UserManagement';
import CourseManagement from './pages/admin/CourseManagement';
import BatchManagement from './pages/admin/BatchManagement';
import ScheduleManagement from './pages/admin/ScheduleManagement';
import ResultManagement from './pages/admin/ResultManagement';
import ReportManagement from './pages/admin/ReportManagement';
import AnnouncementManagement from './pages/admin/AnnouncementManagement';

// Teacher pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherOverview from './pages/teacher/TeacherOverview';
import TeacherAttendance from './pages/teacher/TeacherAttendance';
import TeacherAssignments from './pages/teacher/TeacherAssignments';
import TeacherSchedule from './pages/teacher/TeacherSchedule';
import TeacherResults from './pages/teacher/TeacherResults';

// Student pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentOverview from './pages/student/StudentOverview';
import StudentAssignments from './pages/student/StudentAssignments';
import StudentSchedule from './pages/student/StudentSchedule';
import StudentResults from './pages/student/StudentResults';
import StudentCertificates from './pages/student/StudentCertificates';

// Auth context
interface AuthContextType {
  user: any;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: any) => void;
}

export const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

function App() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check for stored authentication
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Mock authentication - replace with actual API call
    if (username === 'ADMIN01' && password === 'admin123') {
      const mockUser = {
        id: '1',
        username: 'ADMIN01',
        name: 'System Administrator',
        email: 'admin@academy.edu',
        role: 'admin'
      };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('token', 'mock-jwt-token');
      return true;
    }
    
    // Check for student
    if (username.startsWith('STD-')) {
      const mockUser = {
        id: 's1',
        username: 'STD-001',
        name: 'John Doe',
        email: 'john.doe@student.edu',
        role: 'student',
        studentId: 'S001',
        gradeId: 'g1',
        batchId: 'b1'
      };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('token', 'mock-jwt-token');
      return true;
    }
    
    // Check for teacher
    if (username.startsWith('TEAC-')) {
      const mockUser = {
        id: 't1',
        username: 'TEAC-001',
        name: 'Dr. Sarah Johnson',
        email: 's.johnson@academy.edu',
        role: 'teacher',
        teacherId: 'T001',
        assignedCourses: ['c1', 'c2'],
        assignedBatches: ['b1']
      };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('token', 'mock-jwt-token');
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const updateUser = (userData: any) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // Protected route component
  const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: string[] }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.role)) {
      return <Navigate to="/" replace />;
    }

    return <>{children}</>;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      <Router>
      {/* <Router basename="/AMS"> */}

        <div className="min-h-screen bg-gray-50">
          <Toaster position="top-right" />
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" replace />} />
            <Route path="/verify/:certificateId" element={<PublicVerification />} />

            {/* Protected Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <AdminDashboard />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/admin/overview" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <AdminOverview />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/admin/users" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <UserManagement />
                </Layout>
              </ProtectedRoute>
            } />

            <Route path="/admin/courses" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <CourseManagement />
                </Layout>
              </ProtectedRoute>
            } />

            <Route path="/admin/batches" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <BatchManagement />
                </Layout>
              </ProtectedRoute>
            } />

            <Route path="/admin/schedule" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <ScheduleManagement />
                </Layout>
              </ProtectedRoute>
            } />

            <Route path="/admin/results" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <ResultManagement />
                </Layout>
              </ProtectedRoute>
            } />

            <Route path="/admin/reports" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <ReportManagement />
                </Layout>
              </ProtectedRoute>
            } />

            <Route path="/admin/announcements" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <AnnouncementManagement />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Protected Teacher Routes */}
            <Route path="/teacher" element={
              <ProtectedRoute allowedRoles={['teacher']}>
                <Layout>
                  <TeacherDashboard />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/teacher/overview" element={
              <ProtectedRoute allowedRoles={['teacher']}>
                <Layout>
                  <TeacherOverview />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/teacher/attendance" element={
              <ProtectedRoute allowedRoles={['teacher']}>
                <Layout>
                  <TeacherAttendance />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/teacher/assignments" element={
              <ProtectedRoute allowedRoles={['teacher']}>
                <Layout>
                  <TeacherAssignments />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/teacher/schedule" element={
              <ProtectedRoute allowedRoles={['teacher']}>
                <Layout>
                  <TeacherSchedule />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/teacher/results" element={
              <ProtectedRoute allowedRoles={['teacher']}>
                <Layout>
                  <TeacherResults />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Protected Student Routes */}
            {/* <Route path="/" element={
              <ProtectedRoute allowedRoles={['student', 'teacher', 'admin']}>
                <Layout>
                  {user?.role === 'admin' && <Navigate to="/admin" replace />}
                  {user?.role === 'teacher' && <Navigate to="/teacher" replace />}
                  {user?.role === 'student' && <Navigate to="/student" replace />}
                </Layout>
              </ProtectedRoute>
            } /> */}
            <Route path="/" element={
              !user ? <Login /> : (
                <ProtectedRoute allowedRoles={['student', 'teacher', 'admin']}>
                  <Layout>
                    {user.role === 'admin' && <Navigate to="/admin" replace />}
                    {user.role === 'teacher' && <Navigate to="/teacher" replace />}
                    {user.role === 'student' && <Navigate to="/student" replace />}
                  </Layout>
                </ProtectedRoute>
              )
            } />

            
            <Route path="/student" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout>
                  <StudentDashboard />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/student/overview" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout>
                  <StudentOverview />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/student/assignments" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout>
                  <StudentAssignments />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/student/schedule" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout>
                  <StudentSchedule />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/student/results" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout>
                  <StudentResults />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/student/certificates" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout>
                  <StudentCertificates />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Profile Route */}
            <Route path="/profile" element={
              <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;