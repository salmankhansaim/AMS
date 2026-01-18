export interface User {
    id: string;
    username: string;
    name: string;
    email: string;
    role: 'admin' | 'teacher' | 'student';
    password?: string;
    createdAt: Date;
  }
  
  export interface Student extends User {
    studentId: string;
    gradeId: string;
    batchId: string;
    enrollmentDate: Date;
    parentPhone?: string;
  }
  
  export interface Teacher extends User {
    teacherId: string;
    assignedCourses: string[];
    assignedBatches: string[];
    joinDate: Date;
  }
  
  export interface Grade {
    id: string;
    name: string;
    description?: string;
    courses: string[];
    createdAt: Date;
  }
  
  export interface Course {
    id: string;
    name: string;
    code: string;
    gradeId: string;
    teacherId?: string;
    description?: string;
  }
  
  export interface Batch {
    id: string;
    name: string;
    gradeId: string;
    schedule: string;
    startTime: string;
    endTime: string;
    maxStudents: number;
    currentStudents: number;
  }
  
  export interface ClassSchedule {
    id: string;
    gradeId: string;
    courseId: string;
    batchId: string;
    day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
    startTime: string;
    endTime: string;
    teacherId: string;
    room?: string;
  }
  
  export interface Attendance {
    id: string;
    studentId: string;
    courseId: string;
    batchId: string;
    date: Date;
    status: 'present' | 'absent' | 'late' | 'excused';
    markedBy: string;
    createdAt: Date;
  }
  
  export interface Assignment {
    id: string;
    title: string;
    description: string;
    courseId: string;
    batchId: string;
    teacherId: string;
    dueDate: Date;
    totalMarks: number;
    createdAt: Date;
    attachments?: string[];
  }
  
  export interface AssignmentSubmission {
    id: string;
    assignmentId: string;
    studentId: string;
    submittedAt: Date;
    fileUrl?: string;
    textSubmission?: string;
    marks?: number;
    feedback?: string;
    status: 'pending' | 'submitted' | 'graded' | 'late';
  }
  
  export interface Quiz {
    id: string;
    title: string;
    courseId: string;
    batchId: string;
    teacherId: string;
    questions: QuizQuestion[];
    duration: number;
    totalMarks: number;
    startDate: Date;
    endDate: Date;
  }
  
  export interface QuizQuestion {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    marks: number;
  }
  
  export interface Result {
    id: string;
    studentId: string;
    courseId: string;
    batchId: string;
    examType: 'quiz' | 'midterm' | 'final' | 'assignment';
    marks: number;
    totalMarks: number;
    percentage: number;
    grade: string;
    remarks?: string;
    publishedAt: Date;
  }
  
  export interface Certificate {
    id: string;
    studentId: string;
    courseId: string;
    certificateNumber: string;
    issueDate: Date;
    expiryDate?: Date;
    status: 'pending' | 'approved' | 'issued' | 'revoked';
    downloadUrl?: string;
    qrCode?: string;
    approvedBy?: string;
    approvedAt?: Date;
  }
  
  export interface Notification {
    id: string;
    userId: string;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'success' | 'error';
    read: boolean;
    link?: string;
    createdAt: Date;
  }