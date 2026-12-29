import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import axios from 'axios';

const PRODUCTS_DETAILS_API = 'http://localhost:8000/api/productsdetails';

function Productsdetails() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });

  // Form state — always visible
  const [isEdit, setIsEdit] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    id: null,
    name: ''
  });

  const fetchData = async () => {
    try {
      const ordering =
        sortConfig.direction === 'asc'
          ? sortConfig.key
          : `-${sortConfig.key}`;

      const response = await axios.get(`${PRODUCTS_DETAILS_API}/`, {
        params: {
          page: currentPage,
          size: rowsPerPage,
          search,
          ordering
        }
      });

      setData(response.data.results);
      setTotalItems(response.data.count);
    } catch (err) {
      console.error('Error fetching product details:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, rowsPerPage, search, sortConfig]);

  const resetForm = () => {
    setForm({ id: null, name: '' });
    setImageFile(null);
    setPreview('');
    setIsEdit(false);
  };

  const handleEdit = (row) => {
    setIsEdit(true);
    setForm({ id: row.id, name: row.name });
    setImageFile(null);
    setPreview(row.image_url || row.image);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert('Product name is required');
      return;
    }
    if (!isEdit && !imageFile) {
      alert('Product image is required');
      return;
    }

    try {
      setSaving(true);

      const fd = new FormData();
      fd.append('name', form.name);
      if (imageFile) fd.append('image', imageFile);

      if (isEdit) {
        await axios.patch(`${PRODUCTS_DETAILS_API}/${form.id}/`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await axios.post(`${PRODUCTS_DETAILS_API}/`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      resetForm();
      fetchData();
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete?')) return;
    try {
      await axios.delete(`${PRODUCTS_DETAILS_API}/${id}/`);
      if (data.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      } else {
        fetchData();
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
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
    totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const endEntry = Math.min(currentPage * rowsPerPage, totalItems);

  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h4>Product Details</h4>
        <input
          type="text"
          className="form-control w-auto"
          placeholder="Search by name"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Always-visible Add / Edit form */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-white">
          <strong>{isEdit ? 'Edit Product' : 'Add Product'}</strong>
        </div>
        <div className="card-body">
          <form onSubmit={handleSave}>
            <div className="row g-3 align-items-end">
              <div className="col-md-5">
                <label className="form-label">Product Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Product Image</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleFileChange}
                  required={!isEdit}
                />
                {isEdit && !imageFile && (
                  <small className="text-muted">
                    Leave empty to keep the current image.
                  </small>
                )}
              </div>

              <div className="col-md-3">
                {preview && (
                  <img
                    src={preview}
                    alt="preview"
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'cover',
                      borderRadius: '6px'
                    }}
                  />
                )}
              </div>
            </div>

            <div className="mt-3 d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? 'Saving...' : isEdit ? 'Update' : 'Submit'}
              </button>

              {isEdit && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetForm}
                  disabled={saving}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-striped table-hover border">
          <thead>
            <tr>
              <th>No</th>
              <th>Image</th>
              <th
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('name')}
              >
                Product Name {getSortIcon('name')}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, index) => (
                <tr key={row.id}>
                  <td>{(currentPage - 1) * rowsPerPage + index + 1}</td>
                  <td>
                    <img
                      src={row.image_url || row.image}
                      alt={row.name}
                      style={{
                        width: '60px',
                        height: '60px',
                        objectFit: 'cover',
                        borderRadius: '6px'
                      }}
                    />
                  </td>
                  <td>{row.name}</td>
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
                <td colSpan="4" className="text-center">
                  No entries found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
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
            Page {currentPage} of {Math.max(totalPages, 1)}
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
    </div>
  );
}

export default Productsdetails;