import { Container, Row, Col, Form, Button } from 'react-bootstrap';

function Contact() {
  return (
    <div id="contact" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Contact Us</h2>
        <Row className="justify-content-center">
          <Col md={8}>
            <Form>
              <Form.Group className="mb-3" controlId="formBasicName">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="Your message" />
              </Form.Group>

              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
          </Col>
        </Row>
        <Row className="justify-content-center mt-4">
          <Col md={8} className="text-center">
            <p>Email: info@aivise.com</p>
            <p>Phone: +1 (123) 456-7890</p>
            <p>Address: 123 AI Street, Innovation City, CA 90210</p>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;
