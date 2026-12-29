import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function Registerdetails() {

    const location = useLocation();

    const [data, setData] = useState([]);
    const [search, setSearch] = useState('');
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    const [sortConfig, setSortConfig] = useState({
        key: 'email',
        direction: 'asc'
    });

    const [showModal, setShowModal] = useState(false);

    const [editRegister, setEditRegister] = useState({
        id: null,
        full_name: '',
        email: '',
        password: ''
    });

    const fetchData = async () => {
        try {
            const ordering =
                sortConfig.direction === 'asc'
                    ? sortConfig.key
                    : `-${sortConfig.key}`;

            const response = await axios.get(
                'http://localhost:8000/api/registers/',
                {
                    params: {
                        page: currentPage,
                        size: rowsPerPage,
                        search: search,
                        ordering: ordering
                    }
                }
            );

            setData(response.data.results);
            setTotalItems(response.data.count);

        } catch (err) {
            console.error('Error fetching registers:', err);
        }
    };

    useEffect(() => {
        fetchData();
    }, [
        currentPage,
        rowsPerPage,
        search,
        sortConfig,
        location.state
    ]);

    const handleDelete = async (id) => {

        if (!window.confirm('Are you sure you want to delete?')) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:8000/api/registers/${id}/`
            );

            if (data.length === 1 && currentPage > 1) {
                setCurrentPage(prev => prev - 1);
            } else {
                fetchData();
            }

        } catch (err) {
            console.error('Error deleting register:', err);
        }
    };

    const handleEdit = (register) => {

        setEditRegister({
            id: register.id,
            full_name: register.full_name,
            email: register.email,
            password: ''
        });

        setShowModal(true);
    };

    const handleSaveEdit = async () => {

        try {

            const updateData = {
                full_name: editRegister.full_name,
                email: editRegister.email,
                password: editRegister.password
            };

            await axios.put(
                `http://localhost:8000/api/registers/${editRegister.id}/`,
                updateData
            );

            setShowModal(false);

            setEditRegister({
                id: null,
                full_name: '',
                email: '',
                password: ''
            });

            fetchData();

        } catch (err) {
            console.error('Error updating register:', err);
            alert('Failed to update register');
        }
    };

    const handleSort = (key) => {

        setSortConfig(prev => ({
            key,
            direction:
                prev.key === key && prev.direction === 'asc'
                    ? 'desc'
                    : 'asc'
        }));

        setCurrentPage(1);
    };

    const getSortIcon = (key) => {

        if (sortConfig.key !== key) {
            return <i className="bi bi-arrow-down-up ms-1"></i>;
        }

        return sortConfig.direction === 'asc'
            ? <i className="bi bi-arrow-up ms-1"></i>
            : <i className="bi bi-arrow-down ms-1"></i>;
    };

    const totalPages = Math.ceil(totalItems / rowsPerPage);

    const startEntry =
        totalItems === 0
            ? 0
            : (currentPage - 1) * rowsPerPage + 1;

    const endEntry = Math.min(
        currentPage * rowsPerPage,
        totalItems
    );

    return (

        <div className="container mt-5">

            <div className="d-flex align-items-center justify-content-between mb-4">

                <h4>Register Details</h4>

                <input
                    type="text"
                    className="form-control w-auto"
                    placeholder="Search by name or email"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                />

            </div>

            <div className="table-responsive">

                <table className="table table-striped table-hover border">

                    <thead>
                        <tr>

                            <th>No</th>

                            <th
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleSort('full_name')}
                            >
                                Full Name {getSortIcon('full_name')}
                            </th>

                            <th
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleSort('email')}
                            >
                                Email {getSortIcon('email')}
                            </th>

                            <th>Password</th>

                            <th>Actions</th>

                        </tr>
                    </thead>

                    <tbody>

                        {data.length > 0 ? (

                            data.map((row, index) => (

                                <tr key={row.id}>

                                    <td>
                                        {(currentPage - 1) *
                                            rowsPerPage + index + 1}
                                    </td>

                                    <td>{row.full_name}</td>

                                    <td>{row.email}</td>

                                    <td>••••••••</td>

                                    <td>

                                        <button
                                            className="btn btn-sm btn-outline-primary me-2"
                                            onClick={() => handleEdit(row)}
                                        >
                                            <i className="bi bi-pencil"></i>
                                        </button>

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => handleDelete(row.id)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="5" className="text-center">
                                    No entries found
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

            <div className="d-flex justify-content-between align-items-center">

                <div className="d-flex align-items-center">

                    <label className="me-2">Show</label>

                    <select
                        className="form-select w-auto"
                        value={rowsPerPage}
                        onChange={(e) => {
                            setRowsPerPage(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                    >
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="50">50</option>
                    </select>

                    <span className="ms-2">Entries</span>

                </div>

                <div>
                    Showing {startEntry} to {endEntry} of {totalItems} entries
                </div>

                <div className="d-flex align-items-center">

                    <span className="me-3">
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        className="btn btn-sm btn-outline-secondary me-2"
                        disabled={currentPage <= 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                    >
                        <i className="bi bi-chevron-left"></i>
                    </button>

                    <button
                        className="btn btn-sm btn-outline-secondary"
                        disabled={
                            totalPages === 0 ||
                            currentPage >= totalPages
                        }
                        onClick={() => setCurrentPage(prev => prev + 1)}
                    >
                        <i className="bi bi-chevron-right"></i>
                    </button>

                </div>

            </div>

            {/* Edit Register Modal */}

            {showModal && (

                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    style={{
                        backgroundColor: 'rgba(0,0,0,0.5)'
                    }}
                >

                    <div className="modal-dialog">

                        <div className="modal-content">

                            <div className="modal-header">

                                <h5 className="modal-title">
                                    Edit Register
                                </h5>

                                <button
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                ></button>

                            </div>

                            <div className="modal-body">

                                <div className="mb-3">

                                    <label className="form-label">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editRegister.full_name}
                                        onChange={(e) =>
                                            setEditRegister({
                                                ...editRegister,
                                                full_name: e.target.value
                                            })
                                        }
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        value={editRegister.email}
                                        onChange={(e) =>
                                            setEditRegister({
                                                ...editRegister,
                                                email: e.target.value
                                            })
                                        }
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        New Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter new password"
                                        value={editRegister.password}
                                        onChange={(e) =>
                                            setEditRegister({
                                                ...editRegister,
                                                password: e.target.value
                                            })
                                        }
                                    />

                                    <small className="text-muted">
                                        Enter a new password to change it.
                                    </small>

                                </div>

                            </div>

                            <div className="modal-footer">

                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Close
                                </button>

                                <button
                                    className="btn btn-primary"
                                    onClick={handleSaveEdit}
                                >
                                    Save changes
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}

export default Registerdetails;