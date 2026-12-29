import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section class="hero" id="home">
        <div id="heroCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="5500">
          <div class="carousel-inner">


            <div class="carousel-item active">
              <div class="slide-bg d-flex justify-content-center align-items-center"><img src={require("../../assets/img/flowmeters.jpg")}
                alt="Flow Meters" /></div>
              <div class="container">
                <div class="eyebrow mb-2" data-aos="fade-up">Flow Meters</div>
                <h1 data-aos="fade-up" data-aos-delay="100">Accurate Flow Measurement For Industrial Applications</h1>
                <p class="my-4" data-aos="fade-up" data-aos-delay="200">Electromagnetic, digital, and analogue flow meters designed for precise and dependable measurement across industrial processes.</p>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2 me-2 '>Our Products</Link>
                  <Link to="/contact" className='text-white text-decoration-none btn btn-outline-light-brand px-4 py-2 me-2 '>Contact Us</Link>
                </div>
              </div>
            </div>


            <div class="carousel-item">
              <div class="slide-bg d-flex justify-content-center align-items-center"><img src={require("../../assets/img/romembranes.jpg")}
                alt="RO Membranes" /></div>
              <div class="container">
                <div class="eyebrow mb-2" data-aos="fade-up">RO Membranes</div>
                <h1 data-aos="fade-up" data-aos-delay="100">Complete RO & UF Water Treatment Solutions</h1>
                <p class="my-4" data-aos="fade-up" data-aos-delay="200">RO membranes, filter cartridges, filter housings, dosing pumps, pH and conductivity meters, and RO & UF control panels.</p>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2 me-2 '>Our Products</Link>
                  <Link to="/contact" className='text-white text-decoration-none btn btn-outline-light-brand px-4 py-2 me-2 '>Contact Us</Link>
                </div>
              </div>
            </div>


            <div class="carousel-item">
              <div class="slide-bg d-flex justify-content-center align-items-center"><img src={require("../../assets/img/Industrialvalves.webp")}
                alt="Industrial Valves" /></div>
              <div class="container">
                <div class="eyebrow mb-2" data-aos="fade-up">Industrial Valves</div>
                <h1 data-aos="fade-up" data-aos-delay="100">Reliable Industrial Valves For Process Control</h1>
                <p class="my-4" data-aos="fade-up" data-aos-delay="200">A comprehensive range of ball, gate, globe, check, butterfly, plug, foot, control, and pressure safety/relief valves.</p>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2 me-2 '>Our Products</Link>
                  <Link to="/contact" className='text-white text-decoration-none btn btn-outline-light-brand px-4 py-2 me-2 '>Contact Us</Link>
                </div>
              </div>
            </div>


            <div class="carousel-item">
              <div class="slide-bg d-flex justify-content-center align-items-center"><img
                src={require("../../assets/img/ChemicaldosingPumps.jpg")} alt="Chemical Dosing Pump" /></div>
              <div class="container">
                <div class="eyebrow mb-2" data-aos="fade-up">Chemical Dosing Pump</div>
                <h1 data-aos="fade-up" data-aos-delay="100">Accurate Chemical Dosing For Water & Process Systems</h1>
                <p class="my-4" data-aos="fade-up" data-aos-delay="200">Dosing pumps and water treatment equipment for controlled chemical injection and dependable process operation.</p>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2 me-2 '>Our Products</Link>
                  <Link to="/contact" className='text-white text-decoration-none btn btn-outline-light-brand px-4 py-2 me-2 '>Contact Us</Link>
                </div>
              </div>
            </div>


            <div class="carousel-item">
              <div class="slide-bg d-flex justify-content-center align-items-center"><img src={require("../../assets/img/ROUFControl Panels.jpg")}
                alt="RO UF Control Panels" /></div>
              <div class="container">
                <div class="eyebrow mb-2" data-aos="fade-up">RO UF Control Panels</div>
                <h1 data-aos="fade-up" data-aos-delay="100">RO &amp; UF Control Panels For Efficient Plant Operation</h1>
                <p class="my-4" data-aos="fade-up" data-aos-delay="200">Control panels designed for RO and UF systems, supporting reliable operation, monitoring, and process control.</p>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2 me-2 '>Our Products</Link>
                  <Link to="/contact" className='text-white text-decoration-none btn btn-outline-light-brand px-4 py-2 me-2 '>Contact Us</Link>
                </div>
              </div>
            </div>


            <div class="carousel-item">
              <div class="slide-bg d-flex justify-content-center align-items-center"><img
                src={require("../../assets/img/IndustrialConsumable.webp")} alt="Industrial Consumables" /></div>
              <div class="container">
                <div class="eyebrow mb-2" data-aos="fade-up">Industrial Consumables</div>
                <h1 data-aos="fade-up" data-aos-delay="100">Industrial Consumables For Maintenance & Fabrication</h1>
                <p class="my-4" data-aos="fade-up" data-aos-delay="200">Cutting wheels, grinding wheels, flap discs, buffing wheels, emery sheets, and dye penetrant testing consumables.</p>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2 me-2 '>Our Products</Link>
                  <Link to="/contact" className='text-white text-decoration-none btn btn-outline-light-brand px-4 py-2 me-2 '>Contact Us</Link>
                </div>
              </div>
            </div>


            <div class="carousel-item">
              <div class="slide-bg d-flex justify-content-center align-items-center"><img
                src={require("../../assets/img/pHConductivityMeters.jpg")} alt="pH and Conductivity Meters" /></div>
              <div class="container">
                <div class="eyebrow mb-2" data-aos="fade-up">pH / Conductivity Meters</div>
                <h1 data-aos="fade-up" data-aos-delay="100">pH &amp; Conductivity Measurement For Water Quality</h1>
                <p class="my-4" data-aos="fade-up" data-aos-delay="200">pH and conductivity meters for monitoring water quality and supporting industrial water treatment processes.</p>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2 me-2 '>Our Products</Link>
                  <Link to="/contact" className='text-white text-decoration-none btn btn-outline-light-brand px-4 py-2 me-2 '>Contact Us</Link>
                </div>
              </div>
            </div>


            <div class="carousel-item">
              <div class="slide-bg d-flex justify-content-center align-items-center"><img
                src={require("../../assets/img/AutomaticMultiportValves.jpg")} alt="Automatic Multiport Valves" /></div>
              <div class="container">
                <div class="eyebrow mb-2" data-aos="fade-up">Automatic Multiport Valves</div>
                <h1 data-aos="fade-up" data-aos-delay="100">Automatic & Manual Multiport Valves For Water Treatment</h1>
                <p class="my-4" data-aos="fade-up" data-aos-delay="200">Automatic and manual multiport valves for filtration, water softening, and water treatment applications.</p>
                <div data-aos="fade-up" data-aos-delay="300">
                  <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2 me-2 '>Our Products</Link>
                  <Link to="/contact" className='text-white text-decoration-none btn btn-outline-light-brand px-4 py-2 me-2 '>Contact Us</Link>
                </div>
              </div>
            </div>

          </div>
          <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
          <div class="carousel-indicators">
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" class="active" aria-current="true"
              aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="3" aria-label="Slide 4"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="4" aria-label="Slide 5"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="5" aria-label="Slide 6"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="6" aria-label="Slide 7"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="7" aria-label="Slide 8"></button>
          </div>
        </div>
      </section>



      <section class="section" id="about">
        <div class="container">
          <div class="row align-items-center g-5">
            <div class="col-lg-6" data-aos="fade-up">
              <div class="position-relative">
                <img src={require("../../assets/img/gabrielIndustrial.webp")} alt="Gabriel_Industrial_Solutions" class="about-img-main" />
              </div>
            </div>
            <div class="col-lg-6" data-aos="fade-up" data-aos-delay="150">
              <div class="eyebrow mb-2">About Gabriel Industrial Solutions</div>
              <h2 class="title-lg mb-3">Gabriel Industrial Solutions</h2>
              <p class="lead-muted mb-4">We supply flow meters, water meters, RO membranes, water treatment equipment, industrial valves, instrumentation, multiport valves, and industrial consumables for diverse industrial applications.</p>
              <ul class="check-list mb-4">
                <li><i class="bi bi-check-circle-fill"></i> Comprehensive range of flow meters, water meters & industrial valves</li>
                <li><i class="bi bi-check-circle-fill"></i> RO membranes, filtration products & water treatment equipment</li>
                <li><i class="bi bi-check-circle-fill"></i> Product guidance for industrial, process & water treatment requirements</li>
              </ul>
              <Link to="/about" className='text-white text-decoration-none btn btn-brand px-4 py-2'>Discover More</Link>
            </div>
          </div>
        </div>
      </section>


      <section class="section bg-light" id="products" style={{ background: "#f9fafb" }}>
        <div class="container">
          <div class="text-center mb-5" data-aos="fade-up">
            <div class="eyebrow mb-2">Our Product Categories</div>
            <h2 class="title-lg">Industrial Products &amp; Solutions</h2>
          </div>
          <div class="row g-4">

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="service-card">
                <div class="d-flex justify-content-center">
                  <div class="icon"><i class="bi bi-speedometer2"></i></div>
                </div>
                <h4 class="text-center">Flow Meters &amp; Water Meters</h4>
                <p>Electromagnetic flow meters, digital flow meters, and analogue flow meters for precise flow measurement in industrial and water applications.</p>
              </div>
            </div>


            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="service-card">
                <div class="d-flex justify-content-center"><div class="icon"><i class="bi bi-water"></i></div></div>
                <h4 class="text-center">RO Membranes &amp; Water Treatment</h4>
                <p>RO membranes, filter cartridges, filter housings, dosing pumps, pH/conductivity meters, and RO & UF control panels for water treatment systems.</p>
              </div>
            </div>


            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="service-card">
                <div class="d-flex justify-content-center"><div class="icon"><i class="bi bi-diagram-2"></i></div></div>
                <h4 class="text-center">Industrial Valves</h4>
                <p>Ball valves, gate valves, globe valves, check valves, butterfly valves, plug valves, foot valves, control valves, and pressure safety/relief valves.</p>
              </div>
            </div>


            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="service-card">
                <div class="d-flex justify-content-center"><div class="icon"><i class="bi bi-thermometer-half"></i></div></div>
                <h4 class="text-center">Industrial Instruments &amp; Accessories</h4>
                <p>Pressure gauges, industrial fittings, cable glands, and instrumentation accessories for industrial measurement and installation requirements.</p>
              </div>
            </div>


            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="service-card">
                <div class="d-flex justify-content-center"><div class="icon"><i class="bi bi-circle-square"></i></div></div>
                <h4 class="text-center">Multiport Valves</h4>
                <p>Automatic multiport valves and manual multiport valves for filtration and water treatment applications.</p>
              </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="service-card">
                <div class="d-flex justify-content-center"><div class="icon"><i class="bi bi-tools"></i></div></div>
                <h4 class="text-center">Industrial Consumables</h4>
                <p>Cutting wheels, grinding wheels, flap discs, buffing wheels, emery sheets, dye penetrant, cleaner, remover, developer.</p>
              </div>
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
              <h2 class="title-lg text-white mb-3">Looking For The Right Industrial Product?</h2>
              <p class="text-white-50 mb-0" style={{ maxWidth: "620px" }}>Explore our range of flow measurement products, water treatment equipment, industrial valves, instruments, multiport valves, and consumables for your operational needs.</p>
            </div>
            <div class="col-lg-4 text-lg-end" data-aos="fade-up" data-aos-delay="150">
              <Link to="/products" className='text-white text-decoration-none btn btn-brand px-4 py-2'>Get A Quote</Link>
            </div>
          </div>
        </div>
      </section>


      <section class="section" id="team">
        <div class="container">
          <div class="text-center mb-5" data-aos="fade-up">
            <div class="eyebrow mb-2">Our Products</div>
            <h2 class="title-lg">Industrial Product</h2>
          </div>
          <div class="row g-4">
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="team-card">
                <img src={require("../../assets/img/flowmeters.jpg")} alt="Flow Meters" />
                <div class="info d-flex justify-content-between align-items-center">
                  <div>
                    <h4>Flow Meters</h4>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="team-card">
                <img src={require("../../assets/img/romembranes.jpg")} alt="RO Membranes" />
                <div class="info d-flex justify-content-between align-items-center">
                  <div>
                    <h4>RO Membranes</h4>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="team-card">
                <img src={require("../../assets/img/Industrialvalves.webp")} alt="Industrial Valves" />
                <div class="info d-flex justify-content-between align-items-center">
                  <div>
                    <h4>Industrial Valves</h4>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="team-card">
                <img src={require("../../assets/img/ChemicaldosingPumps.jpg")} alt="Chemical Dosing Pump" />
                <div class="info d-flex justify-content-between align-items-center">
                  <div>
                    <h4>Chemical Dosing Pump</h4>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="team-card">
                <img src={require("../../assets/img/ROUFControl Panels.jpg")} alt="RO UF Control Panels" />
                <div class="info d-flex justify-content-between align-items-center">
                  <div>
                    <h4>RO UF Control Panels</h4>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="team-card">
                <img src={require("../../assets/img/IndustrialConsumable.webp")} alt="Industrial Consumables" />
                <div class="info d-flex justify-content-between align-items-center">
                  <div>
                    <h4>Industrial Consumables</h4>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="team-card">
                <img src={require("../../assets/img/pHConductivityMeters.jpg")} alt="pH / Conductivity Meters" />
                <div class="info d-flex justify-content-between align-items-center">
                  <div>
                    <h4>pH / Conductivity Meters</h4>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="team-card">
                <img src={require("../../assets/img/AutomaticMultiportValves.jpg")} alt="Automatic Multiport Valves" />
                <div class="info d-flex justify-content-between align-items-center">
                  <div>
                    <h4>Automatic Multiport Valves</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="testimonials" style={{ background: "#f9fafb" }}>
        <div class="container">
          <div class="text-center mb-5" data-aos="fade-up">
            <div class="eyebrow mb-2">Our Strengths</div>
            <h2 class="title-lg">Industrial Products &amp; Support</h2>
          </div>
          <div class="row g-4">
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="testimonial-card">
                <div class="quote"><i class="bi bi-quote"></i></div>
                <p>Flow measurement solutions for industrial processes, water systems, and applications that require dependable measurement.</p>
                <div class="who">
                  <img src={require("../../assets/img/flowmeasurement.avif")} alt="Client" />
                  <div>
                    <h5>Flow Measurement Solutions</h5>
                    <small>For Industrial & Water Applications</small>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="testimonial-card">
                <div class="quote"><i class="bi bi-quote"></i></div>
                <p>Water treatment products including RO membranes, filter cartridges, dosing pumps, and control panels for treatment plant requirements.</p>
                <div class="who">
                  <img src={require("../../assets/img/watertreatment.avif")} alt="Client" />
                  <div>
                    <h5>Water Treatment Solutions</h5>
                    <small>For RO & UF Treatment Systems</small>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="testimonial-card">
                <div class="quote"><i class="bi bi-quote"></i></div>
                <p>Industrial valves, pressure gauges, fittings, and instrumentation accessories for a wide range of process applications.</p>
                <div class="who">
                  <img src={require("../../assets/img/industrialvalve.avif")} alt="Client" />
                  <div>
                    <h5>Industrial Valve Solutions</h5>
                    <small>For Process & Engineering Industries</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="blog">
        <div class="container">
          <div class="d-flex flex-wrap justify-content-between align-items-end mb-5" data-aos="fade-up">
            <div>
              <div class="eyebrow mb-2">Our Service Industries</div>
              <h2 class="title-lg mb-0">Industrial Sectors</h2>
            </div>
            <Link to="/articles" className='text-white text-decoration-none btn-brand px-4 py-2 mt-3 mt-lg-0 rounded'>View All Posts</Link>
          </div>

          <div class="row g-4">
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div class="blog-card">
                <img src={require("../../assets/img/services/ChemicalandPetrochemical.jpg")} alt="Chemical and Petrochemical Industries" />
                <div class="info">
                  <h4>Chemical &amp; Petrochemical Industries</h4>
                  <p>Industrial valves, flow meters, and process instruments for chemical handling and petrochemical plant operations.</p>
                  <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div class="blog-card">
                <img src={require("../../assets/./img/services/OilandGas.jpg")} alt="Oil and Gas Industries" />
                <div class="info">
                  <h4>Oil &amp; Gas Industries</h4>
                  <p>Flow measurement, industrial valves, pressure instruments, and process accessories for oil and gas operations.</p>
                  <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="blog-card">
                <img src={require("../../assets/img/services/Waterand Wastewater Treatment.webp")} alt="Water and Wastewater Treatment" />
                <div class="info">
                  <h4>Water &amp; Wastewater Treatment</h4>
                  <p>RO membranes, filtration products, dosing pumps, and monitoring instruments for water and wastewater treatment plants.</p>
                  <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="blog-card">
                <img src={require("../../assets/img/services/Industrialautomation.webp")} alt="Industrial Automation and Engineering" />
                <div class="info">
                  <h4>Industrial Automation &amp; Engineering</h4>
                  <p>Flow meters, valves, instruments, and automation solutions for industrial engineering and process systems.</p>
                  <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="blog-card">
                <img src={require("../../assets/img/services/agricultural.webp")} alt="Agriculture and Irrigation" />
                <div class="info">
                  <h4>Agriculture &amp; Irrigation</h4>
                  <p>Flow meters and irrigation-related valves and water management products for agricultural applications.</p>
                  <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="blog-card">
                <img src={require("../../assets/img/services/Pharmaceutical.webp")} alt="Pharmaceutical Industries" />
                <div class="info">
                  <h4>Pharmaceutical Industries</h4>
                  <p>Water treatment equipment, flow measurement products, and process instruments for pharmaceutical facilities.</p>
                  <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="blog-card">
                <img src={require("../../assets/img/services/Textileindustrial.jpg")} alt="Textile and Manufacturing" />
                <div class="info">
                  <h4>Textile &amp; Manufacturing</h4>
                  <p>Industrial valves, flow meters, instrumentation, and consumables for textile and manufacturing operations.</p>
                  <a href="#" class="read">Read More <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div class="blog-card">
                <img src={require("../../assets/img/services/Thermalpowerplant.webp")} alt="Power and Energy Industries" />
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


    </div>
  )
}

export default Home
