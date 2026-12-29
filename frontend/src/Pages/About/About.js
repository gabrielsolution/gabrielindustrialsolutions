import React from 'react'
import '../Home/Home.css'
import { Link } from 'react-router-dom';

function About() {
  return (
    <div>

      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb-custom mb-3" data-aos="fade-up">
            <Link to="/" className='text-decoration-none'>Home</Link> <i class="bi bi-chevron-right mx-1"></i> About
          </div>
          <h1 data-aos="fade-up" data-aos-delay="100" class="mb-5 pb-5">About Gabriel Industrial Solutions</h1>
        </div>
      </section>


      <section class="section" id="story">
        <div class="container">
          <div class="row align-items-center g-5">
            <div class="col-lg-6" data-aos="fade-up">
              <div class="position-relative">
                <img src={require("../../assets/img/gabrielIndustrial.webp")} alt="Gabriel_Industrial_Solutions" class="about-img-main"/>
              </div>
            </div>
            <div class="col-lg-6" data-aos="fade-up" data-aos-delay="150">
              <div class="eyebrow mb-2">Our Story</div>
              <h2 class="title-lg mb-3">Gabriel Industrial Solutions</h2>
              <p class="lead-muted mb-4">Gabriel Industrial Solutions supplies a range of industrial products for process industries, water and wastewater treatment facilities, manufacturing units, and other industrial applications.</p>
              <p class="lead-muted mb-4">Our product range includes flow meters and water meters, RO membranes and water treatment equipment, industrial valves, instruments and accessories, multiport valves, and industrial consumables. We aim to help customers source the products they need for reliable plant operations and process requirements.</p>
              <ul class="check-list mb-4">
                <li><i class="bi bi-check-circle-fill"></i> Flow measurement and water treatment products</li>
                <li><i class="bi bi-check-circle-fill"></i> Industrial valves, instruments, and accessories</li>
                <li><i class="bi bi-check-circle-fill"></i> Multiport valves and industrial consumables</li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      <section class="section">
        <div class="container">
          <div class="text-center mb-5" data-aos="fade-up">
            <div class="eyebrow mb-2">What Drives Us</div>
            <h2 class="title-lg">Mission, Vision &amp; Values</h2>
          </div>
          <div class="row g-4">
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="value-card">
                <div class="icon"><i class="bi bi-bullseye"></i></div>
                <h4>Our Mission</h4>
                <p class="text-start">To provide industrial customers with access to dependable flow measurement, water treatment, valve, instrumentation, and consumable products for their operational needs.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="value-card">
                <div class="icon"><i class="bi bi-eye"></i></div>
                <h4>Our Vision</h4>
                <p class="text-start">To be a trusted industrial supply partner, recognized for a comprehensive product range, responsive service, and a customer-focused approach.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="value-card">
                <div class="icon"><i class="bi bi-heart"></i></div>
                <h4>Our Values</h4>
                <p class="text-start">Quality, integrity, product knowledge, dependable support, and lasting customer relationships guide the way we serve industrial requirements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section class="section mt-5 pt-5" id="categories" style={{ background: "#f9fafb" }}>
        <div class="container">
          <div class="text-center mb-5" data-aos="fade-up">
            <div class="eyebrow mb-2">What We Supply</div>
            <h2 class="title-lg">Our Product Coverage</h2>
          </div>
          <div class="row g-4">
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="value-card" style={{ textAlign: "left" }}>
                <div class="icon"><i class="bi bi-speedometer2"></i></div>
                <h4>Flow Meters &amp; Water Meters</h4>
                <p>Electromagnetic flow meters, digital flow meters, and analogue flow meters for precise flow measurement in industrial and water applications.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="value-card" style={{ textAlign: "left" }}>
                <div class="icon"><i class="bi bi-water"></i></div>
                <h4>RO Membranes &amp; Water Treatment</h4>
                <p>RO membranes, filter cartridges, filter housings, dosing pumps, pH/conductivity meters, and RO &amp; UF control panels for water treatment systems.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="value-card" style={{ textAlign: "left" }}>
                <div class="icon"><i class="bi bi-diagram-2"></i></div>
                <h4>Industrial Valves</h4>
                <p>Ball valves, gate valves, globe valves, check valves, butterfly valves, plug valves, foot valves, control valves, and pressure safety/relief valves.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="value-card" style={{ textAlign: "left" }}>
                <div class="icon"><i class="bi bi-speedometer"></i></div>
                <h4>Industrial Instruments &amp; Accessories</h4>
                <p>Pressure gauges, industrial fittings, cable glands, and instrumentation accessories for industrial measurement and installation requirements.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="value-card" style={{ textAlign: "left" }}>
                <div class="icon"><i class="bi bi-circle-square"></i></div>
                <h4>Multiport Valves</h4>
                <p>Automatic multiport valves and manual multiport valves for filtration and water treatment applications.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="value-card" style={{ textAlign: "left" }}>
                <div class="icon"><i class="bi bi-tools"></i></div>
                <h4>Industrial Consumables</h4>
                <p>Cutting wheels, grinding wheels, flap discs, buffing wheels, emery sheets, dye penetrant, cleaner, remover, developer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section class="section">
        <div class="container">
          <div class="text-center mb-5" data-aos="fade-up">
            <div class="eyebrow mb-2">Industries We Serve</div>
            <h2 class="title-lg">Supporting Industrial Sectors</h2>
          </div>
          <div class="row g-4">
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="value-card"><div class="icon"><i class="bi bi-flask"></i></div><h4>Chemical &amp; Petrochemical</h4><p class="text-start">Industrial valves, flow measurement, and instrumentation for process applications.</p></div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="150">
              <div class="value-card"><div class="icon"><i class="bi bi-fuel-pump"></i></div><h4>Oil &amp; Gas Industries</h4><p class="text-start">Valve, measurement, and instrumentation products for industrial fluid systems.</p></div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="value-card"><div class="icon"><i class="bi bi-droplet-half"></i></div><h4>Water &amp; Wastewater</h4><p class="text-start">RO membranes, filters, dosing pumps, meters, valves, and control panels.</p></div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="250">
              <div class="value-card"><div class="icon"><i class="bi bi-cpu"></i></div><h4>Industrial Automation</h4><p class="text-start">Flow meters, control valves, gauges, and instrumentation accessories.</p></div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="value-card"><div class="icon"><i class="bi bi-flower1"></i></div><h4>Agriculture &amp; Irrigation</h4><p class="text-start">Water meters, flow measurement products, and valves for water distribution systems.</p></div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="150">
              <div class="value-card"><div class="icon"><i class="bi bi-capsule"></i></div><h4>Pharmaceutical Industries</h4><p class="text-start">Water treatment, measurement, and process control products for plant applications.</p></div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="value-card"><div class="icon"><i class="bi bi-gear"></i></div><h4>Textile &amp; Manufacturing</h4><p class="text-start">Industrial valves, flow meters, water treatment products, and consumables.</p></div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="250">
              <div class="value-card"><div class="icon"><i class="bi bi-lightning-charge"></i></div><h4>Power &amp; Energy Industries</h4><p class="text-start">Flow measurement, valves, instrumentation, and water treatment products.</p></div>
            </div>
          </div>
        </div>
      </section>


      <section class="cta-band"
        style={{ backgroundImage: `url(${require('../../assets/img/productimg.avif')})`, }}>
        <div class="container">
          <div class="row align-items-center g-4">
            <div class="col-lg-8" data-aos="fade-up">
              <div class="eyebrow mb-2">Sales &amp; Service</div>
              <h2 class="title-lg text-white mb-3">Looking for the Right Industrial Products?</h2>
              <p class="text-white-50 mb-0" style={{ maxWidth: "620px" }}>Contact Gabriel Industrial Solutions for flow meters, water treatment products, industrial valves, instrumentation, multiport valves, and industrial consumables.</p>
            </div>
            <div class="col-lg-4 text-lg-end" data-aos="fade-up" data-aos-delay="150">
              <Link to="/contact" className='btn btn-brand px-4 py-2'>Get A Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
