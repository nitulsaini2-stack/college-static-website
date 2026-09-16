// src/components/Header.js
import React from 'react';
import { Navbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { Link, useLocation} from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import './Header.css'; // Import custom CSS for styling

const Header = () => {
  const location = useLocation(); // Get current location (URL)
    
  // Function to determine if a link is active
  const isActive = (path) => location.pathname === path ? 'active' : '';

  const menu = [
    {
      label:"Home",
      link:"/"
    },
    {
      label:"About Us",
      link:"/about"
    },
    {
      label:"Why Us",
      link:"",
      submenu:[
        {
          label:"Facilities",
          link:"/facilities"
        },
        {
          label:"Scholarships",
          link:"/scholarships"
        }
      ]
    },
    {
      label:"Courses",
      link:"",
      submenu:[
        {
          label:"Engineering & Technology",
          link:"/engineering"
        },
        {
          label:"Polytechnic",
          link:"/polytechnic"
        },
        {
          label:"Pharmacy",
          link:"/pharmacy"
        },
        {
          label:"Basic Science",
          link:"/science"
        },
        {
          label:"Management",
          link:"/management"
        },
        {
          label:"Commerce",
          link:"/commerce"
        },
        {
          label:"Computer Application",
          link:"/computer"
        },
        {
          label:"Arts & Humanities",
          link:"/arts"
        }
      ]
    },
    {
      label:"Admission",
      link:"/admission"
    },
    {
      label:"Placement",
      link:"/placement"
    },
    {
      label:"Contact Us",
      link:"/contact"
    },
  ]
  return (
    <>
    <div className="header-strip">
        <Container fluid>
        <div className="d-flex justify-content-between align-items-center">
            {/* Left side: Phone and Email */}
            <div className="contact-info">
            <FaPhoneAlt /> <span className="ml-2">+91 7088013160</span>
            <span className="divider">|</span>
            <FaEnvelope /> <span className="ml-2">&nbsp; iimtkotasre@gmail.com</span>
            </div>
        </div>
        </Container>
    </div>
    <Navbar bg="dark" variant="dark" fixed="top" expand="lg" className="main-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img className="d-block w-100" src="logo.png" alt="IIMT Kota" />
          {/* My College */}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            {
              menu.map((obj) => {
                return obj.submenu && obj.submenu.length ? 
                  <Dropdown className={`nav-item-dropdown`}>
                    <Dropdown.Toggle variant="link" id="dropdown-basic">
                      {obj.label}
                    </Dropdown.Toggle>
                     <Dropdown.Menu className="dropdown-menu">
                      {
                        obj.submenu.map((submenu) => {
                          return <Dropdown.Item as={Link} to={submenu.link} className={isActive(submenu.link)} onClick={(e) => {
                            e.preventDefault();
                            window.location.href = submenu.link;
                          }}>{submenu.label}</Dropdown.Item>
                        })
                      }
                    </Dropdown.Menu> 




                  </Dropdown>
                : 
                <Nav.Link as={Link} to={obj.link} className={isActive(obj.link)}>{obj.label}</Nav.Link>
              })
            }
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  );
};

export default Header;
