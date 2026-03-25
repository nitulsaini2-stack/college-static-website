import React,{useState,useEffect} from 'react';
import { Tab, Row, Col, Nav, Form, Button } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import "./Admission.css"

const Admission = () => {
  const location = useLocation();
  const [key, setKey] = useState('admission-process');

  useEffect(() => {
    console.log({location})
    const query = new URLSearchParams(location.search);
    const param = query.get('t');
    setKey(param && param === "registration" ? "online-registration" : 'admission-process')
  }, [location]);

  return (
    <div className="home-page pages">
      <div className="admission-container">
      <h2 className="page-title">Admission Process</h2>
      <Tab.Container id="admission-tabs" activeKey={key} onSelect={(k) => setKey(k)}>
        <Row>
          <Col sm={3}>
            <Nav variant="pills" className="flex-column menu-tab ">
              <Nav.Item>
                <Nav.Link eventKey="admission-process">Admission Process</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="online-registration">Online Registration</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="admission-helpline">Admission Helpline</Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>

          <Col sm={9}>
            <Tab.Content>
              <Tab.Pane eventKey="admission-process">
                <Row>
                  <Col>
                    <div md={8} className="admission-content">
                        <img src="images/adprocess.jpg" alt="Admission" className="admission-img" />
                        <ul className="admission-points">
                            <li>Firstly the student comes for enquiry at IIMT's help desk.</li>
                            <li>Counselor before recommending any student should check eligibility of the student as required for admission purpose.</li>
                            <li>Student goes to the Online Registration Cell for AKTU/BTE/MSU university courses if not already registered. After fulfilling the Online registration form help desk should send the students to Admission Controller for recommendation and permission of issue of prospectus.</li>
                            <li>After recommendation admission controller should instruct the student to contact college office for issue of Prospectus.</li>
                            <li>College Office will issue prospectus, I card slip, rules and regulation and undertaking form to the student.</li>
                            <li>When student come after declaring University merit for admission, the Front desk manager will guide the candidate for the verification desk in the verification room.</li>
                            <li>The verification authority will check all the necessary documents in Original and other information as required in admission form.</li>
                            <li>After recommendation for admission, verifying authority will guide the candidate to admission coordinator for the permission of admission.</li>
                            <li>The admission coordinator will recommend and send the candidate to the principal/Director for final signature.</li>
                            <li>After permission of principal/Director the candidate shall submit the fees along with admission form and related documents on fees counter.</li>
                        </ul>
                    </div>
                  </Col>
                  <Col>
                    <div md={4} className="contact-box">
                      <h4>Contact Information</h4>
                      <p><strong>Address:</strong> Indraprastha institute of Management &amp; Technology, Saharanpur 
                        <br />Muzaffarnagar Highway Umahi Kota, Saharanpur , 247551 , Uttar Pradesh ,India
                      </p>
                      <p><strong>Phone:</strong> 0800-123456 </p>
                      <p><strong>Email:</strong> iimtkotasre@gmail.com</p>
                      <div className="social-icons">
                        <FaFacebook />
                        <FaTwitter />
                        <FaLinkedin />
                        <FaInstagram />
                      </div>
                    </div>
                  </Col>
                </Row>
              </Tab.Pane>

              <Tab.Pane eventKey="online-registration">
                <Form className="registration-form">
                  <Form.Group controlId="formName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter your name" />
                  </Form.Group>

                  <Form.Group controlId="formFatherName">
                    <Form.Label>Father's Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter father's name" />
                  </Form.Group>

                  <Form.Group controlId="formEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Enter your email" />
                  </Form.Group>

                  <Form.Group controlId="formMobile">
                    <Form.Label>Mobile</Form.Label>
                    <Form.Control type="text" placeholder="Enter mobile number" />
                  </Form.Group>

                  <Form.Group controlId="formCourse">
                    <Form.Label>Course</Form.Label>
                    <Form.Control as="select">
                      <option>Course 1</option>
                      <option>Course 2</option>
                      <option>Course 3</option>
                    </Form.Control>
                  </Form.Group>

                  <Form.Group controlId="formAddress">
                    <Form.Label>Address</Form.Label>
                    <Form.Control as="textarea" rows={3} placeholder="Enter your address" />
                  </Form.Group>

                  <Button type="submit" className="btn-submit">
                    Submit
                  </Button>
                </Form>
              </Tab.Pane>

              <Tab.Pane eventKey="admission-helpline">
                <Row><Col style={{fontSize: "18px",marginBottom: "35px"}}>
                    For any queries related to admissions, our dedicated team is here to assist you throughout the process. 
                    Whether it's about the application procedure, eligibility criteria, or required documents, 
                    feel free to reach out to our admission helpline. 
                    Our staff is committed to providing timely guidance and ensuring a smooth admission experience. 
                    Contact us today and take the first step towards a promising academic journey at our institution.</Col></Row>
                <Row>
                  <Col>
                    <div md={6} className="helpline-contact">
                        <h5>Mr. Ashutosh Gupta</h5>
                        <p>Mobile: 7088013160</p>
                    </div>
                  </Col>
                  <Col>
                    <div md={6} className="helpline-contact">
                        <h5>Ms. Azra</h5>
                        <p>Mobile: 9917175556</p>
                    </div>
                  </Col>
                </Row>
                <Row><Col>For more enquiry reach to us admissioniimtsre@gmail.com</Col></Row>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </div>
    </div>
  );
};

export default Admission;