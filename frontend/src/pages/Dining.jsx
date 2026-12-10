import { Link } from 'react-router-dom';

const places = [
  {
    name: 'Campus Dining',
    detail: 'Discover campus dining halls and everyday meal options.',
    tag: 'ON CAMPUS',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'Coffee & Study',
    detail: 'Find a comfortable place for coffee, conversation, and studying.',
    tag: 'TAKE A BREAK',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'Local Restaurants',
    detail: 'Explore restaurants and food options around Oxford, Mississippi.',
    tag: 'AROUND OXFORD',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85'
  },
  {
    name: 'Food & Friends',
    detail: 'Make time for good food and the campus community.',
    tag: 'CAMPUS LIFE',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=85'
  }
];

export default function Dining() {
  return (
    <>
      <section className="page-hero page-hero-photo dining-hero">
        <div>
          <span className="eyebrow hero-eyebrow">GOOD FOOD. GOOD COMPANY.</span>
          <h1>Find your <em>next bite.</em></h1>
          <p>From campus dining to local favorites, explore places to eat and take a break.</p>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE YOUR OPTIONS</span>
          <h2>Something for every day.</h2>
          <p>Explore dining categories and find your next stop.</p>
        </div>
      </section>

      <div className="dining-grid">
        {places.map(place => (
          <article className="dining-card" key={place.name}>
            <div className="dining-image">
              <img src={place.image} alt={place.name} loading="lazy" />
            </div>
            <div className="dining-content">
              <span className="eyebrow">{place.tag}</span>
              <h3>{place.name}</h3>
              <p>{place.detail}</p>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/restaurants+near+Oxford+MS"
                target="_blank"
                rel="noreferrer"
              >Explore locations ↗</a>
            </div>
          </article>
        ))}
      </div>

      <section className="info-banner">
        <div>
          <span className="eyebrow">EXPLORE OXFORD</span>
          <h2>Hungry for something nearby?</h2>
          <p>Discover local dining options around Oxford.</p>
        </div>
        <a className="primary" href="https://www.google.com/maps/search/restaurants+near+Oxford+MS" target="_blank" rel="noreferrer">Find restaurants ↗</a>
      </section>
    </>
  );
}
