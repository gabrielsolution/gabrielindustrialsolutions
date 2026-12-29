import React from 'react'
import '../Home/Home.css'
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <div>
      <footer>
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <Link to="/" className='navbar-brand text-decoration-none'><img src={require("../../assets/img/gabrielogos.png")} alt="Gabriel_Industrial_Solutions"  style={{height:"40px"}} class="me-2 " />Gabriel Industrial Solutions</Link>
              <p class="small pt-2">We supply flow meters, water meters, RO membranes, water treatment equipment, industrial valves, instrumentation, multiport valves, and industrial consumables for diverse industrial applications.</p>
              <div class="footer-social mt-3">
                <a href="#"><i class="bi bi-facebook"></i></a>
                <a href="#"><i class="bi bi-instagram"></i></a>
                <a href="#"><i class="bi bi-twitter-x"></i></a>
                <a href="#"><i class="bi bi-linkedin"></i></a>
              </div>
            </div>
            <div class="col-lg-2 col-6">
              <h5>Our Links</h5>
              <ul>
                <li><Link to="/" className='text-white text-decoration-none'>Home</Link></li>
                <li><Link to="/about" className='text-white text-decoration-none'>About</Link></li>
                <li><Link to="/products" className='text-white text-decoration-none'>Products</Link></li>
                <li><Link to="/articles" className='text-white text-decoration-none'>Articles</Link></li>
                <li><Link to="/contact" className='text-white text-decoration-none'>Contact</Link></li>
              </ul>
            </div>
            <div class="col-lg-3 col-6">
              <h5>Our Products</h5>
              <ul>
                <li><Link to="/products" className='text-white text-decoration-none' >Flow Meters</Link></li>
                <li><Link to="/products" className='text-white text-decoration-none'>RO Membranes</Link></li>
                <li><Link to="/products" className='text-white text-decoration-none'>Industrial Valves</Link></li>
                <li><Link to="/products" className='text-white text-decoration-none'>Industrial Accessories</Link></li>
                <li><Link to="/products" className='text-white text-decoration-none'>Multiport Valves</Link></li>
                <li><Link to="/products" className='text-white text-decoration-none'>Industrial Consumables</Link></li>
              </ul>
            </div>
            <div class="col-lg-3">
              <h5>Newsletter</h5>
              <p class="small">Get product updates and industry insights straight to your inbox.</p>
              <form class="d-flex gap-2" onsubmit="event.preventDefault();this.reset();alert('Subscribed!');">
                <input type="email" class="form-control form-control-sm" placeholder="Email address" required />
                <button class="btn btn-brand btn-sm px-3 text-white">Go</button>
              </form>
              <p class="small mt-3 mb-0"><i class="bi bi-telephone me-1"></i> +91 8220351607</p>
              <p class="small"><i class="bi bi-envelope me-1"></i> gabrielindustrialsolutions@gmail.com</p>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>Copyright © <span id="year"></span> Gabriel Industrial Solutions. All rights reserved.</span>
            <div>
              <a href="#" class="me-3">Privacy Policy</a>
              <a href="#" class="me-3">Help Desk</a>
              <a href="#">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
