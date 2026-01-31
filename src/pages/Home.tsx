import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function HomePage() {
  const heroStyle = {
    padding: '5rem 1rem',
    borderRadius: '15px',
    backgroundColor: 'rgba(0, 0, 0, 0.3)', // Semi-transparent dark background
    border: '1px solid rgba(33, 150, 243, 0.3)', // Subtle blue border
    backdropFilter: 'blur(5px)', // Frosted glass effect
  };

  return (
    <div className="text-center" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={heroStyle}>
        <h1 className="display-3">AIvise: Engineer the Future</h1>
        <p className="lead">
          Guiding you to understand, use, and integrate AI into your daily work and life.
          We empower humans to do essential work, assisted by AI tools, fostering a future in Centaur.
        </p>
        <Link to="/products">
          <Button variant="outline-light" size="lg">
            Explore Our Products
          </Button>
        </Link>
      </Container>
    </div>
  );
}

export default HomePage;
