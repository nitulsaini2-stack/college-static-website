// src/components/Carousel.js
import React from 'react';
import { Carousel } from 'react-bootstrap';
import './Carousel.css';

const CarouselComponent = () => {
  return (
    <div className="Carousel-container">
      <Carousel interval={4000} pause="hover" indicators={true}>
        <Carousel.Item>
          <img className="d-block w-100" src="images/slide1.jpeg" alt="First slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="images/slide2.jpeg" alt="Second slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="images/slide3.jpeg" alt="Third slide" />
        </Carousel.Item>
      </Carousel>
    </div>
  );
};

export default CarouselComponent;
