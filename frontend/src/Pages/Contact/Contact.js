import React, { useState } from 'react';
import axios from 'axios';
import '../Home/Home.css'
import { Link } from 'react-router-dom';


function Contact() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    product_interest: '',
    message: '',
  });

  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setSuccess('');

    try {
      setLoading(true);

      const payload = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        name: `${formData.first_name} ${formData.last_name}`.trim(),
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        product_interest: formData.product_interest,
        subject: formData.product_interest || 'General Enquiry',
        message: formData.message,
      };

      await axios.post('http://localhost:8000/api/contacts/', payload);

      setSuccess('Your enquiry has been sent successfully! We will respond within one business day.');
      setFormData({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        company: '',
        product_interest: '',
        message: '',
      });

    } catch (err) {
      const data = err.response?.data || {};
      const firstError =
        data.first_name?.[0] ||
        data.last_name?.[0] ||
        data.name?.[0] ||
        data.email?.[0] ||
        data.phone?.[0] ||
        data.company?.[0] ||
        data.product_interest?.[0] ||
        data.subject?.[0] ||
        data.message?.[0] ||
        data.detail ||
        'Something went wrong. Please try again.';
      setMessage(firstError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb-custom mb-3" data-aos="fade-up">
            <Link to="/" className='text-decoration-none'>Home</Link> <i class="bi bi-chevron-right mx-1"></i>Contact Us
          </div>
          <h1 data-aos="fade-up" data-aos-delay="100" class="pb-5 mb-5">Contact Gabriel Industrial Solutions</h1>
        </div>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="section-sm">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div className="contact-info-card">
                <div className="icon"><i className="bi bi-geo-alt"></i></div>
                <h4>Location</h4>
                <p>Gabriel Industrial Solutions<br />Industrial Area, India</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="150">
              <div className="contact-info-card">
                <div className="icon"><i className="bi bi-telephone"></i></div>
                <h4>Phone</h4>
                <p><a href="tel:+918220351607">+91 8220351607</a></p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div className="contact-info-card">
                <div className="icon"><i className="bi bi-envelope"></i></div>
                <h4>Email</h4>
                <p><a href="mailto:gabrielindustrialsolutions@gmail.com">gabrielindustrialsolutions@gmail.com</a></p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="250">
              <div className="contact-info-card">
                <div className="icon"><i className="bi bi-clock"></i></div>
                <h4>Working Hours</h4>
                <p>Mon – Fri: 9:00 AM – 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM + DETAILS */}
      <section className="section" id="contactForm" style={{ background: '#f9fafb' }}>
        <div className="container">
          <div className="contact-wrap p-4 p-lg-5" data-aos="fade-up">
            <div className="row g-5">
              <div className="col-lg-5">
                <div className="eyebrow mb-2 text-white">Contact Us</div>
                <h2 className="title-lg text-white mb-3">Send Us A Message</h2>
                <p className="text-white-50 mb-4">
                  Fill out the form and our team will get back to you within one business day
                  with the right product recommendation and pricing.
                </p>

                <div className="contact-info d-flex flex-column gap-4">
                  <div className="d-flex gap-3">
                    <i className="bi bi-telephone text-warning fs-4"></i>
                    <div>
                      <h5 className="text-white mb-1" style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', textTransform: 'none' }}>Phone</h5>
                      <p className="text-white-50 mb-0"><a href="tel:+918220351607" className="text-white-50 text-decoration-none">+91 8220351607</a></p>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <i className="bi bi-envelope text-warning fs-4"></i>
                    <div>
                      <h5 className="text-white mb-1" style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', textTransform: 'none' }}>Email</h5>
                      <p className="text-white-50 mb-0"><a href="mailto:gabrielindustrialsolutions@gmail.com" className="text-white-50 text-decoration-none">gabrielindustrialsolutions@gmail.com</a></p>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <i className="bi bi-geo-alt text-warning fs-4"></i>
                    <div>
                      <h5 className="text-white mb-1" style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', textTransform: 'none' }}>Location</h5>
                      <p className="text-white-50 mb-0">Gabriel Industrial Solutions, Industrial Area, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <form id="contactFormEl" className="row g-3" onSubmit={handleSubmit} noValidate>
                  <div className="col-md-6">
                    <label>First Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="first_name"
                      value={formData.first_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="last_name"
                      value={formData.last_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label>Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label>Phone</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label>Company</label>
                    <input
                      type="text"
                      className="form-control"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Product Interest — now a text box */}
                  <div className="col-md-6">
                    <label>Product Interest</label>
                    <input
                      type="text"
                      className="form-control"
                      name="product_interest"
                      value={formData.product_interest}
                      onChange={handleChange}
                      placeholder="e.g. Industrial Valves, Flow Meters..."
                    />
                  </div>

                  <div className="col-12">
                    <label>Your Requirements *</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      name="message"
                      placeholder="Tell us about your requirements, quantities, or application details..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  {message && (
                    <div className="col-12">
                      <div className="alert alert-danger mb-0">{message}</div>
                    </div>
                  )}
                  {success && (
                    <div className="col-12">
                      <div className="alert alert-success mb-0">{success}</div>
                    </div>
                  )}

                  <div className="col-12">
                    <button type="submit" className="btn btn-brand w-100 py-2" disabled={loading}>
                      {loading ? 'Sending...' : 'Submit Enquiry'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="section-sm">
        <div className="container">
          <div className="text-center mb-4" data-aos="fade-up">
            <div className="eyebrow mb-2">Find Us</div>
            <h2 className="title-lg">Our Location</h2>
          </div>
          <div data-aos="fade-up" data-aos-delay="150">
            <iframe
              className="map-frame"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1506.3047408855875!2d77.7501848562212!3d8.71772972489469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0411625053c519%3A0xad791b361b359a4d!2sTirunelveli%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1798542126161!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section
        className="cta-band"
        style={{
          backgroundImage: `url(${require('../../assets/img/productimg.avif')})`,
        }}
      >
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8" data-aos="fade-up">
              <div className="eyebrow mb-2">Prefer To Talk?</div>
              <h2 className="title-lg text-white mb-3">Call Us For Quick Assistance</h2>
              <p className="text-white-50 mb-0" style={{ maxWidth: '620px' }}>
                Our technical team is available Monday to Saturday to help you choose the right
                valves, flow meters, RO membranes, and dosing pumps.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end" data-aos="fade-up" data-aos-delay="150">
              <a href="tel:+918220351607" className="btn btn-brand px-4 py-2">
                <i className="bi bi-telephone me-2"></i>+91 8220351607
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;