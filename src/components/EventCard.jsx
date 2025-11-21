import "../styles/card.css";

export default function EventCard({ event }) {
  return (
    <div className="event-card">
      {event.image && <img src={event.image} alt={event.title} />}
      <div className="event-content">
        <div className="event-title">{event.title}</div>
        <div className="event-description">{event.description}</div>

        <div className="event-footer">
          <span className="event-price">${event.price}</span>
          <button className="buy-btn">Buy Ticket</button>
        </div>
      </div>
    </div>
  );
}
