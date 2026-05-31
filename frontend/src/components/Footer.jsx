import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaBuilding, FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, 
  FaLocationDot, FaEnvelope, FaPhone, FaPaperPlane, FaHeart 
} from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="main-footer mt-5">
      <div className="container">
        <div class="row g-5">
          {/* Column 1: Branding */}
          <div class="col-lg-4">
            <div class="d-flex align-items-center mb-4">
              <div class="bg-primary text-white rounded-3 p-2 me-2 shadow-sm">
                <FaBuilding size={24} />
              </div>
              <div>
                <h3 class="fw-bold text-dark mb-0">EstateHub</h3>
                <small class="text-primary fw-bold text-uppercase" style={{ letterSpacing: '1px', fontSize: '0.6rem' }}>Smart Management System</small>
              </div>
            </div>
            <p class="footer-text mb-4">
              EstateHub is a comprehensive real estate and rental management platform designed to digitize property operations. We provide intelligent tools for owners, tenants, and agents to interact seamlessly in a professional ecosystem.
            </p>
            <div class="d-flex">
              <a href="#" class="social-btn"><FaFacebookF /></a>
              <a href="#" class="social-btn"><FaInstagram /></a>
              <a href="#" class="social-btn"><FaLinkedinIn /></a>
              <a href="#" class="social-btn"><FaTwitter /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div class="col-lg-2 col-md-4">
            <h5 class="footer-heading">Quick Links</h5>
            <ul class="list-unstyled mb-0">
              <li><Link to="/" class="footer-link">Home</Link></li>
              <li><Link to="/properties" class="footer-link">Properties</Link></li>
              <li><Link to="/agents" class="footer-link">Agents</Link></li>
              <li><Link to="/about" class="footer-link">About Us</Link></li>
              <li><Link to="/contact" class="footer-link">Contact</Link></li>
              <li><Link to="/developer" class="footer-link">Developer</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div class="col-lg-2 col-md-4">
            <h5 class="footer-heading">Our Services</h5>
            <ul class="list-unstyled mb-0">
              <li><Link to="/properties" class="footer-link">Property Listings</Link></li>
              <li><a href="#" class="footer-link">Rental Management</a></li>
              <li><Link to="/login" class="footer-link">Tenant Management</Link></li>
              <li><Link to="/agents" class="footer-link">Agent Network</Link></li>
              <li><a href="#" class="footer-link">Visit Bookings</a></li>
              <li><Link to="/properties" class="footer-link">Advanced Search</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div class="col-lg-4 col-md-4">
            <h5 class="footer-heading">Contact Info</h5>
            <div class="footer-contact-item">
              <FaLocationDot />
              <span class="footer-text">DHA Phase 6, Main Boulevard,<br />Lahore, Pakistan</span>
            </div>
            <div class="footer-contact-item">
              <FaEnvelope />
              <span class="footer-text">info@estatehub.com<br />support@estatehub.com</span>
            </div>
            <div class="footer-contact-item mb-4">
              <FaPhone />
              <span class="footer-text">+92 42 111-222-333<br />+92 300 1234567</span>
            </div>
            
            <h6 class="text-dark fw-bold mb-3">Newsletter</h6>
            <form class="input-group shadow-sm border-0 rounded-4 overflow-hidden">
              <input type="email" class="form-control newsletter-input border-0 shadow-none" placeholder="Your Email" />
              <button class="btn btn-primary newsletter-btn px-3" type="button">
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div class="footer-bottom">
          <div class="row align-items-center">
            <div class="col-md-6 text-center text-md-start mb-3 mb-md-0">
              <p class="footer-bottom-text mb-0">&copy; 2026 <strong>EstateHub</strong>. All Rights Reserved.</p>
            </div>
            <div class="col-md-6 text-center text-md-end">
              <p class="footer-bottom-text mb-0">
                Developed with <FaHeart className="text-danger mx-1" /> by 
                <Link to="/developer" class="developer-credit ms-1">Sumaira Ghazal</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
