// Import React library
import React from "react";

// Import Bootstrap CSS file (so all bootstrap styles work)
import 'bootstrap/dist/css/bootstrap.min.css';

// Import needed React-Bootstrap components
import { Navbar, Container, Card } from "react-bootstrap";

// The main App component
function App() {
  return (
    <>
      {/* React Fragment: lets us return multiple elements without extra <div> */}
      <div className="App">
        
        {/* Navbar section */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading text */}
        <h1 className="text-center mt-4">Welcome to My App</h1>

        {/* Cards section (3 cards in a row) */}
        <div className="d-flex justify-content-around mt-4">
          
          {/* Card 1 */}
          <Card style={{ width: "18rem" }}>
            {/* Image at the top of card */}
            <Card.Img variant="top" src="/King.jpg" alt="Card One" />
            <Card.Body>
              <Card.Title>Card One</Card.Title>
              <Card.Text>This is the first card with an image.</Card.Text>
            </Card.Body>
          </Card>

          {/* Card 2 */}
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src="/queen.jpg" alt="Card Two" />
            <Card.Body>
              <Card.Title>Card Two</Card.Title>
              <Card.Text>This is the second card with an image.</Card.Text>
            </Card.Body>
          </Card>

          {/* Card 3 */}
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src="King and queen.jpg" alt="Card Three" />
            <Card.Body>
              <Card.Title>Card Three</Card.Title>
              <Card.Text>This is the third card with an image.</Card.Text>
            </Card.Body>
          </Card>

        </div>
      </div>
    </>
  );
}

// Export App so it can be used in index.js
export default App;
