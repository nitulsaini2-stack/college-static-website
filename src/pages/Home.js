import React from 'react';
import { Container, Row, } from 'react-bootstrap';
import CarouselComponent from '../components/Carousel'; 
import BoxesSection from '../components/BoxesSection';
import CardSection from '../components/CardSection'; 
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import OurStudentsSay from "../components/OurStudentsSay";
import UpcomingEvents from "../components/UpcomingEvents";

const Home = () => {
  return (
    <div className="home-page">
      <Container  fluid className="px-0">
        <Row>
          <CarouselComponent />
        </Row>
        <Row>
          <BoxesSection />
        </Row>
        <Row>
          <CardSection />
        </Row>
        <Row>
          <About />
        </Row>
        <Row>
          <WhyChooseUs />
        </Row>
       {/*         
        <Row>
          <OurStudentsSay />
        </Row> */}
       
        <Row>
          <UpcomingEvents/>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
