import React from "react";
import { 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  Award, 
  BookOpen, 
  Users,
  Calendar,
  BarChart3
} from "lucide-react";

const StudentOverview = () => {
  const stats = [
    {
      title: "Current GPA",
      value: "3.75",
      change: "+0.15",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      desc: "Out of 4.0 scale"
    },
    {
      title: "Attendance",
      value: "92%",
      change: "+2%",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
      desc: "Current semester"
    },
    {
      title: "Pending Assignments",
      value: "3",
      change: "-2",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      desc: "Due this week"
    },
    {
      title: "Completed Courses",
      value: "8",
      change: "+3",
      icon: Award,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      desc: "This academic year"
    }
  ];

  const recentActivities = [
    { id: 1, activity: "Submitted Mathematics Assignment", time: "2 hours ago", type: "assignment" },
    { id: 2, activity: "Attended Physics Lab Session", time: "Yesterday", type: "attendance" },
    { id: 3, activity: "Received grade for English Essay", time: "2 days ago", type: "grade" },
    { id: 4, activity: "Enrolled in Advanced Programming", time: "3 days ago", type: "enrollment" },
    { id: 5, activity: "Participated in Science Fair", time: "1 week ago", type: "event" }
  ];

  const upcomingDeadlines = [
    { id: 1, course: "Computer Science", assignment: "Final Project", dueDate: "2024-04-15" },
    { id: 2, course: "Mathematics", assignment: "Calculus Test", dueDate: "2024-04-18" },
    { id: 3, course: "Physics", assignment: "Lab Report", dueDate: "2024-04-20" }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Student Dashboard</h1>
        <p className="text-gray-600">
          Welcome back! Here's an overview of your academic performance and activities.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 ${stat.bgColor} rounded-lg`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">Recent Activities</h2>
              <BookOpen className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="flex-shrink-0">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <BookOpen className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.activity}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-6 w-full text-center text-blue-600 hover:text-blue-800 font-medium">
              View All Activities →
            </button>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">Upcoming Deadlines</h2>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline) => (
                <div key={deadline.id} className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{deadline.course}</h3>
                    <span className="text-sm font-medium text-orange-600">
                      {new Date(deadline.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{deadline.assignment}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>Due in {Math.floor((new Date(deadline.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-6 w-full text-center text-blue-600 hover:text-blue-800 font-medium">
              View All Assignments →
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-center">
            <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900">View Grades</span>
          </button>
          <button className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-center">
            <BookOpen className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900">Study Materials</span>
          </button>
          <button className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-center">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900">Class Forum</span>
          </button>
          <button className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors text-center">
            <Award className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900">My Certificates</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentOverview;