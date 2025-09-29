import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image1 from '../assets/images/m1.webp';
import image2 from '../assets/images/m2.webp';
import image3 from '../assets/images/m3.webp';
import image4 from '../assets/images/m4.webp';
import image5 from '../assets/images/m5.webp';
import image6 from '../assets/images/m6.webp';
import image7 from '../assets/images/a.webp';
import image8 from '../assets/images/g1.webp';
import image9 from '../assets/images/p1.webp';
import image10 from '../assets/images/p2.webp';
import image11 from '../assets/images/p3.webp';

import { Container, Row, Col, Button, Carousel, Card } from "react-bootstrap";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/p4.webp';
import img2 from '../assets/images/p5.webp';
import img3 from '../assets/images/p6.webp';
import img4 from '../assets/images/p7.webp';
import img5 from '../assets/images/p8.webp';
import img6 from '../assets/images/p9.webp';
import image12 from '../assets/images/g.webp';

function Home() {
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
 {/* Carousel */}
      <div id="manualCarousel" className="carousel slide mt-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={image1} className="d-block w-100" alt="Slide 1" />
          </div>
          <div className="carousel-item">
            <img src={image2} className="d-block w-100" alt="Slide 2" />
          </div>
          <div className="carousel-item">
            <img src={image3} className="d-block w-100" alt="Slide 3" />
          </div>
          <div className="carousel-item">
            <img src={image4} className="d-block w-100" alt="Slide 4" />
          </div>
           <div className="carousel-item">
            <img src={image5} className="d-block w-100" alt="Slide 4" />
          </div> <div className="carousel-item">
            <img src={image6} className="d-block w-100" alt="Slide 4" />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
                    <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="4"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="5"></button>

        </div>
      </div>

      {/* Hero Banner */}
      <div className="text-center text-white mt-5 mb-5" style={{
        backgroundImage: `url(${image7})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "120px 0"
      }}>
        <h1 className="fw-bold">Welcome to Giftorium</h1>
        <p className="mt-3">Where history meets craftsmanship</p>
                    <Link to="/shop" className='btn btn-dark'>Browse Collections</Link>
        
      </div>

      {/* Everyday Gifting Section */}
      <Container className="py-5">
        <Row className="align-items-center">
          <Col md={6}>
            <img
              src={image8}
              alt="Gifting"
              style={{ width: "100%", borderRadius: "5px" }}
            />
          </Col>
          <Col md={6}>
            <h2 className="fw-bold">Everyday Gifting Made Stylish</h2>
            <p className="text-muted">
              Thoughtful tokens of appreciation – turned into artful expressions.<br/>
                                  <Link to="/gift" className='btn btn-dark'>GIFTORIUM</Link>

            </p>
          </Col>
        </Row>
      </Container>

      {/* Shop by Category */}
      <Container className="py-5">
        <h2 className="text-center mb-4">Shop by Category</h2>
        <Row>
          {[
            { title: "Home Linen", img: img1 },
            { title: "Stationery Shops", img: img2 },
            { title: "Tableware", img:img3 },
            { title: "Decor", img: img4 },
                        { title: "Fashion Accessories", img: img5 },
            { title: "Handbags", img: img6 }

          ].map((cat, index) => (
            <Col md={3} sm={6} key={index} className="mb-4">
              <Card className="shadow-sm">
                <Card.Img variant="top" src={cat.img}  className='img-fluid rounded shadow' style={{borderRadius:'50%'}}/>
                <Card.Body className="text-center">
                  <Card.Title>{cat.title}</Card.Title>
                  <Button variant="outline-dark" size="sm">Shop Now</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Bestsellers Carousel */}
      <Container className="py-5">
        <h2 className="text-center mb-4">Bestsellers</h2>
        <Carousel>
          {[
            image9, image10, image11
          ].map((img, index) => (
            <Carousel.Item key={index}>
              <img className="d-block w-100" src={img} alt="Product" />
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
<div className="container mt-5 mb-5">
  <img src={image12} className='img-fluid' alt="gift" style={{borderRadius:'16px'}}/>
</div>
      {/* Heritage / About */}
      <div className="bg-warning py-5 text-center">
        <h2>Preserving History Through Art</h2>
        <p className="w-75 mx-auto">
          Each piece in our collection is inspired by real artifacts and handcrafted by skilled artisans.
          
        </p>
                            <Link to="/about" className='btn btn-dark'>Learn More</Link>

      </div>

      {/* Newsletter */}
      <div className="text-center py-5">
        <h3>Stay Updated with New Arrivals</h3>
        <input type="email" placeholder="Enter your email" className="form-control w-50 mx-auto mt-3" />
        <Button variant="dark" className="mt-3">Subscribe</Button>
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
  
  export default Home;
  