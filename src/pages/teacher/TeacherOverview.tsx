import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../App';
import { mockDB, db } from '../../db';
import { 
  Users, 
  Calendar, 
  FileText, 
  Clock, 
  TrendingUp,
  Award,
  Bell,
  BookOpen,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const TeacherOverview: React.FC = () => {
  const auth = useContext(AuthContext);
  const teacher = auth?.user?.id ? mockDB.teachers.find(t => t.id === auth.user.id) : null;
  
  if (!teacher) {
    return <div>Teacher not found</div>;
  }

  // Get teacher's assigned data
  const assignedCourses = mockDB.courses.filter(course => 
    teacher.assignedCourses.includes(course.id)
  );
  
  const assignedBatches = mockDB.batches.filter(batch => 
    teacher.assignedBatches.includes(batch.id)
  );
  
  const teacherStudents = mockDB.students.filter(student => 
    assignedBatches.some(batch => batch.id === student.batchId)
  );
  
  const teacherAssignments = mockDB.assignments.filter(assignment => 
    assignment.teacherId === teacher.id
  );
  
  const todaySchedule = mockDB.classSchedules.filter(schedule => 
    schedule.teacherId === teacher.id &&
    schedule.day === new Date().toLocaleDateString('en-US', { weekday: 'long' })
  );

  // Calculate statistics
  const stats = {
    totalStudents: teacherStudents.length,
    activeCourses: assignedCourses.length,
    todayClasses: todaySchedule.length,
    pendingGrading: teacherAssignments.reduce((total, assign) => {
      const submissions = mockDB.assignmentSubmissions.filter(sub => sub.assignmentId === assign.id);
      const graded = submissions.filter(sub => sub.status === 'graded').length;
      return total + (submissions.length - graded);
    }, 0),
    upcomingDeadlines: teacherAssignments.filter(assign => 
      new Date(assign.dueDate) > new Date()
    ).length,
    averageAttendance: 85 // Mock data
  };

  // Recent submissions
  const recentSubmissions = mockDB.assignmentSubmissions
    .filter(sub => {
      const assignment = mockDB.assignments.find(a => a.id === sub.assignmentId);
      return assignment?.teacherId === teacher.id;
    })
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    .slice(0, 5);

  // Upcoming classes
  const upcomingClasses = mockDB.classSchedules
    .filter(schedule => schedule.teacherId === teacher.id)
    .sort((a, b) => {
      const dayOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      return dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);
    })
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back, {teacher.name}!</h1>
            <div className="flex items-center space-x-4 text-green-100">
              <div className="flex items-center">
                <BookOpen className="h-4 w-4 mr-2" />
                {assignedCourses.length} courses assigned
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2" />
                {assignedBatches.length} batches
              </div>
              <div className="flex items-center">
                <Award className="h-4 w-4 mr-2" />
                Teacher ID: {teacher.teacherId}
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="text-right">
              <p className="text-green-200">Today: {new Date().toLocaleDateString()}</p>
              <p className="text-sm text-green-100">
                Next class: {todaySchedule[0] ? todaySchedule[0].startTime : 'No classes'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'Total Students', value: stats.totalStudents, icon: Users, color: 'blue' },
          { label: 'Active Courses', value: stats.activeCourses, icon: BookOpen, color: 'green' },
          { label: "Today's Classes", value: stats.todayClasses, icon: Calendar, color: 'purple' },
          { label: 'Pending Grading', value: stats.pendingGrading, icon: FileText, color: 'orange' },
          { label: 'Upcoming Deadlines', value: stats.upcomingDeadlines, icon: Clock, color: 'red' },
          { label: 'Avg Attendance', value: `${stats.averageAttendance}%`, icon: TrendingUp, color: 'indigo' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`h-12 w-12 bg-${stat.color}-100 rounded-full flex items-center justify-center`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Schedule */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Today's Schedule</h2>
              <Link to="/teacher/schedule" className="text-blue-600 hover:text-blue-800 font-medium">
                View Full Schedule →
              </Link>
            </div>
            
            {todaySchedule.length > 0 ? (
              <div className="space-y-4">
                {todaySchedule.map((schedule) => {
                  const course = mockDB.courses.find(c => c.id === schedule.courseId);
                  const batch = mockDB.batches.find(b => b.id === schedule.batchId);
                  
                  return (
                    <div key={schedule.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{course?.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {batch?.name} • {schedule.room} • {schedule.startTime} - {schedule.endTime}
                          </p>
                        </div>
                        <span className={`badge ${
                          new Date().getHours() >= parseInt(schedule.startTime.split(':')[0])
                            ? 'badge-success' : 'badge-info'
                        }`}>
                          {new Date().getHours() >= parseInt(schedule.startTime.split(':')[0])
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

          {/* Recent Submissions */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Recent Submissions</h2>
              <Link to="/teacher/assignments" className="text-blue-600 hover:text-blue-800 font-medium">
                View All →
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentSubmissions.map((submission) => {
                const assignment = mockDB.assignments.find(a => a.id === submission.assignmentId);
                const student = mockDB.students.find(s => s.id === submission.studentId);
                const course = assignment ? mockDB.courses.find(c => c.id === assignment.courseId) : null;
                
                return (
                  <div key={submission.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{assignment?.title}</p>
                        <p className="text-sm text-gray-500">
                          {student?.name} • {course?.name} • {new Date(submission.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`badge ${
                        submission.status === 'graded' ? 'badge-success' : 'badge-warning'
                      }`}>
                        {submission.status === 'graded' ? 'Graded' : 'Pending'}
                      </span>
                      {submission.status !== 'graded' && (
                        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                          Grade
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Course Performance */}
          <div className="card">
            <h2 className="section-title">Course Performance</h2>
            <div className="space-y-4">
              {assignedCourses.map(course => {
                const courseAssignments = teacherAssignments.filter(a => a.courseId === course.id);
                const courseStudents = teacherStudents.filter(s => 
                  assignedBatches.some(b => b.id === s.batchId)
                );
                
                // Mock performance data
                const performance = {
                  averageScore: 78,
                  completionRate: 85,
                  submissions: 45,
                  totalStudents: courseStudents.length
                };
                
                return (
                  <div key={course.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">{course.name}</h3>
                      <span className="badge badge-info">
                        {courseAssignments.length} assignments
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="text-lg font-bold text-gray-900">{performance.averageScore}%</div>
                        <div className="text-xs text-gray-500">Avg Score</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="text-lg font-bold text-gray-900">{performance.completionRate}%</div>
                        <div className="text-xs text-gray-500">Completion</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="text-lg font-bold text-gray-900">
                          {performance.submissions}/{performance.totalStudents}
                        </div>
                        <div className="text-xs text-gray-500">Submissions</div>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">{performance.completionRate}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            performance.completionRate >= 80 ? 'bg-green-500' :
                            performance.completionRate >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${performance.completionRate}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card">
            <h2 className="section-title">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/teacher/attendance" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
                <Users className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Mark Attendance</h3>
                  <p className="text-sm text-gray-600">For today's classes</p>
                </div>
              </Link>

              <Link to="/teacher/assignments" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
                <FileText className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Create Assignment</h3>
                  <p className="text-sm text-gray-600">New assignment for students</p>
                </div>
              </Link>

              <Link to="/teacher/students" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                <BookOpen className="h-5 w-5 text-purple-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">View Students</h3>
                  <p className="text-sm text-gray-600">Assigned students list</p>
                </div>
              </Link>

              <Link to="/teacher/results" className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors">
                <Award className="h-5 w-5 text-orange-600 mr-3" />
                <div>
                  <h3 className="font-medium text-gray-900">Enter Results</h3>
                  <p className="text-sm text-gray-600">Update student grades</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Upcoming Classes */}
          <div className="card">
            <h2 className="section-title">Upcoming Classes</h2>
            <div className="space-y-3">
              {upcomingClasses.map((schedule, index) => {
                const course = mockDB.courses.find(c => c.id === schedule.courseId);
                const batch = mockDB.batches.find(b => b.id === schedule.batchId);
                
                return (
                  <div key={index} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{course?.name}</p>
                        <p className="text-sm text-gray-600">{batch?.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{schedule.day}</p>
                        <p className="text-xs text-gray-500">{schedule.startTime}</p>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {schedule.room}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notifications */}
          <div className="card">
            <h2 className="section-title">Notifications</h2>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center">
                  <Bell className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="font-medium text-blue-900">Assignment Due Tomorrow</span>
                </div>
                <p className="text-sm text-blue-700 mt-1">Math Assignment for Grade 9</p>
              </div>

              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span className="font-medium text-green-900">Attendance Submitted</span>
                </div>
                <p className="text-sm text-green-700 mt-1">Physics class marked</p>
              </div>

              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center">
                  <AlertCircle className="h-4 w-4 text-yellow-600 mr-2" />
                  <span className="font-medium text-yellow-900">Low Attendance Alert</span>
                </div>
                <p className="text-sm text-yellow-700 mt-1">3 students below 70%</p>
              </div>
            </div>
          </div>

          {/* Assigned Courses */}
          <div className="card">
            <h2 className="section-title">Assigned Courses</h2>
            <div className="space-y-3">
              {assignedCourses.map(course => {
                const studentsInCourse = teacherStudents.filter(s => {
                  const batch = assignedBatches.find(b => b.id === s.batchId);
                  return batch && mockDB.classSchedules.some(sched => 
                    sched.courseId === course.id && sched.batchId === s.batchId
                  );
                }).length;
                
                return (
                  <div key={course.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded">
                    <div className="flex items-center">
                      <BookOpen className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="font-medium">{course.name}</span>
                    </div>
                    <span className="text-sm text-gray-600">{studentsInCourse} students</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherOverview;