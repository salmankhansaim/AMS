import React, { useState, useContext } from 'react';
import { AuthContext } from '../../App';
import { mockDB, db } from '../../db';
import { 
  FileText, 
  Plus, 
  Calendar, 
  Download, 
  Eye, 
  Trash2,
  Clock,
  Users,
  BookOpen,
  Filter,
  Upload
} from 'lucide-react';
import toast from 'react-hot-toast';

const TeacherAssignments: React.FC = () => {
  const auth = useContext(AuthContext);
  const teacher = auth?.user?.id ? mockDB.teachers.find(t => t.id === auth.user.id) : null;
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedBatch, setSelectedBatch] = useState<string>('all');

  const [newAssignment, setNewAssignment] = useState({
    title: '',
    description: '',
    courseId: '',
    batchId: '',
    dueDate: '',
    totalMarks: '100'
  });

  // Get teacher's assigned courses and batches
  const teacherCourses = mockDB.courses.filter(course => 
    teacher?.assignedCourses.includes(course.id)
  );
  
  const teacherBatches = mockDB.batches.filter(batch => 
    teacher?.assignedBatches.includes(batch.id)
  );

  // Filter assignments
  const teacherAssignments = mockDB.assignments.filter(assignment => 
    assignment.teacherId === teacher?.id
  );

  const filteredAssignments = teacherAssignments.filter(assignment => {
    const matchesCourse = selectedCourse === 'all' || assignment.courseId === selectedCourse;
    const matchesBatch = selectedBatch === 'all' || assignment.batchId === selectedBatch;
    return matchesCourse && matchesBatch;
  });

  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newAssignment.title || !newAssignment.courseId || !newAssignment.batchId || !newAssignment.dueDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (new Date(newAssignment.dueDate) < new Date()) {
      toast.error('Due date cannot be in the past');
      return;
    }

    const assignment = {
      id: `as${mockDB.assignments.length + 1}`,
      title: newAssignment.title,
      description: newAssignment.description,
      courseId: newAssignment.courseId,
      batchId: newAssignment.batchId,
      teacherId: teacher?.id || '',
      dueDate: new Date(newAssignment.dueDate),
      totalMarks: parseInt(newAssignment.totalMarks),
      createdAt: new Date(),
      attachments: []
    };

    mockDB.assignments.push(assignment);
    
    // Create notifications for students
    const studentsInBatch = mockDB.students.filter(s => s.batchId === newAssignment.batchId);
    studentsInBatch.forEach(student => {
      mockDB.notifications.push({
        id: `n${mockDB.notifications.length + 1}`,
        userId: student.id,
        title: 'New Assignment Posted',
        message: `${newAssignment.title} has been posted. Due: ${new Date(newAssignment.dueDate).toLocaleDateString()}`,
        type: 'info',
        read: false,
        link: '/student/assignments',
        createdAt: new Date()
      });
    });

    toast.success('Assignment posted successfully!');
    
    setNewAssignment({
      title: '',
      description: '',
      courseId: '',
      batchId: '',
      dueDate: '',
      totalMarks: '100'
    });
    setShowAddForm(false);
  };

  const handleDeleteAssignment = (assignmentId: string) => {
    if (window.confirm('Are you sure? This will delete the assignment and all submissions.')) {
      const index = mockDB.assignments.findIndex(a => a.id === assignmentId);
      if (index !== -1) {
        mockDB.assignments.splice(index, 1);
        toast.success('Assignment deleted successfully');
      }
    }
  };

  const getCourseName = (courseId: string) => {
    return mockDB.courses.find(c => c.id === courseId)?.name || courseId;
  };

  const getBatchName = (batchId: string) => {
    return mockDB.batches.find(b => b.id === batchId)?.name || batchId;
  };

  const getSubmissionCount = (assignmentId: string) => {
    return mockDB.assignmentSubmissions.filter(sub => sub.assignmentId === assignmentId).length;
  };

  const getGradedCount = (assignmentId: string) => {
    return mockDB.assignmentSubmissions.filter(sub => 
      sub.assignmentId === assignmentId && sub.status === 'graded'
    ).length;
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isDueSoon = (dueDate: Date) => {
    const now = new Date();
    const timeDiff = dueDate.getTime() - now.getTime();
    const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
    return daysDiff <= 2 && daysDiff > 0;
  };

  const isOverdue = (dueDate: Date) => {
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Assignment Management</h1>
          <p className="text-gray-600">Post and manage assignments for your students</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Assignment
        </button>
      </div>

      {/* Add Assignment Form */}
      {showAddForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Create New Assignment</h2>
          <form onSubmit={handleAddAssignment} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assignment Title *
                </label>
                <input
                  type="text"
                  value={newAssignment.title}
                  onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})}
                  className="input-field"
                  placeholder="e.g., Algebra Homework, Physics Lab Report"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course *
                </label>
                <select
                  value={newAssignment.courseId}
                  onChange={(e) => {
                    setNewAssignment({...newAssignment, courseId: e.target.value});
                    // Auto-select first batch for this course if available
                    const batchesForCourse = teacherBatches.filter(batch => {
                      const schedule = mockDB.classSchedules.find(s => 
                        s.courseId === e.target.value && s.batchId === batch.id
                      );
                      return schedule;
                    });
                    if (batchesForCourse.length > 0 && !newAssignment.batchId) {
                      setNewAssignment(prev => ({...prev, batchId: batchesForCourse[0].id}));
                    }
                  }}
                  className="input-field"
                >
                  <option value="">Select Course</option>
                  {teacherCourses.map(course => (
                    <option key={course.id} value={course.id}>{course.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Batch *
                </label>
                <select
                  value={newAssignment.batchId}
                  onChange={(e) => setNewAssignment({...newAssignment, batchId: e.target.value})}
                  className="input-field"
                  disabled={!newAssignment.courseId}
                >
                  <option value="">Select Batch</option>
                  {teacherBatches
                    .filter(batch => {
                      // Only show batches that have this course scheduled
                      const schedule = mockDB.classSchedules.find(s => 
                        s.courseId === newAssignment.courseId && 
                        s.batchId === batch.id &&
                        s.teacherId === teacher?.id
                      );
                      return schedule;
                    })
                    .map(batch => (
                      <option key={batch.id} value={batch.id}>{batch.name}</option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date *
                </label>
                <input
                  type="datetime-local"
                  value={newAssignment.dueDate}
                  onChange={(e) => setNewAssignment({...newAssignment, dueDate: e.target.value})}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Marks
                </label>
                <input
                  type="number"
                  value={newAssignment.totalMarks}
                  onChange={(e) => setNewAssignment({...newAssignment, totalMarks: e.target.value})}
                  className="input-field"
                  placeholder="100"
                  min="1"
                  max="1000"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description & Instructions
                </label>
                <textarea
                  value={newAssignment.description}
                  onChange={(e) => setNewAssignment({...newAssignment, description: e.target.value})}
                  className="input-field min-h-[120px]"
                  placeholder="Provide detailed instructions for the assignment..."
                  rows={4}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attachments (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-2">Upload assignment files (PDF, DOC, PPT)</p>
                  <p className="text-sm text-gray-500 mb-4">Max file size: 10MB each</p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => toast.info('File upload functionality would be implemented here')}
                  >
                    Choose Files
                  </button>
                </div>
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
                Post Assignment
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
                value={selectedCourse}
                onChange={(e) => {
                  setSelectedCourse(e.target.value);
                  setSelectedBatch('all');
                }}
                className="input-field"
              >
                <option value="all">All Courses</option>
                {teacherCourses.map(course => (
                  <option key={course.id} value={course.id}>{course.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center">
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="input-field"
                disabled={selectedCourse === 'all'}
              >
                <option value="all">All Batches</option>
                {teacherBatches
                  .filter(batch => {
                    if (selectedCourse === 'all') return true;
                    const schedule = mockDB.classSchedules.find(s => 
                      s.courseId === selectedCourse && 
                      s.batchId === batch.id
                    );
                    return schedule;
                  })
                  .map(batch => (
                    <option key={batch.id} value={batch.id}>{batch.name}</option>
                  ))}
              </select>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            Showing {filteredAssignments.length} assignments
          </div>
        </div>
      </div>

      {/* Assignments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssignments.map(assignment => {
          const submissionCount = getSubmissionCount(assignment.id);
          const gradedCount = getGradedCount(assignment.id);
          const totalStudents = mockDB.students.filter(s => s.batchId === assignment.batchId).length;
          const dueSoon = isDueSoon(assignment.dueDate);
          const overdue = isOverdue(assignment.dueDate);
          
          return (
            <div key={assignment.id} className="card card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{assignment.title}</h3>
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <BookOpen className="h-4 w-4 mr-1" />
                    {getCourseName(assignment.courseId)}
                    <span className="mx-2">•</span>
                    <Users className="h-4 w-4 mr-1" />
                    {getBatchName(assignment.batchId)}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="View Submissions"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteAssignment(assignment.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {assignment.description || 'No description provided'}
              </p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    Due Date
                  </div>
                  <span className={`font-medium ${
                    overdue ? 'text-red-600' : dueSoon ? 'text-orange-600' : 'text-gray-900'
                  }`}>
                    {formatDate(assignment.dueDate)}
                    {overdue && ' (Overdue)'}
                    {dueSoon && !overdue && ' (Due Soon)'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <FileText className="h-4 w-4 mr-2" />
                    Total Marks
                  </div>
                  <span className="font-medium">{assignment.totalMarks}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    Submissions
                  </div>
                  <div className="flex items-center">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                      <div 
                        className="h-full bg-green-500 rounded-full"
                        style={{ width: `${(submissionCount / totalStudents) * 100}%` }}
                      ></div>
                    </div>
                    <span className="font-medium">
                      {submissionCount}/{totalStudents}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    Graded
                  </div>
                  <span className="font-medium">
                    {gradedCount}/{submissionCount}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <button className="flex-1 btn-secondary text-sm py-2">
                    View Details
                  </button>
                  <button className="flex-1 btn-primary text-sm py-2">
                    Grade Submissions
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredAssignments.length === 0 && (
        <div className="card text-center py-12">
          <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments found</h3>
          <p className="text-gray-600 mb-6">Create your first assignment to get started</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary inline-flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Assignment
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="stat-label">Total Assignments</p>
              <p className="stat-value">{teacherAssignments.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Total Submissions</p>
              <p className="stat-value">
                {teacherAssignments.reduce((total, assign) => 
                  total + getSubmissionCount(assign.id), 0
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="stat-label">Pending Grading</p>
              <p className="stat-value">
                {teacherAssignments.reduce((total, assign) => 
                  total + (getSubmissionCount(assign.id) - getGradedCount(assign.id)), 0
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="stat-label">Upcoming Deadlines</p>
              <p className="stat-value">
                {teacherAssignments.filter(assign => isDueSoon(assign.dueDate)).length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherAssignments;