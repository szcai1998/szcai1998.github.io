import { Container, Row, Col, Card, Button } from 'react-bootstrap';

function Products() {
  const products = [
    {
      id: 1,
      name: 'AI Vision Pro',
      description: 'Advanced image recognition and analysis for various industries.',
      image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Product+1',
    },
    {
      id: 2,
      name: 'Smart Data Engine',
      description: 'Intelligent data processing and insights for informed decision-making.',
      image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Product+2',
    },
    {
      id: 3,
      name: 'Automated Workflow AI',
      description: 'Streamline your business operations with intelligent automation.',
      image: 'https://via.placeholder.com/150/008000/FFFFFF?text=Product+3',
    },
  ];

  return (
    <Container id="products" className="my-5">
      <h2 className="text-center mb-4">Our Products</h2>
      <Row>
        {products.map((product) => (
          <Col md={4} className="mb-4" key={product.id}>
            <Card>
              <Card.Img variant="top" src={product.image} />
              <Card.Body>
                <Card.Title>{product.name}</Card.Title>
                <Card.Text>{product.description}</Card.Text>
                <Button variant="primary">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Products;
