import { Event } from '@/data/events';

export default function EventCard({ event }: { event: Event }) {
  return (
    <div className="event-card">
      <div className="event-date">{event.date}</div>
      <div className="event-month">{event.month}</div>
      <h3 className="event-name">{event.name}</h3>
      <p className="event-desc">{event.desc}</p>
    </div>
  );
}
