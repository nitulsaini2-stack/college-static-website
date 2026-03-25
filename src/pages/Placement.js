import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';


const Placement = () => {
  return (
    <div className="home-page">
      <Container className="scholarships-container">
        <h2 style={{marginBottom:"20px"}}>&nbsp;</h2>
        
        <Row className="scholarships-row">
          <Col md={12} className="scholarships-info">
            <h3 className="scholarships-title">Placement Cell</h3>
            <h6>Placement Cell:</h6>
            <p className="scholarships-description"> IIMT has very active placement cell, which is operating under the 
              supervision of placement officer. It provides the best career options to the 
              students through an active interaction with extensive resources. Placement cell 
              works closely with the corporate world to provide employment opportunities to IIMT
                students. The institute also provides additional skills enhancement support to
                its student. Besides maintaining active contacts with the industry IIMT has 
                close links with placement agencies to ensure good placement. The aim of career 
                services is to help students explore wide variety of options available and 
                provide help to plan and effectively implement the next career move. IIMT takes
                  the full responsibility to arrange placements for all the successful candidates.
            </p>
            <p>The Placement Cell at our college plays a vital role in ensuring that students are well-prepared for the job market. 
              It provides career counseling, organizes mock interviews, and facilitates industry connections through placement drives. 
              The cell collaborates with top companies to offer students opportunities to secure internships and full-time positions. 
              By focusing on skill development and personality 
              enhancement, the Placement Cell helps students achieve their career goals and succeed in their professional journeys.</p>
              <br /><br />
            <h6>	Industrial Visits:</h6>
            <p>Industrial visits play a crucial role in bridging the gap between theoretical knowledge and real-world applications. 
              They offer students a firsthand experience of industry operations, technologies, and innovations.
               These visits help students gain practical insights, understand the functioning of various sectors, and enhance their 
               problem-solving abilities. At our college, we organize regular industrial visits to renowned companies, ensuring that 
               students are well-prepared to enter the professional world with a broader perspective and practical skills.</p>
						<p class="text-justify"> The students of IIMT frequently get an 
              opportunity to visit various industries as the part of the industrial visit component of
              the programs offered. These are excellent opportunities for students to gain exposure to
                real life work environment and culture. IIMT maintains a close interaction with 
                industry professionals that helps the students to have a glimpse of corporate working
                environment.
            </p>
          </Col>
        </Row>

      </Container>
    </div>
  );
};

export default Placement;
