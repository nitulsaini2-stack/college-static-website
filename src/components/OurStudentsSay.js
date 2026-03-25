// OurStudentsSay.js
import React from 'react';
import { Carousel } from 'react-bootstrap'; // Import Bootstrap Carousel
import './OurStudentsSay.css'; // Import the CSS file for styling

const OurStudentsSay = () => {
  return (
    <section className="our-students-say py-5">
      <div className="container">
        <h2 className="section-title text-center mb-4">Our Students Say</h2>
        <div className="carousel-container">
          <Carousel interval={3000} pause="hover" controls={false} indicators={true}> {/* Set auto scroll */}
            {/* Testimonial 1 */}
            <Carousel.Item>
              <div className="carousel-testimonial">
                <div className="testimonial-content">
                  <img
                    src="https://via.placeholder.com/150" // Replace with real image URL
                    alt="Emily Johnson"
                    className="student-photo"
                  />
                  <div className="testimonial-text">
                    <p className="student-feedback">
                      "This school has transformed my life! The teachers are supportive, and the curriculum is engaging. I have gained so much knowledge."
                    </p>
                    <h5 className="student-name">Emily Johnson</h5>
                    <p className="student-course">Computer Science, Year 2</p>
                  </div>
                </div>
              </div>
            </Carousel.Item>

            {/* Testimonial 2 */}
            <Carousel.Item>
              <div className="carousel-testimonial">
                <div className="testimonial-content">
                  <img
                    src="https://via.placeholder.com/150" // Replace with real image URL
                    alt="Alex Turner"
                    className="student-photo"
                  />
                  <div className="testimonial-text">
                    <p className="student-feedback">
                      "The community at this institution is incredible. The faculty members go above and beyond to help you succeed. I feel prepared for the future."
                    </p>
                    <h5 className="student-name">Alex Turner</h5>
                    <p className="student-course">Mechanical Engineering, Year 3</p>
                  </div>
                </div>
              </div>
            </Carousel.Item>

            {/* Testimonial 3 */}
            <Carousel.Item>
              <div className="carousel-testimonial">
                <div className="testimonial-content">
                  <img
                    src="https://via.placeholder.com/150" // Replace with real image URL
                    alt="Sophia Lee"
                    className="student-photo"
                  />
                  <div className="testimonial-text">
                    <p className="student-feedback">
                      "An amazing experience! The hands-on projects and real-world applications taught me more than I could have imagined."
                    </p>
                    <h5 className="student-name">Sophia Lee</h5>
                    <p className="student-course">Business Administration, Year 1</p>
                  </div>
                </div>
              </div>
            </Carousel.Item>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default OurStudentsSay;
