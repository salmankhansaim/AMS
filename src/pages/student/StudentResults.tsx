import React, { useState, useContext } from 'react';
import { AuthContext } from '../../App';
import { mockDB } from '../../db';
import { 
  Award, 
  TrendingUp, 
  Filter, 
  Search, 
  BookOpen,
  BarChart3,
  Download,
  Eye
} from 'lucide-react';

const StudentResults: React.FC = () => {
  const auth = useContext(AuthContext);
  const student = auth?.user?.id ? mockDB.students.find(s => s.id === auth.user.id) : null;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedExamType, setSelectedExamType] = useState<string>('all');

  // Mock results data for student
  const studentResults = [
    {
      id: 'r1',
      course: 'Mathematics',
      examType: 'midterm',
      marks: 85,
      totalMarks: 100,
      percentage: 85,
      grade: 'A',
      remarks: 'Excellent',
      publishedAt: '2024-03-01',
      rank: 2,
      classAverage: 76.5
    },
    {
      id: 'r2',
      course: 'Physics',
      examType: 'quiz',
      marks: 92,
      totalMarks: 100,
      percentage: 92,
      grade: 'A+',
      remarks: 'Outstanding',
      publishedAt: '2024-02-15',
      rank: 1,
      classAverage: 81.2
    },
    {
      id: 'r3',
      course: 'Computer Science',
      examType: 'assignment',
      marks: 78,
      totalMarks: 100,
      percentage: 78,
      grade: 'B+',
      remarks: 'Good',
      publishedAt: '2024-02-20',
      rank: 5,
      classAverage: 72.8
    }
  ];

  // Filter results
  const filteredResults = studentResults.filter(result => {
    const matchesSearch = result.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = selectedCourse === 'all' || result.course === selectedCourse;
    const matchesExamType = selectedExamType === 'all' || result.examType === selectedExamType;
    return matchesSearch && matchesCourse && matchesExamType;
  });

  // Calculate overall statistics
  const overallStats = {
    totalExams: studentResults.length,
    averagePercentage: studentResults.reduce((sum, r) => sum + r.percentage, 0) / studentResults.length,
    highestPercentage: Math.max(...studentResults.map(r => r.percentage)),
    lowestPercentage: Math.min(...studentResults.map(r => r.percentage)),
    totalAs: studentResults.filter(r => r.grade === 'A' || r.grade === 'A+').length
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

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const downloadResultCard = (result: any) => {
    const content = `
      Result Card
      -----------------
      Student: ${student?.name}
      Course: ${result.course}
      Exam: ${result.examType.charAt(0).toUpperCase() + result.examType.slice(1)}
      Marks: ${result.marks}/${result.totalMarks}
      Percentage: ${result.percentage}%
      Grade: ${result.grade}
      Rank: ${result.rank}
      Remarks: ${result.remarks}
      Published: ${formatDate(result.publishedAt)}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Result_${result.course}_${result.examType}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const uniqueCourses = Array.from(new Set(studentResults.map(r => r.course)));
  const uniqueExamTypes = Array.from(new Set(studentResults.map(r => r.examType)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">My Results</h1>
          <p className="text-gray-600">View your academic performance and results</p>
        </div>
        <div className="text-sm text-gray-600">
          Student ID: {student?.studentId}
        </div>
      </div>

      {/* Overall Performance */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Overall Average</p>
              <p className="stat-value">{overallStats.averagePercentage.toFixed(1)}%</p>
              <p className="text-sm text-green-600 mt-1">
                {overallStats.totalAs} A grades
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Highest Score</p>
              <p className="stat-value">{overallStats.highestPercentage}%</p>
              <p className="text-sm text-green-600 mt-1">
                Excellent performance
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <Award className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Total Exams</p>
              <p className="stat-value">{overallStats.totalExams}</p>
              <p className="text-sm text-gray-600 mt-1">
                All published results
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Lowest Score</p>
              <p className="stat-value">{overallStats.lowestPercentage}%</p>
              <p className="text-sm text-yellow-600 mt-1">
                Room for improvement
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-orange-600" />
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
              placeholder="Search results by course..."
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
                {uniqueCourses.map(course => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>
            </div>

            <select
              value={selectedExamType}
              onChange={(e) => setSelectedExamType(e.target.value)}
              className="input-field"
            >
              <option value="all">All Exam Types</option>
              {uniqueExamTypes.map(type => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResults.map(result => (
          <div key={result.id} className="card card-hover">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{result.course}</h3>
                <p className="text-sm text-gray-500 capitalize">{result.examType}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${getGradeColor(result.grade)}`}>
                {result.grade}
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Marks</span>
                <span className="text-xl font-bold">{result.percentage}%</span>
              </div>
              
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    result.percentage >= 80 ? 'bg-green-500' :
                    result.percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${result.percentage}%` }}
                ></div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-center p-2 bg-gray-50 rounded">
                  <div className="font-medium">{result.marks}/{result.totalMarks}</div>
                  <div className="text-gray-500">Score</div>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded">
                  <div className="font-medium">#{result.rank}</div>
                  <div className="text-gray-500">Rank</div>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded">
                  <div className="font-medium">{result.classAverage}%</div>
                  <div className="text-gray-500">Class Avg</div>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded">
                  <div className="font-medium">{formatDate(result.publishedAt)}</div>
                  <div className="text-gray-500">Published</div>
                </div>
              </div>

              {result.remarks && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">Remarks:</p>
                  <p className="text-sm text-blue-800">{result.remarks}</p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <button
                  onClick={() => downloadResultCard(result)}
                  className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </button>
                <button className="flex-1 btn-primary text-sm py-2 flex items-center justify-center">
                  <Eye className="h-4 w-4 mr-2" />
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredResults.length === 0 && (
        <div className="card text-center py-12">
          <Award className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Performance Chart (Placeholder) */}
      <div className="card">
        <h2 className="section-title">Performance Trend</h2>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600">Performance chart would be displayed here</p>
            <p className="text-sm text-gray-500">Showing progress over time</p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="card">
        <h2 className="section-title">Performance Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-gray-800 mb-3">Grade Distribution</h3>
            <div className="space-y-3">
              {['A+', 'A', 'B+', 'B', 'C+', 'C'].map(grade => {
                const count = studentResults.filter(r => r.grade === grade).length;
                const percentage = (count / studentResults.length) * 100;
                
                return (
                  <div key={grade} className="flex items-center">
                    <div className="w-20">
                      <span className="text-sm font-medium">{grade}</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${getGradeColor(grade)}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="w-12 text-right">
                      <span className="text-sm text-gray-600">{count}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-medium text-gray-800 mb-3">Course-wise Performance</h3>
            <div className="space-y-3">
              {uniqueCourses.map(course => {
                const courseResults = studentResults.filter(r => r.course === course);
                const average = courseResults.reduce((sum, r) => sum + r.percentage, 0) / 
                               courseResults.length;
                
                return (
                  <div key={course} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                    <span className="text-sm font-medium">{course}</span>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                        <div 
                          className={`h-full rounded-full ${
                            average >= 80 ? 'bg-green-500' :
                            average >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${average}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold">{average.toFixed(1)}%</span>
                    </div>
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

export default StudentResults;