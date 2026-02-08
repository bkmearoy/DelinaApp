import { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar({ events = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const today = new Date();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventDates = new Set(
    events.map((e) => {
      const d = e.date?.toDate ? e.date.toDate() : new Date(e.date);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    })
  );

  function prevMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="calendar-day" />);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${year}-${month}-${day}`;
    const isToday =
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();
    const hasEvent = eventDates.has(dateKey);

    cells.push(
      <div
        key={day}
        className={`calendar-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}`}
      >
        {day}
        {hasEvent && <div className="event-dot" />}
      </div>
    );
  }

  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  return (
    <div className="card-church p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <button className="btn btn-sm btn-outline-secondary" onClick={prevMonth}>
          <FiChevronLeft />
        </button>
        <h5 className="mb-0">
          {monthName} {year}
        </h5>
        <button className="btn btn-sm btn-outline-secondary" onClick={nextMonth}>
          <FiChevronRight />
        </button>
      </div>
      <div className="calendar-grid mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center fw-bold small py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="calendar-grid">{cells}</div>
    </div>
  );
}
