import React, { useState } from 'react';
import { mockDB, db } from '../../db';
import { 
  DollarSign, 
  Search, 
  Filter, 
  Download, 
  CheckCircle, 
  XCircle,
  Clock,
  User,
  Receipt,
  BarChart3,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';

const FeeManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedBatch, setSelectedBatch] = useState<string>('all');
  const [showFeeForm, setShowFeeForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  // Mock fee data
  const [fees, setFees] = useState([
    {
      id: 'f1',
      studentId: 's1',
      studentName: 'John Doe',
      grade: 'Grade 9',
      batch: 'Morning Batch',
      totalAmount: 10000,
      paidAmount: 10000,
      dueAmount: 0,
      status: 'paid',
      dueDate: '2024-03-15',
      paidDate: '2024-03-10',
      installments: [
        { amount: 5000, dueDate: '2024-02-15', paidDate: '2024-02-10', status: 'paid' },
        { amount: 5000, dueDate: '2024-03-15', paidDate: '2024-03-10', status: 'paid' }
      ]
    },
    {
      id: 'f2',
      studentId: 's2',
      studentName: 'Jane Smith',
      grade: 'Grade 9',
      batch: 'Morning Batch',
      totalAmount: 10000,
      paidAmount: 5000,
      dueAmount: 5000,
      status: 'partial',
      dueDate: '2024-03-15',
      paidDate: '2024-02-10',
      installments: [
        { amount: 5000, dueDate: '2024-02-15', paidDate: '2024-02-10', status: 'paid' },
        { amount: 5000, dueDate: '2024-03-15', paidDate: null, status: 'pending' }
      ]
    },
    {
      id: 'f3',
      studentId: 's3',
      studentName: 'Alex Johnson',
      grade: 'Web Development 101',
      batch: 'Weekend Batch',
      totalAmount: 15000,
      paidAmount: 0,
      dueAmount: 15000,
      status: 'unpaid',
      dueDate: '2024-03-20',
      paidDate: null,
      installments: [
        { amount: 15000, dueDate: '2024-03-20', paidDate: null, status: 'pending' }
      ]
    }
  ]);

  // Filter fees
  const filteredFees = fees.filter(fee => {
    const matchesSearch = fee.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || fee.status === selectedStatus;
    const matchesGrade = selectedGrade === 'all' || fee.grade === selectedGrade;
    const matchesBatch = selectedBatch === 'all' || fee.batch === selectedBatch;
    return matchesSearch && matchesStatus && matchesGrade && matchesBatch;
  });

  const toggleFeeStatus = (feeId: string) => {
    setFees(prev => prev.map(fee => {
      if (fee.id === feeId) {
        const isPaid = fee.status === 'paid';
        return {
          ...fee,
          status: isPaid ? 'unpaid' : 'paid',
          paidAmount: isPaid ? 0 : fee.totalAmount,
          dueAmount: isPaid ? fee.totalAmount : 0,
          paidDate: isPaid ? null : new Date().toISOString().split('T')[0]
        };
      }
      return fee;
    }));
    toast.success('Fee status updated successfully');
  };

  const markAsPaid = (feeId: string, amount: number) => {
    setFees(prev => prev.map(fee => {
      if (fee.id === feeId) {
        const newPaidAmount = fee.paidAmount + amount;
        const newDueAmount = Math.max(0, fee.totalAmount - newPaidAmount);
        const newStatus = newPaidAmount >= fee.totalAmount ? 'paid' : 
                         newPaidAmount > 0 ? 'partial' : 'unpaid';
        
        return {
          ...fee,
          paidAmount: newPaidAmount,
          dueAmount: newDueAmount,
          status: newStatus,
          paidDate: new Date().toISOString().split('T')[0]
        };
      }
      return fee;
    }));
    toast.success(`Payment of $${amount} recorded successfully`);
  };

  const generateReceipt = (fee: any) => {
    // In real app, generate PDF receipt
    const receiptContent = `
      Receipt #${fee.id}
      Date: ${new Date().toLocaleDateString()}
      Student: ${fee.studentName}
      Grade: ${fee.grade}
      Batch: ${fee.batch}
      Total Amount: $${fee.totalAmount}
      Paid Amount: $${fee.paidAmount}
      Due Amount: $${fee.dueAmount}
      Status: ${fee.status}
    `;
    
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt_${fee.studentName}_${fee.id}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Receipt downloaded successfully');
  };

  const downloadReport = () => {
    const csvContent = [
      ['Student ID', 'Student Name', 'Grade', 'Batch', 'Total Amount', 'Paid Amount', 'Due Amount', 'Status', 'Due Date'],
      ...fees.map(fee => [
        fee.studentId,
        fee.studentName,
        fee.grade,
        fee.batch,
        fee.totalAmount,
        fee.paidAmount,
        fee.dueAmount,
        fee.status,
        fee.dueDate
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fee_report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Report downloaded successfully');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid': return <span className="badge badge-success">Paid</span>;
      case 'partial': return <span className="badge badge-warning">Partial</span>;
      case 'unpaid': return <span className="badge badge-danger">Unpaid</span>;
      default: return <span className="badge badge-secondary">{status}</span>;
    }
  };

  const getProgressPercentage = (fee: any) => {
    return (fee.paidAmount / fee.totalAmount) * 100;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Get unique grades and batches for filters
  const uniqueGrades = Array.from(new Set(fees.map(fee => fee.grade)));
  const uniqueBatches = Array.from(new Set(fees.map(fee => fee.batch)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Fee Management</h1>
          <p className="text-gray-600">Manage student fees and payments</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={downloadReport}
            className="btn-secondary flex items-center"
          >
            <Download className="h-5 w-5 mr-2" />
            Export Report
          </button>
          <button
            onClick={() => toast.info('Add fee functionality would be implemented here')}
            className="btn-primary flex items-center"
          >
            <DollarSign className="h-5 w-5 mr-2" />
            Add Fee
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Total Fees</p>
              <p className="stat-value">{formatCurrency(fees.reduce((sum, fee) => sum + fee.totalAmount, 0))}</p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Collected</p>
              <p className="stat-value">{formatCurrency(fees.reduce((sum, fee) => sum + fee.paidAmount, 0))}</p>
              <p className="text-sm text-green-600 mt-1">
                {Math.round((fees.reduce((sum, fee) => sum + fee.paidAmount, 0) / 
                  fees.reduce((sum, fee) => sum + fee.totalAmount, 0)) * 100)}% collected
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Pending</p>
              <p className="stat-value">{formatCurrency(fees.reduce((sum, fee) => sum + fee.dueAmount, 0))}</p>
              <p className="text-sm text-red-600 mt-1">
                {fees.filter(fee => fee.status !== 'paid').length} students
              </p>
            </div>
            <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center">
              <Clock className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-label">Students</p>
              <p className="stat-value">{fees.length}</p>
              <p className="text-sm text-gray-600 mt-1">
                {fees.filter(fee => fee.status === 'paid').length} paid
              </p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-purple-600" />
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
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input-field"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="partial">Partial</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </div>

            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="input-field"
            >
              <option value="all">All Grades</option>
              {uniqueGrades.map(grade => (
                <option key={grade} value={grade}>{grade}</option>
              ))}
            </select>

            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="input-field"
            >
              <option value="all">All Batches</option>
              {uniqueBatches.map(batch => (
                <option key={batch} value={batch}>{batch}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Fees Table */}
      <div className="card">
        <div className="table-container">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">Student</th>
                <th className="table-header">Grade & Batch</th>
                <th className="table-header">Fee Details</th>
                <th className="table-header">Status</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredFees.map(fee => (
                <tr key={fee.id} className="hover:bg-gray-50">
                  <td className="table-cell">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <User className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{fee.studentName}</p>
                        <p className="text-sm text-gray-500">ID: {fee.studentId}</p>
                      </div>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div>
                      <p className="font-medium text-gray-900">{fee.grade}</p>
                      <p className="text-sm text-gray-500">{fee.batch}</p>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-medium">{formatCurrency(fee.totalAmount)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Paid:</span>
                        <span className="font-medium text-green-600">{formatCurrency(fee.paidAmount)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Due:</span>
                        <span className="font-medium text-red-600">{formatCurrency(fee.dueAmount)}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: `${getProgressPercentage(fee)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="space-y-2">
                      {getStatusBadge(fee.status)}
                      <div className="text-sm text-gray-600">
                        Due: {new Date(fee.dueDate).toLocaleDateString()}
                      </div>
                      {fee.paidDate && (
                        <div className="text-sm text-green-600">
                          Paid: {new Date(fee.paidDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </td>
                  
                  <td className="table-cell">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => toggleFeeStatus(fee.id)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium ${
                          fee.status === 'paid'
                            ? 'bg-red-100 text-red-700 hover:bg-red-200'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        {fee.status === 'paid' ? (
                          <>
                            <XCircle className="inline h-4 w-4 mr-1" />
                            Mark Unpaid
                          </>
                        ) : (
                          <>
                            <CheckCircle className="inline h-4 w-4 mr-1" />
                            Mark Paid
                          </>
                        )}
                      </button>
                      
                      <button
                        onClick={() => markAsPaid(fee.id, 1000)}
                        className="px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg text-sm font-medium"
                      >
                        +$1000
                      </button>
                      
                      <button
                        onClick={() => generateReceipt(fee)}
                        className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg"
                        title="Generate Receipt"
                      >
                        <Receipt className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredFees.length === 0 && (
          <div className="text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No fees found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Summary */}
        <div className="px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">{filteredFees.length}</span> of{' '}
              <span className="font-medium">{fees.length}</span> fee records
            </div>
            <div className="text-sm font-medium text-gray-900">
              Total Due: {formatCurrency(filteredFees.reduce((sum, fee) => sum + fee.dueAmount, 0))}
            </div>
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="card">
        <h2 className="section-title">Fee Analytics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-gray-800 mb-4">Collection Status</h3>
            <div className="space-y-4">
              {['paid', 'partial', 'unpaid'].map(status => {
                const count = fees.filter(fee => fee.status === status).length;
                const percentage = (count / fees.length) * 100;
                
                return (
                  <div key={status} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`h-3 w-3 rounded-full mr-2 ${
                          status === 'paid' ? 'bg-green-500' :
                          status === 'partial' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <span className="text-sm font-medium capitalize">{status}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {count} students ({percentage.toFixed(1)}%)
                      </div>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          status === 'paid' ? 'bg-green-500' :
                          status === 'partial' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-medium text-gray-800 mb-4">Grade-wise Collection</h3>
            <div className="space-y-4">
              {uniqueGrades.map(grade => {
                const gradeFees = fees.filter(fee => fee.grade === grade);
                const total = gradeFees.reduce((sum, fee) => sum + fee.totalAmount, 0);
                const collected = gradeFees.reduce((sum, fee) => sum + fee.paidAmount, 0);
                const percentage = total > 0 ? (collected / total) * 100 : 0;
                
                return (
                  <div key={grade} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{grade}</span>
                      <div className="text-sm text-gray-600">
                        {formatCurrency(collected)} / {formatCurrency(total)}
                      </div>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${percentage}%` }}
                      ></div>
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

export default FeeManagement;