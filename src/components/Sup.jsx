import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Accordion } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  return (
        <>
          {/* Navbar */}
  
  
     <nav
    className="navbar navbar-expand-lg px-4 shadow-sm"
    style={{ backgroundColor: 'ivory' }}
    data-aos="fade-right"
  >
    <div className="container-fluid">
      {/* Brand Logo + Text */}
      <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
        <img
          src={icon}
          alt="logo"
          className="img-fluid me-2"
          loading="eager"
          style={{ width: "45px", height: "45px", borderRadius: "8px" }}
        />
          GIFTORIUM
      </Link>
  
      {/* Toggler */}
      <button
        className="navbar-toggler bg-white mx-2"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
  
      {/* Menu Items */}
      <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
        <ul className="navbar-nav align-items-lg-center">
          <li className="nav-item mx-2">
            <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/shop" className="nav-link text-black d-flex align-items-center">Our Products</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/gift" className="nav-link text-black d-flex align-items-center">Gift</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/track" className="nav-link text-black d-flex align-items-center">Track By Order</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/sup" className="nav-link text-black d-flex align-items-center">Help & Support</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
          </li>
  
          {/* Search Bar */}
          <li className="nav-item mx-2 mb-3">
            <form className="d-flex" role="search">
              <input
                className="form-control"
                type="search"
                placeholder="Search..."
                aria-label="Search"
              />
             
            </form>
          </li>
  
          {/* Cart Icon */}
          <li className="nav-item mx-2 mb-3">
            <Link
              to="/cart"
              className="btn btn-warning fw-bold d-flex align-items-center"
              style={{ fontSize: "1.2rem" }}
            >
              🛒
            </Link>
          </li>
  
          {/* Login Button */}
          <li className="nav-item mx-2">
            <Link
              to="/login"
              className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
            >
              Login
            </Link>
          </li>
        </ul>
      </div>
    </div>
  </nav>


    <div>
      {/* Header */}
      <div className="text-center bg-warning py-5 mt-5 mb-5" >
        <h1>Help & Support</h1>
        <p className="text-dark">How can we assist you today?</p>
      </div>

      {/* Quick Support Options */}
      <Container className="py-5">
        <Row className="text-center">
          <Col md={3} sm={6} className="mb-4">
            <Card className="p-3 shadow-sm">
              <h5>📦 Track My Order</h5>
                          <Link to="/track" className='btn btn-dark'>GIFTORIUM</Link>
              
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <Card className="p-3 shadow-sm">
              <h5>🔁 Return / Exchange</h5>
            <Link to="/shop" className='btn btn-dark'>Learn More</Link>
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <Card className="p-3 shadow-sm">
              <h5>🚚 Shipping Info</h5>
            <Link to="/shop" className='btn btn-dark'>Browse Collections</Link>
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <Card className="p-3 shadow-sm">
              <h5>📞 Contact Support</h5>
            <Link to="/contact" className='btn btn-dark'>Contact Us</Link>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* FAQ Section */}
      <Container className="pb-5">
        <h3 className="text-center mb-4">Frequently Asked Questions</h3>
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>When will my order be delivered?</Accordion.Header>
            <Accordion.Body>
              Orders usually arrive within 5–7 working days, depending on your location.
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1">
            <Accordion.Header>Can I return or exchange an item?</Accordion.Header>
            <Accordion.Body>
              Yes! Returns are accepted within 14 days of delivery if the item is unused and in original condition.
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="2">
            <Accordion.Header>Do you offer international shipping?</Accordion.Header>
            <Accordion.Body>
              Yes, we ship to most countries. Charges will be calculated at checkout.
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="3">
            <Accordion.Header>Are the replicas authentic?</Accordion.Header>
            <Accordion.Body>
              All replicas are museum-approved and inspired by real historical artifacts.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Container>

      {/* Contact Section */}
      <div className="bg-warning text-black text-center py-4 mt-5 mb-5">
        <h4>Need More Help?</h4>
        <p>Email: support@giftorium.com | Call: +91 9442482810</p>
        <p>Support Hours: Mon – Fri, 10 AM – 6 PM</p>
      </div>
    </div>
 


  {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               GIFTORIUM
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Blog</a></li>
                            <li><a href="#" >Support</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#" >Quality Check</a></li>
              <li><a href="#" >Careers</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>Giftorium &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Sup;
  