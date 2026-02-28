import { events } from '@/data/events';
import EventCard from './EventCard';
import RevealWrapper from './RevealWrapper';

export default function EventsSection() {
  return (
    <section id="events" className="events-section">
      <RevealWrapper className="events-inner">
        <p className="section-label">Agenda</p>
        <h2 className="section-title">Evenimente</h2>
        <div className="events-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </RevealWrapper>
    </section>
  );
}
