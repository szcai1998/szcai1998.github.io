import { Container, Button } from 'react-bootstrap';

function Hero() {
  return (
    <div className="bg-light p-5 text-center">
      <Container>
        <h1 className="display-4">Welcome to AIvise</h1>
        <p className="lead">
          Your partner in cutting-edge AI solutions. We transform challenges into opportunities.
        </p>
        <Button variant="primary" size="lg" href="#products">
          Explore Our Products
        </Button>
      </Container>
    </div>
  );
}

export default Hero;
