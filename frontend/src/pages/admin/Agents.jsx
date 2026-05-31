import React, { useEffect } from 'react';
import { 
  FaCirclePlus, FaShield, FaLocationDot, FaStar, 
  FaGear, FaUserPen, FaTrashCan, FaIdCardClip, FaChartLine 
} from 'react-icons/fa6';
import AOS from 'aos';

const Agents = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Mock Data (Migrated from admin/agents.php)
  const agents = [
    { id: 1, full_name: 'Sumaira Ghazal', operational_area: 'DHA Phase 6, Lahore', rating: 5.0, status: 'Top Rated', profile_image: 'https://ui-avatars.com/api/?name=Sumaira+Ghazal&background=198754&color=fff', portfolio: 25, settlements: 18 },
    { id: 2, full_name: 'Ahmed Ali', operational_area: 'Gulberg, Lahore', rating: 4.8, status: 'Available', profile_image: 'https://i.pravatar.cc/150?u=ahmed', portfolio: 15, settlements: 10 },
    { id: 3, full_name: 'Zainab Fatima', operational_area: 'Bahria Town, Islamabad', rating: 4.5, status: 'Busy', profile_image: 'https://i.pravatar.cc/150?u=zainab', portfolio: 10, settlements: 5 }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Top Rated': return 'warning';
      case 'Available': return 'success';
      case 'Busy': return 'info';
      case 'Inactive': return 'danger';
      default: return 'primary';
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar key={i} className={i <= Math.floor(rating) ? 'text-warning' : 'text-muted'} />
      );
    }
    return stars;
  };

  return (
    <div className="admin-agents">
      <div className="d-flex justify-content-between align-items-center mb-5" data-aos="fade-down">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Expert Network</h2>
          <p className="text-muted small mb-0">Collaborate with our elite registered property specialists.</p>
        </div>
        <button className="btn btn-primary rounded-pill px-4 shadow-lg fw-bold">
          <FaCirclePlus className="me-2" /> Onboard Expert
        </button>
      </div>

      <div className="row g-4 mb-5">
        {agents.length === 0 ? (
          <div className="col-12 text-center py-5">
            <div className="p-5 bg-white rounded-5 shadow-sm">
              <FaIdCardClip size={60} className="text-light mb-3 opacity-25" />
              <h5 className="text-muted fw-bold">Network is currently disconnected.</h5>
              <p className="text-muted small">Register your first property expert to begin.</p>
            </div>
          </div>
        ) : (
          agents.map((agent) => {
            const color = getStatusColor(agent.status);
            return (
              <div className="col-md-6 col-xl-4" key={agent.id} data-aos="fade-up">
                <div className="card border-0 shadow-sm rounded-5 overflow-hidden h-100 bg-white">
                  <div className="card-body p-4 d-flex flex-column text-center">
                    <div className="mb-4">
                      <div className="position-relative d-inline-block mx-auto mb-4">
                        <img src={agent.profile_image} className="rounded-circle border border-4 border-light shadow-sm" width="110" height="110" style={{ objectFit: 'cover' }} alt={agent.full_name} />
                        <span className={`position-absolute bottom-0 end-0 p-2 bg-${color} text-white border border-4 border-white rounded-circle shadow-sm d-flex align-items-center justify-content-center`} style={{ transform: 'translate(-5%, -50%)', width: '32px', height: '32px' }}>
                          <FaShield size={14} />
                        </span>
                      </div>
                      <h5 className="fw-bold mb-1 text-dark">{agent.full_name}</h5>
                      <div className="d-flex justify-content-center align-items-center gap-1 mb-3">
                        {renderStars(agent.rating)}
                        <span className="ms-2 text-muted fw-bold small" style={{ fontSize: '0.7rem' }}>({agent.rating.toFixed(1)})</span>
                      </div>
                      <span className="badge bg-light text-primary rounded-pill px-3 py-2 fw-bold border" style={{ fontSize: '0.7rem' }}>
                        <FaLocationDot className="me-1" /> {agent.operational_area}
                      </span>
                    </div>

                    <div className="row g-2 mb-4 pb-4 border-bottom">
                      <div className="col-6 border-end">
                        <small className="text-muted d-block text-uppercase fw-bold mb-1" style={{ fontSize: '0.55rem' }}>Portfolio</small>
                        <span className="fw-bold h5 mb-0 text-dark">{agent.portfolio}</span>
                      </div>
                      <div className="col-6">
                        <small className="text-muted d-block text-uppercase fw-bold mb-1" style={{ fontSize: '0.55rem' }}>Settlements</small>
                        <span className="fw-bold h5 mb-0 text-dark">{agent.settlements}</span>
                      </div>
                    </div>

                    <div className="d-flex gap-2 mt-auto">
                      <button className="btn btn-light rounded-pill flex-grow-1 border fw-bold small text-dark">Access Profile</button>
                      <div className="dropdown">
                        <button className="btn btn-dark rounded-circle shadow-sm border p-0 d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px' }} data-bs-toggle="dropdown">
                          <FaGear />
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg rounded-4 p-2">
                          <li><button className="dropdown-item py-2 rounded-3 text-dark"><FaUserPen className="me-2 text-warning" /> Modify Identity</button></li>
                          <li><hr className="dropdown-divider opacity-50" /></li>
                          <li><button className="dropdown-item py-2 rounded-3 text-danger"><FaTrashCan className="me-2" /> Purge Record</button></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Agents;
