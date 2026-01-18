import React, { useState } from 'react';
import { mockDB, db } from '../../db';
import { 
  Calendar, 
  Upload, 
  Download, 
  Plus, 
  Trash2, 
  Clock,
  BookOpen,
  Users,
  Building,
  Filter
} from 'lucide-react';
import toast from 'react-hot-toast';

const ScheduleManagement: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedBatch, setSelectedBatch] = useState<string>('all');
  const [uploadingExcel, setUploadingExcel] = useState(false);

  const [newSchedule, setNewSchedule] = useState({
    gradeId: '',
    courseId: '',
    batchId: '',
    day: 'Monday',
    startTime: '09:00',
    endTime: '10:00',
    teacherId: '',
    room: 'Room 101'
  });

  // Filter schedules
  const filteredSchedules = mockDB.classSchedules.filter(schedule => {
    const matchesGrade = selectedGrade === 'all' || schedule.gradeId === selectedGrade;
    const matchesBatch = selectedBatch === 'all' || schedule.batchId === selectedBatch;
    return matchesGrade && matchesBatch;
  });

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newSchedule.gradeId || !newSchedule.courseId || !newSchedule.batchId || !newSchedule.teacherId) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Check for time conflicts
    const hasConflict = mockDB.classSchedules.some(sched => 
      sched.batchId === newSchedule.batchId &&
      sched.day === newSchedule.day &&
      (
        (newSchedule.startTime >= sched.startTime && newSchedule.startTime < sched.endTime) ||
        (newSchedule.endTime > sched.startTime && newSchedule.endTime <= sched.endTime) ||
        (newSchedule.startTime <= sched.startTime && newSchedule.endTime >= sched.endTime)
      )
    );

    if (hasConflict) {
      toast.error('Time conflict with existing schedule for this batch');
      return;
    }

    const schedule = {
      id: `cs${mockDB.classSchedules.length + 1}`,
      gradeId: newSchedule.gradeId,
      courseId: newSchedule.courseId,
      batchId: newSchedule.batchId,
      day: newSchedule.day as any,
      startTime: newSchedule.startTime,
      endTime: newSchedule.endTime,
      teacherId: newSchedule.teacherId,
      room: newSchedule.room
    };

    mockDB.classSchedules.push(schedule);
    toast.success('Class schedule added successfully!');
    
    setNewSchedule({
      gradeId: '',
      courseId: '',
      batchId: '',
      day: 'Monday',
      startTime: '09:00',
      endTime: '10:00',
      teacherId: '',
      room: 'Room 101'
    });
    setShowAddForm(false);
  };

  const handleDeleteSchedule = (scheduleId: string) => {
    if (window.confirm('Are you sure? This will remove the class from schedule.')) {
      const index = mockDB.classSchedules.findIndex(s => s.id === scheduleId);
      if (index !== -1) {
        mockDB.classSchedules.splice(index, 1);
        toast.success('Schedule deleted successfully');
      }
    }
  };

  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingExcel(true);
    
    // Simulate Excel upload
    setTimeout(() => {
      // In real app, parse Excel file here
      toast.success('Excel file uploaded successfully! Schedules will be processed.');
      setUploadingExcel(false);
      e.target.value = ''; // Reset file input
    }, 2000);
  };

  const downloadExcelTemplate = () => {
    // Create Excel template data
    const templateData = [
      ['Grade', 'Course', 'Batch', 'Day', 'Start Time', 'End Time', 'Teacher ID', 'Room'],
      ['Grade 9', 'Mathematics', 'Morning Batch', 'Monday', '09:00', '10:00', 'TEAC-001', 'Room 101'],
      ['Grade 9', 'Physics', 'Morning Batch', 'Monday', '10:00', '11:00', 'TEAC-001', 'Room 102'],
    ];

    const csvContent = templateData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'schedule_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getCourseName = (courseId: string) => {
    return mockDB.courses.find(c => c.id === courseId)?.name || courseId;
  };

  const getGradeName = (gradeId: string) => {
    return mockDB.grades.find(g => g.id === gradeId)?.name || gradeId;
  };

  const getBatchName = (batchId: string) => {
    return mockDB.batches.find(b => b.id === batchId)?.name || batchId;
  };

  const getTeacherName = (teacherId: string) => {
    return mockDB.teachers.find(t => t.id === teacherId)?.name || teacherId;
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${suffix}`;
  };

  // Get filtered batches based on selected grade
  const filteredBatches = selectedGrade === 'all' 
    ? mockDB.batches 
    : mockDB.batches.filter(b => b.gradeId === selectedGrade);

  // Get filtered courses based on selected grade
  const filteredCourses = selectedGrade === 'all'
    ? mockDB.courses
    : mockDB.courses.filter(c => c.gradeId === selectedGrade);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Schedule Management</h1>
          <p className="text-gray-600">Manage class schedules for all batches</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={downloadExcelTemplate}
            className="btn-secondary flex items-center"
          >
            <Download className="h-5 w-5 mr-2" />
            Excel Template
          </button>
          <label className="btn-primary flex items-center cursor-pointer">
            <Upload className="h-5 w-5 mr-2" />
            Upload Excel
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleExcelUpload}
              className="hidden"
              disabled={uploadingExcel}
            />
          </label>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Schedule
          </button>
        </div>
      </div>

      {/* Excel Upload Status */}
      {uploadingExcel && (
        <div className="card bg-blue-50 border-blue-200">
          <div className="flex items-center">
            <div className="h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mr-3"></div>
            <p className="text-blue-800">Uploading and processing Excel file...</p>
          </div>
        </div>
      )}

      {/* Add Schedule Form */}
      {showAddForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Add New Schedule</h2>
          <form onSubmit={handleAddSchedule} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Grade *
                </label>
                <select
                  value={newSchedule.gradeId}
                  onChange={(e) => {
                    setNewSchedule({
                      ...newSchedule,
                      gradeId: e.target.value,
                      courseId: '',
                      batchId: ''
                    });
                  }}
                  className="input-field"
                >
                  <option value="">Select Grade</option>
                  {mockDB.grades.map(grade => (
                    <option key={grade.id} value={grade.id}>{grade.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Batch *
                </label>
                <select
                  value={newSchedule.batchId}
                  onChange={(e) => setNewSchedule({...newSchedule, batchId: e.target.value})}
                  className="input-field"
                  disabled={!newSchedule.gradeId}
                >
                  <option value="">Select Batch</option>
                  {mockDB.batches
                    .filter(batch => batch.gradeId === newSchedule.gradeId)
                    .map(batch => (
                      <option key={batch.id} value={batch.id}>{batch.name}</option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course *
                </label>
                <select
                  value={newSchedule.courseId}
                  onChange={(e) => setNewSchedule({...newSchedule, courseId: e.target.value})}
                  className="input-field"
                  disabled={!newSchedule.gradeId}
                >
                  <option value="">Select Course</option>
                  {mockDB.courses
                    .filter(course => course.gradeId === newSchedule.gradeId)
                    .map(course => (
                      <option key={course.id} value={course.id}>{course.name}</option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teacher *
                </label>
                <select
                  value={newSchedule.teacherId}
                  onChange={(e) => setNewSchedule({...newSchedule, teacherId: e.target.value})}
                  className="input-field"
                >
                  <option value="">Select Teacher</option>
                  {mockDB.teachers.map(teacher => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.name} ({teacher.username})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Day *
                </label>
                <select
                  value={newSchedule.day}
                  onChange={(e) => setNewSchedule({...newSchedule, day: e.target.value})}
                  className="input-field"
                >
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room
                </label>
                <input
                  type="text"
                  value={newSchedule.room}
                  onChange={(e) => setNewSchedule({...newSchedule, room: e.target.value})}
                  className="input-field"
                  placeholder="Room 101"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Time *
                </label>
                <input
                  type="time"
                  value={newSchedule.startTime}
                  onChange={(e) => setNewSchedule({...newSchedule, startTime: e.target.value})}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Time *
                </label>
                <input
                  type="time"
                  value={newSchedule.endTime}
                  onChange={(e) => setNewSchedule({...newSchedule, endTime: e.target.value})}
                  className="input-field"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                Add Schedule
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <select
                value={selectedGrade}
                onChange={(e) => {
                  setSelectedGrade(e.target.value);
                  setSelectedBatch('all');
                }}
                className="input-field"
              >
                <option value="all">All Grades</option>
                {mockDB.grades.map(grade => (
                  <option key={grade.id} value={grade.id}>{grade.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center">
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="input-field"
                disabled={selectedGrade === 'all'}
              >
                <option value="all">All Batches</option>
                {filteredBatches.map(batch => (
                  <option key={batch.id} value={batch.id}>{batch.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            Showing {filteredSchedules.length} schedules
          </div>
        </div>
      </div>

      {/* Schedules Table */}
      <div className="card">
        <div className="table-container">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">Day & Time</th>
                <th className="table-header">Grade & Batch</th>
                <th className="table-header">Course</th>
                <th className="table-header">Teacher</th>
                <th className="table-header">Room</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSchedules.map(schedule => (
                <tr key={schedule.id} className="hover:bg-gray-50">
                  <td className="table-cell">
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">{schedule.day}</p>
                        <p className="text-sm text-gray-500">
                          {formatTime(schedule.startTime)} - {formatTime(schedule.endTime)}
                        </p>
                      </div>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div>
                      <p className="font-medium text-gray-900">{getGradeName(schedule.gradeId)}</p>
                      <p className="text-sm text-gray-500">{getBatchName(schedule.batchId)}</p>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="flex items-center">
                      <BookOpen className="h-4 w-4 text-gray-400 mr-2" />
                      <span>{getCourseName(schedule.courseId)}</span>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-gray-400 mr-2" />
                      <span>{getTeacherName(schedule.teacherId)}</span>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="flex items-center">
                      <Building className="h-4 w-4 text-gray-400 mr-2" />
                      <span>{schedule.room}</span>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <button
                      onClick={() => handleDeleteSchedule(schedule.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredSchedules.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No schedules found</h3>
            <p className="text-gray-600">Add schedules manually or upload Excel file</p>
          </div>
        )}
      </div>

      {/* Weekly View */}
      <div className="card">
        <h2 className="section-title">Weekly Schedule Overview</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className="border border-gray-300 p-3 bg-gray-50 font-medium">Time</th>
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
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
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => {
                    const schedule = mockDB.classSchedules.find(s => 
                      s.day === day && 
                      s.startTime <= time && 
                      s.endTime > time
                    );
                    
                    return (
                      <td key={`${day}-${time}`} className="border border-gray-300 p-3">
                        {schedule ? (
                          <div className="bg-blue-50 p-2 rounded border border-blue-200">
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

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="stat-label">Total Classes</p>
              <p className="stat-value">{mockDB.classSchedules.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Teachers Scheduled</p>
              <p className="stat-value">
                {mockDB.classSchedules
                  .map(s => s.teacherId)
                  .filter((value, index, self) => self.indexOf(value) === index).length}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="stat-label">Courses Scheduled</p>
              <p className="stat-value">
                {mockDB.classSchedules
                  .map(s => s.courseId)
                  .filter((value, index, self) => self.indexOf(value) === index).length}
              </p>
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
              <p className="stat-value">
                {mockDB.classSchedules.length * 1} hrs
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleManagement;