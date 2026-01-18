import { User, Student, Teacher, Grade, Course, Batch, ClassSchedule, Attendance, Assignment, AssignmentSubmission, Quiz, Result, Certificate, Notification } from '../types';

// Mock Data Storage
export const mockDB = {
  users: [
    {
      id: '1',
      username: 'ADMIN01',
      name: 'System Administrator',
      email: 'admin@academy.edu',
      role: 'admin',
      password: 'admin123',
      createdAt: new Date('2024-01-01')
    }
  ] as User[],
  
  students: [] as Student[],
  teachers: [] as Teacher[],
  grades: [] as Grade[],
  courses: [] as Course[],
  batches: [] as Batch[],
  classSchedules: [] as ClassSchedule[],
  attendance: [] as Attendance[],
  assignments: [] as Assignment[],
  assignmentSubmissions: [] as AssignmentSubmission[],
  quizzes: [] as Quiz[],
  results: [] as Result[],
  certificates: [] as Certificate[],
  notifications: [] as Notification[],
  
  // Initialize with sample data
  initialize: () => {
    // Sample Grades
    mockDB.grades = [
      { id: 'g1', name: 'Grade 9', description: 'Ninth Grade', courses: [], createdAt: new Date() },
      { id: 'g2', name: 'Grade 10', description: 'Tenth Grade', courses: [], createdAt: new Date() },
      { id: 'g3', name: 'Web Development 101', description: 'Beginner Web Development', courses: [], createdAt: new Date() },
    ];
    
    // Sample Courses
    mockDB.courses = [
      { id: 'c1', name: 'Mathematics', code: 'MATH-101', gradeId: 'g1', description: 'Algebra and Geometry' },
      { id: 'c2', name: 'Physics', code: 'PHYS-101', gradeId: 'g1', description: 'Basic Physics' },
      { id: 'c3', name: 'Computer Science', code: 'CS-101', gradeId: 'g1', description: 'Introduction to Programming' },
      { id: 'c4', name: 'HTML & CSS', code: 'WEB-101', gradeId: 'g3', description: 'Web Development Fundamentals' },
    ];
    
    // Sample Batches
    mockDB.batches = [
      { id: 'b1', name: 'Morning Batch', gradeId: 'g1', schedule: 'Mon-Fri 9AM-1PM', startTime: '09:00', endTime: '13:00', maxStudents: 30, currentStudents: 0 },
      { id: 'b2', name: 'Evening Batch', gradeId: 'g1', schedule: 'Mon-Fri 2PM-6PM', startTime: '14:00', endTime: '18:00', maxStudents: 30, currentStudents: 0 },
      { id: 'b3', name: 'Weekend Batch', gradeId: 'g3', schedule: 'Sat-Sun 10AM-4PM', startTime: '10:00', endTime: '16:00', maxStudents: 25, currentStudents: 0 },
    ];
    
    // Sample Teachers
    mockDB.teachers = [
      {
        id: 't1',
        username: 'TEAC-001',
        name: 'Dr. Sarah Johnson',
        email: 's.johnson@academy.edu',
        role: 'teacher',
        teacherId: 'T001',
        assignedCourses: ['c1', 'c2'],
        assignedBatches: ['b1'],
        joinDate: new Date('2023-08-15')
      },
      {
        id: 't2',
        username: 'TEAC-002',
        name: 'Prof. Michael Chen',
        email: 'm.chen@academy.edu',
        role: 'teacher',
        teacherId: 'T002',
        assignedCourses: ['c3', 'c4'],
        assignedBatches: ['b2', 'b3'],
        joinDate: new Date('2023-09-01')
      }
    ];
    
    // Sample Students
    mockDB.students = [
      {
        id: 's1',
        username: 'STD-001',
        name: 'John Doe',
        email: 'john.doe@student.edu',
        role: 'student',
        studentId: 'S001',
        gradeId: 'g1',
        batchId: 'b1',
        enrollmentDate: new Date('2024-01-15'),
        parentPhone: '+1234567890'
      },
      {
        id: 's2',
        username: 'STD-002',
        name: 'Jane Smith',
        email: 'jane.smith@student.edu',
        role: 'student',
        studentId: 'S002',
        gradeId: 'g1',
        batchId: 'b1',
        enrollmentDate: new Date('2024-01-15'),
        parentPhone: '+1234567891'
      },
      {
        id: 's3',
        username: 'STD-003',
        name: 'Alex Johnson',
        email: 'alex.j@student.edu',
        role: 'student',
        studentId: 'S003',
        gradeId: 'g3',
        batchId: 'b3',
        enrollmentDate: new Date('2024-02-01'),
        parentPhone: '+1234567892'
      }
    ];
    
    // Add teachers and students to users
    mockDB.users.push(...mockDB.teachers as User[]);
    mockDB.users.push(...mockDB.students as User[]);
    
    // Sample Class Schedules
    mockDB.classSchedules = [
      { id: 'cs1', gradeId: 'g1', courseId: 'c1', batchId: 'b1', day: 'Monday', startTime: '09:00', endTime: '10:00', teacherId: 't1', room: 'Room 101' },
      { id: 'cs2', gradeId: 'g1', courseId: 'c2', batchId: 'b1', day: 'Monday', startTime: '10:00', endTime: '11:00', teacherId: 't1', room: 'Room 102' },
      { id: 'cs3', gradeId: 'g1', courseId: 'c3', batchId: 'b1', day: 'Tuesday', startTime: '09:00', endTime: '10:00', teacherId: 't2', room: 'Lab 1' },
    ];
    
    // Sample Attendance
    mockDB.attendance = [
      { id: 'a1', studentId: 's1', courseId: 'c1', batchId: 'b1', date: new Date(), status: 'present', markedBy: 't1', createdAt: new Date() },
      { id: 'a2', studentId: 's2', courseId: 'c1', batchId: 'b1', date: new Date(), status: 'absent', markedBy: 't1', createdAt: new Date() },
    ];
    
    // Sample Assignments
    mockDB.assignments = [
      {
        id: 'as1',
        title: 'Algebra Basics Assignment',
        description: 'Complete exercises 1-10 from Chapter 2',
        courseId: 'c1',
        batchId: 'b1',
        teacherId: 't1',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        totalMarks: 100,
        createdAt: new Date(),
        attachments: ['assignment1.pdf']
      }
    ];
    
    // Sample Notifications
    mockDB.notifications = [
      {
        id: 'n1',
        userId: 's1',
        title: 'New Assignment Posted',
        message: 'Algebra Basics Assignment has been posted',
        type: 'info',
        read: false,
        link: '/student/assignments',
        createdAt: new Date()
      }
    ];
  }
};

