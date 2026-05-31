import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaMagnifyingGlass, FaSliders, FaLocationDot, FaBed, FaBath, FaHeart } from 'react-icons/fa6';
import AOS from 'aos';

const Properties = () => {
  const [maxPrice, setMaxPrice] = useState(50000000);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Mock Categories
  const categories = [
    { id: 1, name: 'Villa' },
    { id: 2, name: 'Apartment' },
    { id: 3, name: 'Office' }
  ];

  // Mock Properties
  const properties = [
    { id: 1, title: 'Luxury Villa in DHA', price: 75000000, type: 'Sale', category_name: 'Villa', city: 'Lahore', bedrooms: 5, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Modern Apartment', price: 12000000, type: 'Rent', category_name: 'Apartment', city: 'Lahore', bedrooms: 2, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Commercial Office Space', price: 45000000, type: 'Sale', category_name: 'Office', city: 'Islamabad', bedrooms: 0, image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80' },
    { id: 4, title: 'Elite Family House', price: 35000000, type: 'Sale', category_name: 'House', city: 'Karachi', bedrooms: 4, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' }
  ];

  return (
    <div className="properties-page">
      {/* Header Section */}
      <section className="py-5 bg-dark text-white text-center position-relative" style={{ background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container py-4">
          <h1 className="fw-bold display-4 mb-3 animate__animated animate__fadeInDown">
            Exclusive <span className="text-primary">Listings</span>
          </h1>
          <p className="lead opacity-75 animate__animated animate__fadeInUp">Refine your search to find the perfect luxury property tailored to your needs.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* Sidebar Filters */}
            <div className="col-lg-4 col-xl-3">
              <div className="card border-0 shadow-lg rounded-4 p-4 sticky-top glass" style={{ top: '100px', zIndex: 10 }}>
                <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                  <h5 className="fw-bold mb-0">Elite Search</h5>
                  <FaSliders className="text-primary" />
                </div>
                
                <form id="advanced-search-form">
                  <div className="mb-4">
                    <label className="small fw-bold text-muted mb-2 text-uppercase tracking-wider">Search Keywords</label>
                    <div className="input-group bg-light rounded-pill px-3 border-0 shadow-sm">
                      <span className="input-group-text bg-transparent border-0 text-muted"><FaMagnifyingGlass /></span>
                      <input type="text" className="form-control bg-transparent border-0 py-3 small" placeholder="e.g. Modern Villa..." />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="small fw-bold text-muted mb-2 text-uppercase tracking-wider">Preferred City</label>
                    <select className="form-select bg-light border-0 rounded-pill py-3 px-4 small shadow-sm">
                      <option value="">All Regions</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Karachi">Karachi</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="small fw-bold text-muted mb-2 text-uppercase tracking-wider">Acquisition Type</label>
                    <div className="d-flex gap-2 p-1 bg-light rounded-pill shadow-sm">
                      <input type="radio" className="btn-check" name="type" id="type-all" value="" defaultChecked />
                      <label className="btn btn-sm rounded-pill flex-grow-1 border-0" htmlFor="type-all">Both</label>
                      <input type="radio" className="btn-check" name="type" id="type-rent" value="Rent" />
                      <label className="btn btn-sm rounded-pill flex-grow-1 border-0" htmlFor="type-rent">Rent</label>
                      <input type="radio" className="btn-check" name="type" id="type-sale" value="Sale" />
                      <label className="btn btn-sm rounded-pill flex-grow-1 border-0" htmlFor="type-sale">Sale</label>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="small fw-bold text-muted mb-2 text-uppercase tracking-wider">Property Category</label>
                    <select className="form-select bg-light border-0 rounded-pill py-3 px-4 small shadow-sm">
                      <option value="">Select Category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-4">
                    <div className="d-flex justify-content-between mb-2">
                      <label className="small fw-bold text-muted text-uppercase tracking-wider">Budget Ceiling</label>
                      <span className="small fw-bold text-primary">Rs. {maxPrice.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      className="form-range" 
                      min="10000" 
                      max="150000000" 
                      step="50000" 
                      value={maxPrice} 
                      onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    />
                  </div>

                  <button type="button" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-lg mt-2 transition-all hover-scale">Apply Filters</button>
                </form>
              </div>
            </div>

            {/* Property Grid */}
            <div className="col-lg-8 col-xl-9">
              <div className="row g-4">
                {properties.map(prop => (
                  <div className="col-md-6 col-xl-4" key={prop.id} data-aos="fade-up">
                    <div className="property-card h-100 shadow-sm border-0 bg-white rounded-4 overflow-hidden">
                      <div className="property-image-wrapper position-relative" style={{ height: '240px' }}>
                        <img src={prop.image} alt={prop.title} className="w-100 h-100 object-fit-cover" />
                        <div className="property-overlay position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.7))' }}></div>
                        <div className="favorite-btn position-absolute top-0 end-0 m-3 bg-white rounded-circle shadow-sm d-flex align-items-center justify-content-center" style={{ width: '35px', height: '35px', cursor: 'pointer' }}>
                          <FaHeart className="text-muted" />
                        </div>
                        <span className="position-absolute top-0 start-0 m-3 badge bg-primary text-white shadow-sm fw-bold px-3 py-2">FOR {prop.type.toUpperCase()}</span>
                        <span className="position-absolute bottom-0 end-0 m-3 badge bg-white text-dark shadow-sm fw-bold px-3 py-1" style={{ fontSize: '0.7rem' }}>{prop.category_name.toUpperCase()}</span>
                      </div>
                      <div className="card-body p-4">
                        <h5 className="fw-bold text-truncate mb-2 text-dark">{prop.title}</h5>
                        <p className="text-muted small mb-3"><FaLocationDot className="text-danger me-2" />{prop.city}</p>
                        <div className="d-flex gap-3 mb-4 py-3 border-top border-bottom border-light">
                          <span className="small text-muted fw-bold"><FaBed className="text-primary me-2" />{prop.bedrooms} Bed</span>
                          <span className="small text-muted fw-bold"><FaBath className="text-primary me-2" />2 Bath</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <h5 className="text-primary fw-bold mb-0">Rs. {prop.price.toLocaleString()}</h5>
                          <Link to={`/properties/${prop.id}`} className="btn btn-outline-dark btn-sm rounded-pill px-4 fw-bold">Details</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Properties;
