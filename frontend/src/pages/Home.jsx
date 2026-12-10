import { Link } from 'react-router-dom';
import Weather from '../components/Weather.jsx';
import { useApp } from '../context/AppContext.jsx';

const features = [
  {
    title: 'Campus Events',
    description: 'Discover student activities, campus programs, and opportunities to connect.',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85',
    link: '/events',
    tag: 'GET INVOLVED'
  },
  {
    title: 'Campus Dining',
    description: 'Explore dining options, coffee stops, and places to eat around campus.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85',
    link: '/dining',
    tag: 'FIND YOUR TABLE'
  },
  {
    title: 'Campus Map',
    description: 'Find important campus destinations and plan where you are going.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85',
    link: '/map',
    tag: 'EXPLORE CAMPUS'
  }
];

export default function Home() {
  const { saved } = useApp();

  return (
    <>
      <section className="hero hero-photo">
        <div className="hero-overlay">
          <span className="eyebrow hero-eyebrow">YOUR CAMPUS. YOUR COMMUNITY.</span>
          <h1>Make the most<br />of <em>campus life.</em></h1>
          <p>
            One place to discover what's happening, find your next destination,
            explore dining, and stay connected to your campus community.
          </p>
          <div className="hero-actions">
            <Link className="primary" to="/events">Explore campus <span>→</span></Link>
            <Link className="hero-link" to="/map">Find your way ↗</Link>
          </div>
        </div>
        <div className="hero-caption">DISCOVER MORE. CONNECT MORE. LIVE MORE.</div>
      </section>

      <section className="welcome-strip">
        <div>
          <span className="eyebrow">THE CAMPUS LIFE EXPERIENCE</span>
          <h2>Everything campus, all in one place.</h2>
          <p>Your everyday campus companion starts here.</p>
        </div>
        <div className="saved-counter">
          <span className="eyebrow">YOUR SAVED EVENTS</span>
          <strong>{saved.length}</strong>
          <span>Saved on this visit</span>
        </div>
      </section>

      <section className="home-weather">
        <Weather />
      </section>

      <section className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE CAMPUS LIFE</span>
          <h2>Find your next experience.</h2>
          <p>From the places you go to the people you meet.</p>
        </div>
        <Link className="text-link" to="/events">Explore all →</Link>
      </section>

      <div className="visual-grid">
        {features.map((item, index) => (
          <Link className={`visual-card visual-card-${index + 1}`} to={item.link} key={item.title}>
            <img src={item.image} alt={item.title} loading="lazy" />
            <div className="visual-card-shade" />
            <div className="visual-card-content">
              <span>{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <b>Explore →</b>
            </div>
          </Link>
        ))}
      </div>

      <section className="closing-banner">
        <div>
          <span className="eyebrow">CAMPUS IS MORE THAN CLASS</span>
          <h2>Find your place.<br /><em>Make it yours.</em></h2>
        </div>
        <Link className="primary" to="/signup">Join Campus Life →</Link>
      </section>
    </>
  );
}
