import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../App';
import { mockDB, db } from '../../db';
import {
  Users,
  BookOpen,
  Calendar,
  FileText,
  BarChart3,
  TrendingUp,
  Clock,
  Award
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const auth = useContext(AuthContext);
  
  // Statistics
  const stats = {
    totalStudents: mockDB.students.length,
    totalTeachers: mockDB.teachers.length,
    totalCourses: mockDB.courses.length,
    totalBatches: mockDB.batches.length,
    pendingAssignments: mockDB.assignmentSubmissions.filter(sub => sub.status === 'pending').length,
    todayClasses: mockDB.classSchedules.filter(sched => 
      new Date().toLocaleDateString('en-US', { weekday: 'long' }) === sched.day
    ).length,
  };

  // Recent activities
  const recentActivities = [
    { type: 'student', action: 'registered', name: 'John Doe', time: '2 hours ago' },
    { type: 'assignment', action: 'submitted', name: 'Math Assignment', time: '4 hours ago' },
    { type: 'attendance', action: 'marked', name: 'Grade 9 Physics', time: '6 hours ago' },
    { type: 'result', action: 'uploaded', name: 'Midterm Results', time: '1 day ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back, {auth?.user?.name}!</h1>
            <p className="text-blue-100">Here's what's happening with your academy today.</p>
          </div>
          <div className="hidden md:block">
            <div className="text-right">
              <p className="text-blue-200">Last login: Today, 09:42 AM</p>
              <p className="text-sm text-blue-100">System Status: <span className="font-semibold text-green-300">All Systems Operational</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat-card card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Total Students</p>
              <p className="stat-value">{stats.totalStudents}</p>
              <p className="text-sm text-green-600 mt-1">
                <TrendingUp className="inline h-4 w-4 mr-1" />
                +12% from last month
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="stat-card card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Total Teachers</p>
              <p className="stat-value">{stats.totalTeachers}</p>
              <p className="text-sm text-green-600 mt-1">
                <TrendingUp className="inline h-4 w-4 mr-1" />
                +2 this month
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="stat-card card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Active Courses</p>
              <p className="stat-value">{stats.totalCourses}</p>
              <p className="text-sm text-blue-600 mt-1">
                Across {stats.totalBatches} batches
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="stat-card card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Today's Classes</p>
              <p className="stat-value">{stats.todayClasses}</p>
              <p className="text-sm text-gray-600 mt-1">
                <Clock className="inline h-4 w-4 mr-1" />
                In progress: 2
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Quick Actions */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="section-title">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/admin/users" className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Manage Users</h3>
                    <p className="text-sm text-gray-600">Add/Edit students & teachers</p>
                  </div>
                </div>
              </Link>

              <Link to="/admin/courses" className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <BookOpen className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Manage Courses</h3>
                    <p className="text-sm text-gray-600">Create/Edit courses</p>
                  </div>
                </div>
              </Link>

              <Link to="/admin/schedule" className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                    <Calendar className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Create Schedule</h3>
                    <p className="text-sm text-gray-600">Set up class timings</p>
                  </div>
                </div>
              </Link>

              <Link to="/admin/results" className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                    <FileText className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Upload Results</h3>
                    <p className="text-sm text-gray-600">Bulk or manual entry</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="card mt-6">
            <h2 className="section-title">Recent Activities</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center p-3 hover:bg-gray-50 rounded-lg">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center mr-3 ${
                    activity.type === 'student' ? 'bg-blue-100' :
                    activity.type === 'assignment' ? 'bg-green-100' :
                    activity.type === 'attendance' ? 'bg-purple-100' : 'bg-orange-100'
                  }`}>
                    {activity.type === 'student' && <Users className="h-5 w-5 text-blue-600" />}
                    {activity.type === 'assignment' && <FileText className="h-5 w-5 text-green-600" />}
                    {activity.type === 'attendance' && <Calendar className="h-5 w-5 text-purple-600" />}
                    {activity.type === 'result' && <BarChart3 className="h-5 w-5 text-orange-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      {activity.name} <span className="text-gray-600 font-normal">was {activity.action}</span>
                    </p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - System Status */}
        <div>
          <div className="card">
            <h2 className="section-title">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <div className="h-3 w-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="font-medium">Authentication</span>
                </div>
                <span className="badge badge-success">Operational</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <div className="h-3 w-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="font-medium">Database</span>
                </div>
                <span className="badge badge-success">Operational</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center">
                  <div className="h-3 w-3 bg-yellow-500 rounded-full mr-3"></div>
                  <span className="font-medium">File Storage</span>
                </div>
                <span className="badge badge-warning">Maintenance</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <div className="h-3 w-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="font-medium">Email Service</span>
                </div>
                <span className="badge badge-success">Operational</span>
              </div>
            </div>
          </div>

          {/* Pending Actions */}
          <div className="card mt-6">
            <h2 className="section-title">Pending Actions</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium">Pending Assignments</p>
                  <p className="text-sm text-gray-600">{stats.pendingAssignments} to review</p>
                </div>
                <Link to="/admin/reports" className="text-blue-600 hover:text-blue-800 font-medium">
                  Review
                </Link>
              </div>

              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium">Certificate Approvals</p>
                  <p className="text-sm text-gray-600">3 certificates pending</p>
                </div>
                <Link to="/admin/reports" className="text-yellow-600 hover:text-yellow-800 font-medium">
                  Approve
                </Link>
              </div>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="card mt-6">
            <h2 className="section-title">Upcoming Deadlines</h2>
            <div className="space-y-3">
              <div className="p-3 border-l-4 border-red-500 bg-red-50 rounded-r-lg">
                <p className="font-medium text-red-900">Math Assignment</p>
                <p className="text-sm text-red-700">Due: Tomorrow, 11:59 PM</p>
              </div>
              <div className="p-3 border-l-4 border-orange-500 bg-orange-50 rounded-r-lg">
                <p className="font-medium text-orange-900">Physics Quiz</p>
                <p className="text-sm text-orange-700">Due: 2 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;