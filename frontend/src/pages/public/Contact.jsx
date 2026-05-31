import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { 
  FaLocationDot, FaPhone, FaEnvelope, FaFacebookF, 
  FaTwitter, FaInstagram, FaLinkedinIn, FaPaperPlane 
} from 'react-icons/fa6';
import AOS from 'aos';

const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const onSubmit = (data) => {
    console.log(data);
    alert('Thank you! Your message has been sent.');
    reset();
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="py-5 bg-dark text-white text-center" style={{ backgroundColor: '#0f172a' }}>
        <div className="container py-4">
          <h1 className="fw-bold display-4 mb-3 animate__animated animate__fadeInDown">Contact Us</h1>
          <p className="lead opacity-75 animate__animated animate__fadeInUp">We are here to help you with any questions or concerns.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container py-4">
          <div className="row g-5">
            {/* Contact Info Cards */}
            <div className="col-lg-4" data-aos="fade-up">
              <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border-start border-4 border-primary">
                <div className="d-flex align-items-center">
                  <div className="bg-primary-light bg-opacity-10 text-primary p-3 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                    <FaLocationDot size={24} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">Our Office</h6>
                    <p className="text-muted small mb-0">123 Real Estate Ave, Lahore, Pakistan</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border-start border-4 border-primary">
                <div className="d-flex align-items-center">
                  <div className="bg-primary-light bg-opacity-10 text-primary p-3 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                    <FaPhone size={24} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">Phone Number</h6>
                    <p className="text-muted small mb-0">+92 300 1234567</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border-start border-4 border-primary">
                <div className="d-flex align-items-center">
                  <div className="bg-primary-light bg-opacity-10 text-primary p-3 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                    <FaEnvelope size={24} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">Email Address</h6>
                    <p className="text-muted small mb-0">info@estatehub.com</p>
                  </div>
                </div>
              </div>
              
              {/* Social Media Links */}
              <div className="mt-5">
                <h5 className="fw-bold mb-3">Follow Us</h5>
                <div className="d-flex gap-2">
                  {[
                    { icon: <FaFacebookF />, link: "#" },
                    { icon: <FaTwitter />, link: "#" },
                    { icon: <FaInstagram />, link: "#" },
                    { icon: <FaLinkedinIn />, link: "#" }
                  ].map((social, i) => (
                    <a 
                      key={i}
                      href={social.link} 
                      className="btn btn-primary rounded-circle d-flex align-items-center justify-content-center shadow-sm hover-scale" 
                      style={{ width: '45px', height: '45px' }}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="col-lg-8" data-aos="fade-up" data-aos-delay="100">
              <div className="bg-white p-5 rounded-4 shadow-sm h-100">
                <h3 className="fw-bold mb-4">Send Us A Message</h3>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="small fw-bold text-muted mb-2">Your Name</label>
                      <input 
                        type="text" 
                        className={`form-control bg-light border-0 py-3 ${errors.name ? 'is-invalid' : ''}`}
                        placeholder="Enter your name"
                        {...register("name", { required: "Name is required" })}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="small fw-bold text-muted mb-2">Email Address</label>
                      <input 
                        type="email" 
                        className={`form-control bg-light border-0 py-3 ${errors.email ? 'is-invalid' : ''}`}
                        placeholder="Enter your email"
                        {...register("email", { 
                          required: "Email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address"
                          }
                        })}
                      />
                    </div>
                    <div className="col-12">
                      <label className="small fw-bold text-muted mb-2">Subject</label>
                      <input 
                        type="text" 
                        className={`form-control bg-light border-0 py-3 ${errors.subject ? 'is-invalid' : ''}`}
                        placeholder="Enter subject"
                        {...register("subject", { required: "Subject is required" })}
                      />
                    </div>
                    <div className="col-12">
                      <label className="small fw-bold text-muted mb-2">Message</label>
                      <textarea 
                        className={`form-control bg-light border-0 py-3 ${errors.message ? 'is-invalid' : ''}`}
                        rows="5" 
                        placeholder="Write your message here..."
                        {...register("message", { required: "Message is required" })}
                      ></textarea>
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow-sm transition-all hover-scale">
                        Send Message <FaPaperPlane className="ms-2" />
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          
          {/* Google Map Section */}
          <div className="mt-5 pt-5" data-aos="zoom-in">
            <div className="rounded-4 overflow-hidden shadow-sm" style={{ height: '400px' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108911.77583641753!2d74.223067184277!3d31.455018610313495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919015f2081f211%3A0x6b6284f18d727b14!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1716644500000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="Office Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
