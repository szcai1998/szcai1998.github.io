import { Container, Row, Col, Form, Button } from 'react-bootstrap';

function AboutContactPage() {
  const sectionStyle = {
    padding: '3rem 1rem',
    borderRadius: '15px',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(33, 150, 243, 0.3)',
    backdropFilter: 'blur(5px)',
    marginBottom: '2rem',
  };

  const formControlStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    border: '1px solid rgba(33, 150, 243, 0.5)',
  };

  return (
    <Container className="my-5">
      <div style={sectionStyle} className="text-center">
                  <h2 className="display-4">About AIvise</h2>
                  <p className="lead">
                    In the era of AI, AIvise provides training to help people understand, use, and integrate AI into their daily work and life.
                    Our ultimate goal is to guide individuals towards a future where humans perform essential work assisted by AI tools.
                  </p>
                  <p className="mt-3">
                    **Founder & CEO: Shizhe Cai, PhD.** With a PhD in medical AI, Shizhe excels in leveraging AI tools,
                    possessing a deep understanding of architecture and problem-solving. AIvise is also supported by a network of expert consultants.
                  </p>      </div>

      <div style={sectionStyle}>
        <h2 className="text-center mb-4">Contact Us</h2>
        <Row className="justify-content-center">
          <Col md={8}>
            <Form>
              <Form.Group className="mb-3" controlId="formBasicName">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" style={formControlStyle} />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" style={formControlStyle} />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="Your message" style={formControlStyle} />
              </Form.Group>

              <Button variant="outline-light" type="submit">
                Submit
              </Button>
            </Form>
            </Col>
          </Row>
      </div>
    </Container>
  );
}

export default AboutContactPage;
