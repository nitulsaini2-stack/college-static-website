import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import "./Contact.css"
const Contact = () => {
  return (
    <div className="home-page">
<Container className="contact-container">
      <Row>
        <Col md={6} className="contact-map">
          <img src="images/map.png" alt='Not upload'/>
        </Col>
        <Col md={6} className="contact-details">
          <h4>Contact Information</h4>
            <p><strong>Address:</strong> Indraprastha institute of Management &amp; Technology, Saharanpur 
            <br />Muzaffarnagar Highway Umahi Kota, Saharanpur , 247551 , Uttar Pradesh ,India
            </p>
            <p><strong>Phone:</strong> 0800-123456 </p>
            <p><strong>Email:</strong> iimtkotasre@gmail.com</p>
          
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook size={30} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram size={30} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube size={30} />
            </a>
          </div>
        </Col>
      </Row>
    </Container>
    </div>
    
  );
};

export default Contact;
