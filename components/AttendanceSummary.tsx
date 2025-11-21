
import React from 'react';
import { Subject, AttendanceRecord } from '../types';
import { WarningIcon } from './icons/WarningIcon';

interface AttendanceSummaryProps {
  subjects: Subject[];
  attendance: AttendanceRecord;
}

const AttendanceSummary: React.FC<AttendanceSummaryProps> = ({ subjects, attendance }) => {
  const calculateAttendance = (subjectId: string): number => {
    let presentCount = 0;
    let totalCount = 0;
    
    Object.values(attendance).forEach(day => {
      if (day[subjectId]) {
        totalCount++;
        if (day[subjectId] === 'present') {
          presentCount++;
        }
      }
    });

    if (totalCount === 0) return 100;
    return (presentCount / totalCount) * 100;
  };

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-bold text-cyan-400 mb-4 pb-2 border-b border-gray-700">Attendance Summary</h2>
      <div className="flex-1 overflow-y-auto pr-2">
        <ul className="space-y-3">
          {subjects.map(subject => {
            const percentage = calculateAttendance(subject.id);
            const isBelowThreshold = percentage < 75;
            const percentageColor = isBelowThreshold ? 'text-red-400' : 'text-green-400';
            const bgColor = isBelowThreshold ? 'bg-red-500/20' : 'bg-green-500/20';
            
            return (
              <li key={subject.id} className="bg-gray-700 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium truncate pr-2">{subject.name}</span>
                  <div className="flex items-center space-x-2">
                    {isBelowThreshold && <WarningIcon />}
                    <span className={`font-bold text-lg ${percentageColor}`}>
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2.5">
                  <div
                    className={`h-2.5 rounded-full transition-all duration-500 ${isBelowThreshold ? 'bg-red-500' : 'bg-green-500'}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default AttendanceSummary;
