import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [registered, setRegistered] = useState(true);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setMessage('');
    };

    const handleEmailBlur = async () => {
        const email = formData.email.trim();
        if (!email) return;

        try {
            const res = await axios.post(
                'http://localhost:8000/api/logins/check/',
                { email }
            );

            if (!res.data.exists) {
                setRegistered(false);
                setMessage('This email is not registered. Please register first.');
            } else {
                setRegistered(true);
                setMessage('');
            }
        } catch (err) {
            console.error('Error checking email:', err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!registered) {
            setMessage('Please register first before logging in.');
            return;
        }

        try {
            setLoading(true);
            setMessage('');

            const res = await axios.post(
                'http://localhost:8000/api/logins/verify/',
                formData
            );

            // ✅ Admin email → LoginDetails page
            if (res.data.is_admin) {
                navigate('/logindetails', { state: res.data });
            } else {
                // ✅ Any other user → Home page
                navigate('/');
            }
        } catch (err) {
            setMessage(
                err.response?.data?.detail ||
                'Login failed. Please check your credentials.'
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
                        <i className="bi bi-chevron-right mx-1"></i> Login
                    </div>
                    <h1 className="mb-5 pb-5">Login</h1>
                </div>
            </section>

            <div className="col-lg-4 mx-auto mt-5 mb-5 pt-4 pb-4">
                <div className="text-center">
                    <h2>Login</h2>
                </div>

                <form className="mt-4 mb-5 pb-5" onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={handleEmailBlur}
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
                        <div className="alert alert-danger">{message}</div>
                    )}

                    <div className="d-flex gap-2">
                        <p>New Here?</p>
                        <Link to="/register">Register</Link>
                    </div>

                    <div className="text-center">
                        <button
                            className="btn btn-primary"
                            type="submit"
                            disabled={loading || !registered}
                        >
                            {loading ? 'Verifying...' : 'Login'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;