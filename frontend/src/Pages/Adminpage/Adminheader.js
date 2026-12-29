import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Home/Home.css';

function Adminheader() {

  return (
    <div className="sidebar position-fixed vh-100" style={{ zIndex: 1000, backgroundColor: '#E3EBFE' }}>
      <div className="p-3">
        <Link className="nav-link mt-1 mb-1 active text-dark" aria-current="page" to="/">
          <h5 className="fw-bold fs-4 px-3 pt-3 mt-4"><img src={require("../../assets/img/gabrielogos.png")} alt="Gabriel_Industrial_Solutions"  style={{height:"40px"}} class="me-2" />Admin</h5>
        </Link>
        <ul className="nav flex-column">

          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/logindetails">
              <i className="fas fa-address-book me-2"></i> Login details
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/registerdetails">
              <i className="fas fa-user-plus me-2"></i> Registerdetails
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/contactdetails">
              <i className="fas fa-address-book me-2"></i> Contactdetails
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/productcontent">
              <i className="fas fa-box-open me-2"></i> Productcontent
            </Link>
          </li>


          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 text-dark" to="/productsdetails">
              <i className="fas fa-boxes me-2"></i> Productsdetails
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link mt-1 mb-1 active text-dark" to="/">
              <i className="fas fa-sign-out-alt me-2"></i> Logout
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Adminheader;
