import React from 'react'
import '../Home/Home.css'
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div>
      <nav class="navbar navbar-expand-lg fixed-top py-3">
        <div class="container">
          <Link to="/" className='navbar-brand text-decoration-none'><img src={require("../../assets/img/gabrielogos.png")} alt="Gabriel_Industrial_Solutions"  style={{height:"40px"}} class="me-2" />Gabriel Industrial Solutions</Link>
          <button class="navbar-toggler border-0 text-white" type="button" data-bs-toggle="collapse"
            data-bs-target="#navMenu">
            <i class="bi bi-list fs-2 text-white"></i>
          </button>
          <div class="collapse navbar-collapse" id="navMenu">
            <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li class="nav-item"><Link to="/" className='text-white text-decoration-none'>Home</Link></li>
              <li class="nav-item"><Link to="/about" className='text-white text-decoration-none ms-4'>About</Link></li>
              <li class="nav-item"><Link to="/products" className='text-white text-decoration-none ms-4'>Products</Link></li>
              <li class="nav-item"><Link to="/articles" className='text-white text-decoration-none ms-4'>Articles</Link></li>
              <li class="nav-item"><Link to="/contact" className='text-white text-decoration-none ms-4'>Contact</Link></li>
              <li class="nav-item"><Link to="/login" className='text-white text-decoration-none ms-4'>Login</Link></li>
              <li class="nav-item"><Link to="/register" className='text-white text-decoration-none ms-4'>Register</Link></li>
              <li class="nav-item ms-lg-3"><Link to="/contact" className='btn btn-brand btn-sm px-3 text-white ms-4'>Get a Quote</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Header
