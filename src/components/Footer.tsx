import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      <Container>
        <p>&copy; {new Date().getFullYear()} AIvise. All rights reserved.</p>
        <p>
          <a href="#privacy" className="text-white mx-2">Privacy Policy</a> | 
          <a href="#terms" className="text-white mx-2">Terms of Service</a>
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