// Initialize database
mockDB.initialize();

// Database operations
export const db = {
  // User operations
  findUserByUsername: (username: string): User | undefined => {
    return mockDB.users.find(user => user.username === username);
  },
  
  findUserById: (id: string): User | undefined => {
    return mockDB.users.find(user => user.id === id);
  },
  
  // Student operations
  getStudentById: (id: string): Student | undefined => {
    return mockDB.students.find(student => student.id === id);
  },
  
  getStudentsByBatch: (batchId: string): Student[] => {
    return mockDB.students.filter(student => student.batchId === batchId);
  },
  
  // Teacher operations
  getTeacherById: (id: string): Teacher | undefined => {
    return mockDB.teachers.find(teacher => teacher.id === id);
  },
  
  // Course operations
  getCoursesByGrade: (gradeId: string): Course[] => {
    return mockDB.courses.filter(course => course.gradeId === gradeId);
  },
  
  getCourseById: (id: string): Course | undefined => {
    return mockDB.courses.find(course => course.id === id);
  },
  
  // Batch operations
  getBatchById: (id: string): Batch | undefined => {
    return mockDB.batches.find(batch => batch.id === id);
  },
  
  // Schedule operations
  getScheduleByBatch: (batchId: string): ClassSchedule[] => {
    return mockDB.classSchedules.filter(schedule => schedule.batchId === batchId);
  },
  
  getScheduleByTeacher: (teacherId: string): ClassSchedule[] => {
    return mockDB.classSchedules.filter(schedule => schedule.teacherId === teacherId);
  },
  
  // Attendance operations
  getAttendanceByStudent: (studentId: string): Attendance[] => {
    return mockDB.attendance.filter(att => att.studentId === studentId);
  },
  
  // Assignment operations
  getAssignmentsByBatch: (batchId: string): Assignment[] => {
    return mockDB.assignments.filter(assignment => assignment.batchId === batchId);
  },
  
  // Notification operations
  getNotificationsByUser: (userId: string): Notification[] => {
    return mockDB.notifications.filter(notif => notif.userId === userId && !notif.read);
  },
  
  // Add new data
  addStudent: (student: Omit<Student, 'id'>): Student => {
    const newStudent: Student = {
      ...student,
      id: `s${mockDB.students.length + 1}`
    };
    mockDB.students.push(newStudent);
    mockDB.users.push(newStudent as User);
    return newStudent;
  },
  
  addTeacher: (teacher: Omit<Teacher, 'id'>): Teacher => {
    const newTeacher: Teacher = {
      ...teacher,
      id: `t${mockDB.teachers.length + 1}`
    };
    mockDB.teachers.push(newTeacher);
    mockDB.users.push(newTeacher as User);
    return newTeacher;
  },
  
  addAssignment: (assignment: Omit<Assignment, 'id'>): Assignment => {
    const newAssignment: Assignment = {
      ...assignment,
      id: `as${mockDB.assignments.length + 1}`
    };
    mockDB.assignments.push(newAssignment);
    return newAssignment;
  }
};

// Authentication helper
export const authenticateUser = (username: string, password: string): { user: User | null, token: string } => {
  const user = db.findUserByUsername(username);
  
  if (!user || user.password !== password) {
    return { user: null, token: '' };
  }
  
  // In a real app, use JWT
  const token = btoa(JSON.stringify({
    userId: user.id,
    username: user.username,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  }));
  
  return { user, token };
};