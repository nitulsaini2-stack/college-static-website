import React from 'react';
import { Container, Row, Col, Carousel, Card } from "react-bootstrap";
import { FaBookOpen, FaBullhorn, FaGlobeAmericas } from "react-icons/fa";
import "./About.css"

const About = () => {
  return (
    <div className="home-page pages">
      <Container  fluid className="px-0 about-us-section">
        {/* About Us Title */}
      <Row className="about-us-title">
        <Col>
          <p>Indraprastha Institute of Management & Technology is renowned for its academic excellence in sciences, 
                management studies, computer application and many more. We offer a wide spectrum of 
                Programmes at Diploma and Undergraduate level in Engineering, Management, 
                Education and Physical Education. Our main goal at IIMT is to strive relentlessly for 
                providing quality education and training in challenging fields, so as to empower our 
                students to develop real life situations. IIMT at present offers: B Tech (ME, EE, CE, ECE, CSE, IT) 
                Polytechnic (ME, EE, CE), BBA, B.Sc. (CBZ)& PCM, B.Com, BCA, B. Ed, BPES, D. Pharm, B.Pharm, 
                BA (Hindi , English, Geography, HomeScience, Education, Political Science, Economics,Sociology, History & Physical Education) 
                Courses.In a short span of eight Years, the family of IIMT has grown tremendously under the banner of SCKSociety. 
                Currently IIMT has approximately 3500students. This clearly reveals that IIMT has   emerged as the most sought after group 
                of colleges and is growing in popularity at a highpace. IIMT is proud of its expanding family.</p>
        </Col>
      </Row>

      {/* Top Row: Courses, Mission, Vision */}
      <Row className="top-row">
        <Col>
          <div md={4} className="course-column section">
            <h3><FaBookOpen /> Our Courses</h3>
            <p>We offer a diverse range of courses to suit every learning style and career path. 
            To be a student centric institute imbibing experiential, innovative and lifelong learning skills, addressing societal problems. 
            To promote and undertake all-inclusive research and development. To inculcate entrepreneurial attitude and values amongst Learners.
            </p>
          </div>
        </Col>
        <Col>
          <div md={4} className="mission-column section">
            <h3><FaBullhorn /> Our Mission</h3>
            <p>Our mission is to provide high-quality education and training that empowers students to become 
              leaders in their fields and make a positive impact on society.
              To provide value enriched high quality education at an affordable fees and enhance the intrinsic abilities of our students 
              by grooming their personalities so that may fulfill the demands of today’s dynamic world.</p>
          </div>
        </Col>
        <Col>
          <div md={4} className="vision-column section">
            <h3><FaGlobeAmericas /> Our Vision</h3>
            <p>We envision becoming a global leader in higher education, shaping the future by fostering innovation, research, 
              and excellence in all fields of study. To provide a distinctive combination of academic excellence and professional relevance to 
              enable the students to match international standards.</p>
          </div>
        </Col>
      </Row>

      {/* What People Say Carousel */}
      <Row>
        <Col>
          <div className="testimonial-carousel-section">
          <h3>What People Say</h3>
          <Carousel interval={40000} pause="hover" indicators={true}>
            {/* First Slide */}
            <Carousel.Item>
              <Row className="testimonial">
                <Col>
                  <div md={6} className="testimonial-photo">
                    <img src="images/pic2.png" alt="Person 1" className="rounded-circle" />
                    <h4 className="testimonial-name">Dr. S.N. Subba Rao</h4>
                    <p className="testimonial-post">-Former Director National Youth Project</p>
                    <p className="testimonial-statement">
                      The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.
                    </p>
                  </div>
                </Col>
                <Col>
                  <div md={6} className="testimonial-photo">
                    <img src="images/pic1.jpg" alt="Person 2" className="rounded-circle" />
                    <h4 className="testimonial-name">Shri Amit Shah</h4>
                    <p className="testimonial-post">-Home Minister of India</p>
                    <p className="testimonial-statement">
                    Only Career Oriented Education Can Give You Material Happiness, Not Spiritual Peace. 
                    If You Want To Attain Spiritual Peace And Join The Journey That Is Going On For The Welfare Of The Country.
                    </p>
                  </div>
                </Col>
              </Row>
            </Carousel.Item>

            {/* Second Slide */}
            <Carousel.Item>
              <Row className="testimonial">
                <Col>
                  <div md={6} className="testimonial-photo">
                    <img src="images/pic3.png" alt="Person 3" className="rounded-circle" />
                    <h4 className="testimonial-name">Dr. Yogendra Narayan</h4>
                    <p className="testimonial-post">-Former Sec Gen, Rajya Sabha</p>
                    <p className="testimonial-statement">
                      The purpose of education is to teach us how to think, not what to think.
                      <br/><br/>
                    </p>
                  </div>
                </Col>
                <Col>
                  <div md={6} className="testimonial-photo">
                    <img src="images/pic2.png" alt="Person 1" className="rounded-circle" />
                    <h4 className="testimonial-name">Dr. S.N. Subba Rao</h4>
                    <p className="testimonial-post">-Former Director National Youth Project</p>
                    <p className="testimonial-statement">
                      The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.
                    </p>
                  </div>
                </Col>
              </Row>
            </Carousel.Item>
          </Carousel>
          </div>
        </Col>
      </Row>

      {/* Chairman and Director Messages */}
      <Row className="messages-section">
        <Col>
          <div md={6} className="chairman-message">
            <h3>Chairman’s Message</h3>
            <img src="images/Chairmans.jpg" alt="Chairman" className="message-photo" />
            <div className="text-justify">
              <p><b>Dear Students,</b></p>
              <p>Being the patron of IIMT, it gives me immense pleasure to offer a warm welcome and extend an invitation to you to join the ever-expanding family of IIMT. As an educationist, I am aware of the ground realities and challenges ahead of us and the complexities of modern professional education in the fast-changing scenario of the world</p>
              <p>Therefore, we provide result-oriented knowledge that should expand the horizons of students. Consequently, our endeavour is to enable our students to face any eventuality in their lives confidently. For this purpose, apart from the state-of-the-art facilities, we provide an environment conducive to high-quality research work and development programs, with an emphasis on the overall development of the personality of each student</p>
              <p>We are committed to keeping our students well educated about the latest trends in the education sector and corporate world. A number of experts, specialists, professionals, and academicians of high repute from renowned institutions and the corporate world are invited to interact with students so as to strengthen their conceptual foundations, sharpen their intellect, widen their knowledge, and improve their communication skills</p>
              <p>My message would be incomplete without complimenting my faculty, staff, and students, who are working relentlessly in cohesion towards the vision of global quality standards. We, at IIMT, work and live as a family, and we hope that your stay with us will be more comfortable, fruitful, and memorable.</p>
              <p>I welcome you to the IIMT family.</p>
              <div class="ttr-divider bg-gray"><i class="icon-dot c-square"></i></div>
              <div class="widget_tag_cloud">
                <h5>Dr. SC Kulshreshtha</h5>
                <h6>Founder Chairman</h6>
              </div>
            </div>
          </div>
        </Col>
        <Col>
          <div md={6} className="director-message">
            <h3>Director’s Message</h3>
            <img src="images/director.jpg" alt="Director" className="message-photo" />
            <div className="text-justify">
              <p><b>Dear Students,</b></p>
              <p>I am enthralled to welcome you at Indraprastha Institute of Management and Technology. IIMT traces its roots to the legacy that has been reforming and rejuvenating to meet the needs of existing students. I shower my affectionate Greetings to the new entrants to this prestigious Institute.  </p>
              <p>I am confident enough that we will unleash a world of opportunities before the students. We nurture blooming careers by way of high-class education. IIMT stands like a beacon providing boundless access to information. </p>
              <p>It is our desire to impart education beyond the syllabus to equip the stakeholders with the latest in their respective fields of specialization. The quality of education that the institute will provide  holistic growth by imparting value-based professional education for the budding intellectuals. We want our students to achieve their target with their full potential.</p>
              <p>Our task is to make it possible by giving them the platform for learning. It is my commitment not only to this reputed institute, but also to our community to reach the goal established for the best of our students. We look forward to welcoming you to a part of our vibrant learning community.</p>
              <p>Let noble thoughts come to us from every side.</p>
              <div class="ttr-divider bg-gray"><i class="icon-dot c-square"></i></div>
              <div class="widget_tag_cloud">
                <h5>Dr. Anju Walia</h5>
                <h6>MA, MEd, NET, PhD</h6>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
    </div>
  );
};

export default About;