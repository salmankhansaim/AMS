import React, { useState, useContext } from 'react';
import { AuthContext } from '../../App';
import { mockDB } from '../../db';
import { 
  User, 
  Save, 
  Camera, 
  Mail, 
  Phone, 
  Lock,
  Upload,
  CheckCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const Profile: React.FC = () => {
  const auth = useContext(AuthContext);
  const { user, updateUser } = auth || {};
  
  const [activeTab, setActiveTab] = useState('personal');
  const [saving, setSaving] = useState(false);
  
  const [personalInfo, setPersonalInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1234567890',
    address: '123 Main Street, City, Country',
    dateOfBirth: '2000-01-01'
  });

  const [passwordInfo, setPasswordInfo] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [profileImage, setProfileImage] = useState<string | null>(null);

  if (!user) {
    return <div>Please login to view profile</div>;
  }

  const handleSavePersonalInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      const updatedUser = { ...user, name: personalInfo.name, email: personalInfo.email };
      updateUser?.(updatedUser);
      toast.success('Profile updated successfully!');
      setSaving(false);
    }, 1000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordInfo.newPassword !== passwordInfo.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (passwordInfo.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setSaving(true);
    
    setTimeout(() => {
      toast.success('Password changed successfully!');
      setPasswordInfo({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setSaving(false);
    }, 1000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
        toast.success('Profile picture updated!');
      };
      reader.readAsDataURL(file);
    }
  };

  const getRoleSpecificInfo = () => {
    if (user.role === 'student') {
      const student = mockDB.students.find(s => s.id === user.id);
      return {
        studentId: student?.studentId,
        grade: mockDB.grades.find(g => g.id === student?.gradeId)?.name,
        batch: mockDB.batches.find(b => b.id === student?.batchId)?.name,
        enrollmentDate: student?.enrollmentDate
      };
    }
    
    if (user.role === 'teacher') {
      const teacher = mockDB.teachers.find(t => t.id === user.id);
      return {
        teacherId: teacher?.teacherId,
        joinDate: teacher?.joinDate,
        assignedCourses: teacher?.assignedCourses.length
      };
    }
    
    return {};
  };

  const roleInfo = getRoleSpecificInfo();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Profile Settings</h1>
          <p className="text-gray-600">Manage your personal information and preferences</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`badge ${
            user.role === 'admin' ? 'badge-danger' :
            user.role === 'teacher' ? 'badge-info' : 'badge-success'
          }`}>
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Card */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="text-center">
              {/* Profile Image */}
              <div className="relative inline-block mb-4">
                <div className="h-40 w-40 rounded-full border-4 border-white shadow-lg overflow-hidden mx-auto">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <User className="h-20 w-20 text-white" />
                    </div>
                  )}
                </div>
                <label className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-gray-50">
                  <Camera className="h-5 w-5 text-gray-700" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* User Info */}
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-500 mt-1">
                {user.role === 'student' ? 'Student' : user.role === 'teacher' ? 'Teacher' : 'Administrator'}
              </p>

              {/* Role Specific Info */}
              <div className="mt-6 space-y-3">
                {user.role === 'student' && (
                  <>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Student ID:</span>
                      <span className="font-medium">{roleInfo.studentId}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Grade:</span>
                      <span className="font-medium">{roleInfo.grade}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Batch:</span>
                      <span className="font-medium">{roleInfo.batch}</span>
                    </div>
                  </>
                )}

                {user.role === 'teacher' && (
                  <>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Teacher ID:</span>
                      <span className="font-medium">{roleInfo.teacherId}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Courses Assigned:</span>
                      <span className="font-medium">{roleInfo.assignedCourses}</span>
                    </div>
                  </>
                )}
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-xl font-bold text-blue-700">85%</div>
                  <div className="text-sm text-blue-600">Attendance</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-700">A</div>
                  <div className="text-sm text-green-600">Avg Grade</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Tabs */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <div className="flex space-x-1">
              {['personal', 'security', 'notifications', 'preferences'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-sm font-medium rounded-t-lg transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)} Info
                </button>
              ))}
            </div>
          </div>

          {/* Personal Information Tab */}
          {activeTab === 'personal' && (
            <div className="card">
              <h2 className="section-title">Personal Information</h2>
              <form onSubmit={handleSavePersonalInfo} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        value={personalInfo.name}
                        onChange={(e) => setPersonalInfo(prev => ({ ...prev, name: e.target.value }))}
                        className="pl-10 input-field"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="email"
                        value={personalInfo.email}
                        onChange={(e) => setPersonalInfo(prev => ({ ...prev, email: e.target.value }))}
                        className="pl-10 input-field"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        value={personalInfo.phone}
                        onChange={(e) => setPersonalInfo(prev => ({ ...prev, phone: e.target.value }))}
                        className="pl-10 input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={personalInfo.dateOfBirth}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                      className="input-field"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <textarea
                      value={personalInfo.address}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, address: e.target.value }))}
                      className="input-field min-h-[100px]"
                      rows={3}
                    />
                  </div>
                </div>

                {user.role === 'student' && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-medium text-blue-900 mb-2">Student Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-700 mb-2">
                          Parent/Guardian Name
                        </label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="Parent's full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-700 mb-2">
                          Parent Phone
                        </label>
                        <input
                          type="tel"
                          className="input-field"
                          placeholder="Parent's phone number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-blue-700 mb-2">
                          Emergency Contact
                        </label>
                        <input
                          type="tel"
                          className="input-field"
                          placeholder="Emergency contact number"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {user.role === 'teacher' && (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-medium text-green-900 mb-2">Teacher Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-green-700 mb-2">
                          Qualifications
                        </label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="e.g., M.Sc. in Computer Science"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-green-700 mb-2">
                          Specialization
                        </label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="e.g., Mathematics, Physics"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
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
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="card">
              <h2 className="section-title">Security Settings</h2>
              <form onSubmit={handleChangePassword} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Password *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="password"
                        value={passwordInfo.currentPassword}
                        onChange={(e) => setPasswordInfo(prev => ({ ...prev, currentPassword: e.target.value }))}
                        className="pl-10 input-field"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="password"
                        value={passwordInfo.newPassword}
                        onChange={(e) => setPasswordInfo(prev => ({ ...prev, newPassword: e.target.value }))}
                        className="pl-10 input-field"
                        required
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Password must be at least 6 characters long
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm New Password *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="password"
                        value={passwordInfo.confirmPassword}
                        onChange={(e) => setPasswordInfo(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        className="pl-10 input-field"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h3 className="font-medium text-yellow-900 mb-2">Password Requirements</h3>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      At least 6 characters long
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Include numbers and letters
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Avoid common passwords
                    </li>
                  </ul>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-primary flex items-center"
                  >
                    {saving ? (
                      <>
                        <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Updating...
                      </>
                    ) : (
                      <>
                        <Lock className="h-5 w-5 mr-2" />
                        Change Password
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Other tabs would follow similar patterns */}
        </div>
      </div>
    </div>
  );
};

export default Profile;