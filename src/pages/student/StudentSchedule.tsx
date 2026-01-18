import React, { useState } from "react";
import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight, Filter } from "lucide-react";

const StudentSchedule = () => {
  const [currentWeek, setCurrentWeek] = useState(0);
  const [selectedDay, setSelectedDay] = useState("Monday");
  
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  
  const scheduleData = {
    Monday: [
      { time: "9:00 AM - 10:30 AM", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101", type: "lecture" },
      { time: "11:00 AM - 12:30 PM", subject: "Physics", teacher: "Prof. Johnson", room: "Lab 201", type: "lab" },
      { time: "2:00 PM - 3:30 PM", subject: "Computer Science", teacher: "Ms. Davis", room: "Lab 301", type: "practical" }
    ],
    Tuesday: [
      { time: "10:00 AM - 11:30 AM", subject: "Computer Science", teacher: "Ms. Davis", room: "Room 102", type: "lecture" },
      { time: "1:00 PM - 2:30 PM", subject: "English", teacher: "Mr. Wilson", room: "Room 103", type: "lecture" },
      { time: "3:00 PM - 4:30 PM", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101", type: "tutorial" }
    ],
    Wednesday: [
      { time: "9:00 AM - 10:30 AM", subject: "Physics", teacher: "Prof. Johnson", room: "Lab 201", type: "lab" },
      { time: "11:00 AM - 12:30 PM", subject: "History", teacher: "Mrs. Brown", room: "Room 104", type: "lecture" },
      { time: "2:00 PM - 3:30 PM", subject: "Physical Education", teacher: "Coach Taylor", room: "Gym", type: "practical" }
    ],
    Thursday: [
      { time: "10:00 AM - 12:00 PM", subject: "Chemistry", teacher: "Dr. White", room: "Lab 202", type: "lab" },
      { time: "2:00 PM - 3:30 PM", subject: "Computer Science", teacher: "Ms. Davis", room: "Lab 301", type: "project" }
    ],
    Friday: [
      { time: "9:00 AM - 10:30 AM", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101", type: "lecture" },
      { time: "11:00 AM - 12:30 PM", subject: "English", teacher: "Mr. Wilson", room: "Room 103", type: "workshop" },
      { time: "2:00 PM - 4:00 PM", subject: "Library Session", teacher: "Librarian", room: "Library", type: "self-study" }
    ],
    Saturday: [
      { time: "10:00 AM - 12:00 PM", subject: "Club Activities", teacher: "Various", room: "Various", type: "extra-curricular" },
      { time: "2:00 PM - 4:00 PM", subject: "Study Group", teacher: "Self", room: "Study Room", type: "self-study" }
    ]
  };

  const getWeekDates = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1 + (currentWeek * 7));
    
    return days.map((day, index) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + index);
      return {
        day,
        date: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        fullDate: date.toISOString().split('T')[0]
      };
    });
  };

  const weekDates = getWeekDates();

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'lecture': return 'bg-blue-100 text-blue-800';
      case 'lab': return 'bg-green-100 text-green-800';
      case 'practical': return 'bg-purple-100 text-purple-800';
      case 'tutorial': return 'bg-orange-100 text-orange-800';
      case 'project': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Class Schedule</h1>
        <p className="text-gray-600">
          View your weekly class schedule, room assignments, and timings.
        </p>
      </div>

      {/* Week Navigation */}
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center">
            <Calendar className="h-5 w-5 text-gray-400 mr-2" />
            <h2 className="text-lg font-semibold text-gray-800">Weekly Schedule</h2>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentWeek(prev => prev - 1)}
              className="p-2 hover:bg-gray-100 rounded"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            <span className="text-sm font-medium text-gray-700">
              Week {currentWeek === 0 ? 'Current' : currentWeek > 0 ? `+${currentWeek}` : currentWeek}
            </span>
            <button 
              onClick={() => setCurrentWeek(prev => prev + 1)}
              className="p-2 hover:bg-gray-100 rounded"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded ml-4">
              <Filter className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Day Selector */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex overflow-x-auto space-x-2 pb-2">
            {weekDates.map((weekDay) => (
              <button
                key={weekDay.day}
                onClick={() => setSelectedDay(weekDay.day)}
                className={`flex-shrink-0 px-4 py-3 rounded-lg flex flex-col items-center min-w-[120px] ${
                  selectedDay === weekDay.day
                    ? 'bg-blue-50 border-2 border-blue-500'
                    : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                <span className={`text-sm font-medium ${selectedDay === weekDay.day ? 'text-blue-700' : 'text-gray-500'}`}>
                  {weekDay.day.slice(0, 3)}
                </span>
                <span className={`text-xl font-bold ${selectedDay === weekDay.day ? 'text-blue-900' : 'text-gray-800'}`}>
                  {weekDay.date}
                </span>
                <span className={`text-xs ${selectedDay === weekDay.day ? 'text-blue-600' : 'text-gray-400'}`}>
                  {weekDay.month}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Schedule for Selected Day */}
        <div className="p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-6">
            {selectedDay}, {weekDates.find(d => d.day === selectedDay)?.date} {weekDates.find(d => d.day === selectedDay)?.month}
          </h3>
          
          {scheduleData[selectedDay as keyof typeof scheduleData]?.length > 0 ? (
            <div className="space-y-4">
              {scheduleData[selectedDay as keyof typeof scheduleData].map((classItem, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center mb-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(classItem.type)}`}>
                          {classItem.type.toUpperCase()}
                        </span>
                        <span className="ml-3 text-lg font-bold text-gray-900">{classItem.subject}</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 mt-2">
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-2" />
                          {classItem.time}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          {classItem.room}
                        </div>
                        <div className="text-sm text-gray-600">
                          Teacher: <span className="font-medium">{classItem.teacher}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
                        Join
                      </button>
                      <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-200">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No classes scheduled for {selectedDay}</p>
              <p className="text-gray-400 text-sm mt-2">Enjoy your day off!</p>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Schedule Legend</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Lecture</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-100 border border-green-300 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Lab Session</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-100 border border-purple-300 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Practical</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-orange-100 border border-orange-300 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Tutorial</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-pink-100 border border-pink-300 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Project Work</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-500">Total Weekly Hours</div>
          <div className="text-2xl font-bold text-gray-800">24 hrs</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-500">Classes Today</div>
          <div className="text-2xl font-bold text-gray-800">{scheduleData[selectedDay as keyof typeof scheduleData]?.length || 0}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-500">Different Rooms</div>
          <div className="text-2xl font-bold text-gray-800">8</div>
        </div>
      </div>
    </div>
  );
};

export default StudentSchedule;