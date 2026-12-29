import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setMessage('');
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage('');

            // 1) Save to registers table
            await axios.post(
                'http://localhost:8000/api/registers/',
                formData
            );

            // 2) Also create the Login record so the user can log in
            await axios.post(
                'http://localhost:8000/api/logins/',
                {
                    email: formData.email,
                    password: formData.password
                }
            );

            alert('Registration successful! Please log in.');

            setFormData({
                full_name: '',
                email: '',
                password: ''
            });

            // 3) Go to Login page
            navigate('/login');

        } catch (error) {
            setMessage(
                error.response?.data?.email?.[0] ||
                error.response?.data?.password?.[0] ||
                error.response?.data?.full_name?.[0] ||
                error.response?.data?.detail ||
                'Registration failed'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            <section className="page-hero">
                <div className="container">
                    <div className="breadcrumb-custom mb-3" data-aos="fade-up">
                        <Link to="/" className="text-decoration-none">Home</Link>
                        <i className="bi bi-chevron-right mx-1"></i> Register
                    </div>
                    <h1 className="mb-5 pb-5">Register</h1>
                </div>
            </section>

            <div className="container mt-5 mb-5 pt-5 pb-5">
                <div className="col-lg-4 mx-auto mb-5 pb-5">

                    <div className="text-center">
                        <h2>Register</h2>
                    </div>

                    <form className="mt-4" onSubmit={handleRegister}>

                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                className="form-control"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                placeholder="Full name"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email address</label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email address"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                minLength={8}
                                required
                            />
                        </div>

                        {message && (
                            <div className="alert alert-danger">
                                {message}
                            </div>
                        )}

                        <div className="d-flex gap-2">
                            <p>Already have an account?</p>
                            <Link to="/login">Login</Link>
                        </div>

                        <div className="text-center">
                            <button
                                className="btn btn-primary"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? 'Saving...' : 'Register'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;