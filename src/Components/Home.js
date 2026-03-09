import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";


const Home = () => {
  return (
    <div className="home">

      <div className="hero-section">
        <Container>
          <h1>WEST STORE</h1>
          <p>Your Trusted Informatique & Technology Store</p>
          <Link to="/productList">
            <Button variant="light" size="lg">
              Shop Now
            </Button>
          </Link>
        </Container>
      </div>

      <Container className="mt-5">
        <h2 className="text-center mb-4" style={{ color: 'white' }}>Categories</h2>

        <Row>
          <Col md={4}>
            <Card className="category-card">
              <Card.Img
                variant="top"
                src="https://m.media-amazon.com/images/I/61BuT2yTQ6S._AC_SL1500_.jpg"
              />
              <Card.Body>
                <Card.Title>Laptop Gaming</Card.Title>
                <Link to="/productList?category=Laptop Gaming">
                  <Button variant="primary">Explore</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="category-card">
              <Card.Img
                variant="top"
                src="https://spacenet.tn/185008-large_default/pc-gamer-aorus-ryzen-9-32go-ddr5-rtx-4070-1to-ssd-noir.jpg"
              />
              <Card.Body>
                <Card.Title>Desktop Gaming</Card.Title>
                <Link to="/productList?category=Desktop Gaming">
                  <Button variant="primary">Explore</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="category-card">
              <Card.Img
                variant="top"
                src="https://gamershop.tn/img/cms/Accessoire%20Gamer%20Tunisie%20-%20GamerShop.jpg"
              />
              <Card.Body>
                <Card.Title>Accessories</Card.Title>
                <Link to="/productList?category=Accessories">
                  <Button variant="primary">Explore</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

    
      <div className="about-section mt-5">
        <Container>
          <Row>
            <Col md={6}>
              <h2>About West Store</h2>
              <p>
                West Store provides high-quality informatique products including
                laptops, PC components, accessories, and gaming equipment.
                Our mission is to deliver the best technology at affordable prices.
              </p>
            </Col>

            <Col md={6}>
              <img
                src="https://cdn.pixabay.com/photo/2015/05/31/10/55/man-791049_1280.jpg"
                alt="store"
                className="about-img"
              />
            </Col>
          </Row>
        </Container>
      </div>

      <div className="footer">
  <p>© 2026 West Store | All Rights Reserved</p>

  <div className="social-links">
    <a
      href="https://github.com/farouk-gharbi"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
        alt="GitHub"
        className="social-icon"
      />
    </a>

    <a
      href="https://github.com/farouk-gharbi"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
        alt="Instagram"
        className="social-icon"
      />
    </a>
  </div>
</div>
    </div>
  );
};

export default Home;