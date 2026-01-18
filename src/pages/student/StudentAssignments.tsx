import React, { useState, useContext } from 'react';
import { AuthContext } from '../../App';
import { mockDB, db } from '../../db';
import { 
  FileText, 
  Upload, 
  Calendar, 
  CheckCircle, 
  Clock,
  AlertCircle,
  BookOpen,
  Download,
  Filter,
  Search
} from 'lucide-react';
import toast from 'react-hot-toast';

const StudentAssignments: React.FC = () => {
  const auth = useContext(AuthContext);
  const student = auth?.user?.id ? mockDB.students.find(s => s.id === auth.user.id) : null;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [uploadingFile, setUploadingFile] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (!student) {
    return <div>Student not found</div>;
  }

  // Get assignments for student's batch
  const assignments = mockDB.assignments.filter(assign => 
    assign.batchId === student.batchId
  );

  // Filter assignments
  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const submission = mockDB.assignmentSubmissions.find(
      sub => sub.assignmentId === assignment.id && sub.studentId === student.id
    );
    
    let matchesStatus = true;
    if (selectedStatus === 'pending') {
      matchesStatus = !submission;
    } else if (selectedStatus === 'submitted') {
      matchesStatus = submission && submission.status === 'submitted';
    } else if (selectedStatus === 'graded') {
      matchesStatus = submission && submission.status === 'graded';
    } else if (selectedStatus === 'overdue') {
      matchesStatus = new Date(assignment.dueDate) < new Date() && !submission;
    }
    
    return matchesSearch && matchesStatus;
  });

  const getCourseName = (courseId: string) => {
    return mockDB.courses.find(c => c.id === courseId)?.name || courseId;
  };

  const getTeacherName = (teacherId: string) => {
    return mockDB.teachers.find(t => t.id === teacherId)?.name || teacherId;
  };

  const getSubmissionStatus = (assignmentId: string) => {
    const submission = mockDB.assignmentSubmissions.find(
      sub => sub.assignmentId === assignmentId && sub.studentId === student.id
    );
    
    if (!submission) {
      return {
        status: 'pending',
        submittedAt: null,
        marks: null,
        feedback: null,
        fileUrl: null
      };
    }
    
    return {
      status: submission.status,
      submittedAt: submission.submittedAt,
      marks: submission.marks,
      feedback: submission.feedback,
      fileUrl: submission.fileUrl
    };
  };

  const isDueSoon = (dueDate: Date) => {
    const now = new Date();
    const timeDiff = dueDate.getTime() - now.getTime();
    const hoursDiff = timeDiff / (1000 * 60 * 60);
    return hoursDiff <= 24 && hoursDiff > 0;
  };

  const isOverdue = (dueDate: Date) => {
    return new Date(dueDate) < new Date();
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleFileSelect = (assignmentId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error('Please upload only PDF, Word, Excel, or PowerPoint files');
      return;
    }

    // Check file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    setSelectedFile(file);
    setUploadingFile(assignmentId);
  };

  const handleSubmitAssignment = (assignmentId: string) => {
    if (!selectedFile) {
      toast.error('Please select a file to upload');
      return;
    }

    setUploadingFile(assignmentId);

    // Simulate file upload
    setTimeout(() => {
      const submission = {
        id: `sub${mockDB.assignmentSubmissions.length + 1}`,
        assignmentId,
        studentId: student.id,
        submittedAt: new Date(),
        fileUrl: URL.createObjectURL(selectedFile),
        status: 'submitted' as const
      };

      mockDB.assignmentSubmissions.push(submission);
      
      toast.success('Assignment submitted successfully!');
      setSelectedFile(null);
      setUploadingFile(null);
    }, 1500);
  };

  const getStatusBadge = (status: string, dueDate: Date) => {
    if (status === 'graded') {
      return <span className="badge badge-success">Graded</span>;
    }
    if (status === 'submitted') {
      return <span className="badge badge-info">Submitted</span>;
    }
    if (isOverdue(dueDate)) {
      return <span className="badge badge-danger">Overdue</span>;
    }
    if (isDueSoon(dueDate)) {
      return <span className="badge badge-warning">Due Soon</span>;
    }
    return <span className="badge badge-secondary">Pending</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Assignments</h1>
          <p className="text-gray-600">View and submit your assignments</p>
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
              placeholder="Search assignments..."
            />
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input-field"
              >
                <option value="all">All Assignments</option>
                <option value="pending">Pending</option>
                <option value="submitted">Submitted</option>
                <option value="graded">Graded</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {filteredAssignments.map(assignment => {
          const submission = getSubmissionStatus(assignment.id);
          const dueSoon = isDueSoon(assignment.dueDate);
          const overdue = isOverdue(assignment.dueDate);
          const canSubmit = !submission.status || submission.status === 'pending';
          
          return (
            <div key={assignment.id} className="card card-hover">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Assignment Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">{assignment.title}</h3>
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <BookOpen className="h-4 w-4 mr-1" />
                        {getCourseName(assignment.courseId)}
                        <span className="mx-2">•</span>
                        <span>By {getTeacherName(assignment.teacherId)}</span>
                      </div>
                    </div>
                    <div>
                      {getStatusBadge(submission.status, assignment.dueDate)}
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">
                    {assignment.description || 'No description provided'}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span className="font-medium">Due:</span>
                      <span className={`ml-1 ${overdue ? 'text-red-600' : dueSoon ? 'text-orange-600' : 'text-gray-900'}`}>
                        {formatDate(assignment.dueDate)}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-gray-600">
                      <FileText className="h-4 w-4 mr-2" />
                      <span className="font-medium">Marks:</span>
                      <span className="ml-1">{assignment.totalMarks}</span>
                    </div>

                    {submission.marks !== null && (
                      <div className="flex items-center text-green-600">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        <span className="font-medium">Score:</span>
                        <span className="ml-1">{submission.marks}/{assignment.totalMarks}</span>
                      </div>
                    )}

                    {submission.submittedAt && (
                      <div className="flex items-center text-blue-600">
                        <Clock className="h-4 w-4 mr-2" />
                        <span className="font-medium">Submitted:</span>
                        <span className="ml-1">{formatDate(submission.submittedAt)}</span>
                      </div>
                    )}
                  </div>

                  {submission.feedback && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium text-blue-900 mb-1">Teacher's Feedback:</p>
                      <p className="text-sm text-blue-800">{submission.feedback}</p>
                    </div>
                  )}

                  {overdue && !submission.submittedAt && (
                    <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center">
                        <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                        <p className="text-sm text-red-800">This assignment is overdue</p>
                      </div>
                    </div>
                  )}

                  {dueSoon && !submission.submittedAt && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                        <p className="text-sm text-yellow-800">Due within 24 hours!</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Submission Actions */}
                <div className="lg:w-64">
                  {submission.status === 'graded' ? (
                    <div className="space-y-3">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <p className="text-2xl font-bold text-green-700">
                          {submission.marks}/{assignment.totalMarks}
                        </p>
                        <p className="text-sm text-green-600">Final Score</p>
                      </div>
                      {submission.fileUrl && (
                        <a
                          href={submission.fileUrl}
                          download
                          className="w-full btn-secondary flex items-center justify-center"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Submission
                        </a>
                      )}
                    </div>
                  ) : submission.status === 'submitted' ? (
                    <div className="space-y-3">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <CheckCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <p className="font-medium text-blue-900">Submitted</p>
                        <p className="text-sm text-blue-700">
                          Awaiting grading
                        </p>
                      </div>
                      {submission.fileUrl && (
                        <a
                          href={submission.fileUrl}
                          download
                          className="w-full btn-secondary flex items-center justify-center"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          View Submission
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-3">
                          {overdue 
                            ? 'This assignment is overdue'
                            : dueSoon
                            ? 'Due within 24 hours'
                            : 'Submit your assignment below'}
                        </p>
                        
                        {selectedFile ? (
                          <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {selectedFile.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        ) : (
                          <label className="block w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-400 transition-colors">
                            <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">Click to upload file</p>
                            <p className="text-xs text-gray-500">PDF, Word, Excel, PowerPoint</p>
                            <input
                              type="file"
                              onChange={(e) => handleFileSelect(assignment.id, e)}
                              className="hidden"
                              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                            />
                          </label>
                        )}
                        
                        <button
                          onClick={() => handleSubmitAssignment(assignment.id)}
                          disabled={!selectedFile || uploadingFile === assignment.id}
                          className="w-full btn-primary flex items-center justify-center"
                        >
                          {uploadingFile === assignment.id ? (
                            <>
                              <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                              Uploading...
                            </>
                          ) : (
                            <>
                              <Upload className="h-4 w-4 mr-2" />
                              Submit Assignment
                            </>
                          )}
                        </button>
                        
                        {selectedFile && (
                          <button
                            onClick={() => setSelectedFile(null)}
                            className="w-full btn-secondary mt-2"
                          >
                            Remove File
                          </button>
                        )}
                      </div>
                    </div>
                  )}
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
          <p className="text-gray-600">You're all caught up!</p>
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
              <p className="stat-value">{assignments.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Submitted</p>
              <p className="stat-value">
                {assignments.filter(assign => 
                  getSubmissionStatus(assign.id).status === 'submitted' || 
                  getSubmissionStatus(assign.id).status === 'graded'
                ).length}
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
              <p className="stat-label">Pending</p>
              <p className="stat-value">
                {assignments.filter(assign => 
                  !getSubmissionStatus(assign.id).status || 
                  getSubmissionStatus(assign.id).status === 'pending'
                ).length}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
              <AlertCircle className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="stat-label">Overdue</p>
              <p className="stat-value">
                {assignments.filter(assign => 
                  isOverdue(assign.dueDate) && 
                  !getSubmissionStatus(assign.id).submittedAt
                ).length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAssignments;