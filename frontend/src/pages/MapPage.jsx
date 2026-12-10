const locations = [
  ['Student Center', 'Student services, gathering spaces, and campus activities.', '🏛'],
  ['Library', 'Study spaces, academic resources, and quiet work areas.', '📚'],
  ['Dining', 'Campus food, dining halls, and coffee options.', '☕'],
  ['Parking', 'Find parking areas and plan your campus arrival.', '🅿']
];

export default function MapPage() {
  return (
    <>
      <section className="page-hero page-hero-photo map-hero">
        <div>
          <span className="eyebrow hero-eyebrow">KNOW YOUR CAMPUS</span>
          <h1>Find your <em>way.</em></h1>
          <p>Explore campus destinations and get directions to the places that matter.</p>
          <a className="primary" href="https://www.google.com/maps/search/University+of+Mississippi+Oxford+MS" target="_blank" rel="noreferrer">Open campus directions ↗</a>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <span className="eyebrow">CAMPUS DESTINATIONS</span>
          <h2>Places to know.</h2>
          <p>Start exploring some of the most useful campus destinations.</p>
        </div>
      </section>

      <div className="location-grid">
        {locations.map(([name, description, icon]) => (
          <a
            className="location-card"
            key={name}
            href={`https://www.google.com/maps/search/${encodeURIComponent(name + ' University of Mississippi Oxford MS')}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="location-icon">{icon}</span>
            <div>
              <h3>{name}</h3>
              <p>{description}</p>
              <b>Get directions ↗</b>
            </div>
          </a>
        ))}
      </div>

      <p className="note">For exact building locations and current campus access information, use the official university map.</p>
      <a className="text-link" href="https://map.olemiss.edu/" target="_blank" rel="noreferrer">Visit the official Ole Miss campus map ↗</a>
    </>
  );
}
