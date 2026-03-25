// WhyChooseUs.js
import React from 'react';
import './WhyChooseUs.css'; // Import the CSS file for styling

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us py-5" style={{ backgroundImage: 'url("images/bg.jpg")' }}>
      <div className="container">
        <h2 className="section-title text-center mb-4">Why Choose Us?</h2>
        <div className="row">
          {/* Reason 1 */}
          <div className="col-md-4">
            <div className="choose-us-card">
              <h3>Academic Excellence</h3>
              <p>At IIMT, we pride ourselves on offering high-quality education delivered by experienced faculty. 
                Our rigorous programs are designed to provide students with a strong academic foundation and equip them with the 
                skills needed to succeed in their careers.</p>
            </div>
          </div>

          {/* Reason 2 */}
          <div className="col-md-4">
            <div className="choose-us-card">
              <h3>Innovative Learning Approach</h3>
              <p>We embrace a hands-on, interactive learning approach that integrates real-world experiences with classroom theory. 
                Our cutting-edge teaching methods, including project-based learning and industry partnerships, prepare students to excel in 
                their careers.</p>
            </div>
          </div>

          {/* Reason 3 */}
          <div className="col-md-4">
            <div className="choose-us-card">
              <h3>Strong Industry Connections</h3>
              <p>With a strong network of industry partnerships, IIMT offers students valuable opportunities for internships, mentorships, 
                and job placements. Our connections with leading companies ensure that you gain practical experience and increase your employability.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
