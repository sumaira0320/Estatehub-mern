import React, { useEffect, useState } from 'react';
import { 
  FaCirclePlus, FaMagnifyingGlass, FaTag, FaLocationDot, 
  FaBed, FaBath, FaRulerCombined, FaEllipsisVertical, 
  FaEye, FaPenToSquare, FaTrashCan, FaBuilding 
} from 'react-icons/fa6';
import AOS from 'aos';

const Properties = () => {
  const [search, setSearch] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Mock Data (Migrated from admin/properties.php)
  const properties = [
    { id: 1, title: 'Luxury Villa in DHA', price: 75000000, type: 'Sale', status: 'Available', category_name: 'Villa', location_area: 'Phase 6', city: 'Lahore', bedrooms: 5, area_size: '1 Kanal', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Modern Apartment', price: 12000000, type: 'Rent', status: 'Occupied', category_name: 'Apartment', location_area: 'Gulberg', city: 'Lahore', bedrooms: 2, area_size: '10 Marla', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Commercial Office Space', price: 45000000, type: 'Sale', status: 'Available', category_name: 'Office', location_area: 'Blue Area', city: 'Islamabad', bedrooms: 0, area_size: '2000 sqft', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80' }
  ];

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'Available': return 'bg-success-subtle text-success';
      case 'Occupied': return 'bg-info-subtle text-info';
      case 'Sold': return 'bg-danger-subtle text-danger';
      default: return 'bg-secondary-subtle text-secondary';
    }
  };

  return (
    <div className="admin-properties">
      <div className="d-flex justify-content-between align-items-center mb-5" data-aos="fade-down">
        <div>
          <h2 className="fw-bold mb-1">Portfolio Inventory</h2>
          <p className="text-muted small mb-0">Unified management of all registered real estate assets.</p>
        </div>
        <button className="btn btn-primary rounded-pill px-4 shadow-sm fw-bold">
          <FaCirclePlus className="me-2" /> Publish Listing
        </button>
      </div>

      {/* Search & Filters */}
      <div className="card border-0 shadow-sm rounded-4 mb-5 bg-white overflow-hidden" data-aos="fade-up">
        <div className="card-body p-4">
          <div className="row g-3">
            <div className="col-lg-4">
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><FaMagnifyingGlass className="text-muted" /></span>
                <input 
                  type="text" 
                  className="form-control border-0 bg-light" 
                  placeholder="Identify by title or area..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select className="form-select border-0 bg-light" value={filterCity} onChange={(e) => setFilterCity(e.target.value)}>
                <option value="">Global Location</option>
                <option value="Lahore">Lahore</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Karachi">Karachi</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select border-0 bg-light" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                <option value="">Contract Type</option>
                <option value="Rent">For Rent</option>
                <option value="Sale">For Sale</option>
              </select>
            </div>
            <div className="col-lg-2">
              <button className="btn btn-dark w-100 rounded-3 py-2 fw-bold">Apply Filters</button>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-5">
        {properties.length === 0 ? (
          <div className="col-12 text-center py-5">
            <div className="p-5 bg-white rounded-5 shadow-sm">
              <FaBuilding size={60} className="text-light mb-3 opacity-25" />
              <h5 className="text-muted fw-bold">No listings match your filters.</h5>
              <p className="text-muted small">Try adjusting your search criteria or add a new property.</p>
            </div>
          </div>
        ) : (
          properties.map((prop) => (
            <div className="col-md-6 col-xl-4" key={prop.id} data-aos="fade-up">
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                <div className="position-relative" style={{ height: '200px' }}>
                  <img src={prop.image} className="w-100 h-100 object-fit-cover" alt="Asset" />
                  <div className="position-absolute top-0 start-0 m-3">
                    <span className="badge bg-white text-dark rounded-pill px-3 py-2 shadow-sm fw-bold border" style={{ fontSize: '0.65rem' }}>
                      <FaTag className="text-primary me-1" /> {prop.type}
                    </span>
                  </div>
                  <div className="position-absolute bottom-0 start-0 m-3">
                    <span className="badge bg-primary text-white rounded-pill px-3 py-2 shadow-sm" style={{ fontSize: '0.65rem' }}>
                      {prop.category_name}
                    </span>
                  </div>
                </div>
                <div className="card-body p-4 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold text-dark text-truncate mb-0" style={{ maxWidth: '75%' }}>{prop.title}</h5>
                    <span className={`badge ${getStatusBadgeClass(prop.status)} rounded-pill px-2 py-1`} style={{ fontSize: '0.6rem' }}>{prop.status}</span>
                  </div>
                  <p className="text-muted small mb-4 text-truncate"><FaLocationDot className="text-primary me-1" />{prop.location_area}, {prop.city}</p>
                  
                  <div className="d-flex gap-3 mb-4">
                    <div className="d-flex align-items-center gap-1">
                      <FaBed className="text-muted small" />
                      <span className="fw-bold text-dark small">{prop.bedrooms}</span>
                    </div>
                    <div className="d-flex align-items-center gap-1">
                      <FaBath className="text-muted small" />
                      <span className="fw-bold text-dark small">2</span>
                    </div>
                    <div className="d-flex align-items-center gap-1">
                      <FaRulerCombined className="text-muted small" />
                      <span className="fw-bold text-dark small">{prop.area_size}</span>
                    </div>
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <div>
                      <small className="text-muted d-block text-uppercase fw-bold" style={{ fontSize: '0.55rem' }}>Price</small>
                      <h5 className="text-primary fw-extrabold mb-0">Rs. {prop.price.toLocaleString()}</h5>
                    </div>
                    <div className="dropdown">
                      <button className="btn btn-light rounded-circle shadow-sm border p-0 d-flex align-items-center justify-content-center" data-bs-toggle="dropdown" style={{ width: '32px', height: '32px' }}>
                        <FaEllipsisVertical className="small" />
                      </button>
                      <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg rounded-4 p-2">
                        <li><button className="dropdown-item py-2 rounded-3"><FaEye className="me-2 text-info" /> View Details</button></li>
                        <li><button className="dropdown-item py-2 rounded-3"><FaPenToSquare className="me-2 text-warning" /> Edit Listing</button></li>
                        <li><hr className="dropdown-divider opacity-50" /></li>
                        <li><button className="dropdown-item py-2 rounded-3 text-danger"><FaTrashCan className="me-2" /> Delete</button></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination Placeholder */}
      <nav className="mb-5">
        <ul className="pagination justify-content-center gap-2">
          <li className="page-item active"><button className="page-link rounded-3 border-0 shadow-sm px-3 fw-bold">1</button></li>
          <li className="page-item"><button className="page-link rounded-3 border-0 shadow-sm px-3 fw-bold">2</button></li>
        </ul>
      </nav>
    </div>
  );
};

export default Properties;
