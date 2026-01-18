import React, { useState, useContext } from 'react';
import { AuthContext } from '../../App';
import { mockDB } from '../../db';
import { 
  Award, 
  Filter, 
  Search, 
  Download, 
  Eye,
  TrendingUp,
  Users,
  BookOpen,
  BarChart3,
  Edit,
  CheckCircle
} from 'lucide-react';

const TeacherResults: React.FC = () => {
  const auth = useContext(AuthContext);
  const teacher = auth?.user?.id ? mockDB.teachers.find(t => t.id === auth.user.id) : null;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedBatch, setSelectedBatch] = useState('all');
  const [selectedExamType, setSelectedExamType] = useState('all');

  // Mock results data
  const [results, setResults] = useState([
    {
      id: 'r1',
      studentId: 'S001',
      studentName: 'John Doe',
      course: 'Mathematics',
      batch: 'Morning Batch',
      examType: 'midterm',
      marks: 85,
      totalMarks: 100,
      percentage: 85,
      grade: 'A',
      remarks: 'Excellent',
      published: true
    },
    {
      id: 'r2',
      studentId: 'S002',
      studentName: 'Jane Smith',
      course: 'Mathematics',
      batch: 'Morning Batch',
      examType: 'midterm',
      marks: 72,
      totalMarks: 100,
      percentage: 72,
      grade: 'B+',
      remarks: 'Good',
      published: true
    },
    {
      id: 'r3',
      studentId: 'S003',
      studentName: 'Alex Johnson',
      course: 'Web Development',
      batch: 'Weekend Batch',
      examType: 'final',
      marks: 92,
      totalMarks: 100,
      percentage: 92,
      grade: 'A+',
      remarks: 'Outstanding',
      published: false
    },
    {
      id: 'r4',
      studentId: 'S004',
      studentName: 'Mike Wilson',
      course: 'Physics',
      batch: 'Morning Batch',
      examType: 'quiz',
      marks: 65,
      totalMarks: 100,
      percentage: 65,
      grade: 'C+',
      remarks: 'Needs improvement',
      published: true
    }
  ]);

  const teacherCourses = mockDB.courses.filter(course => 
    teacher?.assignedCourses.includes(course.id)
  );

  const teacherBatches = mockDB.batches.filter(batch => 
    teacher?.assignedBatches.includes(batch.id)
  );

  // Filter results
  const filteredResults = results.filter(result => {
    const matchesSearch = result.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = selectedCourse === 'all' || result.course === selectedCourse;
    const matchesBatch = selectedBatch === 'all' || result.batch === selectedBatch;
    const matchesExamType = selectedExamType === 'all' || result.examType === selectedExamType;
    return matchesSearch && matchesCourse && matchesBatch && matchesExamType;
  });

  const handlePublishResult = (id: string) => {
    setResults(prev => prev.map(result => 
      result.id === id ? { ...result, published: true } : result
    ));
  };

  const handleEditMarks = (id: string, newMarks: number) => {
    setResults(prev => prev.map(result => {
      if (result.id === id) {
        const percentage = Math.round((newMarks / result.totalMarks) * 100);
        let grade = 'F';
        if (percentage >= 90) grade = 'A+';
        else if (percentage >= 80) grade = 'A';
        else if (percentage >= 70) grade = 'B+';
        else if (percentage >= 60) grade = 'B';
        else if (percentage >= 50) grade = 'C+';
        else if (percentage >= 40) grade = 'C';
        
        return {
          ...result,
          marks: newMarks,
          percentage,
          grade
        };
      }
      return result;
    }));
  };

  const exportResults = () => {
    const csvContent = [
      ['Student ID', 'Student Name', 'Course', 'Batch', 'Exam Type', 'Marks', 'Total Marks', 'Percentage', 'Grade', 'Remarks'],
      ...filteredResults.map(r => [
        r.studentId,
        r.studentName,
        r.course,
        r.batch,
        r.examType,
        r.marks,
        r.totalMarks,
        r.percentage,
        r.grade,
        r.remarks
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'results_export.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': return 'text-green-700 bg-green-100';
      case 'A': return 'text-green-600 bg-green-50';
      case 'B+': return 'text-blue-700 bg-blue-100';
      case 'B': return 'text-blue-600 bg-blue-50';
      case 'C+': return 'text-yellow-700 bg-yellow-100';
      case 'C': return 'text-yellow-600 bg-yellow-50';
      case 'F': return 'text-red-700 bg-red-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  // Calculate statistics
  const stats = {
    totalResults: filteredResults.length,
    averagePercentage: filteredResults.reduce((sum, r) => sum + r.percentage, 0) / filteredResults.length,
    publishedResults: filteredResults.filter(r => r.published).length,
    topPerformer: filteredResults.reduce((top, r) => r.percentage > (top?.percentage || 0) ? r : top, null as any)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Result Management</h1>
          <p className="text-gray-600">View and manage student results</p>
        </div>
        <button
          onClick={exportResults}
          className="btn-primary flex items-center"
        >
          <Download className="h-5 w-5 mr-2" />
          Export Results
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Total Results</p>
              <p className="stat-value">{stats.totalResults}</p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Award className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Average Score</p>
              <p className="stat-value">{stats.averagePercentage.toFixed(1)}%</p>
              <p className="text-sm text-green-600 mt-1">
                Class average
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Published</p>
              <p className="stat-value">{stats.publishedResults}</p>
              <p className="text-sm text-blue-600 mt-1">
                {Math.round((stats.publishedResults / stats.totalResults) * 100)}% published
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Top Performer</p>
              <p className="stat-value">
                {stats.topPerformer ? `${stats.topPerformer.percentage}%` : 'N/A'}
              </p>
              <p className="text-sm text-gray-600 mt-1 truncate">
                {stats.topPerformer?.studentName}
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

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
              placeholder="Search by student name or ID..."
            />
          </div>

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
                  <option key={course.id} value={course.name}>{course.name}</option>
                ))}
              </select>
            </div>

            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="input-field"
              disabled={selectedCourse === 'all'}
            >
              <option value="all">All Batches</option>
              {teacherBatches.map(batch => (
                <option key={batch.id} value={batch.name}>{batch.name}</option>
              ))}
            </select>

            <select
              value={selectedExamType}
              onChange={(e) => setSelectedExamType(e.target.value)}
              className="input-field"
            >
              <option value="all">All Exam Types</option>
              <option value="quiz">Quiz</option>
              <option value="midterm">Midterm</option>
              <option value="final">Final</option>
              <option value="assignment">Assignment</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="card">
        <div className="table-container">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">Student</th>
                <th className="table-header">Course Details</th>
                <th className="table-header">Marks</th>
                <th className="table-header">Grade</th>
                <th className="table-header">Status</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredResults.map(result => (
                <tr key={result.id} className="hover:bg-gray-50">
                  <td className="table-cell">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <Users className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{result.studentName}</p>
                        <p className="text-sm text-gray-500">ID: {result.studentId}</p>
                      </div>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <BookOpen className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="font-medium">{result.course}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{result.batch}</span>
                        <span className="mx-2">•</span>
                        <span className="capitalize">{result.examType}</span>
                      </div>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Marks:</span>
                        <span className="font-medium">
                          {result.marks}/{result.totalMarks}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Percentage:</span>
                        <span className="font-bold">{result.percentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            result.percentage >= 80 ? 'bg-green-500' :
                            result.percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${result.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getGradeColor(result.grade)}`}>
                      <Award className="h-4 w-4 mr-1" />
                      {result.grade}
                    </div>
                    {result.remarks && (
                      <p className="text-sm text-gray-600 mt-1">{result.remarks}</p>
                    )}
                  </td>
                  
                  <td className="table-cell">
                    <div className="space-y-1">
                      <span className={`badge ${result.published ? 'badge-success' : 'badge-warning'}`}>
                        {result.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="flex items-center space-x-2">
                      {!result.published && (
                        <button
                          onClick={() => handlePublishResult(result.id)}
                          className="px-3 py-1 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg text-sm font-medium"
                        >
                          Publish
                        </button>
                      )}
                      <button
                        onClick={() => handleEditMarks(result.id, result.marks + 5)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredResults.length === 0 && (
          <div className="text-center py-12">
            <Award className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Performance Analysis */}
      <div className="card">
        <h2 className="section-title">Performance Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Grade Distribution */}
          <div>
            <h3 className="font-medium text-gray-800 mb-4">Grade Distribution</h3>
            <div className="space-y-4">
              {['A+', 'A', 'B+', 'B', 'C+', 'C', 'F'].map(grade => {
                const count = filteredResults.filter(r => r.grade === grade).length;
                const percentage = (count / filteredResults.length) * 100;
                
                return (
                  <div key={grade} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`h-3 w-3 rounded-full mr-2 ${getGradeColor(grade)}`}></div>
                        <span className="text-sm font-medium">{grade}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {count} students ({percentage.toFixed(1)}%)
                      </div>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${getGradeColor(grade)}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Course-wise Performance */}
          <div>
            <h3 className="font-medium text-gray-800 mb-4">Course-wise Performance</h3>
            <div className="space-y-4">
              {Array.from(new Set(filteredResults.map(r => r.course))).map(course => {
                const courseResults = filteredResults.filter(r => r.course === course);
                const average = courseResults.reduce((sum, r) => sum + r.percentage, 0) / 
                               courseResults.length;
                const topStudent = courseResults.reduce((top, r) => 
                  r.percentage > (top?.percentage || 0) ? r : top, null as any
                );
                
                return (
                  <div key={course} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{course}</span>
                      <span className="text-sm font-bold">{average.toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{courseResults.length} students</span>
                      {topStudent && (
                        <span className="truncate">Top: {topStudent.studentName}</span>
                      )}
                    </div>
                    <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          average >= 80 ? 'bg-green-500' :
                          average >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${average}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="card">
        <h2 className="section-title">Bulk Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">Publish All Results</h3>
                <p className="text-sm text-gray-600">Make all results visible to students</p>
              </div>
            </div>
          </button>

          <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
            <div className="flex items-center">
              <Download className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">Download Report</h3>
                <p className="text-sm text-gray-600">Export results as PDF report</p>
              </div>
            </div>
          </button>

          <button className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
            <div className="flex items-center">
              <BarChart3 className="h-6 w-6 text-purple-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">Generate Analytics</h3>
                <p className="text-sm text-gray-600">Detailed performance analytics</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherResults;