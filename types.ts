
export interface Subject {
  id: string;
  name: string;
}

export type AttendanceStatus = 'present' | 'absent';

export interface AttendanceDay {
  [subjectId: string]: AttendanceStatus;
}

export interface AttendanceRecord {
  [date: string]: AttendanceDay; // date is in 'YYYY-MM-DD' format
}
