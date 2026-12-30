import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Home/Home.css';

function Adminheader({ isOpen, onClose, onOpen }) {
  return (
    <>
      {/* ===== MOBILE TOP NAVBAR (hidden on desktop) ===== */}
      <nav
        className="navbar navbar-light bg-light d-lg-none fixed-top px-3 shadow-sm"
        style={{ zIndex: 1030 }}
      >
        <button
          className="navbar-toggler"
          type="button"
          onClick={onOpen}
          aria-label="Toggle sidebar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <span className="h1 fw-bold d-flex align-items-end" style={{ color: '#082964' }}>
          <img
              src={require("../../assets/img/gabrielogos.png")}
              alt="Gabriel_Industrial_Solutions"
              style={{ height: "40px" }}
              className="me-2"
            />
          Admin</span>
      </nav>

      {/* ===== BACKDROP (mobile only) ===== */}
      {isOpen && (
        <div
          className="offcanvas-backdrop fade show d-lg-none"
          style={{ zIndex: 1040 }}
          onClick={onClose}
        ></div>
      )}

      {/* ===== SIDEBAR ===== */}
      <div
        className={`flex-column flex-shrink-0 p-3 ${isOpen ? 'd-flex' : 'd-none'
          } d-lg-flex`}
        style={{
          width: '250px',
          backgroundColor: '#E3EBFE',
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100vh',
          overflowY: 'auto',
          zIndex: 1050,
        }}
      >
        {/* Close button (mobile only) */}
        <div className="d-flex justify-content-end d-lg-none mb-2">
          <button
            type="button"
            className="btn-close"
            onClick={onClose}
            aria-label="Close"
          ></button>
        </div>

        <Link
          className="nav-link mt-1 mb-1 active text-dark"
          aria-current="page"
          to="/"
          onClick={onClose}
        >
          <h5 className="fw-bold fs-4 px-3 pt-3 mt-4">
            <img
              src={require("../../assets/img/gabrielogos.png")}
              alt="Gabriel_Industrial_Solutions"
              style={{ height: "40px" }}
              className="me-2"
            />
            Admin
          </h5>
        </Link>

        <ul className="nav flex-column">
          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/logindetails" onClick={onClose}>
              <i className="fas fa-address-book me-2"></i> Login details
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/registerdetails" onClick={onClose}>
              <i className="fas fa-user-plus me-2"></i> Registerdetails
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/contactdetails" onClick={onClose}>
              <i className="fas fa-address-book me-2"></i> Contactdetails
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/productcontent" onClick={onClose}>
              <i className="fas fa-box-open me-2"></i> Productcontent
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/productsdetails" onClick={onClose}>
              <i className="fas fa-boxes me-2"></i> Productsdetails
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 active text-dark" to="/" onClick={onClose}>
              <i className="fas fa-sign-out-alt me-2"></i> Logout
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Adminheader;