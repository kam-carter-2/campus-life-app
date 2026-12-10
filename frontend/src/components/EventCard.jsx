import { useApp } from '../context/AppContext.jsx';

const eventImages = [
  'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=85'
];

export default function EventCard({ event }) {
  const { saved, toggleSaved } = useApp();
  const id = event.id || event._id;
  const image = event.image || event.imageUrl || eventImages[
    Math.abs(String(event.title || 'event').split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % eventImages.length
  ];

  return (
    <article className="event-card">
      <div className="event-image">
        <img src={image} alt="" loading="lazy" />
        <span className="event-category">{event.category || 'CAMPUS EVENT'}</span>
      </div>
      <div className="event-card-body">
        <div className="card-top">
          <span className="eyebrow">CAMPUS LIFE</span>
          <button className="save" onClick={() => toggleSaved(id)} aria-label={saved.includes(id) ? 'Remove saved event' : 'Save event'}>
            {saved.includes(id) ? '★ Saved' : '☆ Save'}
          </button>
        </div>
        <h3>{event.title}</h3>
        <p>{event.date || 'Date to be announced'}{event.venue || event.location ? ` · ${event.venue || event.location}` : ''}</p>
        {event.url && <a className="text-link" href={event.url} target="_blank" rel="noreferrer">Event details ↗</a>}
      </div>
    </article>
  );
}
