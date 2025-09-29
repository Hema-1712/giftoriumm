import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/f1.webp';
import img2 from '../assets/images/f2.webp';
import img3 from '../assets/images/f3.webp';
import img4 from '../assets/images/f4.jpg';
import img5 from '../assets/images/f5.webp';
import img6 from '../assets/images/f6.jpg';
import img7 from '../assets/images/f7.webp';
import img8 from '../assets/images/f8.webp';
import img9 from '../assets/images/f9.webp';
import img10 from '../assets/images/f10.webp';
import img11 from '../assets/images/f11.webp';
import img12 from '../assets/images/f12.avif';
import img13 from '../assets/images/f13.webp';
import img14 from '../assets/images/f14.webp';
import img15 from '../assets/images/f15.webp';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Inquiry submitted:", formData);
    alert("Thank you for your inquiry! We’ll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      inquiryType: "",
      message: "",
    });
  };

   const reviews = [
    {
      id: 1,
      name: "Emily R.",
      rating: 5,
      review: "Absolutely loved the Giftorium experience! The staff were so helpful in finding the perfect gift.",
    },
    {
      id: 2,
      name: "James W.",
      rating: 4,
      review: "Great selection of gifts. Ordering was smooth and delivery was on time.",
    },
    {
      id: 3,
      name: "Sophia L.",
      rating: 5,
      review: "Wonderful! The custom gift wrapping made it extra special. Highly recommend.",
    },
  ];
const offers = [
    {
      id: 1,
      title: "Holiday Special 🎄",
      description: "Get 20% off all gift bundles this holiday season!",
      code: "HOLIDAY20",
      expiry: "Valid until Dec 31, 2025",
    },
    {
      id: 2,
      title: "Free Shipping 🚚",
      description: "Enjoy free shipping on orders over $50.",
      code: "FREESHIP",
      expiry: "Limited time offer",
    },
    {
      id: 3,
      title: "Buy 2 Get 1 Free 🎁",
      description: "Mix & match selected items — perfect for sharing!",
      code: "B2G1FREE",
      expiry: "Valid until Nov 30, 2025",
    },
  ];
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
<Container>
<Row>
  {[
    { title: "Aeroplane art ", price: "₹999", img: img1},
    { title: "Designed Pillow Cover", price: "₹499", img: img2 },
    { title: "Polyster Bags", price: "₹299", img: img3 },
        { title: "Tableware Cloth", price: "₹299", img: img4 },
    { title: "Barmasa Hexagonal Vase", price: "₹399", img: img5 },
    { title: "Barmasa Light Shade", price: "₹599", img: img6 },
    { title: "Barmasa Metal Bookmark", price: "₹299", img: img7 },
    { title: "Barmasa Metal Planner", price: "₹499", img: img8 },
    { title: "Brown Banana Bunch", price: "₹299", img: img9 },
    { title: "Cat Pillow", price: "₹199", img: img10 },
    { title: "Courraged Nandhi", price: "₹2999", img: img11},
    { title: "Fire Metal Scultpure", price: "₹1299", img: img12},
    { title: "Hindu Mobile Shrine", price: "₹2199", img: img13 },
    { title: "Hookah Base Metal Scultpure", price: "₹299", img: img14 },
    { title: "Jamini Roy Metal Bookmarks", price: "₹799", img: img15 },

  ].map((item, index) => (
    <Col md={4} key={index} className="mb-4">
      <Card className="shadow-sm" style={{ cursor: "pointer" }} onClick={() => window.location.href = `/product/${index + 1}`}>
        <img src={item.img} alt="gift" className='card-img-top' style={{borderRadius:'12px'}} />
        <Card.Body className="text-center">
          <Card.Title>{item.title}</Card.Title>
          <p className="text-muted">{item.price}</p>
          <Button variant="outline-dark" size="sm">View</Button>
        </Card.Body>
      </Card>
    </Col>
  ))}
</Row>
</Container>

  

    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg  p-4 w-100" style={{ maxWidth: "600px" }}>
        <h2 className="text-center mb-4">Giftorium Inquiry Form</h2>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          {/* Phone */}
          <div className="mb-3">
            <label className="form-label">Phone (optional)</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your phone"
            />
          </div>

          {/* Inquiry Type */}
          <div className="mb-3">
            <label className="form-label">Type of Inquiry</label>
            <select
              name="inquiryType"
              required
              value={formData.inquiryType}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">-- Select an option --</option>
              <option value="gift">Gift Recommendation</option>
              <option value="custom">Custom Gift Request</option>
              <option value="bulk">Bulk / Corporate Order</option>
              <option value="event">Event / Holiday Package</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Message */}
          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea
              name="message"
              rows="4"
              required
              value={formData.message}
              onChange={handleChange}
              className="form-control"
              placeholder="Write your message here..."
            />
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary w-100">
            Submit Inquiry
          </button>
        </form>
      </div>
    </div>

  

    <div className="container py-5">
      <h2 className="text-center mb-4">🎉 Special Offers & Promotions</h2>
      <div className="row">
        {offers.map((offer) => (
          <div key={offer.id} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100 text-center">
              <div className="card-body">
                <h5 className="card-title">{offer.title}</h5>
                <p className="card-text">{offer.description}</p>
                <span className="badge bg-success mb-2">
                  Use Code: {offer.code}
                </span>
                <p className="text-dark">{offer.expiry}</p>
              </div>
              <div className="card-footer bg-transparent border-0">
                <button className="btn btn-primary w-100">Shop Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
 

 
    <div className="container py-5">
      <h2 className="text-center mb-4">What Our Customers Say</h2>
      <div className="row">
        {reviews.map((r) => (
          <div key={r.id} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100 p-3">
              <div className="card-body">
                <h5 className="card-title">{r.name}</h5>
                <p className="text-warning mb-2">{"⭐".repeat(r.rating)}</p>
                <p className="card-text">"{r.review}"</p>
              </div>
            </div>
          </div>
        ))}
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
  
  export default Shop;
  