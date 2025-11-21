
import React, { useState } from 'react';
import { getMonthName, getWeekdayNames } from '../utils/dateUtils';
import { AttendanceRecord } from '../types';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface CalendarProps {
  onDateClick: (date: Date) => void;
  attendance: AttendanceRecord;
}

const Calendar: React.FC<CalendarProps> = ({ onDateClick, attendance }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const changeMonth = (offset: number) => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() + offset);
      return newDate;
    });
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const weekdayNames = getWeekdayNames();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-700 transition-colors">
          <ChevronLeftIcon />
        </button>
        <h2 className="text-xl font-semibold text-cyan-300">
          {getMonthName(month)} {year}
        </h2>
        <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-700 transition-colors">
          <ChevronRightIcon />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center font-medium text-gray-400 mb-2">
        {weekdayNames.map(day => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2 flex-1">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {days.map(day => {
          const date = new Date(year, month, day);
          const dateString = date.toISOString().split('T')[0];
          const hasRecord = attendance[dateString] && Object.keys(attendance[dateString]).length > 0;
          const isToday = new Date().toDateString() === date.toDateString();

          return (
            <div
              key={day}
              onClick={() => onDateClick(date)}
              className={`
                relative flex items-center justify-center p-2 rounded-lg cursor-pointer 
                transition-all duration-200 aspect-square text-sm sm:text-base
                ${isToday ? 'bg-cyan-600 text-white font-bold' : 'bg-gray-700 hover:bg-cyan-800'}
              `}
            >
              <span>{day}</span>
              {hasRecord && (
                <div className="absolute bottom-1 right-1 w-2 h-2 bg-green-400 rounded-full"></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
