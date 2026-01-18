import React, { useState } from 'react';
import { 
  Settings, 
  Save, 
  Calendar, 
  Bell, 
  Mail, 
  Shield,
  Palette,
  Upload,
  Download
} from 'lucide-react';
import toast from 'react-hot-toast';

const SystemSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('academic');
  const [saving, setSaving] = useState(false);

  // Academic Settings
  const [academicSettings, setAcademicSettings] = useState({
    academicYear: '2024-2025',
    currentTerm: 'Spring 2024',
    termStartDate: '2024-01-15',
    termEndDate: '2024-06-15',
    holidays: [
      { date: '2024-03-23', name: 'Public Holiday' },
      { date: '2024-04-10', name: 'Eid Holiday' },
      { date: '2024-05-01', name: 'Labor Day' }
    ]
  });

  // Attendance Settings
  const [attendanceSettings, setAttendanceSettings] = useState({
    minimumPercentage: 65,
    lateThreshold: 15, // minutes
    autoMarkAbsent: true,
    sendLowAttendanceAlerts: true,
    alertThreshold: 70
  });

  // Certificate Settings
  const [certificateSettings, setCertificateSettings] = useState({
    minimumAttendance: 65,
    minimumPassingGrade: 50,
    autoGenerate: false,
    requireAdminApproval: true,
    certificateTemplate: 'default',
    includeQRCode: true,
    qrCodeData: 'studentId,name,course,issueDate'
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    inAppNotifications: true,
    assignmentDeadlineAlerts: true,
    resultPublishAlerts: true,
    attendanceAlerts: true,
    certificateAlerts: true
  });

  // Theme Settings
  const [themeSettings, setThemeSettings] = useState({
    primaryColor: '#3b82f6',
    secondaryColor: '#8b5cf6',
    logoUrl: '',
    faviconUrl: '',
    siteTitle: 'EduChain EMS',
    siteDescription: 'Academy Management System'
  });

  const handleSaveSettings = () => {
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      toast.success('Settings saved successfully!');
    }, 1000);
  };

  const handleAddHoliday = () => {
    setAcademicSettings(prev => ({
      ...prev,
      holidays: [
        ...prev.holidays,
        { date: '2024-01-01', name: 'New Holiday' }
      ]
    }));
  };

  const handleRemoveHoliday = (index: number) => {
    setAcademicSettings(prev => ({
      ...prev,
      holidays: prev.holidays.filter((_, i) => i !== index)
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In real app, upload to server and get URL
      const url = URL.createObjectURL(file);
      setThemeSettings(prev => ({ ...prev, logoUrl: url }));
      toast.success('Logo uploaded successfully');
    }
  };

  const tabs = [
    { id: 'academic', label: 'Academic', icon: <Calendar className="h-5 w-5" /> },
    { id: 'attendance', label: 'Attendance', icon: <Bell className="h-5 w-5" /> },
    { id: 'certificate', label: 'Certificate', icon: <Shield className="h-5 w-5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Mail className="h-5 w-5" /> },
    { id: 'theme', label: 'Theme', icon: <Palette className="h-5 w-5" /> }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">System Settings</h1>
          <p className="text-gray-600">Configure system-wide settings and preferences</p>
        </div>
        <button
          onClick={handleSaveSettings}
          disabled={saving}
          className="btn-primary flex items-center"
        >
          {saving ? (
            <>
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Saving...
            </>
          ) : (
            <>
              <Save className="h-5 w-5 mr-2" />
              Save Settings
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Academic Settings */}
      {activeTab === 'academic' && (
        <div className="card">
          <h2 className="section-title">Academic Settings</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Academic Year
                </label>
                <input
                  type="text"
                  value={academicSettings.academicYear}
                  onChange={(e) => setAcademicSettings(prev => ({
                    ...prev,
                    academicYear: e.target.value
                  }))}
                  className="input-field"
                  placeholder="e.g., 2024-2025"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Term
                </label>
                <input
                  type="text"
                  value={academicSettings.currentTerm}
                  onChange={(e) => setAcademicSettings(prev => ({
                    ...prev,
                    currentTerm: e.target.value
                  }))}
                  className="input-field"
                  placeholder="e.g., Spring 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Term Start Date
                </label>
                <input
                  type="date"
                  value={academicSettings.termStartDate}
                  onChange={(e) => setAcademicSettings(prev => ({
                    ...prev,
                    termStartDate: e.target.value
                  }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Term End Date
                </label>
                <input
                  type="date"
                  value={academicSettings.termEndDate}
                  onChange={(e) => setAcademicSettings(prev => ({
                    ...prev,
                    termEndDate: e.target.value
                  }))}
                  className="input-field"
                />
              </div>
            </div>

            {/* Holidays */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-800">Holidays</h3>
                <button
                  onClick={handleAddHoliday}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  + Add Holiday
                </button>
              </div>
              
              <div className="space-y-3">
                {academicSettings.holidays.map((holiday, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <input
                        type="date"
                        value={holiday.date}
                        onChange={(e) => {
                          const newHolidays = [...academicSettings.holidays];
                          newHolidays[index].date = e.target.value;
                          setAcademicSettings(prev => ({ ...prev, holidays: newHolidays }));
                        }}
                        className="input-field"
                      />
                    </div>
                    <div className="flex-1 ml-4">
                      <input
                        type="text"
                        value={holiday.name}
                        onChange={(e) => {
                          const newHolidays = [...academicSettings.holidays];
                          newHolidays[index].name = e.target.value;
                          setAcademicSettings(prev => ({ ...prev, holidays: newHolidays }));
                        }}
                        className="input-field"
                        placeholder="Holiday name"
                      />
                    </div>
                    <button
                      onClick={() => handleRemoveHoliday(index)}
                      className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Settings */}
      {activeTab === 'attendance' && (
        <div className="card">
          <h2 className="section-title">Attendance Settings</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Attendance Percentage
                </label>
                <div className="flex items-center">
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={attendanceSettings.minimumPercentage}
                    onChange={(e) => setAttendanceSettings(prev => ({
                      ...prev,
                      minimumPercentage: parseInt(e.target.value)
                    }))}
                    className="flex-1"
                  />
                  <span className="ml-4 text-lg font-bold">
                    {attendanceSettings.minimumPercentage}%
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Minimum attendance required for certificate eligibility
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Late Threshold (minutes)
                </label>
                <input
                  type="number"
                  value={attendanceSettings.lateThreshold}
                  onChange={(e) => setAttendanceSettings(prev => ({
                    ...prev,
                    lateThreshold: parseInt(e.target.value)
                  }))}
                  className="input-field"
                  min="1"
                  max="60"
                />
                <p className="text-sm text-gray-500 mt-2">
                  Students arriving after this time will be marked late
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Auto-mark Absent</p>
                  <p className="text-sm text-gray-600">
                    Automatically mark students absent if not marked present
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={attendanceSettings.autoMarkAbsent}
                    onChange={(e) => setAttendanceSettings(prev => ({
                      ...prev,
                      autoMarkAbsent: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Send Low Attendance Alerts</p>
                  <p className="text-sm text-gray-600">
                    Notify students when attendance drops below threshold
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={attendanceSettings.sendLowAttendanceAlerts}
                    onChange={(e) => setAttendanceSettings(prev => ({
                      ...prev,
                      sendLowAttendanceAlerts: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Settings */}
      {activeTab === 'certificate' && (
        <div className="card">
          <h2 className="section-title">Certificate Settings</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Attendance for Certificate
                </label>
                <div className="flex items-center">
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={certificateSettings.minimumAttendance}
                    onChange={(e) => setCertificateSettings(prev => ({
                      ...prev,
                      minimumAttendance: parseInt(e.target.value)
                    }))}
                    className="flex-1"
                  />
                  <span className="ml-4 text-lg font-bold">
                    {certificateSettings.minimumAttendance}%
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Passing Grade
                </label>
                <div className="flex items-center">
                  <input
                    type="range"
                    min="40"
                    max="100"
                    value={certificateSettings.minimumPassingGrade}
                    onChange={(e) => setCertificateSettings(prev => ({
                      ...prev,
                      minimumPassingGrade: parseInt(e.target.value)
                    }))}
                    className="flex-1"
                  />
                  <span className="ml-4 text-lg font-bold">
                    {certificateSettings.minimumPassingGrade}%
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Auto-generate Certificates</p>
                  <p className="text-sm text-gray-600">
                    Automatically generate certificates when criteria are met
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={certificateSettings.autoGenerate}
                    onChange={(e) => setCertificateSettings(prev => ({
                      ...prev,
                      autoGenerate: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Require Admin Approval</p>
                  <p className="text-sm text-gray-600">
                    Certificates require admin approval before issuing
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={certificateSettings.requireAdminApproval}
                    onChange={(e) => setCertificateSettings(prev => ({
                      ...prev,
                      requireAdminApproval: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Include QR Code</p>
                  <p className="text-sm text-gray-600">
                    Add QR code for certificate verification
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={certificateSettings.includeQRCode}
                    onChange={(e) => setCertificateSettings(prev => ({
                      ...prev,
                      includeQRCode: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Certificate Template
              </label>
              <select
                value={certificateSettings.certificateTemplate}
                onChange={(e) => setCertificateSettings(prev => ({
                  ...prev,
                  certificateTemplate: e.target.value
                }))}
                className="input-field"
              >
                <option value="default">Default Template</option>
                <option value="premium">Premium Template</option>
                <option value="custom">Custom Template</option>
              </select>
              <p className="text-sm text-gray-500 mt-2">
                Upload custom template in Theme settings
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <div className="card">
          <h2 className="section-title">Notification Settings</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Email Notifications</p>
                  <p className="text-sm text-gray-600">Send notifications via email</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.emailNotifications}
                    onChange={(e) => setNotificationSettings(prev => ({
                      ...prev,
                      emailNotifications: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">SMS Notifications</p>
                  <p className="text-sm text-gray-600">Send notifications via SMS</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.smsNotifications}
                    onChange={(e) => setNotificationSettings(prev => ({
                      ...prev,
                      smsNotifications: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">In-app Notifications</p>
                  <p className="text-sm text-gray-600">Show notifications in application</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.inAppNotifications}
                    onChange={(e) => setNotificationSettings(prev => ({
                      ...prev,
                      inAppNotifications: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-gray-800">Alert Types</h3>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Assignment Deadlines</p>
                  <p className="text-sm text-gray-600">Alert before assignment deadlines</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.assignmentDeadlineAlerts}
                    onChange={(e) => setNotificationSettings(prev => ({
                      ...prev,
                      assignmentDeadlineAlerts: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Result Publication</p>
                  <p className="text-sm text-gray-600">Alert when results are published</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.resultPublishAlerts}
                    onChange={(e) => setNotificationSettings(prev => ({
                      ...prev,
                      resultPublishAlerts: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Low Attendance</p>
                  <p className="text-sm text-gray-600">Alert when attendance drops below threshold</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.attendanceAlerts}
                    onChange={(e) => setNotificationSettings(prev => ({
                      ...prev,
                      attendanceAlerts: e.target.checked
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Theme Settings */}
      {activeTab === 'theme' && (
        <div className="card">
          <h2 className="section-title">Theme Settings</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Color
                </label>
                <div className="flex items-center">
                  <input
                    type="color"
                    value={themeSettings.primaryColor}
                    onChange={(e) => setThemeSettings(prev => ({
                      ...prev,
                      primaryColor: e.target.value
                    }))}
                    className="h-10 w-10 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={themeSettings.primaryColor}
                    onChange={(e) => setThemeSettings(prev => ({
                      ...prev,
                      primaryColor: e.target.value
                    }))}
                    className="input-field ml-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Secondary Color
                </label>
                <div className="flex items-center">
                  <input
                    type="color"
                    value={themeSettings.secondaryColor}
                    onChange={(e) => setThemeSettings(prev => ({
                      ...prev,
                      secondaryColor: e.target.value
                    }))}
                    className="h-10 w-10 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={themeSettings.secondaryColor}
                    onChange={(e) => setThemeSettings(prev => ({
                      ...prev,
                      secondaryColor: e.target.value
                    }))}
                    className="input-field ml-3"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Title
              </label>
              <input
                type="text"
                value={themeSettings.siteTitle}
                onChange={(e) => setThemeSettings(prev => ({
                  ...prev,
                  siteTitle: e.target.value
                }))}
                className="input-field"
                placeholder="Academy Name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Description
              </label>
              <textarea
                value={themeSettings.siteDescription}
                onChange={(e) => setThemeSettings(prev => ({
                  ...prev,
                  siteDescription: e.target.value
                }))}
                className="input-field min-h-[100px]"
                placeholder="Brief description of your academy"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo Upload
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {themeSettings.logoUrl ? (
                  <div className="flex items-center justify-center space-x-4">
                    <img
                      src={themeSettings.logoUrl}
                      alt="Logo"
                      className="h-16 w-16 object-contain"
                    />
                    <div>
                      <p className="text-sm text-gray-600">Logo uploaded successfully</p>
                      <button
                        onClick={() => setThemeSettings(prev => ({ ...prev, logoUrl: '' }))}
                        className="text-sm text-red-600 hover:text-red-800 mt-1"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-2">Click to upload logo</p>
                    <p className="text-sm text-gray-500 mb-4">Recommended: 200x200px, PNG format</p>
                    <label className="btn-secondary cursor-pointer">
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                  </>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Favicon Upload
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 mb-2">Click to upload favicon</p>
                <p className="text-sm text-gray-500 mb-4">Recommended: 32x32px, ICO/PNG format</p>
                <button className="btn-secondary">
                  Choose File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Card */}
      <div className="card">
        <h2 className="section-title">Preview</h2>
        <div className="p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold">{themeSettings.siteTitle}</h3>
              <p className="text-blue-100">{themeSettings.siteDescription}</p>
            </div>
            {themeSettings.logoUrl && (
              <img
                src={themeSettings.logoUrl}
                alt="Logo Preview"
                className="h-12 w-12 object-contain"
              />
            )}
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white/20 rounded-lg backdrop-blur-sm">
              <p className="font-medium">Primary Color</p>
              <div className="h-4 w-full rounded mt-2" style={{ backgroundColor: themeSettings.primaryColor }}></div>
            </div>
            <div className="p-4 bg-white/20 rounded-lg backdrop-blur-sm">
              <p className="font-medium">Secondary Color</p>
              <div className="h-4 w-full rounded mt-2" style={{ backgroundColor: themeSettings.secondaryColor }}></div>
            </div>
            <div className="p-4 bg-white/20 rounded-lg backdrop-blur-sm">
              <p className="font-medium">Current Term</p>
              <p className="text-xl font-bold">{academicSettings.currentTerm}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;