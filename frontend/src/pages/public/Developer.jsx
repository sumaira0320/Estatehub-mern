import React, { useEffect } from 'react';
import { 
  FaLinkedinIn, FaGithub, FaEnvelope, FaCheck, FaPhp, 
  FaDatabase, FaBootstrap, FaJs, FaArrowsRotate, FaHtml5, 
  FaDiagramProject, FaBuilding, FaUsers, FaUserTie, 
  FaCreditCard, FaCalendarDays, FaChartLine, FaNetworkWired,
  FaCircleCheck, FaArrowUpRightFromSquare, FaMedal, FaHeart
} from 'react-icons/fa6';
import AOS from 'aos';

const Developer = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const skills = [
    { name: 'PHP Backend', icon: <FaPhp />, color: '#4F5B93', desc: 'Logic & API' },
    { name: 'MySQL DB', icon: <FaDatabase />, color: '#00758F', desc: 'Architecture' },
    { name: 'Bootstrap 5', icon: <FaBootstrap />, color: '#7952B3', desc: 'UI Framework' },
    { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E', desc: 'Interactivity' },
    { name: 'AJAX Engine', icon: <FaArrowsRotate />, color: '#005571', desc: 'Live Loading' },
    { name: 'Web Stack', icon: <FaHtml5 />, color: '#E34F26', desc: 'HTML5 / CSS3' },
  ];

  const modules = [
    { title: 'Property System', icon: <FaBuilding /> },
    { title: 'Tenant Directory', icon: <FaUsers /> },
    { title: 'Payment Gateway', icon: <FaCreditCard /> },
    { title: 'Booking Engine', icon: <FaCalendarDays /> },
    { title: 'Analytics Suite', icon: <FaChartLine /> },
    { title: 'Agent Network', icon: <FaUserTie /> },
  ];

  return (
    <div className="developer-page">
      <style>{`
        :root {
          --dev-heading: #0F172A;
          --dev-body: #334155;
          --dev-muted: #64748B;
          --dev-bg: #F8FAFC;
        }
        .dev-text-heading { color: var(--dev-heading) !important; }
        .dev-text-body { color: var(--dev-body) !important; }
        .dev-text-muted { color: var(--dev-muted) !important; }
        .hero-developer {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          padding: 100px 0;
          position: relative;
        }
        .hero-developer::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('https://www.transparenttextures.com/patterns/carbon-fibre.png');
          opacity: 0.05;
        }
        .profile-spotlight-card {
          background: white;
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }
        .skill-card-premium {
          background: white;
          border-radius: 16px;
          padding: 24px;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          text-align: center;
          height: 100%;
        }
        .skill-card-premium:hover {
          border-color: var(--primary);
          transform: translateY(-5px);
          box-shadow: 0 10px 15px -3px rgba(25, 135, 84, 0.1);
        }
        .contribution-card {
          background: white;
          border-radius: 16px;
          padding: 30px;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .contribution-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05);
          transform: translateY(-5px);
        }
        .contribution-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: var(--primary);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .contribution-card:hover::before { opacity: 1; }
        .timeline-item {
          position: relative;
          padding-left: 40px;
          margin-bottom: 30px;
          border-left: 2px solid #e2e8f0;
        }
        .timeline-item::before {
          content: '';
          position: absolute;
          left: -9px;
          top: 0;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--primary);
          border: 3px solid white;
          box-shadow: 0 0 0 4px rgba(25, 135, 84, 0.1);
        }
      `}</style>

      {/* Premium Hero Section */}
      <section className="hero-developer text-white overflow-hidden">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7" data-aos="fade-right">
              <span className="badge bg-primary px-3 py-2 rounded-pill mb-3 fw-bold text-uppercase" style={{ letterSpacing: '1px' }}>Architect of EstateHub</span>
              <h1 className="fw-bold display-3 mb-3 text-white">Sumaira Ghazal</h1>
              <p className="lead text-white-50 mb-4 fs-4">Lead Developer & System Designer specializing in intelligent property management ecosystems.</p>
              <div className="d-flex gap-3">
                <a href="#contact" className="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-bold shadow-lg">Get In Touch</a>
                <a href="#portfolio" className="btn btn-outline-light btn-lg rounded-pill px-5 py-3 fw-bold">Project Details</a>
              </div>
            </div>
            <div className="col-lg-5" data-aos="zoom-in">
              <div className="profile-spotlight-card p-2 shadow-lg">
                <img src="https://ui-avatars.com/api/?name=Sumaira+Ghazal&background=198754&color=fff&size=800" className="img-fluid rounded-4 shadow-sm" alt="Sumaira Ghazal" />
                <div className="p-4 text-center">
                  <h4 className="fw-bold dev-text-heading mb-1">Sumaira Ghazal</h4>
                  <p className="dev-text-muted small mb-0 text-uppercase fw-bold" style={{ letterSpacing: '1px' }}>Full Stack System Architect</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-4" style={{ marginTop: '-50px', position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div className="row g-4 justify-content-center text-center">
            {[
              { val: '12', label: 'Modules' },
              { val: '24', label: 'Tables' },
              { val: '150', label: 'Features' },
              { val: '100%', label: 'Responsive' }
            ].map((stat, i) => (
              <div className="col-md-3 col-6" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="bg-white p-4 rounded-4 shadow-lg border-bottom border-4 border-primary">
                  <h2 className="fw-bold dev-text-heading mb-0">{stat.val}</h2>
                  <p className="dev-text-muted small text-uppercase fw-bold mb-0">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5 mt-5">
        <div className="container py-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6" data-aos="fade-right">
              <h6 className="text-primary fw-bold text-uppercase mb-3" style={{ letterSpacing: '2px' }}>About The Developer</h6>
              <h2 className="fw-bold display-6 dev-text-heading mb-4">The Visionary Behind <span className="text-primary">EstateHub</span></h2>
              <p className="dev-text-body fs-5 mb-4">Sumaira Ghazal is a dedicated system designer and lead developer responsible for the architectural blueprint and full-cycle development of EstateHub.</p>
              <p className="dev-text-body mb-4">Her expertise lies in transforming complex business requirements into high-performance, user-centric web applications. EstateHub serves as a testament to her skills in database optimization, modular backend engineering, and intuitive UI/UX implementation.</p>
              
              <div className="row g-4">
                <div className="col-6">
                  <div className="p-3 border rounded-3 bg-light bg-opacity-50">
                    <h6 className="fw-bold dev-text-heading mb-1">Academic Grade</h6>
                    <p className="dev-text-muted small mb-0">Professional Excellence</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 border rounded-3 bg-light bg-opacity-50">
                    <h6 className="fw-bold dev-text-heading mb-1">Project Status</h6>
                    <h6 className="text-success small mb-0"><FaCircleCheck className="me-1" /> Stable & Deployed</h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div className="bg-white p-5 rounded-5 shadow-sm border">
                <h4 className="fw-bold dev-text-heading mb-4">Project Highlights</h4>
                <div className="d-flex flex-column gap-4">
                  {[
                    { icon: <FaDatabase />, title: 'Database Integration', desc: 'Highly optimized relational schema for zero-latency retrieval.' },
                    { icon: <FaCheck />, title: 'Secure CRUD Operations', desc: 'Robust data manipulation with multi-layer validation logic.' },
                    { icon: <FaArrowsRotate />, title: 'Responsive Interface', desc: 'Adaptive design ensuring seamless experience across all devices.' }
                  ].map((h, i) => (
                    <div className="d-flex align-items-start" key={i}>
                      <div className="bg-primary-light text-primary p-2 rounded-3 me-3">{h.icon}</div>
                      <div>
                        <h6 className="fw-bold dev-text-heading mb-1">{h.title}</h6>
                        <p className="dev-text-muted small mb-0">{h.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Proficiency */}
      <section className="py-5 bg-light">
        <div className="container py-5">
          <div className="text-center mb-5" data-aos="fade-up">
            <h6 className="text-primary fw-bold text-uppercase mb-2" style={{ letterSpacing: '2px' }}>Expertise</h6>
            <h2 className="fw-bold dev-text-heading">Technical Proficiency</h2>
          </div>
          <div className="row g-4">
            {skills.map((skill, idx) => (
              <div className="col-md-4 col-lg-2 col-6" key={idx} data-aos="zoom-in" data-aos-delay={idx * 100}>
                <div className="skill-card-premium">
                  <div className="mb-3" style={{ fontSize: '2.5rem', color: skill.color }}>
                    {skill.icon}
                  </div>
                  <h6 className="fw-bold dev-text-heading mb-1">{skill.name}</h6>
                  <p className="dev-text-muted small mb-0">{skill.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Journey */}
      <section className="py-5" id="portfolio">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-4" data-aos="fade-right">
              <h6 className="text-primary fw-bold text-uppercase mb-3" style={{ letterSpacing: '2px' }}>Implementation Road</h6>
              <h2 className="fw-bold dev-text-heading mb-4">Development Journey</h2>
              <div className="timeline mt-4">
                {[
                  { title: 'System Planning', desc: 'Requirement gathering and feasibility analysis.' },
                  { title: 'Database Architecture', desc: 'Designing high-normalization SQL schemas.' },
                  { title: 'Backend Engineering', desc: 'Core PHP logic and security implementation.' },
                  { title: 'UI/UX Implementation', desc: 'Crafting the frontend with Bootstrap and JS.' }
                ].map((item, i) => (
                  <div className="timeline-item" key={i}>
                    <h6 className="fw-bold dev-text-heading mb-1">{item.title}</h6>
                    <p className="dev-text-muted small mb-0">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-8" data-aos="fade-left">
              <h6 className="text-primary fw-bold text-uppercase mb-3" style={{ letterSpacing: '2px' }}>Key Contributions</h6>
              <h2 className="fw-bold dev-text-heading mb-4">System Core Modules</h2>
              <div className="row g-3">
                {modules.map((m, i) => (
                  <div className="col-md-6" key={i}>
                    <div className="contribution-card h-100 d-flex align-items-center">
                      <div className="text-primary fs-3 me-3">{m.icon}</div>
                      <h6 className="fw-bold dev-text-heading mb-0">{m.title}</h6>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-5 bg-dark text-white" id="contact">
        <div className="container py-5 text-center">
          <div className="row justify-content-center" data-aos="fade-up">
            <div className="col-lg-8">
              <h2 className="fw-bold display-5 mb-4 text-white">Have a project in mind?</h2>
              <p className="lead opacity-75 mb-5 text-white">Connect with the Lead Developer for system consultations, architectural design, or custom software solutions.</p>
              <div className="bg-white bg-opacity-10 p-5 rounded-5 border border-white border-opacity-10 shadow-lg">
                <div className="row g-4 align-items-center">
                  <div className="col-md-4 border-end border-white border-opacity-10">
                    <p className="text-white-50 small text-uppercase fw-bold mb-1">Lead Developer</p>
                    <h5 className="fw-bold mb-0 text-white">Sumaira Ghazal</h5>
                  </div>
                  <div className="col-md-4 border-end border-white border-opacity-10">
                    <p className="text-white-50 small text-uppercase fw-bold mb-1">Email Address</p>
                    <h5 className="fw-bold mb-0 text-white">sumaira.ghazal@example.com</h5>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex justify-content-center gap-3">
                      <a href="#" className="btn btn-light rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '50px', height: '50px' }}><FaLinkedinIn className="text-primary" /></a>
                      <a href="#" className="btn btn-light rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '50px', height: '50px' }}><FaGithub className="text-dark" /></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Developer;
