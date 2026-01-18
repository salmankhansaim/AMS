import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../App';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  FileText,
  BarChart3,
  Bell,
  Settings,
  User,
  GraduationCap,
  ClipboardCheck,
  Award,
  Clock,
  Home
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const auth = useContext(AuthContext);
  const location = useLocation();

  const adminNavItems = [
    { path: '/admin/overview', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { path: '/admin/users', icon: <Users size={20} />, label: 'User Management' },
    { path: '/admin/courses', icon: <BookOpen size={20} />, label: 'Courses' },
    { path: '/admin/batches', icon: <Users size={20} />, label: 'Batches' },
    { path: '/admin/schedule', icon: <Calendar size={20} />, label: 'Schedule' },
    { path: '/admin/results', icon: <FileText size={20} />, label: 'Results' },
    { path: '/admin/reports', icon: <BarChart3 size={20} />, label: 'Reports' },
    { path: '/admin/announcements', icon: <Bell size={20} />, label: 'Announcements' },
  ];

  const teacherNavItems = [
    { path: '/teacher/overview', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { path: '/teacher/attendance', icon: <ClipboardCheck size={20} />, label: 'Attendance' },
    { path: '/teacher/assignments', icon: <FileText size={20} />, label: 'Assignments' },
    { path: '/teacher/schedule', icon: <Calendar size={20} />, label: 'Schedule' },
    { path: '/teacher/results', icon: <BarChart3 size={20} />, label: 'Results' },
    { path: '/teacher/students', icon: <Users size={20} />, label: 'Students' },
  ];

  const studentNavItems = [
    { path: '/student/overview', icon: <Home size={20} />, label: 'Overview' },
    { path: '/student/schedule', icon: <Calendar size={20} />, label: 'Schedule' },
    { path: '/student/assignments', icon: <FileText size={20} />, label: 'Assignments' },
    { path: '/student/results', icon: <BarChart3 size={20} />, label: 'Results' },
    { path: '/student/certificates', icon: <Award size={20} />, label: 'Certificates' },
  ];

  const getNavItems = () => {
    switch (auth?.user?.role) {
      case 'admin': return adminNavItems;
      case 'teacher': return teacherNavItems;
      case 'student': return studentNavItems;
      default: return [];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-gray-800">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-400" />
              <span className="ml-3 text-xl font-bold">EduChain EMS</span>
            </div>
          </div>

          {/* User info */}
          <div className="px-6 py-4 border-b border-gray-800">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                {auth?.user ? auth.user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : 'U'}
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">{auth?.user?.name}</p>
                <p className="text-xs text-gray-400 capitalize">{auth?.user?.role}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="px-2 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                  onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Common Links */}
            <div className="mt-8 px-2 space-y-1">
              <Link
                to="/profile"
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === '/profile'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
                onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
              >
                <User size={20} className="mr-3" />
                Profile
              </Link>
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-800">
            <div className="text-center">
              <p className="text-xs text-gray-400">
                © {new Date().getFullYear()} EduChain EMS
              </p>
              <p className="text-xs text-gray-500 mt-1">v3.0.0</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;