import React, { useState } from 'react';
import { 
  Bell, 
  Plus, 
  Send, 
  Trash2, 
  Edit, 
  Filter,
  Calendar,
  Users,
  AlertTriangle,
  Mail,
  MessageSquare
} from 'lucide-react';
import toast from 'react-hot-toast';

const AnnouncementManagement: React.FC = () => {
  const [announcements, setAnnouncements] = useState([
    {
      id: 'a1',
      title: 'Midterm Exam Schedule',
      message: 'The midterm exams will be held from March 15-20. Please check the schedule.',
      type: 'important',
      target: 'all',
      sentVia: ['in-app', 'email'],
      sentBy: 'Admin',
      sentAt: '2024-03-01 10:00',
      readCount: 145,
      totalRecipients: 150
    },
    {
      id: 'a2',
      title: 'Fee Payment Reminder',
      message: 'Last date for fee payment is March 10. Please pay to avoid late fees.',
      type: 'urgent',
      target: 'students',
      sentVia: ['in-app', 'email', 'sms'],
      sentBy: 'Admin',
      sentAt: '2024-03-05 14:30',
      readCount: 120,
      totalRecipients: 130
    },
    {
      id: 'a3',
      title: 'New Course Materials',
      message: 'New study materials for Web Development course have been uploaded.',
      type: 'info',
      target: 'web-dev-batch',
      sentVia: ['in-app'],
      sentBy: 'Teacher',
      sentAt: '2024-03-07 09:15',
      readCount: 25,
      totalRecipients: 30
    }
  ]);

  const [showCompose, setShowCompose] = useState(false);
  const [selectedType, setSelectedType] = useState('all');
  const [selectedTarget, setSelectedTarget] = useState('all');

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    message: '',
    type: 'info',
    target: 'all',
    sendVia: ['in-app'] as string[],
    attachments: [] as File[]
  });

  const targetOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'students', label: 'All Students' },
    { value: 'teachers', label: 'All Teachers' },
    { value: 'grade-9', label: 'Grade 9 Students' },
    { value: 'grade-10', label: 'Grade 10 Students' },
    { value: 'web-dev-batch', label: 'Web Development Batch' }
  ];

  const typeOptions = [
    { value: 'info', label: 'Information', color: 'blue', icon: Bell },
    { value: 'important', label: 'Important', color: 'orange', icon: AlertTriangle },
    { value: 'urgent', label: 'Urgent', color: 'red', icon: AlertTriangle }
  ];

  const sendOptions = [
    { value: 'in-app', label: 'In-app', icon: Bell },
    { value: 'email', label: 'Email', icon: Mail },
    { value: 'sms', label: 'SMS', icon: MessageSquare }
  ];

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newAnnouncement.title || !newAnnouncement.message) {
      toast.error('Please fill in title and message');
      return;
    }

    const announcement = {
      id: `a${announcements.length + 1}`,
      title: newAnnouncement.title,
      message: newAnnouncement.message,
      type: newAnnouncement.type,
      target: newAnnouncement.target,
      sentVia: newAnnouncement.sendVia,
      sentBy: 'Admin',
      sentAt: new Date().toLocaleString(),
      readCount: 0,
      totalRecipients: 150 // Mock data
    };

    setAnnouncements(prev => [announcement, ...prev]);
    toast.success('Announcement sent successfully!');
    
    setNewAnnouncement({
      title: '',
      message: '',
      type: 'info',
      target: 'all',
      sendVia: ['in-app'],
      attachments: []
    });
    setShowCompose(false);
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      setAnnouncements(prev => prev.filter(a => a.id !== id));
      toast.success('Announcement deleted');
    }
  };

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesType = selectedType === 'all' || announcement.type === selectedType;
    const matchesTarget = selectedTarget === 'all' || announcement.target === selectedTarget;
    return matchesType && matchesTarget;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'important': return 'bg-orange-100 text-orange-800';
      case 'info': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTargetLabel = (target: string) => {
    const option = targetOptions.find(opt => opt.value === target);
    return option?.label || target;
  };

  const formatDateTime = (datetime: string) => {
    const date = new Date(datetime);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Announcement Management</h1>
          <p className="text-gray-600">Send notifications and announcements to users</p>
        </div>
        <button
          onClick={() => setShowCompose(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Announcement
        </button>
      </div>

      {/* Compose Form */}
      {showCompose && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Compose Announcement</h2>
          <form onSubmit={handleSendAnnouncement} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={newAnnouncement.title}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, title: e.target.value }))}
                  className="input-field"
                  placeholder="Enter announcement title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type *
                </label>
                <select
                  value={newAnnouncement.type}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, type: e.target.value }))}
                  className="input-field"
                >
                  {typeOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Audience *
                </label>
                <select
                  value={newAnnouncement.target}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, target: e.target.value }))}
                  className="input-field"
                >
                  {targetOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Delivery Methods
                </label>
                <div className="space-y-2">
                  {sendOptions.map(option => (
                    <label key={option.value} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={newAnnouncement.sendVia.includes(option.value)}
                        onChange={(e) => {
                          const newSendVia = e.target.checked
                            ? [...newAnnouncement.sendVia, option.value]
                            : newAnnouncement.sendVia.filter(v => v !== option.value);
                          setNewAnnouncement(prev => ({ ...prev, sendVia: newSendVia }));
                        }}
                        className="rounded text-blue-600"
                      />
                      <option.icon className="h-4 w-4 ml-2 mr-2" />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  value={newAnnouncement.message}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, message: e.target.value }))}
                  className="input-field min-h-[150px]"
                  placeholder="Enter your announcement message..."
                  rows={5}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attachments (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <input
                    type="file"
                    multiple
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      setNewAnnouncement(prev => ({ ...prev, attachments: files }));
                    }}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="space-y-2">
                      <div className="mx-auto h-12 w-12 text-gray-400">
                        <svg className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium text-blue-600 hover:text-blue-500">
                          Upload files
                        </span>{' '}
                        or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">PDF, DOC, Images up to 10MB each</p>
                    </div>
                  </label>
                </div>
                {newAnnouncement.attachments.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {newAnnouncement.attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm truncate">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const newAttachments = [...newAnnouncement.attachments];
                            newAttachments.splice(index, 1);
                            setNewAnnouncement(prev => ({ ...prev, attachments: newAttachments }));
                          }}
                          className="text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCompose(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary flex items-center"
              >
                <Send className="h-5 w-5 mr-2" />
                Send Announcement
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Filter className="h-5 w-5 text-gray-400 mr-2" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="input-field"
              >
                <option value="all">All Types</option>
                {typeOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={selectedTarget}
              onChange={(e) => setSelectedTarget(e.target.value)}
              className="input-field"
            >
              <option value="all">All Targets</option>
              {targetOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-600">
            Showing {filteredAnnouncements.length} announcements
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.map(announcement => {
          const TypeIcon = typeOptions.find(t => t.value === announcement.type)?.icon || Bell;
          
          return (
            <div key={announcement.id} className="card">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <TypeIcon className={`h-5 w-5 mr-2 ${
                        announcement.type === 'urgent' ? 'text-red-600' :
                        announcement.type === 'important' ? 'text-orange-600' : 'text-blue-600'
                      }`} />
                      <h3 className="font-bold text-lg text-gray-900">{announcement.title}</h3>
                      <span className={`ml-3 badge ${getTypeColor(announcement.type)}`}>
                        {announcement.type.charAt(0).toUpperCase() + announcement.type.slice(1)}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteAnnouncement(announcement.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{announcement.message}</p>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      <span>To: {getTargetLabel(announcement.target)}</span>
                    </div>
                    <div className="flex items-center">
                      <Bell className="h-4 w-4 mr-2" />
                      <span>Via: {announcement.sentVia.join(', ')}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>Sent: {formatDateTime(announcement.sentAt)}</span>
                    </div>
                    <div className="flex items-center">
                      <span>By: {announcement.sentBy}</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="md:w-48">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-center mb-3">
                      <div className="text-2xl font-bold text-gray-900">
                        {Math.round((announcement.readCount / announcement.totalRecipients) * 100)}%
                      </div>
                      <div className="text-sm text-gray-600">Read Rate</div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Read:</span>
                        <span className="font-medium">{announcement.readCount}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-medium">{announcement.totalRecipients}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: `${(announcement.readCount / announcement.totalRecipients) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredAnnouncements.length === 0 && (
        <div className="card text-center py-12">
          <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No announcements found</h3>
          <p className="text-gray-600">Create your first announcement to get started</p>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <Bell className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="stat-label">Total Announcements</p>
              <p className="stat-value">{announcements.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="stat-label">Total Recipients</p>
              <p className="stat-value">
                {announcements.reduce((sum, a) => sum + a.totalRecipients, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
              <Mail className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="stat-label">Avg Read Rate</p>
              <p className="stat-value">
                {announcements.length > 0
                  ? Math.round(announcements.reduce((sum, a) => 
                      sum + (a.readCount / a.totalRecipients), 0) / announcements.length * 100
                    )
                  : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementManagement;