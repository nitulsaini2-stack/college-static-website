import React from 'react';
import { Container, Row, Col ,Button} from 'react-bootstrap';
import './Facilities.css';

const facilitiesData = [
  {
    title: "Engineering & Technology",
    link:"/engineering",
    imgSrc: "images/e1.jpg",
    description: `IIMT commits itself to being a part of this transforming environment with a 
      holistic and future vision where in the talents of students are nurtured and 
      developed to produce ace professionals suitably equipped, confident, competent, 
      and capable of serving national and global cooperation. IIMT welcomes students 
      for professional studies and exciting careers in Bachelor of Technology in the 
      fields of Computer Science Engineering, Electrical Engineering, Information 
      Technology...`
  },
  {
    title: "Polytechnic",
    link:"/polytechnic",
    imgSrc: "images/e2.jpg",
    description: `Polytechnic Diploma Engineering courses are short in 
    term that focus on training a person in a particular field. The course is
      designed in such away that the person gets basic theoretical and 
      practical knowledge about the course, apart from the extensive practical 
      training needed in the industry. After this diploma, one can enroll in a 
      three years B Tech course.`
  },
  {
    title: "Pharmacy",
    link:"/pharmacy",
    imgSrc: "images/e3.jpg",
    description: `Pharmacy is one of the most popular job oriented courses among 
      the science students after class12th. In this course the students study about the 
      drugs and medicines, dispensing, dosage form, pharmaceutical engineering etc. 
      The Bachelor of Pharmacy is a four-year (Eight Semester) degree Programme and popularly
        known as B Pharm. Similarly Diploma of Pharmacy is a two-year diploma course popularly 
        known as D Pharm. This degree or diploma is a prerequisite for registration to practice
        as a pharmacist. `
  },
  {
    title: "Basic Science",
     link:"/science",
    imgSrc: "images/e4.jpg",
    description: `Technology is the name we use to describe all the fun things we 
    design using our knowledge to make lives better and it is the ultimate outcome of the 
    application of the sciences. Without the application of sciences there would be no 
    artificial light or heat other than by burning resources such as wood directly, 
    no long-distance communications without getting or lighting signaling fires and no 
    medicines at all except by sheer fluke. Basic Sciences help us to explain, how 
    preexisting things function or why things happen? ...`
  },
  {
    title: "Management",
    link:"/management",
    imgSrc: "images/e5.jpg",
    description: ` The course work for the IIMT students of Management & Commerce area has
      been specifically designed to develop the analytical & entrepreneurial skills needed to
      deal with complex interdisciplinary phenomenon. In addition to required discipline, 
      special focus has been given to Guest lectures, Seminars, Workshops etc so as to fulfill
      today's requirements. The main aim of these programs is to provide the best possible 
      inputs to the students relevant to business, industry & trade... `
  },
  {
    title: "Commerce",
    link:"/commerce",
    imgSrc: "images/e6.jpg",
    description: ` With the growing complexity of all commercial activities and 
    entry of multinationals, the need for systematic and efficient management
      practices has created a huge demand for component managers in all areas of 
      business like the organized sector of industry. The traditionally unorganized 
      sectors of agriculture and household industries are also realizing the need for 
      professional management. This has opened up limitless opportunities in diverse 
      spheres for the students of Commerce. `
  },
  {
    title: "Computer Application",
    imgSrc: "images/e7.jpg",
    link:"/computer",
    description: `Information Technology has been the greatest agent of 
      transportation of technology and advancement of global economy. 
      It will definitely be having a bigger role to play in the coming years.
      It is changing every aspect of human life, be it communication, trade,
      manufacturing, services, culture, entertainment, education, research,
      defense or global security. IT covers a wide spectrum of issues.`
  },
  {
    title: "Arts & Humanities",
    imgSrc: "images/e8.jpg",
    link:"/arts",
    description: `The aim of the programs is to boost the candidate's knowledge and 
      skill level specially related with Hindi, Political Science, Geography, Sociology, 
      Home Science, Economics, English and so on, so that they can comprehend the scenario 
      rapidly changing world and tackle the obstacles with full potential to become a 
      successful person of the society.`
  },
];

const Facilities = () => {
  return (
    <div className="home-page">
      <Container className="facilities-container">
        <h2 style={{marginBottom:"20px"}}>Courses Available</h2>
        {facilitiesData.map((facility, index) => (
          <Row key={index} className="facility-row">
            <Col md={6} className="facility-image">
              <img src={facility.imgSrc} alt={facility.title} />
            </Col>
            <Col md={6} className="facility-info">
              <h3 className="facility-title">{facility.title}</h3>
              <p className="facility-description">{facility.description}</p>
              <Button variant="primary" href={`${facility.link}`} title ={facility.title} style={{width:"150px"}}>Learn More</Button>
            </Col>
          </Row>
        ))}
      </Container>
    </div>
  );
};

export default Facilities;
