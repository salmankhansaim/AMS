import React, { useState } from 'react';
import { mockDB, db } from '../../db';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  Download,
  Edit,
  Trash2,
  Mail,
  Phone,
  GraduationCap,
  BookOpen
} from 'lucide-react';
import toast from 'react-hot-toast';

const UserManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'student',
    gradeId: '',
    batchId: '',
    parentPhone: ''
  });

  // Filter users based on search and role
  const filteredUsers = mockDB.users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newUser.name || !newUser.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Generate username based on role
    const userCount = mockDB.users.filter(u => u.role === newUser.role).length;
    const username = newUser.role === 'student' 
      ? `STD-${(userCount + 1).toString().padStart(3, '0')}`
      : newUser.role === 'teacher'
      ? `TEAC-${(userCount + 1).toString().padStart(3, '0')}`
      : `ADMIN${(userCount + 1).toString().padStart(2, '0')}`;

    const password = 'changeme123'; // Default password

    if (newUser.role === 'student') {
      db.addStudent({
        username,
        name: newUser.name,
        email: newUser.email,
        role: 'student',
        studentId: `S${(mockDB.students.length + 1).toString().padStart(3, '0')}`,
        gradeId: newUser.gradeId,
        batchId: newUser.batchId,
        enrollmentDate: new Date(),
        parentPhone: newUser.parentPhone,
        createdAt: new Date()
      });
    } else if (newUser.role === 'teacher') {
      db.addTeacher({
        username,
        name: newUser.name,
        email: newUser.email,
        role: 'teacher',
        teacherId: `T${(mockDB.teachers.length + 1).toString().padStart(3, '0')}`,
        assignedCourses: [],
        assignedBatches: [],
        joinDate: new Date(),
        createdAt: new Date()
      });
    }

    toast.success(`User ${newUser.name} created successfully!`);
    setNewUser({
      name: '',
      email: '',
      role: 'student',
      gradeId: '',
      batchId: '',
      parentPhone: ''
    });
    setShowAddForm(false);
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      // In real implementation, this would be an API call
      toast.success('User deleted successfully!');
    }
  };

  const handleSendCredentials = (user: any) => {
    // In real implementation, this would send an email
    toast.success(`Login credentials sent to ${user.email}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="text-gray-600">Manage students, teachers, and administrators</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary flex items-center"
        >
          <UserPlus className="h-5 w-5 mr-2" />
          Add New User
        </button>
      </div>

      {/* Add User Form */}
      {showAddForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Add New User</h2>
          <form onSubmit={handleAddUser} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  className="input-field"
                  placeholder="Enter full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  className="input-field"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role *
                </label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                  className="input-field"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              {newUser.role === 'student' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Grade
                    </label>
                    <select
                      value={newUser.gradeId}
                      onChange={(e) => setNewUser({...newUser, gradeId: e.target.value})}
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
                      Batch
                    </label>
                    <select
                      value={newUser.batchId}
                      onChange={(e) => setNewUser({...newUser, batchId: e.target.value})}
                      className="input-field"
                    >
                      <option value="">Select Batch</option>
                      {mockDB.batches
                        .filter(batch => batch.gradeId === newUser.gradeId)
                        .map(batch => (
                          <option key={batch.id} value={batch.id}>{batch.name}</option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Parent's Phone
                    </label>
                    <input
                      type="tel"
                      value={newUser.parentPhone}
                      onChange={(e) => setNewUser({...newUser, parentPhone: e.target.value})}
                      className="input-field"
                      placeholder="Enter parent's phone number"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                Create User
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
              placeholder="Search users by name, username, or email..."
            />
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="input-field"
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="teacher">Teachers</option>
                <option value="admin">Administrators</option>
              </select>
            </div>

            <button className="btn-secondary flex items-center">
              <Download className="h-5 w-5 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card">
        <div className="table-container">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">User</th>
                <th className="table-header">Role</th>
                <th className="table-header">Contact</th>
                <th className="table-header">Details</th>
                <th className="table-header">Status</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map(user => {
                const student = mockDB.students.find(s => s.id === user.id);
                const teacher = mockDB.teachers.find(t => t.id === user.id);
                
                return (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="table-cell">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.username}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="table-cell">
                      <span className={`badge ${
                        user.role === 'admin' ? 'badge-danger' :
                        user.role === 'teacher' ? 'badge-info' : 'badge-success'
                      }`}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    
                    <td className="table-cell">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm">
                          <Mail className="h-4 w-4 text-gray-400 mr-2" />
                          {user.email}
                        </div>
                        {student?.parentPhone && (
                          <div className="flex items-center text-sm text-gray-500">
                            <Phone className="h-4 w-4 text-gray-400 mr-2" />
                            {student.parentPhone}
                          </div>
                        )}
                      </div>
                    </td>
                    
                    <td className="table-cell">
                      {student ? (
                        <div className="space-y-1">
                          <div className="flex items-center text-sm">
                            <GraduationCap className="h-4 w-4 text-gray-400 mr-2" />
                            {mockDB.grades.find(g => g.id === student.gradeId)?.name || 'N/A'}
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <BookOpen className="h-4 w-4 text-gray-400 mr-2" />
                            {mockDB.batches.find(b => b.id === student.batchId)?.name || 'N/A'}
                          </div>
                        </div>
                      ) : teacher ? (
                        <div className="text-sm text-gray-600">
                          {teacher.assignedCourses.length} courses assigned
                        </div>
                      ) : (
                        <div className="text-sm text-gray-600">System Administrator</div>
                      )}
                    </td>
                    
                    <td className="table-cell">
                      <span className="badge badge-success">Active</span>
                    </td>
                    
                    <td className="table-cell">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleSendCredentials(user)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Send Credentials"
                        >
                          <Mail className="h-4 w-4" />
                        </button>
                        <button
                          className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">1</span> to <span className="font-medium">{filteredUsers.length}</span> of{' '}
              <span className="font-medium">{mockDB.users.length}</span> users
            </div>
            <div className="flex space-x-2">
              <button className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                Previous
              </button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">
                1
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="stat-label">Total Students</p>
              <p className="stat-value">{mockDB.students.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Total Teachers</p>
              <p className="stat-value">{mockDB.teachers.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="stat-label">Active Users</p>
              <p className="stat-value">{mockDB.users.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;