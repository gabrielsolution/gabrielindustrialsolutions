import React from 'react'
import '../Home/Home.css'
import { Link } from 'react-router-dom';


function Articles() {
  return (
    <div>
      {/* <!-- PAGE HERO --> */}
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb-custom mb-3" data-aos="fade-up">
             <Link to="/" className='text-decoration-none'>Home</Link> <i class="bi bi-chevron-right mx-1"></i> Articles
          </div>
          <h1 data-aos="fade-up" data-aos-delay="100" className='mb-5 pb-5'>Industries We Serve</h1>
        </div>
      </section>

      {/* <!-- ARTICLES --> */}
      <section class="section">
        <div class="container">
          <div class="text-center mb-5" >
            <div class="eyebrow mb-2">Our Articles</div>
            <h2 class="title-lg">Latest Insights &amp; Guides</h2>
          </div>


          <div class="row g-4" >

            {/* <!-- Chemical & Petrochemical --> */}
            <div class="col-lg-4 col-md-6" >
              <div class="article-card">
                <img src={require("../../assets/img/services/ChemicalandPetrochemical.jpg")} alt="Chemical and Petrochemical Industries"/>
                  <div class="info">
                    <h4>Chemical &amp; Petrochemical Industries</h4>
                    <p>Industrial valves, flow meters, and process instruments for chemical handling and petrochemical plant operations.</p>
                    <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                  </div>
              </div>
            </div>

            {/* <!-- Oil & Gas --> */}
            <div class="col-lg-4 col-md-6" >
              <div class="article-card">
                <img src={require("../../assets/img/services/OilandGas.jpg")} alt="Oil and Gas Industries"/>
                  <div class="info">
                    <h4>Oil &amp; Gas Industries</h4>
                    <p>Flow measurement, industrial valves, pressure instruments, and process accessories for oil and gas operations.</p>
                    <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                  </div>
              </div>
            </div>

            {/* <!-- Water & Wastewater --> */}
            <div class="col-lg-4 col-md-6" >
              <div class="article-card">
                <img src={require("../../assets/img/services/Waterand Wastewater Treatment.webp")} alt="Water and Wastewater Treatment"/>
                  <div class="info">
                    <h4>Water &amp; Wastewater Treatment</h4>
                    <p>RO membranes, filtration products, dosing pumps, and monitoring instruments for water and wastewater treatment plants.</p>
                    <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                  </div>
              </div>
            </div>

            {/* <!-- Industrial Automation --> */}
            <div class="col-lg-4 col-md-6">
              <div class="article-card">
                <img src={require("../../assets/img/services/Industrialautomation.webp")} alt="Industrial Automation and Engineering"/>
                  <div class="info">
                    <h4>Industrial Automation &amp; Engineering</h4>
                    <p>Flow meters, valves, instruments, and automation solutions for industrial engineering and process systems.</p>
                    <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                  </div>
              </div>
            </div>

            {/* <!-- Agriculture --> */}
            <div class="col-lg-4 col-md-6" >
              <div class="article-card">
                <img src={require("../../assets/img/services/agricultural.webp")} alt="Agriculture and Irrigation"/>
                  <div class="info">
                    <h4>Agriculture &amp; Irrigation</h4>
                    <p>Flow meters and irrigation-related valves and water management products for agricultural applications.</p>
                    <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                  </div>
              </div>
            </div>

            {/* <!-- Pharmaceutical --> */}
            <div class="col-lg-4 col-md-6" >
              <div class="article-card">
                <img src={require("../../assets/img/services/Pharmaceutical.webp")} alt="Pharmaceutical Industries"/>
                  <div class="info">
                    <h4>Pharmaceutical Industries</h4>
                    <p>Water treatment equipment, flow measurement products, and process instruments for pharmaceutical facilities.</p>
                    <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                  </div>
              </div>
            </div>

            {/* <!-- Textile & Manufacturing --> */}
            <div class="col-lg-4 col-md-6" >
              <div class="article-card">
                <img src={require("../../assets/img/services/Textileindustrial.jpg")} alt="Textile and Manufacturing"/>
                  <div class="info">
                    <h4>Textile &amp; Manufacturing</h4>
                    <p>Industrial valves, flow meters, instrumentation, and consumables for textile and manufacturing operations.</p>
                    <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                  </div>
              </div>
            </div>

            {/* <!-- Power & Energy --> */}
            <div class="col-lg-4 col-md-6" >
              <div class="article-card">
                <img src={require("../../assets/img/services/Thermalpowerplant.webp")} alt="Power and Energy Industries"/>
                  <div class="info">
                    <h4>Power &amp; Energy Industries</h4>
                    <p>Flow measurement, industrial valves, and instrumentation products for power generation and energy facilities.</p>
                    <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                  </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* <!-- CTA BAND --> */}
      <section class="cta-band"
        style={{ backgroundImage: `url(${require('../../assets/img/productimg.avif')})` }}>
        <div class="container">
          <div class="row align-items-center g-4">
            <div class="col-lg-8" data-aos="fade-up">
              <div class="eyebrow mb-2">Need Expert Advice?</div>
              <h2 class="title-lg text-white mb-3">Talk To Our Technical Team</h2>
              <p class="text-white-50 mb-0" style={{maxWidth:"620px"}}>Have a question about product selection or
                maintenance? Our team is here to help you choose the right solution for your industry.</p>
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

export default Articles
