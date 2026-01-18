import React, { useState, useContext } from 'react';
import { AuthContext } from '../../App';
import { mockDB } from '../../db';
import { 
  FileText, 
  Plus, 
  Calendar, 
  Clock, 
  Users,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  Filter,
  Search
} from 'lucide-react';
import toast from 'react-hot-toast';

const TeacherQuizzes: React.FC = () => {
  const auth = useContext(AuthContext);
  const teacher = auth?.user?.id ? mockDB.teachers.find(t => t.id === auth.user.id) : null;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Mock quizzes data
  const [quizzes, setQuizzes] = useState([
    {
      id: 'q1',
      title: 'Algebra Basics Quiz',
      course: 'Mathematics',
      batch: 'Morning Batch',
      date: '2024-03-20',
      time: '10:00 AM',
      duration: 60,
      totalMarks: 50,
      totalQuestions: 10,
      status: 'upcoming',
      participants: 28,
      averageScore: 42
    },
    {
      id: 'q2',
      title: 'Physics Midterm Quiz',
      course: 'Physics',
      batch: 'Morning Batch',
      date: '2024-03-15',
      time: '2:00 PM',
      duration: 90,
      totalMarks: 100,
      totalQuestions: 20,
      status: 'completed',
      participants: 30,
      averageScore: 78
    },
    {
      id: 'q3',
      title: 'HTML Basics Quiz',
      course: 'Web Development',
      batch: 'Weekend Batch',
      date: '2024-03-25',
      time: '11:00 AM',
      duration: 45,
      totalMarks: 30,
      totalQuestions: 15,
      status: 'upcoming',
      participants: 25,
      averageScore: null
    }
  ]);

  const [newQuiz, setNewQuiz] = useState({
    title: '',
    courseId: '',
    batchId: '',
    date: '',
    time: '',
    duration: '60',
    totalMarks: '100',
    instructions: '',
    questions: [{ id: 1, question: '', options: ['', '', '', ''], correctAnswer: 0, marks: 10 }]
  });

  const teacherCourses = mockDB.courses.filter(course => 
    teacher?.assignedCourses.includes(course.id)
  );

  const teacherBatches = mockDB.batches.filter(batch => 
    teacher?.assignedBatches.includes(batch.id)
  );

  const filteredQuizzes = quizzes.filter(quiz => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = selectedCourse === 'all' || quiz.course === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  const handleCreateQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newQuiz.title || !newQuiz.courseId || !newQuiz.date) {
      toast.error('Please fill in all required fields');
      return;
    }

    const course = teacherCourses.find(c => c.id === newQuiz.courseId);
    const batch = teacherBatches.find(b => b.id === newQuiz.batchId);

    const quiz = {
      id: `q${quizzes.length + 1}`,
      title: newQuiz.title,
      course: course?.name || '',
      batch: batch?.name || '',
      date: newQuiz.date,
      time: newQuiz.time,
      duration: parseInt(newQuiz.duration),
      totalMarks: parseInt(newQuiz.totalMarks),
      totalQuestions: newQuiz.questions.length,
      status: 'upcoming',
      participants: 0,
      averageScore: null
    };

    setQuizzes(prev => [quiz, ...prev]);
    toast.success('Quiz created successfully!');
    
    setNewQuiz({
      title: '',
      courseId: '',
      batchId: '',
      date: '',
      time: '',
      duration: '60',
      totalMarks: '100',
      instructions: '',
      questions: [{ id: 1, question: '', options: ['', '', '', ''], correctAnswer: 0, marks: 10 }]
    });
    setShowCreateForm(false);
  };

  const handleDeleteQuiz = (id: string) => {
    if (window.confirm('Are you sure you want to delete this quiz?')) {
      setQuizzes(prev => prev.filter(q => q.id !== id));
      toast.success('Quiz deleted successfully');
    }
  };

  const addQuestion = () => {
    setNewQuiz(prev => ({
      ...prev,
      questions: [
        ...prev.questions,
        { id: prev.questions.length + 1, question: '', options: ['', '', '', ''], correctAnswer: 0, marks: 10 }
      ]
    }));
  };

  const removeQuestion = (index: number) => {
    if (newQuiz.questions.length > 1) {
      setNewQuiz(prev => ({
        ...prev,
        questions: prev.questions.filter((_, i) => i !== index)
      }));
    }
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    const updatedQuestions = [...newQuiz.questions];
    if (field === 'question') {
      updatedQuestions[index].question = value;
    } else if (field === 'option' && typeof value === 'object') {
      updatedQuestions[index].options[value.index] = value.value;
    } else if (field === 'correctAnswer') {
      updatedQuestions[index].correctAnswer = parseInt(value);
    } else if (field === 'marks') {
      updatedQuestions[index].marks = parseInt(value);
    }
    setNewQuiz(prev => ({ ...prev, questions: updatedQuestions }));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'upcoming': return <span className="badge badge-info">Upcoming</span>;
      case 'completed': return <span className="badge badge-success">Completed</span>;
      case 'active': return <span className="badge badge-warning">Active</span>;
      default: return <span className="badge badge-secondary">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Quiz Management</h1>
          <p className="text-gray-600">Create and manage quizzes for your students</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create Quiz
        </button>
      </div>

      {/* Create Quiz Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Create New Quiz</h2>
          <form onSubmit={handleCreateQuiz} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quiz Title *
                </label>
                <input
                  type="text"
                  value={newQuiz.title}
                  onChange={(e) => setNewQuiz(prev => ({ ...prev, title: e.target.value }))}
                  className="input-field"
                  placeholder="Enter quiz title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course *
                </label>
                <select
                  value={newQuiz.courseId}
                  onChange={(e) => setNewQuiz(prev => ({ ...prev, courseId: e.target.value }))}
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
                  value={newQuiz.batchId}
                  onChange={(e) => setNewQuiz(prev => ({ ...prev, batchId: e.target.value }))}
                  className="input-field"
                  disabled={!newQuiz.courseId}
                >
                  <option value="">Select Batch</option>
                  {teacherBatches
                    .filter(batch => {
                      const schedule = mockDB.classSchedules.find(s => 
                        s.courseId === newQuiz.courseId && 
                        s.batchId === batch.id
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
                  Total Marks
                </label>
                <input
                  type="number"
                  value={newQuiz.totalMarks}
                  onChange={(e) => setNewQuiz(prev => ({ ...prev, totalMarks: e.target.value }))}
                  className="input-field"
                  min="1"
                  max="500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  value={newQuiz.date}
                  onChange={(e) => setNewQuiz(prev => ({ ...prev, date: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  value={newQuiz.time}
                  onChange={(e) => setNewQuiz(prev => ({ ...prev, time: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  value={newQuiz.duration}
                  onChange={(e) => setNewQuiz(prev => ({ ...prev, duration: e.target.value }))}
                  className="input-field"
                  min="1"
                  max="180"
                />
              </div>
            </div>

            {/* Instructions */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instructions
              </label>
              <textarea
                value={newQuiz.instructions}
                onChange={(e) => setNewQuiz(prev => ({ ...prev, instructions: e.target.value }))}
                className="input-field min-h-[100px]"
                placeholder="Enter quiz instructions for students..."
                rows={3}
              />
            </div>

            {/* Questions */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-800">Questions</h3>
                <button
                  type="button"
                  onClick={addQuestion}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  + Add Question
                </button>
              </div>

              <div className="space-y-6">
                {newQuiz.questions.map((question, index) => (
                  <div key={question.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-gray-900">Question {index + 1}</h4>
                      {newQuiz.questions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeQuestion(index)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Question Text *
                        </label>
                        <textarea
                          value={question.question}
                          onChange={(e) => updateQuestion(index, 'question', e.target.value)}
                          className="input-field"
                          placeholder="Enter the question..."
                          rows={2}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Options *
                        </label>
                        <div className="space-y-2">
                          {question.options.map((option, optIndex) => (
                            <div key={optIndex} className="flex items-center">
                              <input
                                type="radio"
                                name={`correctAnswer-${index}`}
                                checked={question.correctAnswer === optIndex}
                                onChange={() => updateQuestion(index, 'correctAnswer', optIndex)}
                                className="h-4 w-4 text-blue-600"
                              />
                              <input
                                type="text"
                                value={option}
                                onChange={(e) => updateQuestion(index, 'option', { index: optIndex, value: e.target.value })}
                                className="input-field ml-2"
                                placeholder={`Option ${optIndex + 1}`}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Marks
                          </label>
                          <input
                            type="number"
                            value={question.marks}
                            onChange={(e) => updateQuestion(index, 'marks', e.target.value)}
                            className="input-field"
                            min="1"
                            max="100"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                Create Quiz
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
              placeholder="Search quizzes..."
            />
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="input-field"
              >
                <option value="all">All Courses</option>
                {Array.from(new Set(quizzes.map(q => q.course))).map(course => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Quizzes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuizzes.map(quiz => (
          <div key={quiz.id} className="card card-hover">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{quiz.title}</h3>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <FileText className="h-4 w-4 mr-1" />
                  {quiz.course} • {quiz.batch}
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit">
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteQuiz(quiz.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  Date & Time
                </div>
                <span className="font-medium">
                  {new Date(quiz.date).toLocaleDateString()} • {quiz.time}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  Duration
                </div>
                <span className="font-medium">{quiz.duration} minutes</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-600">
                  <FileText className="h-4 w-4 mr-2" />
                  Questions
                </div>
                <span className="font-medium">{quiz.totalQuestions} ({quiz.totalMarks} marks)</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  Participants
                </div>
                <span className="font-medium">{quiz.participants} students</span>
              </div>

              {quiz.averageScore !== null && (
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Average Score
                  </div>
                  <span className="font-bold">{quiz.averageScore}/{quiz.totalMarks}</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                {getStatusBadge(quiz.status)}
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg text-sm">
                    <Eye className="h-4 w-4 inline mr-1" />
                    View
                  </button>
                  <button className="px-3 py-1 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg text-sm">
                    Results
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredQuizzes.length === 0 && (
        <div className="card text-center py-12">
          <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No quizzes found</h3>
          <p className="text-gray-600 mb-6">Create your first quiz to get started</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary inline-flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Quiz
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
              <p className="stat-label">Total Quizzes</p>
              <p className="stat-value">{quizzes.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Total Participants</p>
              <p className="stat-value">
                {quizzes.reduce((sum, q) => sum + q.participants, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="stat-label">Upcoming Quizzes</p>
              <p className="stat-value">
                {quizzes.filter(q => q.status === 'upcoming').length}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
              <BarChart3 className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="stat-label">Avg Score</p>
              <p className="stat-value">
                {quizzes.filter(q => q.averageScore !== null).length > 0
                  ? Math.round(quizzes.filter(q => q.averageScore !== null)
                      .reduce((sum, q) => sum + (q.averageScore || 0), 0) / 
                      quizzes.filter(q => q.averageScore !== null).length)
                  : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherQuizzes;