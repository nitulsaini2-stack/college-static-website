// src/components/BoxesSection.js
import React from 'react';
import './BoxesSection.css';
import { FaUser, FaComments, FaLink, FaMobileAlt } from 'react-icons/fa'; // Importing icons from React Icons


const BoxesSection = () => {
  return (
    <section className="bg-silver-light">
      <div className="container pt-0 pb-0">
        <div className="section-content">
          <div className="row equal-height-inner home-boxes">
            <div className="col-sm-12 col-md-3 box-container wow fadeInLeft animation-delay1">
              <div className="box bg-theme-colored">
                <div className="text-center pt-30 pb-30">
                  <FaUser className="text-white font-100" /> {/* User icon */}
                  <h4 className="text-uppercase mt-20">
                    <a href="/courses" className="text-white">Courses</a>
                  </h4>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-3 box-container wow fadeInLeft animation-delay2">
              <div className="box bg-theme-colored-darker2">
                <div className="text-center pt-30 pb-30">
                  <FaComments className="text-white font-100" />
                  <h4 className="text-uppercase mt-20">
                    <a href="/admission?t=registration" className="text-white">Online Registration</a>
                  </h4>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-3 box-container wow fadeInLeft animation-delay3">
              <div className="box bg-theme-colored-darker3">
                <div className="text-center pt-30 pb-30">
                  <FaLink className="text-white font-100" />
                  <h4 className="text-uppercase mt-20">
                    <a href="/admission" className="text-white">Admission Process</a>
                  </h4>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-3 box-container wow fadeInLeft animation-delay4">
              <div className="box bg-theme-colored-darker4">
                <div className="text-center pt-30 pb-30">
                <FaMobileAlt className="text-white font-100" /> 
                  <h4 className="text-uppercase mt-20">
                    <a href="/contact" className="text-white">Cell: 9412007104</a>
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BoxesSection;
