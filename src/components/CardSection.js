// src/components/PopularCoursesSection.js
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './CardSection.css';

const courses = [
  {
    title: "Engineering",
    description: "Description of Course 1",
    link: "/engineering",
    image: "images/engineering.jpg",
  },
  {
    title: "Polytechnic",
    description: "Description of Course 2",
    link: "/polytechnic",
    image: "images/poly.jpg",
  },
  {
    title: "Computer Application",
    description: "Description of Course 3",
    link: "/computer",
    image: "images/computer1.jpg",
  },
  {
    title: "Arts & Humanities",
    description: "Description of Course 4",
    link: "/art",
    image: "images/edu1.jpg", // Replace with real image
  },
];

const CardSection = () => {
  return (
    <section className="popular-courses-section" style={{ backgroundImage: 'url("courses.jpeg")' }}>
      <div className="overlay">
        <Container>
          <Row className="title-description-row">
            <Col>
              {/* Section Title with Different Colors */}
              <h2 className="section-title">
                <span className="title-part" style={{ color: "#fff" }}>Our</span>&nbsp;&nbsp;
                <span className="title-part" style={{ color: "rgb(247 255 0)" }}>Courses</span>
              </h2>

              {/* Section Description */}
              <p className="section-description">
              At IIMT, we offer a wide range of courses across various disciplines, designed to provide students with the knowledge and 
              skills needed for success. With expert faculty, hands-on learning opportunities, and flexible study options, 
              our programs are tailored to help you achieve your academic and career goals. Start your journey with us today!
              </p>

              {/* View All Button */}
              <div className="text-center">
                <Button variant="primary" href="/courses">View All Courses</Button>
              </div>
            </Col>
          </Row>
          <Row>
            {/* Course Boxes */}
            {courses.map((course, index) => (
              <Col md={3} sm={6} key={index} className="course-box-container">
                <Card className="course-box">
                  <Card.Img variant="top" src={course.image} alt={course.title} />
                  <Card.Body className="text-center">
                    <Card.Title>{course.title}</Card.Title>
                    {/*<Card.Text>{course.description}</Card.Text>*/}
                    <a href={course.link} className="btn btn-primary">View Course</a>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </section>
  );
};

export default CardSection;
