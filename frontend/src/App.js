import logo from './logo.svg';
import './App.css';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import Products from './Pages/Products/Products';
import Articles from './Pages/Articles/Articles';
import Contact from './Pages/Contact/Contact';
import Adminheader from './Pages/Adminpage/Adminheader';
import Login from './Pages/Login/Login';
import Register from './Pages/Register/Register';
import Header from './Pages/Header/Header';
import Footer from './Pages/Footer/Footer';


// Admin Pages
import Logindetails from './Pages/Adminpage/Logindetails';
import Registerdetails from './Pages/Adminpage/Registerdetails';
import Contactdetails from './Pages/Adminpage/Contactdetails';
import Productcontent from './Pages/Adminpage/Productcontent';
import Productsdetails from './Pages/Adminpage/Productsdetails';

function App() {

      const location = useLocation();
      const normalizedPath = location.pathname.toLowerCase().replace(/\/+$/, '');
      const adminPaths = ['/logindetails', '/registerdetails', '/contactdetails', '/productcontent', '/productsdetails'];
      const hiddenPaths = [...adminPaths];

      const isAdminPage = adminPaths.includes(normalizedPath);
      const showFooter = !hiddenPaths.includes(normalizedPath);

      const routes = (
            <Routes>
                  <Route path='/' element={< Home />}></Route>
                  <Route path='/about' element={< About />}></Route>
                  <Route path='/products' element={< Products />}></Route>
                  <Route path='/articles' element={< Articles />}></Route>
                  <Route path='/contact' element={< Contact />}></Route>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
        

                  {/* Admin Pages */}
                  <Route path="/logindetails" element={<Logindetails />} />
                  <Route path="/registerdetails" element={<Registerdetails />} />
                  <Route path="/contactdetails" element={<Contactdetails />} />
                  <Route path="/productcontent" element={<Productcontent />} />
                  <Route path="/productsdetails" element={<Productsdetails />} />
            </Routes>
      );
      return (
            <div>
                  {/* Header */}
                  {isAdminPage ? <Adminheader /> : <Header />}

                  <div className={isAdminPage ? 'd-flex' : ''}>
                        {/* Admin content layout with margin */}
                        <div className={isAdminPage ? 'flex-grow-1' : ''} style={isAdminPage ? { marginLeft: '250px' } : {}}>
                              <div className="container-fluid ps-0 pe-0">

                                    {/* All routes */}
                                    {routes}

                                    {/* Optional footer */}
                                    {showFooter && <Footer />}
                              </div>
                        </div>
                  </div>
            </div>
      );
}
export default App;