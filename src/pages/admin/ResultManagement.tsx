import React, { useState } from 'react';
import { mockDB, db } from '../../db';
import { 
  FileText, 
  Upload, 
  Download, 
  Filter, 
  Search, 
  BarChart3,
  Award,
  TrendingUp,
  Users,
  BookOpen,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';

const ResultManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedBatch, setSelectedBatch] = useState<string>('all');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [uploadingExcel, setUploadingExcel] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);

  // Mock results data
  const [results, setResults] = useState([
    {
      id: 'r1',
      studentId: 'S001',
      studentName: 'John Doe',
      grade: 'Grade 9',
      batch: 'Morning Batch',
      course: 'Mathematics',
      examType: 'midterm',
      marks: 85,
      totalMarks: 100,
      percentage: 85,
      gradeLetter: 'A',
      remarks: 'Excellent',
      published: true,
      publishedAt: '2024-03-01'
    },
    {
      id: 'r2',
      studentId: 'S002',
      studentName: 'Jane Smith',
      grade: 'Grade 9',
      batch: 'Morning Batch',
      course: 'Mathematics',
      examType: 'midterm',
      marks: 72,
      totalMarks: 100,
      percentage: 72,
      gradeLetter: 'B+',
      remarks: 'Good',
      published: true,
      publishedAt: '2024-03-01'
    },
    {
      id: 'r3',
      studentId: 'S003',
      studentName: 'Alex Johnson',
      grade: 'Web Development 101',
      batch: 'Weekend Batch',
      course: 'HTML & CSS',
      examType: 'final',
      marks: 92,
      totalMarks: 100,
      percentage: 92,
      gradeLetter: 'A+',
      remarks: 'Outstanding',
      published: false,
      publishedAt: null
    }
  ]);

  // Filter results
  const filteredResults = results.filter(result => {
    const matchesSearch = result.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === 'all' || result.grade === selectedGrade;
    const matchesBatch = selectedBatch === 'all' || result.batch === selectedBatch;
    const matchesCourse = selectedCourse === 'all' || result.course === selectedCourse;
    return matchesSearch && matchesGrade && matchesBatch && matchesCourse;
  });

  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingExcel(true);
    
    // Simulate Excel upload and processing
    setTimeout(() => {
      // In real app, parse Excel file and update results
      const newResult = {
        id: `r${results.length + 1}`,
        studentId: 'S004',
        studentName: 'New Student',
        grade: 'Grade 10',
        batch: 'Evening Batch',
        course: 'Physics',
        examType: 'quiz',
        marks: 88,
        totalMarks: 100,
        percentage: 88,
        gradeLetter: 'A',
        remarks: 'Very Good',
        published: false,
        publishedAt: null
      };

      setResults(prev => [...prev, newResult]);
      toast.success('Excel file uploaded and processed successfully!');
      setUploadingExcel(false);
      e.target.value = ''; // Reset file input
    }, 2000);
  };

  const downloadExcelTemplate = () => {
    const templateData = [
      ['Student ID', 'Student Name', 'Grade', 'Batch', 'Course', 'Exam Type', 'Marks', 'Total Marks', 'Remarks'],
      ['S001', 'John Doe', 'Grade 9', 'Morning Batch', 'Mathematics', 'midterm', '85', '100', 'Excellent'],
      ['S002', 'Jane Smith', 'Grade 9', 'Morning Batch', 'Mathematics', 'midterm', '72', '100', 'Good']
    ];

    const csvContent = templateData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'result_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Template downloaded successfully');
  };

  const publishResults = (resultId: string) => {
    setResults(prev => prev.map(result => {
      if (result.id === resultId) {
        return {
          ...result,
          published: true,
          publishedAt: new Date().toISOString().split('T')[0]
        };
      }
      return result;
    }));
    toast.success('Results published successfully');
  };

  const publishAllResults = () => {
    if (window.confirm('Are you sure you want to publish all unpublished results?')) {
      setResults(prev => prev.map(result => ({
        ...result,
        published: true,
        publishedAt: new Date().toISOString().split('T')[0]
      })));
      toast.success('All results published successfully');
    }
  };

  const deleteResult = (resultId: string) => {
    if (window.confirm('Are you sure you want to delete this result?')) {
      setResults(prev => prev.filter(result => result.id !== resultId));
      toast.success('Result deleted successfully');
    }
  };

  const calculateGrade = (percentage: number) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C+';
    if (percentage >= 40) return 'C';
    return 'F';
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

  // Get unique values for filters
  const uniqueGrades = Array.from(new Set(results.map(result => result.grade)));
  const uniqueBatches = Array.from(new Set(results.map(result => result.batch)));
  const uniqueCourses = Array.from(new Set(results.map(result => result.course)));

  // Calculate statistics
  const statistics = {
    totalResults: results.length,
    publishedResults: results.filter(r => r.published).length,
    averagePercentage: results.reduce((sum, r) => sum + r.percentage, 0) / results.length,
    topPerformer: results.reduce((top, r) => r.percentage > (top?.percentage || 0) ? r : top, null as any)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Result Management</h1>
          <p className="text-gray-600">Upload, manage, and publish student results</p>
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
            onClick={() => setShowManualEntry(!showManualEntry)}
            className="btn-primary flex items-center"
          >
            <FileText className="h-5 w-5 mr-2" />
            Manual Entry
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

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Total Results</p>
              <p className="stat-value">{statistics.totalResults}</p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Published</p>
              <p className="stat-value">{statistics.publishedResults}</p>
              <p className="text-sm text-green-600 mt-1">
                {Math.round((statistics.publishedResults / statistics.totalResults) * 100)}% published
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
              <p className="stat-label">Avg Percentage</p>
              <p className="stat-value">{statistics.averagePercentage.toFixed(1)}%</p>
              <p className="text-sm text-blue-600 mt-1">
                Class average
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Top Performer</p>
              <p className="stat-value">
                {statistics.topPerformer ? `${statistics.topPerformer.percentage}%` : 'N/A'}
              </p>
              <p className="text-sm text-gray-600 mt-1 truncate">
                {statistics.topPerformer?.studentName}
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
                value={selectedGrade}
                onChange={(e) => {
                  setSelectedGrade(e.target.value);
                  setSelectedBatch('all');
                  setSelectedCourse('all');
                }}
                className="input-field"
              >
                <option value="all">All Grades</option>
                {uniqueGrades.map(grade => (
                  <option key={grade} value={grade}>{grade}</option>
                ))}
              </select>
            </div>

            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="input-field"
              disabled={selectedGrade === 'all'}
            >
              <option value="all">All Batches</option>
              {uniqueBatches
                .filter(batch => selectedGrade === 'all' || 
                  results.some(r => r.grade === selectedGrade && r.batch === batch))
                .map(batch => (
                  <option key={batch} value={batch}>{batch}</option>
                ))}
            </select>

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
        </div>
      </div>

      {/* Publish All Button */}
      {results.some(r => !r.published) && (
        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-yellow-900">
                {results.filter(r => !r.published).length} unpublished results
              </p>
              <p className="text-sm text-yellow-700">
                Publish results to make them visible to students
              </p>
            </div>
            <button
              onClick={publishAllResults}
              className="btn-primary bg-yellow-600 hover:bg-yellow-700"
            >
              Publish All Results
            </button>
          </div>
        </div>
      )}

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
                        <span>{result.grade} • {result.batch}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-3 w-3 mr-1" />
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
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getGradeColor(result.gradeLetter)}`}>
                      <Award className="h-4 w-4 mr-1" />
                      {result.gradeLetter}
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
                      {result.publishedAt && (
                        <p className="text-xs text-gray-500">
                          {new Date(result.publishedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="flex items-center space-x-2">
                      {!result.published && (
                        <button
                          onClick={() => publishResults(result.id)}
                          className="px-3 py-1 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg text-sm font-medium"
                        >
                          Publish
                        </button>
                      )}
                      <button
                        onClick={() => deleteResult(result.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
                      >
                        <FileText className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => toast.info('Edit functionality would be implemented here')}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit"
                      >
                        <FileText className="h-4 w-4" />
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
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600">Upload results using Excel template or add manually</p>
          </div>
        )}

        {/* Summary */}
        <div className="px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">{filteredResults.length}</span> of{' '}
              <span className="font-medium">{results.length}</span> results
            </div>
            <div className="text-sm font-medium text-gray-900">
              Avg: {(filteredResults.reduce((sum, r) => sum + r.percentage, 0) / 
                (filteredResults.length || 1)).toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="card">
        <h2 className="section-title">Performance Analytics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-gray-800 mb-4">Grade Distribution</h3>
            <div className="space-y-4">
              {['A+', 'A', 'B+', 'B', 'C+', 'C', 'F'].map(grade => {
                const count = results.filter(r => r.gradeLetter === grade).length;
                const percentage = (count / results.length) * 100;
                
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

          <div>
            <h3 className="font-medium text-gray-800 mb-4">Course-wise Performance</h3>
            <div className="space-y-4">
              {uniqueCourses.map(course => {
                const courseResults = results.filter(r => r.course === course);
                const average = courseResults.reduce((sum, r) => sum + r.percentage, 0) / 
                               (courseResults.length || 1);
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

export default ResultManagement;