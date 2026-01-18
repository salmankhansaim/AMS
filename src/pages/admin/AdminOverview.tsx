import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Users, 
  BookOpen, 
  Calendar, 
  DollarSign, 
  Award,
  Activity,
  Clock,
  AlertCircle,
  BarChart3
} from 'lucide-react';
import { mockDB, db } from '../../db';

const AdminOverview: React.FC = () => {
  // Statistics
  const stats = {
    totalStudents: mockDB.students.length,
    totalTeachers: mockDB.teachers.length,
    totalCourses: mockDB.courses.length,
    activeBatches: mockDB.batches.length,
    todayClasses: mockDB.classSchedules.filter(sched => 
      new Date().toLocaleDateString('en-US', { weekday: 'long' }) === sched.day
    ).length,
    pendingAssignments: mockDB.assignments.filter(assign => 
      new Date(assign.dueDate) > new Date()
    ).length,
    unpaidFees: 3, // Mock data
    pendingCertificates: 2 // Mock data
  };

  // Recent registrations
  const recentRegistrations = mockDB.students
    .sort((a, b) => new Date(b.enrollmentDate).getTime() - new Date(a.enrollmentDate).getTime())
    .slice(0, 5);

  // Upcoming deadlines
  const upcomingDeadlines = mockDB.assignments
    .filter(assign => new Date(assign.dueDate) > new Date())
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  // Attendance summary
  const attendanceSummary = {
    present: mockDB.attendance.filter(a => a.status === 'present').length,
    absent: mockDB.attendance.filter(a => a.status === 'absent').length,
    late: mockDB.attendance.filter(a => a.status === 'late').length,
    total: mockDB.attendance.length
  };

  const attendancePercentage = attendanceSummary.total > 0 
    ? Math.round((attendanceSummary.present / attendanceSummary.total) * 100)
    : 0;

  // Performance metrics
  const performanceMetrics = [
    { label: 'System Health', value: 95, color: 'bg-green-500' },
    { label: 'User Activity', value: 78, color: 'bg-blue-500' },
    { label: 'Storage Usage', value: 42, color: 'bg-purple-500' },
    { label: 'Completion Rate', value: 88, color: 'bg-orange-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">System Overview</h1>
            <p className="text-blue-100">Real-time insights and analytics dashboard</p>
          </div>
          <div className="hidden md:block">
            <div className="text-right">
              <p className="text-blue-200">Last updated: {new Date().toLocaleTimeString()}</p>
              <p className="text-sm text-blue-100">
                <span className="font-semibold text-green-300">All systems operational</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Students', value: stats.totalStudents, icon: Users, color: 'blue', change: '+12%' },
          { label: 'Active Teachers', value: stats.totalTeachers, icon: BookOpen, color: 'green', change: '+5%' },
          { label: 'Running Courses', value: stats.totalCourses, icon: Calendar, color: 'purple', change: '+8%' },
          { label: 'Today\'s Classes', value: stats.todayClasses, icon: Clock, color: 'orange', change: '+3' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-green-600 mt-1">
                  <TrendingUp className="inline h-3 w-3 mr-1" />
                  {stat.change} from last month
                </p>
              </div>
              <div className={`h-12 w-12 bg-${stat.color}-100 rounded-full flex items-center justify-center`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Charts & Metrics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Performance Metrics */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-800">Performance Metrics</h2>
              <Activity className="h-5 w-5 text-gray-400" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {performanceMetrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className="relative inline-flex">
                    <svg className="w-20 h-20">
                      <circle
                        className="text-gray-200"
                        strokeWidth="8"
                        stroke="currentColor"
                        fill="transparent"
                        r="36"
                        cx="40"
                        cy="40"
                      />
                      <circle
                        className={metric.color}
                        strokeWidth="8"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="36"
                        cx="40"
                        cy="40"
                        strokeDasharray={`${metric.value * 2.26}, 226`}
                        strokeDashoffset="0"
                        transform="rotate(-90 40 40)"
                      />
                    </svg>
                    <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl font-bold">
                      {metric.value}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Attendance Overview */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-800">Attendance Overview</h2>
              <BarChart3 className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Overall Attendance Rate
                  </span>
                  <span className="text-lg font-bold text-gray-900">{attendancePercentage}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      attendancePercentage >= 75 ? 'bg-green-500' : 
                      attendancePercentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${attendancePercentage}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-700">{attendanceSummary.present}</div>
                  <div className="text-sm text-green-600">Present</div>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-700">{attendanceSummary.absent}</div>
                  <div className="text-sm text-red-600">Absent</div>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-700">{attendanceSummary.late}</div>
                  <div className="text-sm text-yellow-600">Late</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-800">Recent Activity</h2>
              <Link to="/admin/users" className="text-sm text-blue-600 hover:text-blue-800">
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {recentRegistrations.map((student, index) => (
                <div key={index} className="flex items-center p-3 hover:bg-gray-50 rounded-lg">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-500">
                      {student.username} • Enrolled {new Date(student.enrollmentDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {mockDB.grades.find(g => g.id === student.gradeId)?.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Quick Actions & Alerts */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/admin/users" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
                <Users className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Add New User</h3>
                  <p className="text-sm text-gray-600">Create student/teacher account</p>
                </div>
              </Link>

              <Link to="/admin/schedule" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
                <Calendar className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Upload Schedule</h3>
                  <p className="text-sm text-gray-600">Upload class schedule via Excel</p>
                </div>
              </Link>

              <Link to="/admin/results" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                <Award className="h-5 w-5 text-purple-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Upload Results</h3>
                  <p className="text-sm text-gray-600">Bulk upload student results</p>
                </div>
              </Link>

              <Link to="/admin/fees" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors">
                <DollarSign className="h-5 w-5 text-orange-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Fee Management</h3>
                  <p className="text-sm text-gray-600">Update fee status</p>
                </div>
              </Link>
            </div>
          </div>

          {/* System Alerts */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">System Alerts</h2>
            <div className="space-y-3">
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                  <span className="font-medium text-yellow-900">{stats.pendingCertificates} certificates pending approval</span>
                </div>
                <p className="text-sm text-yellow-700 mt-1">Require admin review</p>
              </div>

              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                  <span className="font-medium text-red-900">{stats.unpaidFees} students with overdue fees</span>
                </div>
                <p className="text-sm text-red-700 mt-1">Follow up required</p>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="font-medium text-blue-900">{stats.pendingAssignments} assignments due soon</span>
                </div>
                <p className="text-sm text-blue-700 mt-1">Deadlines approaching</p>
              </div>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Deadlines</h2>
            <div className="space-y-3">
              {upcomingDeadlines.map((assignment, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900">{assignment.title}</h3>
                    <span className="text-xs text-gray-500">
                      {new Date(assignment.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {mockDB.courses.find(c => c.id === assignment.courseId)?.name}
                  </p>
                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <Clock className="h-3 w-3 mr-1" />
                    Due in {Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;