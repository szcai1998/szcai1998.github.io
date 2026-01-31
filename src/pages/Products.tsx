import { Container, Row, Col, Card, Button } from 'react-bootstrap';

function ProductsPage() {
  const products = [
    {
      id: 1,
      name: 'AI Workshop for Researchers',
      description: 'Boost efficiency by integrating AI into your research workflow.',
      image: 'https://via.placeholder.com/300x150/0d1117/2196f3?text=AI+Research+Workshop',
    },
    {
      id: 2,
      name: 'AI-Human Collaboration',
      description: 'Leverage AI for optimal tasks and develop human-unique skills.',
      image: 'https://via.placeholder.com/300x150/0d1117/2196f3?text=AI-Human+Collab',
    },
    {
      id: 3,
      name: 'New Education Paradigm',
      description: 'Leverage AI\'s knowledge to learn and develop yourself effectively.',
      image: 'https://via.placeholder.com/300x150/0d1117/2196f3?text=AI+Education',
    },
  ];

  const cardStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(33, 150, 243, 0.3)',
    backdropFilter: 'blur(5px)',
    color: 'white',
    height: '100%',
  };

  return (
    <Container className="my-5">
      <h2 className="text-center mb-5 display-4">Our Products</h2>
      <Row>
        {products.map((product) => (
          <Col md={4} className="mb-4" key={product.id}>
            <Card style={cardStyle}>
              <Card.Img variant="top" src={product.image} />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{product.name}</Card.Title>
                <Card.Text>{product.description}</Card.Text>
                <Button variant="outline-light" className="mt-auto">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductsPage;
