import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Home from '../pages/Home';
import About from '../pages/About';
import Admission from "../pages/Admission";
import Facilities from "../pages/Facilities"
import Scholarships from "../pages/Scholarships"
import Placement from "../pages/Placement"
import Contact from "../pages/Contact"
import Courses from "../pages/Courses"
import AllCourses from "../pages/AllCourses"

const courses = [
  "engineering",
  "polytechnic",
  "pharmacy",
  "science",
  "management",
  "commerce",
  "computer",
  "arts"
]
const AppRouter = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/placement" element={<Placement />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        {
          courses.map((link) => {
            return <Route path={`/${link}`} element={<AllCourses path={link}/>} />
          })
        }
      </Routes>
      <Footer />
    </Router>
  );
};

export default AppRouter;