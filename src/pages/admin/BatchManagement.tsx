import React, { useState } from 'react';
import { mockDB, db } from '../../db';
import { 
  Users, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Calendar,
  Clock,
  Filter,
  UserPlus
} from 'lucide-react';
import toast from 'react-hot-toast';

const BatchManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBatch, setEditingBatch] = useState<any>(null);
  const [selectedGrade, setSelectedGrade] = useState<string>('all');

  const [newBatch, setNewBatch] = useState({
    name: '',
    gradeId: '',
    schedule: 'Morning',
    startTime: '09:00',
    endTime: '13:00',
    maxStudents: '30'
  });

  // Filter batches
  const filteredBatches = mockDB.batches.filter(batch => {
    const matchesSearch = batch.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === 'all' || batch.gradeId === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const handleAddBatch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newBatch.name || !newBatch.gradeId) {
      toast.error('Please fill in all required fields');
      return;
    }

    const batch = {
      id: `b${mockDB.batches.length + 1}`,
      name: newBatch.name,
      gradeId: newBatch.gradeId,
      schedule: newBatch.schedule,
      startTime: newBatch.startTime,
      endTime: newBatch.endTime,
      maxStudents: parseInt(newBatch.maxStudents),
      currentStudents: 0
    };

    mockDB.batches.push(batch);
    toast.success(`Batch ${newBatch.name} created successfully!`);
    
    setNewBatch({
      name: '',
      gradeId: '',
      schedule: 'Morning',
      startTime: '09:00',
      endTime: '13:00',
      maxStudents: '30'
    });
    setShowAddForm(false);
  };

  const handleEditBatch = (batch: any) => {
    setEditingBatch(batch);
    setNewBatch({
      name: batch.name,
      gradeId: batch.gradeId,
      schedule: batch.schedule,
      startTime: batch.startTime,
      endTime: batch.endTime,
      maxStudents: batch.maxStudents.toString()
    });
    setShowAddForm(true);
  };

  const handleDeleteBatch = (batchId: string) => {
    const studentsInBatch = mockDB.students.filter(s => s.batchId === batchId);
    if (studentsInBatch.length > 0) {
      toast.error('Cannot delete batch with enrolled students');
      return;
    }

    if (window.confirm('Are you sure? This will remove the batch from all schedules.')) {
      const index = mockDB.batches.findIndex(b => b.id === batchId);
      if (index !== -1) {
        mockDB.batches.splice(index, 1);
        toast.success('Batch deleted successfully');
      }
    }
  };

  const getGradeName = (gradeId: string) => {
    return mockDB.grades.find(g => g.id === gradeId)?.name || 'N/A';
  };

  const getStudentCount = (batchId: string) => {
    return mockDB.students.filter(s => s.batchId === batchId).length;
  };

  const getCourseCount = (batchId: string) => {
    return mockDB.classSchedules.filter(sched => sched.batchId === batchId)
      .map(sched => sched.courseId)
      .filter((value, index, self) => self.indexOf(value) === index).length;
  };

  const getTimeRange = (batch: any) => {
    return `${batch.startTime} - ${batch.endTime}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Batch Management</h1>
          <p className="text-gray-600">Create and manage batches for each grade</p>
        </div>
        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            setEditingBatch(null);
            setNewBatch({
              name: '',
              gradeId: '',
              schedule: 'Morning',
              startTime: '09:00',
              endTime: '13:00',
              maxStudents: '30'
            });
          }}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          {editingBatch ? 'Edit Batch' : 'Add New Batch'}
        </button>
      </div>

      {/* Add/Edit Batch Form */}
      {showAddForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            {editingBatch ? 'Edit Batch' : 'Add New Batch'}
          </h2>
          <form onSubmit={handleAddBatch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Batch Name *
                </label>
                <input
                  type="text"
                  value={newBatch.name}
                  onChange={(e) => setNewBatch({...newBatch, name: e.target.value})}
                  className="input-field"
                  placeholder="e.g., Morning Batch, Section A"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Grade *
                </label>
                <select
                  value={newBatch.gradeId}
                  onChange={(e) => setNewBatch({...newBatch, gradeId: e.target.value})}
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
                  Schedule Type
                </label>
                <select
                  value={newBatch.schedule}
                  onChange={(e) => setNewBatch({...newBatch, schedule: e.target.value})}
                  className="input-field"
                >
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                  <option value="Weekend">Weekend</option>
                  <option value="Online">Online</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Students *
                </label>
                <input
                  type="number"
                  value={newBatch.maxStudents}
                  onChange={(e) => setNewBatch({...newBatch, maxStudents: e.target.value})}
                  className="input-field"
                  placeholder="30"
                  min="1"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Time
                </label>
                <input
                  type="time"
                  value={newBatch.startTime}
                  onChange={(e) => setNewBatch({...newBatch, startTime: e.target.value})}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Time
                </label>
                <input
                  type="time"
                  value={newBatch.endTime}
                  onChange={(e) => setNewBatch({...newBatch, endTime: e.target.value})}
                  className="input-field"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingBatch(null);
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                {editingBatch ? 'Update Batch' : 'Create Batch'}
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
              placeholder="Search batches by name..."
            />
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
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
          </div>
        </div>
      </div>

      {/* Batches Table */}
      <div className="card">
        <div className="table-container">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">Batch</th>
                <th className="table-header">Grade</th>
                <th className="table-header">Schedule</th>
                <th className="table-header">Students</th>
                <th className="table-header">Courses</th>
                <th className="table-header">Status</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredBatches.map(batch => {
                const studentCount = getStudentCount(batch.id);
                const courseCount = getCourseCount(batch.id);
                const isFull = studentCount >= batch.maxStudents;
                
                return (
                  <tr key={batch.id} className="hover:bg-gray-50">
                    <td className="table-cell">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{batch.name}</p>
                          <p className="text-sm text-gray-500">{getTimeRange(batch)}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="table-cell">
                      <span className="font-medium">{getGradeName(batch.gradeId)}</span>
                    </td>
                    
                    <td className="table-cell">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="capitalize">{batch.schedule}</span>
                      </div>
                    </td>
                    
                    <td className="table-cell">
                      <div className="flex items-center">
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                          <div 
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${(studentCount / batch.maxStudents) * 100}%` }}
                          ></div>
                        </div>
                        <span className="font-medium">
                          {studentCount}/{batch.maxStudents}
                        </span>
                      </div>
                    </td>
                    
                    <td className="table-cell">
                      <span className="badge badge-info">{courseCount} courses</span>
                    </td>
                    
                    <td className="table-cell">
                      <span className={`badge ${
                        isFull ? 'badge-danger' : 
                        studentCount > 0 ? 'badge-success' : 'badge-warning'
                      }`}>
                        {isFull ? 'Full' : studentCount > 0 ? 'Active' : 'Empty'}
                      </span>
                    </td>
                    
                    <td className="table-cell">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditBatch(batch)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                          title="Add Students"
                        >
                          <UserPlus className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteBatch(batch.id)}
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
        {filteredBatches.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No batches found</h3>
            <p className="text-gray-600 mb-6">Create your first batch to get started</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary inline-flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add New Batch
            </button>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="stat-label">Total Batches</p>
              <p className="stat-value">{mockDB.batches.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Total Students</p>
              <p className="stat-value">{mockDB.students.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="stat-label">Active Schedules</p>
              <p className="stat-value">{mockDB.classSchedules.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="stat-label">Average Class Size</p>
              <p className="stat-value">
                {mockDB.batches.length > 0 
                  ? Math.round(mockDB.students.length / mockDB.batches.length)
                  : 0}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BatchManagement;