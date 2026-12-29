import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Home/Home.css'
import { Link } from 'react-router-dom';


// Base URLs
const API_BASE = 'http://localhost:8000/api/products';
const PRODUCTS_DETAILS_BASE = 'http://localhost:8000/api/productsdetails';

function Products() {
  const [categories, setCategories] = useState([]);
  const [activeSlug, setActiveSlug] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [productList, setProductList] = useState([]);
  const [productLoading, setProductLoading] = useState(true);
  const [productError, setProductError] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE}/product-categories/`);
        setCategories(response.data);
        if (response.data.length > 0) {
          setActiveSlug(response.data[0].slug);
        }
      } catch (err) {
        console.error('Error fetching product categories:', err);
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProductLoading(true);
        const response = await axios.get(`${PRODUCTS_DETAILS_BASE}/`, {
          params: { page: 1, size: 8, ordering: 'id' }
        });
        setProductList(response.data.results);
      } catch (err) {
        console.error('Error fetching product details:', err);
        setProductError('Failed to load product showcase.');
      } finally {
        setProductLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleTabClick = (e, slug) => {
    e.preventDefault();
    setActiveSlug(slug);
  };

  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb-custom mb-3" data-aos="fade-up">
             <Link to="/" className='text-decoration-none'>Home</Link> <i class="bi bi-chevron-right mx-1"></i> Our Products
          </div>
          <h1 class="mb-5 pb-5" data-aos="fade-up" data-aos-delay="100">
            Our Products
          </h1>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}
      <div className="container py-5 mt-5" id="categories">
        <div className="row">
          <div className="col-12">
            <div className="text-center mb-5" data-aos="fade-up">
              <div className="eyebrow mb-2">Our Product Categories</div>
              <h2 className="title-lg ms-5">
                Industrial Products &amp; Solutions
              </h2>
            </div>

            {loading && (
              <div className="text-center py-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            )}

            {error && <div className="alert alert-danger">{error}</div>}

            {!loading && !error && categories.length === 0 && (
              <div className="text-center text-muted py-5">
                No product categories available.
              </div>
            )}

            {!loading && !error && categories.length > 0 && (
              <div className="row">
                <div className="col-md-3 col-lg-3 ">
                  <div className="list-group shadow rounded" id="list-tab" role="tablist">
                    {categories.map((cat) => (
                      <a
                        key={cat.id}
                        className={`list-group-item list-group-item-action pt-3 pb-3 ${
                          activeSlug === cat.slug ? 'active' : ''
                        }`}
                        id={`list-${cat.slug}-list`}
                        href={`#list-${cat.slug}`}
                        role="tab"
                        aria-controls={`list-${cat.slug}`}
                        aria-selected={activeSlug === cat.slug}
                        onClick={(e) => handleTabClick(e, cat.slug)}
                      >
                        {cat.name}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="col-md-9 col-lg-9 mt-3 ">
                  <div className="tab-content ms-4 " id="nav-tabContent">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        className={`tab-pane fade ${
                          activeSlug === cat.slug ? 'show active' : ''
                        }`}
                        id={`list-${cat.slug}`}
                        role="tabpanel"
                        aria-labelledby={`list-${cat.slug}-list`}
                      >
                        <h3>Available Products</h3>
                        <ul className="list-group">
                          {cat.products.length > 0 ? (
                            cat.products.map((product) => (
                              <li
                                key={product.id}
                                className="ps-0 list-group-item border-0"
                              >
                                <i class="bi bi-chevron-right mx-1"></i>{product.name}
                                {product.description && (
                                  <small className="d-block text-muted">
                                    {product.description}
                                  </small>
                                )}
                              </li>
                            ))
                          ) : (
                            <li className="ms-3 text-muted">
                              No products in this category yet.
                            </li>
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= PRODUCT SHOWCASE (DYNAMIC) ================= */}
      <section className="section" style={{ background: '#f9fafb' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="eyebrow mb-2">Our Product Range</div>
            <h2 className="title-lg">Industrial Products</h2>
          </div>

          {productLoading && (
            <div className="text-center py-5">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}

          {productError && (
            <div className="alert alert-danger">{productError}</div>
          )}

          {!productLoading && !productError && productList.length === 0 && (
            <div className="text-center text-muted py-5">
              No products available in the showcase yet.
            </div>
          )}

          {!productLoading && !productError && productList.length > 0 && (
            <div className="row g-4">
              {productList.map((product) => (
                <div key={product.id} className="col-lg-3 col-md-6">
                  <div className="showcase-card">
                    <img
                      src={product.image_url || product.image}
                      alt={product.name}
                    />
                    <div className="info">
                      <h4>{product.name}</h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= CTA BAND ================= */}
      <section
        className="cta-band"
        style={{
          backgroundImage: `url(${require('../../assets/img/productimg.avif')})`,
        }}
      >
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8" data-aos="fade-up">
              <div className="eyebrow mb-2">Product Enquiries &amp; Support</div>
              <h2 className="title-lg text-white mb-3">
                Need Help Finding the Right Product?
              </h2>
              <p
                className="text-white-50 mb-0"
                style={{ maxWidth: '620px' }}
              >
                Contact Gabriel Industrial Solutions for flow meters, RO
                membranes, water treatment products, industrial valves,
                instrumentation, multiport valves, and industrial consumables.
                Share your application requirements with our team.
              </p>
            </div>
            <div
              className="col-lg-4 text-lg-end"
              data-aos="fade-up"
              data-aos-delay="150"
            >
               <Link to="/contact" className='btn btn-brand px-4 py-2'>Get A Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
