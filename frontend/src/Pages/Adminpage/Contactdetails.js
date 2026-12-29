import React, { useState, useEffect, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import axios from 'axios';

function Contactdetails() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [sortConfig, setSortConfig] = useState({
    key: 'id',
    direction: 'desc',
  });

  const [showModal, setShowModal] = useState(false);

  const [editContact, setEditContact] = useState({
    id: null,
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    product_interest: '',
    message: '',
  });

  const fetchData = useCallback(async () => {
    try {
      const ordering =
        sortConfig.direction === 'asc'
          ? sortConfig.key
          : `-${sortConfig.key}`;

      const response = await axios.get('http://localhost:8000/api/contacts/', {
        params: {
          page: currentPage,
          size: rowsPerPage,
          search: search,
          ordering: ordering,
        },
      });

      setData(response.data.results);
      setTotalItems(response.data.count);
    } catch (err) {
      console.error('Error fetching contacts:', err);
    }
  }, [currentPage, rowsPerPage, search, sortConfig]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete?')) {
      return;
    }

    try {
      await axios.delete(`http://localhost:8000/api/contacts/${id}/`);

      if (data.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      } else {
        fetchData();
      }
    } catch (err) {
      console.error('Error deleting contact:', err);
    }
  };

  const handleEdit = (contact) => {
    setEditContact({
      id: contact.id,
      first_name: contact.first_name || '',
      last_name: contact.last_name || '',
      email: contact.email || '',
      phone: contact.phone || '',
      company: contact.company || '',
      product_interest: contact.product_interest || '',
      message: contact.message || '',
    });
    setShowModal(true);
  };

  const handleSaveEdit = async () => {
    try {
      const updateData = {
        first_name: editContact.first_name,
        last_name: editContact.last_name,
        name: `${editContact.first_name} ${editContact.last_name}`.trim(),
        email: editContact.email,
        phone: editContact.phone,
        company: editContact.company,
        product_interest: editContact.product_interest,
        subject: editContact.product_interest || 'General Enquiry',
        message: editContact.message,
      };

      await axios.put(
        `http://localhost:8000/api/contacts/${editContact.id}/`,
        updateData
      );

      setShowModal(false);
      setEditContact({
        id: null,
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        company: '',
        product_interest: '',
        message: '',
      });

      fetchData();
    } catch (err) {
      console.error('Error updating contact:', err);
      const dataErr = err.response?.data || {};
      alert(
        dataErr.first_name?.[0] ||
          dataErr.last_name?.[0] ||
          dataErr.name?.[0] ||
          dataErr.email?.[0] ||
          dataErr.phone?.[0] ||
          dataErr.company?.[0] ||
          dataErr.product_interest?.[0] ||
          dataErr.subject?.[0] ||
          dataErr.message?.[0] ||
          'Failed to update contact'
      );
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
    setCurrentPage(1);
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <i className="bi bi-arrow-down-up ms-1"></i>;
    }
    return sortConfig.direction === 'asc' ? (
      <i className="bi bi-arrow-up ms-1"></i>
    ) : (
      <i className="bi bi-arrow-down ms-1"></i>
    );
  };

  const totalPages = Math.ceil(totalItems / rowsPerPage);
  const startEntry =
    totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const endEntry = Math.min(currentPage * rowsPerPage, totalItems);

  return (
    <div className="container mt-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h4>Contact Details</h4>
        <input
          type="text"
          className="form-control w-auto"
          placeholder="Search by name, email or subject"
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
              <th style={{ cursor: 'pointer' }} onClick={() => handleSort('first_name')}>
                First Name {getSortIcon('first_name')}
              </th>
              <th style={{ cursor: 'pointer' }} onClick={() => handleSort('last_name')}>
                Last Name {getSortIcon('last_name')}
              </th>
              <th style={{ cursor: 'pointer' }} onClick={() => handleSort('email')}>
                Email {getSortIcon('email')}
              </th>
              <th>Phone</th>
              <th>Company</th>
              <th
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('product_interest')}
              >
                Product Interest {getSortIcon('product_interest')}
              </th>
              <th>Message</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, index) => (
                <tr key={row.id}>
                  <td>{(currentPage - 1) * rowsPerPage + index + 1}</td>
                  <td>{row.first_name}</td>
                  <td>{row.last_name}</td>
                  <td>{row.email}</td>
                  <td>{row.phone}</td>
                  <td>{row.company}</td>
                  <td>{row.product_interest}</td>
                  <td
                    style={{
                      maxWidth: '260px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                    title={row.message}
                  >
                    {row.message}
                  </td>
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
                <td colSpan="9" className="text-center">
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
            Page {currentPage} of {totalPages || 1}
          </span>
          <button
            className="btn btn-sm btn-outline-secondary me-2"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            <i className="bi bi-chevron-left"></i>
          </button>
          <button
            className="btn btn-sm btn-outline-secondary"
            disabled={totalPages === 0 || currentPage >= totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>

      {/* Edit Contact Modal */}
      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Contact</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editContact.first_name}
                      onChange={(e) =>
                        setEditContact({ ...editContact, first_name: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editContact.last_name}
                      onChange={(e) =>
                        setEditContact({ ...editContact, last_name: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={editContact.email}
                      onChange={(e) =>
                        setEditContact({ ...editContact, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={editContact.phone}
                      onChange={(e) =>
                        setEditContact({ ...editContact, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Company</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editContact.company}
                      onChange={(e) =>
                        setEditContact({ ...editContact, company: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Product Interest</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editContact.product_interest}
                      onChange={(e) =>
                        setEditContact({ ...editContact, product_interest: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      value={editContact.message}
                      onChange={(e) =>
                        setEditContact({ ...editContact, message: e.target.value })
                      }
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
                <button className="btn btn-primary" onClick={handleSaveEdit}>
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

export default Contactdetails;