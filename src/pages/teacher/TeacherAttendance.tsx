import React, { useState, useContext } from 'react';
import { AuthContext } from '../../App';
import { mockDB, db } from '../../db';
import { 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Clock,
  Download,
  Filter,
  Search,
  Users,
  BookOpen
} from 'lucide-react';
import toast from 'react-hot-toast';

const TeacherAttendance: React.FC = () => {
  const auth = useContext(AuthContext);
  const teacher = auth?.user?.id ? mockDB.teachers.find(t => t.id === auth.user.id) : null;
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [selectedBatch, setSelectedBatch] = useState<string>('');
  const [attendanceData, setAttendanceData] = useState<Record<string, string>>({});
  
  // Get teacher's assigned courses and batches
  const assignedCourses = mockDB.courses.filter(course => 
    teacher?.assignedCourses.includes(course.id)
  );
  
  const assignedBatches = mockDB.batches.filter(batch => 
    teacher?.assignedBatches.includes(batch.id)
  );

  // Get students for selected batch
  const students = selectedBatch 
    ? mockDB.students.filter(student => student.batchId === selectedBatch)
    : [];

  // Get schedule for selected course and batch
  const schedule = mockDB.classSchedules.find(sched => 
    sched.courseId === selectedCourse && 
    sched.batchId === selectedBatch &&
    sched.teacherId === teacher?.id
  );

  const handleMarkAttendance = () => {
    if (!selectedCourse || !selectedBatch) {
      toast.error('Please select course and batch first');
      return;
    }

    if (students.length === 0) {
      toast.error('No students found in this batch');
      return;
    }

    // Initialize attendance data
    const initialData: Record<string, string> = {};
    students.forEach(student => {
      // Check if attendance already exists for this date
      const existing = mockDB.attendance.find(att => 
        att.studentId === student.id && 
        att.courseId === selectedCourse &&
        new Date(att.date).toDateString() === new Date(selectedDate).toDateString()
      );
      initialData[student.id] = existing?.status || 'present';
    });
    
    setAttendanceData(initialData);
  };

  const handleSaveAttendance = () => {
    const markedStudents = Object.keys(attendanceData).length;
    if (markedStudents === 0) {
      toast.error('No attendance data to save');
      return;
    }

    // In real implementation, this would be an API call
    Object.entries(attendanceData).forEach(([studentId, status]) => {
      // Check if attendance already exists
      const existingIndex = mockDB.attendance.findIndex(att => 
        att.studentId === studentId && 
        att.courseId === selectedCourse &&
        new Date(att.date).toDateString() === new Date(selectedDate).toDateString()
      );

      if (existingIndex !== -1) {
        // Update existing
        mockDB.attendance[existingIndex].status = status as any;
      } else {
        // Add new
        mockDB.attendance.push({
          id: `att${mockDB.attendance.length + 1}`,
          studentId,
          courseId: selectedCourse,
          batchId: selectedBatch,
          date: new Date(selectedDate),
          status: status as any,
          markedBy: teacher?.id || '',
          createdAt: new Date()
        });
      }
    });

    toast.success(`Attendance marked for ${markedStudents} students`);
  };

  const handleAttendanceChange = (studentId: string, status: string) => {
    setAttendanceData(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const getCourseName = (courseId: string) => {
    return mockDB.courses.find(c => c.id === courseId)?.name || courseId;
  };

  const getBatchName = (batchId: string) => {
    return mockDB.batches.find(b => b.id === batchId)?.name || batchId;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="page-title">Attendance Management</h1>
        <p className="text-gray-600">Mark and manage student attendance for your classes</p>
      </div>

      {/* Selection Panel */}
      <div className="card">
        <h2 className="section-title">Select Class Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Course
            </label>
            <select
              value={selectedCourse}
              onChange={(e) => {
                setSelectedCourse(e.target.value);
                setSelectedBatch('');
                setAttendanceData({});
              }}
              className="input-field"
            >
              <option value="">Select Course</option>
              {assignedCourses.map(course => (
                <option key={course.id} value={course.id}>{course.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Batch
            </label>
            <select
              value={selectedBatch}
              onChange={(e) => {
                setSelectedBatch(e.target.value);
                setAttendanceData({});
              }}
              className="input-field"
              disabled={!selectedCourse}
            >
              <option value="">Select Batch</option>
              {assignedBatches
                .filter(batch => {
                  // Only show batches that have this course scheduled
                  const hasSchedule = mockDB.classSchedules.some(sched => 
                    sched.courseId === selectedCourse && 
                    sched.batchId === batch.id
                  );
                  return hasSchedule;
                })
                .map(batch => (
                  <option key={batch.id} value={batch.id}>{batch.name}</option>
                ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleMarkAttendance}
              disabled={!selectedCourse || !selectedBatch}
              className="btn-primary w-full flex items-center justify-center"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Load Students
            </button>
          </div>
        </div>

        {/* Schedule Info */}
        {schedule && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-blue-900">Class Schedule</h3>
                <p className="text-sm text-blue-700">
                  {schedule.day} • {schedule.startTime} - {schedule.endTime} • {schedule.room}
                </p>
              </div>
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        )}
      </div>

      {/* Attendance Marking */}
      {students.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title">
                Mark Attendance - {getCourseName(selectedCourse)} - {getBatchName(selectedBatch)}
              </h2>
              <p className="text-gray-600">Select attendance status for each student</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="btn-secondary flex items-center">
                <Download className="h-5 w-5 mr-2" />
                Export
              </button>
              <button
                onClick={handleSaveAttendance}
                className="btn-primary flex items-center"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Save Attendance
              </button>
            </div>
          </div>

          <div className="table-container">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="table-header">Student</th>
                  <th className="table-header">Student ID</th>
                  <th className="table-header">Attendance</th>
                  <th className="table-header">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {students.map(student => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="table-cell">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{student.name}</p>
                          <p className="text-sm text-gray-500">{student.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-cell">
                      <span className="font-mono text-sm">{student.studentId}</span>
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleAttendanceChange(student.id, 'present')}
                          className={`px-4 py-2 rounded-lg flex items-center ${
                            attendanceData[student.id] === 'present'
                              ? 'bg-green-100 text-green-700 border border-green-300'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Present
                        </button>
                        <button
                          onClick={() => handleAttendanceChange(student.id, 'absent')}
                          className={`px-4 py-2 rounded-lg flex items-center ${
                            attendanceData[student.id] === 'absent'
                              ? 'bg-red-100 text-red-700 border border-red-300'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Absent
                        </button>
                        <button
                          onClick={() => handleAttendanceChange(student.id, 'late')}
                          className={`px-4 py-2 rounded-lg flex items-center ${
                            attendanceData[student.id] === 'late'
                              ? 'bg-yellow-100 text-yellow-700 border border-yellow-300'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <Clock className="h-4 w-4 mr-2" />
                          Late
                        </button>
                      </div>
                    </td>
                    <td className="table-cell">
                      <div className="text-sm text-gray-600">
                        {attendanceData[student.id] === 'present' && '✅ Marked present'}
                        {attendanceData[student.id] === 'absent' && '❌ Marked absent'}
                        {attendanceData[student.id] === 'late' && '⏰ Marked late'}
                        {!attendanceData[student.id] && 'Click to mark attendance'}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {Object.values(attendanceData).filter(v => v === 'present').length}
                  </p>
                  <p className="text-sm text-gray-600">Present</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center">
                <XCircle className="h-6 w-6 text-red-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {Object.values(attendanceData).filter(v => v === 'absent').length}
                  </p>
                  <p className="text-sm text-gray-600">Absent</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center">
                <Clock className="h-6 w-6 text-yellow-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {Object.values(attendanceData).filter(v => v === 'late').length}
                  </p>
                  <p className="text-sm text-gray-600">Late</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center">
                <Users className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{students.length}</p>
                  <p className="text-sm text-gray-600">Total Students</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Attendance Records */}
      <div className="card">
        <h2 className="section-title">Recent Attendance Records</h2>
        <div className="table-container">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">Date</th>
                <th className="table-header">Course</th>
                <th className="table-header">Batch</th>
                <th className="table-header">Present</th>
                <th className="table-header">Absent</th>
                <th className="table-header">Percentage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockDB.attendance
                .filter(att => att.markedBy === teacher?.id)
                .slice(0, 5)
                .reduce((acc: any[], att) => {
                  // Group by date, course, batch
                  const key = `${att.date}-${att.courseId}-${att.batchId}`;
                  const existing = acc.find(item => item.key === key);
                  
                  if (existing) {
                    existing[att.status]++;
                    existing.total++;
                  } else {
                    acc.push({
                      key,
                      date: att.date,
                      courseId: att.courseId,
                      batchId: att.batchId,
                      present: att.status === 'present' ? 1 : 0,
                      absent: att.status === 'absent' ? 1 : 0,
                      late: att.status === 'late' ? 1 : 0,
                      total: 1
                    });
                  }
                  
                  return acc;
                }, [])
                .map((record, index) => {
                  const percentage = Math.round((record.present / record.total) * 100);
                  
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="table-cell">
                        {new Date(record.date).toLocaleDateString()}
                      </td>
                      <td className="table-cell">
                        {getCourseName(record.courseId)}
                      </td>
                      <td className="table-cell">
                        {getBatchName(record.batchId)}
                      </td>
                      <td className="table-cell">
                        <span className="badge badge-success">{record.present}</span>
                      </td>
                      <td className="table-cell">
                        <span className="badge badge-danger">{record.absent}</span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                            <div 
                              className={`h-full rounded-full ${
                                percentage >= 75 ? 'bg-green-500' : 
                                percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <span className="font-medium">{percentage}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeacherAttendance;