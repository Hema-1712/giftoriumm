import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import icon1 from '../assets/images/a.webp';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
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
      {/* Section 1: Header */}
      <div className="text-center py-5 bg-warning mt-5 mb-5" >       <h1>About Our Store</h1>
        <p className="text-dark">
          Preserving History, One Souvenir at a Time
          At Giftorium, we believe history should not be confined behind glass — it should be held, worn, displayed, and shared. Our gift shop was born from a love of storytelling and preservation, offering visitors a chance to take home more than just a souvenir — a memory, a legacy, a connection to the past.
        </p>
      </div>

      {/* Section 2: Mission */}
      <Container className="py-5">
        <h2 className="text-center mb-4">Our Mission</h2>
        <p className="text-center mx-auto" style={{ maxWidth: "700px" }}>
          To make history accessible, meaningful, and collectible.
          Whether you’re an art lover, a history enthusiast, or a curious
          traveler, our goal is to offer unique keepsakes that spark conversation
          and preserve memories.
        </p>
      </Container>

      {/* Section 3: Highlights */}
      <Container className="py-5">
        <Row className="text-center">
          <Col md={3} sm={6} className="mb-4">
            <Card className="p-3 shadow-sm">
              <h5>🖼️ Authentic Replicas</h5>
              <p>Inspired by real museum exhibits.</p>
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <Card className="p-3 shadow-sm">
              <h5>🎨 Local Craftsmanship</h5>
              <p>Handmade with love by local artisans.</p>
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <Card className="p-3 shadow-sm">
              <h5>🌍 Eco-Friendly</h5>
              <p>Sustainable packaging always.</p>
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <Card className="p-3 shadow-sm">
              <h5>🎁 Exclusive Items</h5>
              <p>Only available at our shop.</p>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Section 4: Banner Image */}
      <div
        className="text-center py-5 text-white img-fluid"
        style={{
          backgroundImage: `url(${icon1})`,
         
        }}
      >
        <h2>Founded in 1997 — A Legacy of Culture and Learning</h2>
      </div>

      {/* Section 5: Visit or Shop */}
      <Container className="py-5 text-center">
        <Row>
          <Col md={6}>
            <h4>Visit Us</h4>
            <p>123 majestic street, Chennai • Open 9 AM - 6 PM</p>
          </Col>
          <Col md={6}>
            <h4>Shop Online</h4>
            <Link to="/shop" className='btn btn-dark'>Browse Collections</Link>
          </Col>
        </Row>
      </Container>

      {/* Final CTA */}
      <div className="text-center py-4 bg-warning mt-5 mb-5 text-dark">
        <h5>Own a piece of history — explore our collection today.</h5>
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
  
  export default About;
  