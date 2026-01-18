export const siteConfig = {
    name: 'EduChain EMS',
    description: 'Academy Management System for efficient educational institution management',
    version: '3.0.0',
    author: 'EduChain Team',
    supportEmail: 'support@educhain.edu',
    website: 'https://educhain.edu',
  };
  
  export const rolePermissions = {
    admin: [
      'user:create',
      'user:read',
      'user:update',
      'user:delete',
      'course:create',
      'course:read',
      'course:update',
      'course:delete',
      'result:create',
      'result:read',
      'result:update',
      'result:delete',
      'certificate:approve',
      'attendance:read',
      'assignment:read',
      'analytics:read',
      'settings:update'
    ],
    teacher: [
      'user:read',
      'course:read',
      'attendance:create',
      'attendance:read',
      'attendance:update',
      'assignment:create',
      'assignment:read',
      'assignment:update',
      'result:read',
      'student:read'
    ],
    student: [
      'user:read:self',
      'course:read:enrolled',
      'attendance:read:self',
      'assignment:read:enrolled',
      'assignment:submit',
      'result:read:self',
      'certificate:read:self'
    ]
  };