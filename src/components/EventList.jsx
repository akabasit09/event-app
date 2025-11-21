import EventCard from "./EventCard";
import "../styles/layout.css";

export default function EventList({ events }) {
  return (
    <div className="event-grid">
      {events.length === 0 ? (
        <p>No events yet.</p>
      ) : (
        events.map((e, i) => <EventCard key={i} event={e} />)
      )}
    </div>
  );
}
