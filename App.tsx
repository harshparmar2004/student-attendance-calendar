
import React, { useState, useCallback } from 'react';
import { Subject, AttendanceRecord, AttendanceStatus } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import Calendar from './components/Calendar';
import DailyAttendanceSheet from './components/DailyAttendanceSheet';
import AttendanceSummary from './components/AttendanceSummary';
import Settings from './components/Settings';
import { SettingsIcon } from './components/icons/SettingsIcon';

const App: React.FC = () => {
  const [subjects, setSubjects] = useLocalStorage<Subject[]>('subjects', [
    { id: '1', name: 'Engineering Mathematics' },
    { id: '2', name: 'Data Structures' },
    { id: '3', name: 'Digital Circuits' },
    { id: '4', name: 'Signals & Systems' },
    { id: '5', name: 'Physics' },
  ]);
  const [attendance, setAttendance] = useLocalStorage<AttendanceRecord>('attendance', {});
  
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  const handleCloseModal = () => {
    setSelectedDate(null);
  };
  
  const handleUpdateAttendance = useCallback((date: Date, subjectId: string, status: AttendanceStatus) => {
    const dateString = date.toISOString().split('T')[0];
    setAttendance(prev => {
      const newAttendance = { ...prev };
      if (!newAttendance[dateString]) {
        newAttendance[dateString] = {};
      }
      newAttendance[dateString][subjectId] = status;
      return newAttendance;
    });
  }, [setAttendance]);

  const handleSaveSettings = (newSubjects: Subject[]) => {
    setSubjects(newSubjects);
    setIsSettingsOpen(false);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-gray-700">
          <h1 className="text-2xl sm:text-3xl font-bold text-cyan-400">
            Attendance Tracker
          </h1>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 transition-colors"
            aria-label="Open settings"
          >
            <SettingsIcon />
          </button>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-gray-800 p-6 rounded-2xl shadow-lg">
            <Calendar onDateClick={handleDateClick} attendance={attendance} />
          </div>
          <div className="lg:col-span-1 bg-gray-800 p-6 rounded-2xl shadow-lg">
            <AttendanceSummary subjects={subjects} attendance={attendance} />
          </div>
        </main>
      </div>

      {selectedDate && (
        <DailyAttendanceSheet
          date={selectedDate}
          subjects={subjects}
          attendanceForDay={attendance[selectedDate.toISOString().split('T')[0]] || {}}
          onUpdateAttendance={handleUpdateAttendance}
          onClose={handleCloseModal}
        />
      )}

      {isSettingsOpen && (
        <Settings
          subjects={subjects}
          onSave={handleSaveSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
