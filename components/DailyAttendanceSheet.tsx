
import React from 'react';
import { Subject, AttendanceStatus, AttendanceDay } from '../types';
import { CloseIcon } from './icons/CloseIcon';

interface DailyAttendanceSheetProps {
  date: Date;
  subjects: Subject[];
  attendanceForDay: AttendanceDay;
  onUpdateAttendance: (date: Date, subjectId: string, status: AttendanceStatus) => void;
  onClose: () => void;
}

const DailyAttendanceSheet: React.FC<DailyAttendanceSheetProps> = ({
  date,
  subjects,
  attendanceForDay,
  onUpdateAttendance,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl shadow-xl w-full max-w-md transform transition-all duration-300 ease-out">
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-cyan-400">Daily Attendance</h3>
            <p className="text-gray-400">{date.toDateString()}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700 transition-colors">
            <CloseIcon />
          </button>
        </div>
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <ul className="space-y-4">
            {subjects.map(subject => (
              <li key={subject.id} className="flex justify-between items-center bg-gray-700 p-4 rounded-lg">
                <span className="font-medium truncate pr-4">{subject.name}</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => onUpdateAttendance(date, subject.id, 'present')}
                    className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                      attendanceForDay[subject.id] === 'present'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-600 hover:bg-green-600 text-gray-300'
                    }`}
                  >
                    P
                  </button>
                  <button
                    onClick={() => onUpdateAttendance(date, subject.id, 'absent')}
                    className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                      attendanceForDay[subject.id] === 'absent'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-600 hover:bg-red-600 text-gray-300'
                    }`}
                  >
                    A
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-6 bg-gray-800/50 rounded-b-2xl flex justify-end">
            <button
            onClick={onClose}
            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50"
            >
            Done
            </button>
        </div>
      </div>
    </div>
  );
};

export default DailyAttendanceSheet;
