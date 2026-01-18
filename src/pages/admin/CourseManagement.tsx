import React, { useState } from 'react';
import { mockDB, db } from '../../db';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Users,
  Clock,
  Filter
} from 'lucide-react';
import toast from 'react-hot-toast';

const CourseManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any>(null);
  const [selectedGrade, setSelectedGrade] = useState<string>('all');

  const [newCourse, setNewCourse] = useState({
    name: '',
    code: '',
    gradeId: '',
    description: '',
    duration: '3', // months
    credits: '3'
  });

  // Filter courses
  const filteredCourses = mockDB.courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === 'all' || course.gradeId === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newCourse.name || !newCourse.code || !newCourse.gradeId) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Check if code already exists
    if (mockDB.courses.some(c => c.code === newCourse.code)) {
      toast.error('Course code already exists');
      return;
    }

    const course = {
      id: `c${mockDB.courses.length + 1}`,
      name: newCourse.name,
      code: newCourse.code.toUpperCase(),
      gradeId: newCourse.gradeId,
      description: newCourse.description,
    };

    mockDB.courses.push(course);
    
    // Add to grade's courses list
    const grade = mockDB.grades.find(g => g.id === newCourse.gradeId);
    if (grade) {
      grade.courses.push(course.id);
    }

    toast.success(`Course ${newCourse.name} created successfully!`);
    setNewCourse({
      name: '',
      code: '',
      gradeId: '',
      description: '',
      duration: '3',
      credits: '3'
    });
    setShowAddForm(false);
  };

  const handleEditCourse = (course: any) => {
    setEditingCourse(course);
    setNewCourse({
      name: course.name,
      code: course.code,
      gradeId: course.gradeId,
      description: course.description || '',
      duration: '3',
      credits: '3'
    });
    setShowAddForm(true);
  };

  const handleDeleteCourse = (courseId: string) => {
    if (window.confirm('Are you sure? This will remove the course from all schedules and assignments.')) {
      const index = mockDB.courses.findIndex(c => c.id === courseId);
      if (index !== -1) {
        mockDB.courses.splice(index, 1);
        toast.success('Course deleted successfully');
      }
    }
  };

  const getGradeName = (gradeId: string) => {
    return mockDB.grades.find(g => g.id === gradeId)?.name || 'N/A';
  };

  const getTeacherCount = (courseId: string) => {
    return mockDB.classSchedules.filter(sched => sched.courseId === courseId)
      .map(sched => sched.teacherId)
      .filter((value, index, self) => self.indexOf(value) === index).length;
  };

  const getBatchCount = (courseId: string) => {
    return mockDB.classSchedules.filter(sched => sched.courseId === courseId)
      .map(sched => sched.batchId)
      .filter((value, index, self) => self.indexOf(value) === index).length;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Course Management</h1>
          <p className="text-gray-600">Create and manage courses for each grade</p>
        </div>
        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            setEditingCourse(null);
            setNewCourse({
              name: '',
              code: '',
              gradeId: '',
              description: '',
              duration: '3',
              credits: '3'
            });
          }}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          {editingCourse ? 'Edit Course' : 'Add New Course'}
        </button>
      </div>

      {/* Add/Edit Course Form */}
      {showAddForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            {editingCourse ? 'Edit Course' : 'Add New Course'}
          </h2>
          <form onSubmit={handleAddCourse} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Name *
                </label>
                <input
                  type="text"
                  value={newCourse.name}
                  onChange={(e) => setNewCourse({...newCourse, name: e.target.value})}
                  className="input-field"
                  placeholder="e.g., Mathematics, Physics"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Code *
                </label>
                <input
                  type="text"
                  value={newCourse.code}
                  onChange={(e) => setNewCourse({...newCourse, code: e.target.value.toUpperCase()})}
                  className="input-field"
                  placeholder="e.g., MATH-101"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Grade *
                </label>
                <select
                  value={newCourse.gradeId}
                  onChange={(e) => setNewCourse({...newCourse, gradeId: e.target.value})}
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
                  Duration (Months)
                </label>
                <select
                  value={newCourse.duration}
                  onChange={(e) => setNewCourse({...newCourse, duration: e.target.value})}
                  className="input-field"
                >
                  <option value="1">1 Month</option>
                  <option value="3">3 Months</option>
                  <option value="6">6 Months</option>
                  <option value="12">12 Months</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                  className="input-field min-h-[100px]"
                  placeholder="Course description, objectives, etc."
                  rows={3}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingCourse(null);
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                {editingCourse ? 'Update Course' : 'Create Course'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 input-field"
              placeholder="Search courses by name or code..."
            />
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="input-field"
              >
                <option value="all">All Grades</option>
                {mockDB.grades.map(grade => (
                  <option key={grade.id} value={grade.id}>{grade.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => {
          const grade = mockDB.grades.find(g => g.id === course.gradeId);
          const teacherCount = getTeacherCount(course.id);
          const batchCount = getBatchCount(course.id);
          
          return (
            <div key={course.id} className="card card-hover">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{course.name}</h3>
                  <p className="text-sm text-gray-500 font-mono">{course.code}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditCourse(course)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="Edit"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteCourse(course.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {course.description || 'No description provided'}
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Grade
                  </div>
                  <span className="font-medium">{grade?.name}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    Teachers
                  </div>
                  <span className="font-medium">{teacherCount}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    Batches
                  </div>
                  <span className="font-medium">{batchCount}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <button className="flex-1 btn-secondary text-sm py-2">
                    View Schedule
                  </button>
                  <button className="flex-1 btn-primary text-sm py-2">
                    Assign Teacher
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="card text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600 mb-6">Create your first course to get started</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary inline-flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Course
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="stat-label">Total Courses</p>
              <p className="stat-value">{mockDB.courses.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Active Teachers</p>
              <p className="stat-value">
                {mockDB.teachers.filter(t => t.assignedCourses.length > 0).length}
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
              <p className="stat-label">Scheduled Classes</p>
              <p className="stat-value">{mockDB.classSchedules.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseManagement;