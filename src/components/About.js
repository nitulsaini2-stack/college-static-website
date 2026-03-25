// AboutUs.js
import React from 'react';
import './About.css'; // Import the CSS file for styling

import { Button } from 'react-bootstrap';

const About = () => {
  return (
    <section className="about-us">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Column: Text Content */}
          <div className="col-md-6">
            <h2 className="about-title">About Us</h2>
            <p className="about-description">
                Indraprastha Institute of Management & Technology is renowned for its academic excellence in sciences, 
                management studies, computer application and many more. We offer a wide spectrum of 
                Programmes at Diploma and Undergraduate level in Engineering, Management, 
                Education and Physical Education. Our main goal at IIMT is to strive relentlessly for 
                providing quality education and training in challenging fields, so as to empower our 
                students to develop real life situations. IIMT at present offers: B Tech (ME, EE, CE, ECE, CSE, IT) 
                Polytechnic (ME, EE, CE), BBA, B.Sc. (CBZ)& PCM, B.Com, BCA, B. Ed, BPES, D. Pharm, B.Pharm, 
                BA (Hindi , English, Geography, HomeScience, Education, Political Science, Economics,Sociology, History & Physical Education) 
                Courses.In a short span of eight Years, the family of IIMT has grown tremendously under the banner of SCKSociety. 
                Currently IIMT has approximately 3500students. This clearly reveals that IIMT has   emerged as the most sought after group 
                of colleges and is growing in popularity at a highpace. IIMT is proud of its expanding family.
            </p>
            <Button variant="primary" href="/about">Learn More</Button>
          </div>

          {/* Right Column: Image */}
          <div className="col-md-6">
            <img
              src="images/iimt.jpg" // Placeholder image URL, replace with actual image
              alt="About Us"
              className="about-image img-fluid"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
