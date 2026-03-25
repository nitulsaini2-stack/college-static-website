// UpcomingEvents.js
import React from 'react';
import { Carousel } from 'react-bootstrap'; // Import Bootstrap Carousel
import './UpcomingEvents.css'; // Import the CSS file for styling

const UpcomingEvents = () => {
  return (
    <section className="upcoming-events py-5" style={{ backgroundImage: 'url("images/bg2.jpg")' }}>
      <div className="container">
        <h2 className="section-title text-center mb-4">Upcoming Events</h2>
        <div className="carousel-container">
          <Carousel interval={4000} pause="hover" controls={false} indicators={true}>
            {/* Event 1 */}
            <Carousel.Item>
              <div className="carousel-event">
                <div className="event-content">
                  <img
                    src="images/ev1.jpg"
                    alt="Workshop on Management Skills"
                    className="event-photo"
                  />
                  <div className="event-description">
                    <h5 className="event-title">Workshop on Management Skills</h5>
                    <p className="event-date">January 2, 2025</p>
                    <p className="event-short-description">
                    Managers have the skill to look at the concept from a different perspective, they look at the case and think how to deal 
                    with a case, they analyze the case, then think and finally solve the problem.
                    </p>
                  </div>
                </div>
              </div>
            </Carousel.Item>

            {/* Event 2 */}
            <Carousel.Item>
              <div className="carousel-event">
                <div className="event-content">
                  <img
                    src="images/ev2.jpg"
                    alt="Mission Shakti"
                    className="event-photo"
                  />
                  <div className="event-description">
                    <h5 className="event-title">Mission Shakti</h5>
                    <p className="event-date">January 10, 2025</p>
                    <p className="event-short-description">
                    IIMT Organized One Day Workshop on Mission Shakti with District Administration
                    </p>
                  </div>
                </div>
              </div>
            </Carousel.Item>

            {/* Event 3 */}
            <Carousel.Item>
              <div className="carousel-event">
                <div className="event-content">
                  <img
                    src="images/ev3.jpg"
                    alt="Celebrating Hindi Diwas"
                    className="event-photo"
                  />
                  <div className="event-description">
                    <h5 className="event-title">Celebrating Hindi Diwas</h5>
                    <p className="event-date">September 14, 2025</p>
                    <p className="event-short-description">
                    Hindi Day was celebrated with great pomp and show in colleges everywhere. Programs and seminars were organized 
                    in colleges on the occasion of Hindi Day.
                    </p>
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

export default UpcomingEvents;
