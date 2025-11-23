
'use client';

import { useState } from 'react';
import Calendar from 'react-calendar';
import '../styles/Calendar.css';

interface BookingCalendarProps {
  onDateSelect: (date: Date) => void;
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({ onDateSelect }) => {
  const [date, setDate] = useState<Date | null>(new Date());

  const handleDateChange = (value: any, event: any) => {
    if (value instanceof Date) {
      setDate(value);
      onDateSelect(value);
    }
  };

  return (
    <div className="mt-12 w-full max-w-4xl">
      <h2 className="text-3xl font-bold text-cyan-400">Select a Date</h2>
      <div className="mt-6">
        <Calendar
          onChange={handleDateChange}
          value={date}
          className="bg-gray-900 text-white"
        />
      </div>
    </div>
  );
};

export default BookingCalendar;
