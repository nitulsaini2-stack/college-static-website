import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';


const Scholarships = () => {
  return (
    <div className="home-page">
      <Container className="scholarships-container">
        <h2 style={{marginBottom:"20px"}}>&nbsp;</h2>
        
        <Row className="scholarships-row">
          <Col md={12} className="scholarships-info">
            <h3 className="scholarships-title">Scholarships</h3>
            <p className="scholarships-description">Various scholarships and free ships are offered to 
              meritorious and financially challenged students at the time of admission. 
              Special fee concessions are available for girls. Medals and cash prizes are 
              awarded to students and faculty for academic excellence.
            </p>
            <h3 class="post-title">Education Loan</h3>
            <h6>Education Loan Facility for Students</h6>
						<p class="text-justify">The scheme aims at providing financial assistance to 
              deserving/meritorious students for pursing professional and technical education 
              is IIMT especially in Indraprastha Institute of Management &amp; Technology, Saharanpur.
            </p>
            <h6>Who is Eligible to apply</h6>
              <ul>
                  <li>Should be an Indian National.</li>
                  <li>Should have secured admission to a higher education course in SRGC.</li>
                  <li>Should have admission through entrance test/merit based selection process</li>
                  <li>After 10+2 or equivalent.</li>
              </ul>
              or
              <p>If admission is purely based on marks, he should have scored in qualifying examination a minimum of 60%.</p>
              <h6>Check List</h6>
              <ul>
                  <li>5- Passport size colored photographs</li>
                  <li>Address proof</li>
                  <li>Age proof</li>
                  <li>Proof of having cleared last qualifying examination</li>
                  <li>Letter of admission</li>
                  <li>Fee structure</li>
                  <li>Details of assets &amp; liabilities parents/guarantors</li>
                  <li>Copy of PAN of borrower students and their parents</li>
              </ul>
              <h6>Remarks</h6>
              <p>No security required up to a loan of Rs. 4 Lakh.</p>
              <p></p>
              <h6> For Further Enquiry Contact Us</h6>
              <p>Mr. V.S.Kushwaha<br />
                9012300089<br />
                acdepiimt@gmail.com
              </p>
          </Col>
        </Row>

      </Container>
    </div>
  );
};

export default Scholarships;
