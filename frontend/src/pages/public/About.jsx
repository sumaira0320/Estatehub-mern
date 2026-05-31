import React, { useEffect } from 'react';
import { FaHeart, FaRocket, FaStar } from 'react-icons/fa6';
import AOS from 'aos';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="py-5 bg-dark text-white text-center" style={{ backgroundColor: '#0f172a' }}>
        <div className="container py-4">
          <h1 className="fw-bold display-4 mb-3 animate__animated animate__fadeInDown">About EstateHub</h1>
          <p className="lead opacity-75 animate__animated animate__fadeInUp">Your trusted partner in luxury real estate and property management.</p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-5 mt-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <h2 className="fw-bold display-6 mb-4">The Most Trusted Real Estate <span className="text-primary">Marketplace</span></h2>
              <p className="text-muted mb-4">Founded in 2026, EstateHub has grown into a leading marketplace that simplifies the process of buying, selling, and renting real estate. We combine cutting-edge technology with local expertise to provide a seamless experience.</p>
              <p className="text-muted mb-4">Our mission is to empower homeowners and home seekers with the right information and tools to make informed decisions. Whether you're looking for your first home or an investment property, we've got you covered.</p>
              
              <div className="row g-4 mt-2">
                <div className="col-6">
                  <h3 className="fw-bold text-primary">10+</h3>
                  <p className="small text-muted text-uppercase fw-bold">Years Experience</p>
                </div>
                <div className="col-6">
                  <h3 className="fw-bold text-primary">50k+</h3>
                  <p className="small text-muted text-uppercase fw-bold">Total Sales</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div className="position-relative">
                <img src="https://images.unsplash.com/photo-1577412647305-991150c7d163?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="img-fluid rounded-4 shadow-lg" alt="Office" />
                <div className="bg-primary text-white p-4 rounded-4 position-absolute bottom-0 start-0 m-4 shadow-lg d-none d-md-block" style={{ width: '200px' }}>
                  <h4 className="fw-bold mb-0">Award</h4>
                  <p className="small mb-0">Best Real Estate App 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-5 bg-light mt-5">
        <div className="container py-4">
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="fw-bold">Our Core Values</h2>
          </div>
          <div className="row g-4 text-center">
            <div className="col-md-4" data-aos="fade-up">
              <div className="bg-white p-5 rounded-4 h-100 shadow-sm transition-all hover-scale">
                <div className="bg-primary-light text-primary rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px', fontSize: '1.5rem' }}>
                  <FaHeart />
                </div>
                <h5 className="fw-bold text-dark">Transparency</h5>
                <p className="text-muted small">We believe in honest and open communication in every transaction.</p>
              </div>
            </div>
            <div className="col-md-4" data-aos="fade-up" data-aos-delay="100">
              <div className="bg-white p-5 rounded-4 h-100 shadow-sm transition-all hover-scale">
                <div className="bg-primary-light text-primary rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px', fontSize: '1.5rem' }}>
                  <FaRocket />
                </div>
                <h5 className="fw-bold text-dark">Innovation</h5>
                <p className="text-muted small">Constant improvement through technology to better serve our clients.</p>
              </div>
            </div>
            <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-white p-5 rounded-4 h-100 shadow-sm transition-all hover-scale">
                <div className="bg-primary-light text-primary rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px', fontSize: '1.5rem' }}>
                  <FaStar />
                </div>
                <h5 className="fw-bold text-dark">Excellence</h5>
                <p className="text-muted small">Committed to delivering high-quality services and premium results.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
