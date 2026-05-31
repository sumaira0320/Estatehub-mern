import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaMagnifyingGlass, FaLocationDot, FaBed, FaBath, FaVectorSquare, FaArrowsRotate, FaShield, FaRobot, FaFileInvoiceDollar, FaHeadset, FaBuilding, FaStar, FaQuoteLeft, FaCrown, FaExpand, FaPhone } from 'react-icons/fa6';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import AOS from 'aos';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Mock Testimonials (Migrated from helpers.php)
  const testimonials = [
    { name: 'Sarah Malik', role: 'Luxury Home Buyer', location: 'DHA Phase 6, Lahore', text: 'The property search engine is incredible. I found my dream home within days. The visit booking system made the entire process organized and stress-free.', stars: 5, img: 'https://i.pravatar.cc/150?u=sarah' },
    { name: 'Ahmed Khan', role: 'Real Estate Investor', location: 'Bahria Town, Islamabad', text: 'Managing multiple rentals has never been easier. The dashboard analytics provide clear insights into my ROI and property performance.', stars: 5, img: 'https://i.pravatar.cc/150?u=ahmed' },
    { name: 'Emily Thompson', role: 'International Tenant', location: 'Emaar Canyon Views', text: 'Renting as an expat can be tough, but EstateHub made it transparent. The automated payment system and professional agent support were life-savers.', stars: 4, img: 'https://i.pravatar.cc/150?u=emily' },
    { name: 'Zain Ali', role: 'Commercial Client', location: 'Gulberg, Lahore', text: 'The most reliable platform for verified listings. No fake ads, just premium properties and honest agents. Found a perfect office space.', stars: 5, img: 'https://i.pravatar.cc/150?u=zain' }
  ];

  // Mock Properties
  const featuredProperties = [
    { id: 1, title: 'Luxury Villa in DHA', price: 75000000, type: 'Sale', status: 'Available', category_name: 'Villa', location_area: 'Phase 6', city: 'Lahore', bedrooms: 5, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Modern Apartment', price: 12000000, type: 'Rent', status: 'Available', category_name: 'Apartment', location_area: 'Gulberg', city: 'Lahore', bedrooms: 2, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Commercial Office Space', price: 45000000, type: 'Sale', status: 'Available', category_name: 'Office', location_area: 'Blue Area', city: 'Islamabad', bedrooms: 0, image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section position-relative overflow-hidden" style={{ minHeight: '95vh', display: 'flex', alignItems: 'center', padding: '140px 0', backgroundColor: '#0f172a' }}>
        <div className="hero-bg-wrapper position-absolute top-0 start-0 w-100 h-100" style={{ zIndex: 0 }}>
          <video autoPlay muted loop playsInline className="w-100 h-100 position-absolute top-0 start-0 video-vibrant" style={{ objectFit: 'cover', opacity: 0.6 }}>
            <source src="https://player.vimeo.com/external/517729219.hd.mp4?s=4e43f3f2a89326e6328373b5f39642055653228d&profile_id=172" type="video/mp4" />
          </video>
          <div className="hero-overlay-vignette position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to right, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.5) 50%, rgba(15, 23, 42, 0.1) 100%)', zIndex: 1 }}></div>
        </div>

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center justify-content-between g-xl-5 g-4">
            <div className="col-lg-7 text-start" data-aos="fade-right">
              <span className="badge bg-primary-light text-primary rounded-pill px-4 py-2 mb-4 fw-bold text-uppercase" style={{ letterSpacing: '2px' }}>Elite Real Estate Platform</span>
              <h1 className="display-3 fw-bold text-white mb-4 lh-base">
                Find Your <span className="text-warning text-glow">Dream Property</span> <br /> With Ease
              </h1>
              <p className="lead text-white-50 mb-5 fs-4">Experience a new standard of luxury. Browse our curated collection of premier properties.</p>
              
              <div className="d-flex flex-wrap gap-3 mb-5">
                <Link to="/properties" className="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-bold shadow-lg">Explore Properties <FaArrowRight className="ms-2" /></Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg rounded-pill px-5 py-3 fw-bold">Contact Agent</Link>
              </div>

              <div className="row g-4">
                {['Properties', 'Agents', 'Clients'].map((label, i) => (
                  <div className="col-4" key={label}>
                    <div className="stat-item border-start border-2 border-white border-opacity-10 ps-3">
                      <h3 className="fw-bold text-white mb-0">{[500, 120, 1000][i]}+</h3>
                      <p className="text-white-50 small text-uppercase mb-0">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-xl-5 col-lg-6" data-aos="fade-left">
              <div className="search-box-container glass p-4 p-md-5 rounded-5 shadow-lg">
                <h4 className="fw-bold text-white mb-4">Quick Property Search</h4>
                <form className="row g-3">
                  <div className="col-12">
                    <label className="form-label text-white-50 small fw-bold text-uppercase ms-2">Location</label>
                    <div className="input-group glass-input rounded-pill px-3 border-0 bg-white bg-opacity-10">
                      <span className="input-group-text bg-transparent border-0 text-warning"><FaLocationDot /></span>
                      <input type="text" className="form-control bg-transparent border-0 py-3 text-white fw-bold" placeholder="City or Neighborhood" />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label text-white-50 small fw-bold text-uppercase ms-2">Property Type</label>
                    <select className="form-select glass-input rounded-pill py-3 bg-white bg-opacity-10 text-white border-0 px-3 fw-bold">
                      <option value="" className="text-dark">Any Type</option>
                      <option value="Rent" className="text-dark">For Rent</option>
                      <option value="Sale" className="text-dark">For Sale</option>
                    </select>
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label text-white-50 small fw-bold text-uppercase ms-2">Max Budget</label>
                    <select className="form-select glass-input rounded-pill py-3 bg-white bg-opacity-10 text-white border-0 px-3 fw-bold">
                      <option value="" className="text-dark">Budget</option>
                      <option value="1M" className="text-dark">1M</option>
                      <option value="5M" className="text-dark">5M</option>
                    </select>
                  </div>
                  <div className="col-12 mt-4">
                    <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-lg">Search Properties <FaMagnifyingGlass className="ms-2" /></button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-5 mt-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-5" data-aos="fade-up">
            <div className="section-title">
              <span className="text-primary fw-bold text-uppercase" style={{ letterSpacing: '3px' }}>Elite Showcase</span>
              <h2 className="mt-2 fw-bold display-5">Featured Listings</h2>
            </div>
            <Link to="/properties" className="btn btn-outline-dark rounded-pill px-5 py-2 fw-bold shadow-sm">View All</Link>
          </div>
          
          <div className="row g-4">
            {featuredProperties.map((prop) => (
              <div className="col-lg-4 col-md-6" key={prop.id} data-aos="fade-up">
                <div className="property-card h-100 shadow-lg border-0 overflow-hidden bg-white rounded-4">
                  <div className="property-image-wrapper position-relative" style={{ height: '280px' }}>
                    <img src={prop.image} alt={prop.title} className="w-100 h-100 object-fit-cover" />
                    <div className="position-absolute top-0 start-0 p-3 d-flex flex-column gap-2">
                      <span className="badge bg-primary text-white shadow-sm fw-bold px-3 py-2">FOR {prop.type.toUpperCase()}</span>
                      {prop.price > 50000000 && <span className="badge bg-warning text-dark shadow-sm fw-bold px-3 py-2"><FaCrown className="me-1" /> LUXURY</span>}
                    </div>
                    <div className="property-overlay p-4 d-flex align-items-end position-absolute bottom-0 w-100 h-100" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%)' }}>
                      <h4 className="fw-bold text-white mb-0">Rs. {prop.price.toLocaleString()}</h4>
                    </div>
                  </div>
                  <div className="card-body p-4">
                    <span className="text-primary small fw-bold text-uppercase tracking-wider">{prop.category_name}</span>
                    <h5 className="fw-bold text-truncate my-2">{prop.title}</h5>
                    <p className="text-muted small mb-3"><FaLocationDot className="text-danger me-2" />{prop.location_area}, {prop.city}</p>
                    <div className="row g-2 py-3 border-top border-light mb-4 text-center">
                      <div className="col-4 border-end"><FaBed className="text-primary d-block mx-auto mb-1" /><span className="small fw-bold">{prop.bedrooms} Bed</span></div>
                      <div className="col-4 border-end"><FaBath className="text-primary d-block mx-auto mb-1" /><span className="small fw-bold">2 Bath</span></div>
                      <div className="col-4"><FaVectorSquare className="text-primary d-block mx-auto mb-1" /><span className="small fw-bold">1200 ft²</span></div>
                    </div>
                    <div className="d-grid">
                      <Link to={`/properties/${prop.id}`} className="btn btn-dark rounded-pill py-2 fw-bold">Details & Inquiry</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-light my-5" style={{ borderRadius: '80px 0' }}>
        <div className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80" className="img-fluid rounded-5 shadow-lg" alt="Why us" />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <span className="text-primary fw-bold small text-uppercase tracking-widest">Why Choose EstateHub</span>
              <h2 className="fw-bold display-4 mt-2 mb-4">Defining <span className="text-primary">Next-Gen</span> Real Estate</h2>
              <div className="row g-4">
                {[
                  { icon: <FaShield />, title: 'Verified Listings', desc: 'Every property undergoes verification.' },
                  { icon: <FaRobot />, title: 'AI Guidance', desc: 'Intelligent chatbot support.' },
                  { icon: <FaFileInvoiceDollar />, title: 'Transparent Billing', desc: 'Automated and secure payments.' },
                  { icon: <FaHeadset />, title: 'VIP Support', desc: 'Dedicated concierge for your needs.' }
                ].map((f, i) => (
                  <div className="col-sm-6" key={i}>
                    <div className="d-flex align-items-start">
                      <div className="bg-white text-primary p-3 rounded-4 me-3 shadow-sm">{f.icon}</div>
                      <div>
                        <h6 className="fw-bold mb-1">{f.title}</h6>
                        <p className="text-muted small mb-0">{f.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-white">
        <div className="container py-5 text-center">
          <div className="section-title mb-5" data-aos="fade-up">
            <span className="text-primary fw-bold text-uppercase tracking-widest">Client Voices</span>
            <h2 className="mt-2 fw-bold display-5">What Our Elite Members Say</h2>
          </div>
          
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 4000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="pb-5"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i} className="h-auto">
                <div className="testimonial-card bg-white p-5 text-center d-flex flex-column h-100 border rounded-5 shadow-sm">
                  <div className="text-warning mb-4"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div>
                  <p className="text-muted italic mb-4 flex-grow-1">"{t.text}"</p>
                  <div className="d-flex align-items-center justify-content-center border-top pt-4 mt-auto">
                    <img src={t.img} className="rounded-circle me-3 border border-3 border-light shadow-sm" width="65" height="65" style={{ objectFit: 'cover' }} alt={t.name} />
                    <div className="text-start">
                      <h6 className="fw-bold mb-0">{t.name}</h6>
                      <small className="text-primary fw-bold text-uppercase" style={{ fontSize: '0.65rem' }}>{t.role}</small>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  );
};

export default Home;
