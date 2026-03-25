import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Facilities.css';

const facilitiesData = [
  {
    title: "Wi-Fi",
    imgSrc: "images/f1.jpg",
    description: `We are first Institute in the region having a Fully Wi-Fi Campus. Round the clock internet facilities, 
    connectivity through optical fiber with 20 mbps and RF link facilitated students more opportunities to know the world 
    and enhance their wisdom at a greater speed.`
  },
  {
    title: "Sports",
    imgSrc: "images/f2.jpg",
    description: `Sports activities strengthen mental fitness just as much as they strengthen physical fitness and agility. 
    Hence, we encourage our students to develop and exhibit their sports talent; not just to excel in sports but also to evolve as 
    fit and energetic professionals. Keeping in view the above objectives of the overall development of students, various sports and 
    physical development activities are promoted amongst students. To enable students to enjoy sports, the campus is equipped with lush 
    green playgrounds for hockey, football, handball, cricket along with separate courts of badminton, basketball, tennis, volleyball, 
    kho-kho, kabaddi, athletics (track and field), hall fortable tennis, indoor games, gymnastics and yoga.`
  },
  {
    title: "Transport",
    imgSrc: "images/f3.jpg",
    description: `College buses are available on all the routes in and around the city at highly subsidized rates.`
  },
  {
    title: "Cafeteria",
    imgSrc: "images/f4.jpg",
    description: `There are beautiful and spacious cafeterias are operative within the campuses, where students get pleasant environment 
    for social interaction and collaborative learning, in free tomes. The cafeteria serves hygienically cooked meals, snacks and beverages 
    at highly subsidized rates.`
  }
];

const Facilities = () => {
  return (
    <div className="home-page">
      <Container className="facilities-container">
        <h2 style={{marginBottom:"20px"}}>Facilities</h2>
        {facilitiesData.map((facility, index) => (
          <Row key={index} className="facility-row">
            <Col md={6} className="facility-image">
              <img src={facility.imgSrc} alt={facility.title} />
            </Col>
            <Col md={6} className="facility-info">
              <h3 className="facility-title">{facility.title}</h3>
              <p className="facility-description">{facility.description}</p>
            </Col>
          </Row>
        ))}
      </Container>
    </div>
  );
};

export default Facilities;
