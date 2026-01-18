import React, { useContext, useState } from 'react';
import { AuthContext } from '../../App';
import { mockDB } from '../../db';
import { 
  Calendar, 
  Clock, 
  BookOpen, 
  Users, 
  Building,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const TeacherSchedule: React.FC = () => {
  const auth = useContext(AuthContext);
  const teacher = auth?.user?.id ? mockDB.teachers.find(t => t.id === auth.user.id) : null;
  
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');

  if (!teacher) {
    return <div>Teacher not found</div>;
  }

  // Get teacher's schedule
  const teacherSchedule = mockDB.classSchedules.filter(schedule => 
    schedule.teacherId === teacher.id
  );

  // Get teacher's courses
  const teacherCourses = mockDB.courses.filter(course => 
    teacher.assignedCourses.includes(course.id)
  );

  // Filter schedule
  const filteredSchedule = teacherSchedule.filter(schedule => {
    const matchesDay = selectedDay === 'all' || schedule.day === selectedDay;
    const matchesCourse = selectedCourse === 'all' || schedule.courseId === selectedCourse;
    return matchesDay && matchesCourse;
  });

  // Group by day
  const scheduleByDay = {
    Monday: teacherSchedule.filter(s => s.day === 'Monday').sort((a, b) => a.startTime.localeCompare(b.startTime)),
    Tuesday: teacherSchedule.filter(s => s.day === 'Tuesday').sort((a, b) => a.startTime.localeCompare(b.startTime)),
    Wednesday: teacherSchedule.filter(s => s.day === 'Wednesday').sort((a, b) => a.startTime.localeCompare(b.startTime)),
    Thursday: teacherSchedule.filter(s => s.day === 'Thursday').sort((a, b) => a.startTime.localeCompare(b.startTime)),
    Friday: teacherSchedule.filter(s => s.day === 'Friday').sort((a, b) => a.startTime.localeCompare(b.startTime)),
    Saturday: teacherSchedule.filter(s => s.day === 'Saturday').sort((a, b) => a.startTime.localeCompare(b.startTime)),
    Sunday: teacherSchedule.filter(s => s.day === 'Sunday').sort((a, b) => a.startTime.localeCompare(b.startTime)),
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const getCourseName = (courseId: string) => {
    return mockDB.courses.find(c => c.id === courseId)?.name || courseId;
  };

  const getBatchName = (batchId: string) => {
    return mockDB.batches.find(b => b.id === batchId)?.name || batchId;
  };

  const getGradeName = (gradeId: string) => {
    return mockDB.grades.find(g => g.id === gradeId)?.name || gradeId;
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${suffix}`;
  };

  const getCurrentDayClass = (day: string) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return day === today ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700';
  };

  const downloadSchedule = () => {
    const scheduleData = teacherSchedule.map(schedule => ({
      Day: schedule.day,
      Time: `${formatTime(schedule.startTime)} - ${formatTime(schedule.endTime)}`,
      Course: getCourseName(schedule.courseId),
      Batch: getBatchName(schedule.batchId),
      Grade: getGradeName(mockDB.batches.find(b => b.id === schedule.batchId)?.gradeId || ''),
      Room: schedule.room
    }));

    const csvContent = [
      ['Day', 'Time', 'Course', 'Batch', 'Grade', 'Room'],
      ...scheduleData.map(s => [s.Day, s.Time, s.Course, s.Batch, s.Grade, s.Room])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teacher_schedule.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">My Schedule</h1>
          <p className="text-gray-600">View your weekly class schedule</p>
        </div>
        <button
          onClick={downloadSchedule}
          className="btn-primary flex items-center"
        >
          <Download className="h-5 w-5 mr-2" />
          Download Schedule
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="input-field"
              >
                <option value="all">All Days</option>
                {days.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>

            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="input-field"
            >
              <option value="all">All Courses</option>
              {teacherCourses.map(course => (
                <option key={course.id} value={course.id}>{course.name}</option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-600">
            {filteredSchedule.length} classes found
          </div>
        </div>
      </div>

      {/* Day Selector */}
      <div className="card">
        <div className="flex overflow-x-auto space-x-2 pb-2">
          {days.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedDay === day
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Weekly Schedule View */}
      {selectedDay === 'all' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
          {days.map(day => (
            <div key={day} className="card">
              <div className={`flex items-center justify-between mb-4 p-2 rounded-lg ${getCurrentDayClass(day)}`}>
                <h3 className="font-bold">{day}</h3>
                <span className="text-sm">
                  {scheduleByDay[day as keyof typeof scheduleByDay].length} classes
                </span>
              </div>
              
              <div className="space-y-3">
                {scheduleByDay[day as keyof typeof scheduleByDay].length > 0 ? (
                  scheduleByDay[day as keyof typeof scheduleByDay].map(schedule => (
                    <div key={schedule.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">
                          {getCourseName(schedule.courseId)}
                        </span>
                        <span className="text-sm text-gray-500">
                          {formatTime(schedule.startTime)}
                        </span>
                      </div>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Users className="h-3 w-3 mr-2" />
                          {getBatchName(schedule.batchId)}
                        </div>
                        <div className="flex items-center">
                          <Building className="h-3 w-3 mr-2" />
                          {schedule.room}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    <Calendar className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                    No classes
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Single Day Detailed View */
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title">{selectedDay}'s Schedule</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>

          {filteredSchedule.length > 0 ? (
            <div className="space-y-4">
              {filteredSchedule.map(schedule => {
                const course = getCourseName(schedule.courseId);
                const batch = getBatchName(schedule.batchId);
                const grade = getGradeName(mockDB.batches.find(b => b.id === schedule.batchId)?.gradeId || '');
                
                return (
                  <div key={schedule.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Calendar className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-gray-900">{course}</h3>
                          <div className="flex items-center text-sm text-gray-600 mt-1">
                            <BookOpen className="h-4 w-4 mr-1" />
                            {grade} • {batch}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="text-sm text-gray-500">Time</div>
                          <div className="font-bold text-gray-900">
                            {formatTime(schedule.startTime)} - {formatTime(schedule.endTime)}
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-sm text-gray-500">Room</div>
                          <div className="font-bold text-gray-900">{schedule.room}</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-sm text-gray-500">Duration</div>
                          <div className="font-bold text-gray-900">1 hour</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          <span>
                            {mockDB.students.filter(s => s.batchId === schedule.batchId).length} students
                          </span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>Next: Today</span>
                        </div>
                      </div>
                      
                      <button className="px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg text-sm font-medium">
                        Mark Attendance
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No classes scheduled</h3>
              <p className="text-gray-600">You have no classes on {selectedDay}</p>
            </div>
          )}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="stat-label">Weekly Classes</p>
              <p className="stat-value">{teacherSchedule.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <BookOpen className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Courses</p>
              <p className="stat-value">{teacherCourses.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="stat-label">Batches</p>
              <p className="stat-value">{assignedBatches.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="stat-label">Weekly Hours</p>
              <p className="stat-value">{teacherSchedule.length * 1} hrs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timetable View */}
      <div className="card">
        <h2 className="section-title">Weekly Timetable</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className="border border-gray-300 p-3 bg-gray-50 font-medium">Time</th>
                {days.map(day => (
                  <th key={day} className="border border-gray-300 p-3 bg-gray-50 font-medium">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'].map(time => (
                <tr key={time}>
                  <td className="border border-gray-300 p-3 bg-gray-50 font-medium">
                    {formatTime(time)}
                  </td>
                  {days.map(day => {
                    const schedule = teacherSchedule.find(s => 
                      s.day === day && 
                      s.startTime <= time && 
                      s.endTime > time
                    );
                    
                    return (
                      <td key={`${day}-${time}`} className="border border-gray-300 p-3">
                        {schedule ? (
                          <div className="bg-green-50 p-2 rounded border border-green-200">
                            <p className="font-medium text-sm">{getCourseName(schedule.courseId)}</p>
                            <p className="text-xs text-gray-600">{getBatchName(schedule.batchId)}</p>
                            <p className="text-xs text-gray-500">{schedule.room}</p>
                          </div>
                        ) : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeacherSchedule;