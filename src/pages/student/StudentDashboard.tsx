import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../App';
import { mockDB, db } from '../../db';
import { 
  Calendar, 
  FileText, 
  Award, 
  Clock,
  TrendingUp,
  AlertCircle,
  BookOpen,
  CheckCircle,
  XCircle
} from 'lucide-react';

const StudentDashboard: React.FC = () => {
  const auth = useContext(AuthContext);
  const student = auth?.user?.id ? mockDB.students.find(s => s.id === auth.user.id) : null;
  
  if (!student) {
    return <div>Student not found</div>;
  }

  const batch = mockDB.batches.find(b => b.id === student.batchId);
  const grade = mockDB.grades.find(g => g.id === student.gradeId);
  const assignments = mockDB.assignments.filter(a => a.batchId === student.batchId);
  const attendance = mockDB.attendance.filter(a => a.studentId === student.id);
  
  // Calculate attendance stats
  const presentCount = attendance.filter(a => a.status === 'present').length;
  const totalClasses = attendance.length;
  const attendancePercentage = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0;

  // Upcoming classes
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todayClasses = mockDB.classSchedules.filter(
    sched => sched.batchId === student.batchId && sched.day === today
  );

  // Pending assignments
  const pendingAssignments = assignments.filter(assign => {
    const submission = mockDB.assignmentSubmissions.find(
      sub => sub.assignmentId === assign.id && sub.studentId === student.id
    );
    return !submission || submission.status === 'pending';
  });

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back, {student.name}!</h1>
            <div className="flex items-center space-x-4 text-blue-100">
              <div className="flex items-center">
                <BookOpen className="h-4 w-4 mr-2" />
                {grade?.name}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                {batch?.name}
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2" />
                Student ID: {student.studentId}
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="text-right">
              <p className="text-blue-200">Academic Year: 2024-2025</p>
              <p className="text-sm text-blue-100">Enrolled since: {new Date(student.enrollmentDate).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat-card card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Attendance</p>
              <p className="stat-value">{attendancePercentage}%</p>
              <p className="text-sm text-gray-600 mt-1">
                {presentCount}/{totalClasses} classes attended
              </p>
            </div>
            <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
              attendancePercentage >= 75 ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {attendancePercentage >= 75 ? (
                <CheckCircle className="h-6 w-6 text-green-600" />
              ) : (
                <AlertCircle className="h-6 w-6 text-red-600" />
              )}
            </div>
          </div>
        </div>

        <div className="stat-card card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Pending Assignments</p>
              <p className="stat-value">{pendingAssignments.length}</p>
              <p className="text-sm text-gray-600 mt-1">
                {pendingAssignments.filter(a => 
                  new Date(a.dueDate) < new Date(Date.now() + 24 * 60 * 60 * 1000)
                ).length} due soon
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
              <FileText className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="stat-card card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Today's Classes</p>
              <p className="stat-value">{todayClasses.length}</p>
              <p className="text-sm text-gray-600 mt-1">
                Next: {todayClasses[0] ? `${todayClasses[0].startTime} - ${todayClasses[0].courseId}` : 'No classes'}
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="stat-card card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Certificates</p>
              <p className="stat-value">0</p>
              <p className="text-sm text-gray-600 mt-1">
                No certificates yet
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Upcoming Schedule */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Today's Schedule</h2>
              <Link to="/student/schedule" className="text-blue-600 hover:text-blue-800 font-medium">
                View Full Schedule →
              </Link>
            </div>
            
            {todayClasses.length > 0 ? (
              <div className="space-y-4">
                {todayClasses.map((classItem) => {
                  const course = mockDB.courses.find(c => c.id === classItem.courseId);
                  const teacher = mockDB.teachers.find(t => t.id === classItem.teacherId);
                  
                  return (
                    <div key={classItem.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{course?.name || 'Unknown Course'}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {teacher?.name} • {classItem.room} • {classItem.startTime} - {classItem.endTime}
                          </p>
                        </div>
                        <span className={`badge ${
                          new Date().getHours() >= parseInt(classItem.startTime.split(':')[0])
                            ? 'badge-success' : 'badge-info'
                        }`}>
                          {new Date().getHours() >= parseInt(classItem.startTime.split(':')[0])
                            ? 'In Progress' : 'Upcoming'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No classes today</h3>
                <p className="text-gray-600">Enjoy your day off!</p>
              </div>
            )}
          </div>

          {/* Pending Assignments */}
          <div className="card mt-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Pending Assignments</h2>
              <Link to="/student/assignments" className="text-blue-600 hover:text-blue-800 font-medium">
                View All →
              </Link>
            </div>
            
            {pendingAssignments.length > 0 ? (
              <div className="space-y-4">
                {pendingAssignments.slice(0, 3).map((assignment) => {
                  const course = mockDB.courses.find(c => c.id === assignment.courseId);
                  const isDueSoon = new Date(assignment.dueDate) < new Date(Date.now() + 24 * 60 * 60 * 1000);
                  
                  return (
                    <div key={assignment.id} className={`p-4 border rounded-lg ${
                      isDueSoon ? 'border-red-200 bg-red-50' : 'border-gray-200'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{assignment.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {course?.name} • Due: {new Date(assignment.dueDate).toLocaleDateString()} at{' '}
                            {new Date(assignment.dueDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                          {isDueSoon && (
                            <p className="text-sm text-red-600 mt-2 flex items-center">
                              <AlertCircle className="h-4 w-4 mr-1" />
                              Due within 24 hours!
                            </p>
                          )}
                        </div>
                        <Link
                          to={`/student/assignments`}
                          className={`px-4 py-2 rounded-lg text-sm font-medium ${
                            isDueSoon 
                              ? 'bg-red-100 text-red-700 hover:bg-red-200'
                              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                          }`}
                        >
                          Submit
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">All caught up!</h3>
                <p className="text-gray-600">No pending assignments</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Quick Links & Attendance */}
        <div className="space-y-6">
          {/* Quick Links */}
          <div className="card">
            <h2 className="section-title">Quick Links</h2>
            <div className="space-y-3">
              <Link to="/student/schedule" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
                <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">View Schedule</h3>
                  <p className="text-sm text-gray-600">Weekly class timetable</p>
                </div>
              </Link>

              <Link to="/student/assignments" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
                <FileText className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Assignments</h3>
                  <p className="text-sm text-gray-600">View & submit assignments</p>
                </div>
              </Link>

              <Link to="/student/results" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                <TrendingUp className="h-5 w-5 text-purple-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Results</h3>
                  <p className="text-sm text-gray-600">View grades & marks</p>
                </div>
              </Link>

              <Link to="/student/certificates" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors">
                <Award className="h-5 w-5 text-orange-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Certificates</h3>
                  <p className="text-sm text-gray-600">Download certificates</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Attendance Summary */}
          <div className="card">
            <h2 className="section-title">Attendance Summary</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Attendance</span>
                  <span className="text-sm font-semibold text-gray-900">{attendancePercentage}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      attendancePercentage >= 75 ? 'bg-green-500' : 
                      attendancePercentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${attendancePercentage}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{presentCount}</p>
                  <p className="text-sm text-gray-600">Present</p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <XCircle className="h-6 w-6 text-red-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{totalClasses - presentCount}</p>
                  <p className="text-sm text-gray-600">Absent</p>
                </div>
              </div>

              {attendancePercentage < 75 && (
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                    <p className="text-sm text-yellow-800">
                      Attendance below 75%. Please attend classes regularly.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Recent Notifications */}
          <div className="card">
            <h2 className="section-title">Recent Notifications</h2>
            <div className="space-y-3">
              <div className="flex items-start p-3 bg-blue-50 rounded-lg">
                <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <div>
                  <p className="font-medium text-gray-900">New Assignment Posted</p>
                  <p className="text-sm text-gray-600">Math Assignment due tomorrow</p>
                </div>
              </div>
              <div className="flex items-start p-3 bg-green-50 rounded-lg">
                <div className="h-2 w-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                <div>
                  <p className="font-medium text-gray-900">Result Published</p>
                  <p className="text-sm text-gray-600">Physics midterm results available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;