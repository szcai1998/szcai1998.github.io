import { Container } from 'react-bootstrap';

function About() {
  return (
    <div id="about" className="bg-light py-5">
      <Container className="text-center">
        <h2>About AIvise</h2>
        <p className="lead">
          AIvise is dedicated to pioneering innovative AI solutions that empower businesses to thrive in the digital age.
          Our team of experts is passionate about leveraging artificial intelligence to solve complex challenges and create
          unprecedented value for our clients.
        </p>
        <p>
          Founded on the principles of innovation, integrity, and excellence, AIvise is committed to delivering
          cutting-edge technology and unparalleled service. We believe in the transformative power of AI and
          strive to make it accessible and beneficial for organizations of all sizes.
        </p>
      </Container>
    </div>
  );
}

export default About;
