import React, { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

function EventCalendar() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadEvents() {
      try {
        const response = await fetch(`${API_URL}/events`, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json();
        setEvents(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Unable to load campus events. Please try again later.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadEvents();
    return () => controller.abort();
  }, []);

  return (
    <section>
      <h2>Upcoming Events</h2>

      {loading && <p>Loading events...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && events.length === 0 && (
        <p>No upcoming events yet.</p>
      )}

      <ul>
        {events.map((event) => (
          <li key={event._id}>
            <strong>{event.title}</strong>
            {' - '}
            {event.date}
            {' at '}
            {event.location}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default EventCalendar;
