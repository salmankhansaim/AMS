import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Filter, 
  Calendar, 
  Users,
  BarChart3,
  PieChart,
  TrendingUp,
  Printer,
  Eye
} from 'lucide-react';
import { mockDB } from '../../db';

const ReportManagement: React.FC = () => {
  const [reportType, setReportType] = useState('attendance');
  const [dateRange, setDateRange] = useState({
    start: '2024-01-01',
    end: '2024-03-31'
  });
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [selectedBatch, setSelectedBatch] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');

  // Report types
  const reportTypes = [
    { id: 'attendance', label: 'Attendance Report', icon: Users },
    { id: 'results', label: 'Result Report', icon: FileText },
    { id: 'fees', label: 'Fee Collection Report', icon: TrendingUp },
    { id: 'performance', label: 'Performance Analysis', icon: BarChart3 },
    { id: 'enrollment', label: 'Enrollment Report', icon: Users },
    { id: 'teacher', label: 'Teacher Performance', icon: Users }
  ];

  // Generate sample report data
  const generateReportData = () => {
    switch (reportType) {
      case 'attendance':
        return {
          title: 'Attendance Report',
          period: `${dateRange.start} to ${dateRange.end}`,
          summary: {
            totalClasses: 45,
            averageAttendance: 85.5,
            highestAttendance: 'Grade 9 - 92%',
            lowestAttendance: 'Grade 10 - 78%'
          },
          data: [
            { grade: 'Grade 9', batch: 'Morning', present: 42, absent: 3, percentage: 93.3 },
            { grade: 'Grade 9', batch: 'Evening', present: 38, absent: 7, percentage: 84.4 },
            { grade: 'Grade 10', batch: 'Morning', present: 35, absent: 10, percentage: 77.8 },
            { grade: 'Web Dev', batch: 'Weekend', present: 24, absent: 1, percentage: 96.0 }
          ]
        };
      
      case 'results':
        return {
          title: 'Result Analysis Report',
          period: 'Spring 2024 Term',
          summary: {
            totalStudents: 150,
            averageScore: 76.8,
            passPercentage: 88.5,
            topPerformer: 'John Doe - 95%'
          },
          data: [
            { course: 'Mathematics', average: 82.5, highest: 98, lowest: 45, passRate: 92 },
            { course: 'Physics', average: 78.2, highest: 96, lowest: 52, passRate: 87 },
            { course: 'Computer Science', average: 85.6, highest: 100, lowest: 60, passRate: 95 },
            { course: 'Web Development', average: 90.2, highest: 100, lowest: 75, passRate: 100 }
          ]
        };
      
      case 'fees':
        return {
          title: 'Fee Collection Report',
          period: 'January - March 2024',
          summary: {
            totalFees: 450000,
            collected: 380000,
            pending: 70000,
            collectionRate: 84.4
          },
          data: [
            { month: 'January', total: 150000, collected: 120000, pending: 30000 },
            { month: 'February', total: 150000, collected: 140000, pending: 10000 },
            { month: 'March', total: 150000, collected: 120000, pending: 30000 }
          ]
        };
      
      default:
        return {
          title: 'General Report',
          period: 'Current Term',
          summary: {},
          data: []
        };
    }
  };

  const reportData = generateReportData();

  const handleGenerateReport = () => {
    // In real app, this would generate the report
    console.log('Generating report:', {
      reportType,
      dateRange,
      selectedGrade,
      selectedBatch,
      selectedCourse
    });
  };

  const handleExportReport = (format: 'pdf' | 'excel' | 'csv') => {
    // In real app, this would export the report
    console.log(`Exporting report as ${format}`);
    alert(`Report exported as ${format.toUpperCase()}`);
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Report Management</h1>
          <p className="text-gray-600">Generate and analyze various reports</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handlePrintReport}
            className="btn-secondary flex items-center"
          >
            <Printer className="h-5 w-5 mr-2" />
            Print
          </button>
          <div className="relative">
            <button className="btn-primary flex items-center">
              <Download className="h-5 w-5 mr-2" />
              Export
            </button>
            <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 hidden group-hover:block">
              <button
                onClick={() => handleExportReport('pdf')}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Export as PDF
              </button>
              <button
                onClick={() => handleExportReport('excel')}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Export as Excel
              </button>
              <button
                onClick={() => handleExportReport('csv')}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Export as CSV
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Report Type Selection */}
      <div className="card">
        <h2 className="section-title">Select Report Type</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {reportTypes.map(type => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setReportType(type.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  reportType === type.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Icon className={`h-8 w-8 mx-auto mb-2 ${
                  reportType === type.id ? 'text-blue-600' : 'text-gray-400'
                }`} />
                <span className={`text-sm font-medium ${
                  reportType === type.id ? 'text-blue-900' : 'text-gray-700'
                }`}>
                  {type.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <h2 className="section-title">Report Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <div className="flex space-x-2">
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                className="input-field"
              />
              <span className="self-center">to</span>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Grade
            </label>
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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Batch
            </label>
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="input-field"
              disabled={selectedGrade === 'all'}
            >
              <option value="all">All Batches</option>
              {mockDB.batches
                .filter(batch => selectedGrade === 'all' || batch.gradeId === selectedGrade)
                .map(batch => (
                  <option key={batch.id} value={batch.id}>{batch.name}</option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Course
            </label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="input-field"
            >
              <option value="all">All Courses</option>
              {mockDB.courses.map(course => (
                <option key={course.id} value={course.id}>{course.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleGenerateReport}
            className="btn-primary flex items-center"
          >
            <Filter className="h-5 w-5 mr-2" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Report Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(reportData.summary).map(([key, value], index) => (
          <div key={index} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="stat-label">
                  {key.split(/(?=[A-Z])/).join(' ')}
                </p>
                <p className="stat-value">
                  {typeof value === 'number' && key.includes('Rate') ? `${value}%` : value}
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Report Data Table */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title">{reportData.title}</h2>
          <div className="text-sm text-gray-600">
            Period: {reportData.period}
          </div>
        </div>

        <div className="table-container">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                {reportType === 'attendance' && (
                  <>
                    <th className="table-header">Grade</th>
                    <th className="table-header">Batch</th>
                    <th className="table-header">Present</th>
                    <th className="table-header">Absent</th>
                    <th className="table-header">Attendance %</th>
                  </>
                )}
                {reportType === 'results' && (
                  <>
                    <th className="table-header">Course</th>
                    <th className="table-header">Average Score</th>
                    <th className="table-header">Highest</th>
                    <th className="table-header">Lowest</th>
                    <th className="table-header">Pass Rate</th>
                  </>
                )}
                {reportType === 'fees' && (
                  <>
                    <th className="table-header">Month</th>
                    <th className="table-header">Total Fees</th>
                    <th className="table-header">Collected</th>
                    <th className="table-header">Pending</th>
                    <th className="table-header">Collection %</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reportData.data.map((row: any, index: number) => (
                <tr key={index} className="hover:bg-gray-50">
                  {reportType === 'attendance' && (
                    <>
                      <td className="table-cell">{row.grade}</td>
                      <td className="table-cell">{row.batch}</td>
                      <td className="table-cell">
                        <span className="badge badge-success">{row.present}</span>
                      </td>
                      <td className="table-cell">
                        <span className="badge badge-danger">{row.absent}</span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                            <div 
                              className={`h-full rounded-full ${
                                row.percentage >= 90 ? 'bg-green-500' :
                                row.percentage >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${row.percentage}%` }}
                            ></div>
                          </div>
                          <span className="font-medium">{row.percentage}%</span>
                        </div>
                      </td>
                    </>
                  )}
                  {reportType === 'results' && (
                    <>
                      <td className="table-cell">{row.course}</td>
                      <td className="table-cell">
                        <span className="font-bold">{row.average}%</span>
                      </td>
                      <td className="table-cell">
                        <span className="badge badge-success">{row.highest}%</span>
                      </td>
                      <td className="table-cell">
                        <span className="badge badge-danger">{row.lowest}%</span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                            <div 
                              className={`h-full rounded-full ${
                                row.passRate >= 90 ? 'bg-green-500' :
                                row.passRate >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${row.passRate}%` }}
                            ></div>
                          </div>
                          <span className="font-medium">{row.passRate}%</span>
                        </div>
                      </td>
                    </>
                  )}
                  {reportType === 'fees' && (
                    <>
                      <td className="table-cell">{row.month}</td>
                      <td className="table-cell">${row.total.toLocaleString()}</td>
                      <td className="table-cell">
                        <span className="text-green-600 font-medium">
                          ${row.collected.toLocaleString()}
                        </span>
                      </td>
                      <td className="table-cell">
                        <span className="text-red-600 font-medium">
                          ${row.pending.toLocaleString()}
                        </span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                            <div 
                              className="h-full bg-green-500 rounded-full"
                              style={{ width: `${(row.collected / row.total) * 100}%` }}
                            ></div>
                          </div>
                          <span className="font-medium">
                            {Math.round((row.collected / row.total) * 100)}%
                          </span>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="card">
          <h2 className="section-title">Distribution Analysis</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">Bar chart visualization</p>
              <p className="text-sm text-gray-500">Showing data distribution</p>
            </div>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="card">
          <h2 className="section-title">Percentage Breakdown</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <PieChart className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">Pie chart visualization</p>
              <p className="text-sm text-gray-500">Showing percentage breakdown</p>
            </div>
          </div>
        </div>
      </div>

      {/* Report Actions */}
      <div className="card">
        <h2 className="section-title">Report Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
            <div className="flex items-center">
              <Eye className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">View Detailed Report</h3>
                <p className="text-sm text-gray-600">View complete report with all details</p>
              </div>
            </div>
          </button>

          <button 
            onClick={() => handleExportReport('pdf')}
            className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors"
          >
            <div className="flex items-center">
              <FileText className="h-6 w-6 text-green-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">Export as PDF</h3>
                <p className="text-sm text-gray-600">Download report in PDF format</p>
              </div>
            </div>
          </button>

          <button 
            onClick={() => handleExportReport('excel')}
            className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors"
          >
            <div className="flex items-center">
              <TrendingUp className="h-6 w-6 text-purple-600 mr-3" />
              <div>
                <h3 className="font-medium text-gray-900">Export as Excel</h3>
                <p className="text-sm text-gray-600">Download report in Excel format</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportManagement;