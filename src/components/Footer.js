// src/components/Footer.js
import React,{useState} from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

const Footer = () => {

  const [email, setEmail] = useState("");

  const handleSubscription = (e) => {
    e.preventDefault();
    // Handle the newsletter subscription (for now just log the email)
    alert(`Subscribed with email: ${email}`);
    setEmail(""); // Clear the email input
  };

  return (
    <footer className="bg-dark text-white py-4">
      <Container>
        <Row>
        <footer className="footer bg-dark text-white py-5">
          <div className="container">
            <div className="row">
              {/* Useful Links */}
              <div className="col-md-2">
                <h5>Useful Links</h5>
                <ul className="list-unstyled">
                  <li><a href="/" className="text-white">Home</a></li>
                  <li><a href="/about" className="text-white">About Us</a></li>
                  <li><a href="/courses" className="text-white">Courses</a></li>
                  <li><a href="/contact" className="text-white">Contact Us</a></li>
                </ul>
              </div>

              {/* Contact Information */}
              <div className="col-md-6">
                <h5>Contact Us</h5>
                <ul className="list-unstyled">
                  <li><b>Phone:</b> 7088013160</li><br/>
                  <li><b>Email:</b> iimtkotasre@gmail.com</li><br/>
                  <li><b>Address:</b> Indraprastha institute of Management & Technology, Saharanpur
                  Muzaffarnagar Highway Umahi Kota, Saharanpur , 247551 , Uttar Pradesh ,India</li>
                </ul>
              </div>

              {/* Newsletter Subscription */}
              <div className="col-md-4">
                <h5>Subscribe to Our Newsletter</h5>
                <form onSubmit={handleSubscription} className="d-flex">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary ml-2">Subscribe</button>
                </form>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="row mt-4">
              <div className="col-12 text-center">
                <p>&copy; {new Date().getFullYear()} Your Company. All Rights Reserved.</p>
              </div>
            </div>
          </div>
        </footer>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
