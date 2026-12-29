import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Base URL — NO trailing /products/ or trailing slash.
// We append the exact path for each call.
const API_BASE = 'http://localhost:8000/api/products';

const CATEGORY_NAMES = [
  'Flow Meters & Water Meters',
  'RO Membranes & Water Treatment',
  'Industrial Valves',
  'Industrial Instruments & Accessories',
  'Multiport Valves',
  'Industrial Consumables'
];

function Productcontent() {
  const [products, setProducts] = useState([]);
  const [totalItems, setTotalItems] = useState(0);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [uploadForm, setUploadForm] = useState({
    category: '',
    description: '',
    file: null
  });

  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState({
    id: null,
    category: '',
    name: '',
    description: '',
    is_active: true
  });

  // ---------- FETCH PRODUCTS ----------
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {
        page: currentPage,
        size: rowsPerPage,
        search: search
      };
      if (categoryFilter) params.category = categoryFilter;

      // GET /api/products/
      const res = await axios.get(`${API_BASE}/`, { params });
      setProducts(res.data.results || []);
      setTotalItems(res.data.count || 0);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, rowsPerPage, search, categoryFilter]);

  // ---------- UPLOAD TXT ----------
  const handleUploadChange = (e) => {
    const { name, value, files } = e.target;
    setUploadForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!uploadForm.category) {
      setError('Please select a category.');
      return;
    }
    if (!uploadForm.file) {
      setError('Please choose a .txt file.');
      return;
    }

    try {
      setLoading(true);
      const fd = new FormData();
      fd.append('category_name', uploadForm.category);
      fd.append('description', uploadForm.description || '');
      fd.append('file', uploadForm.file);

      // POST /api/products/upload-txt/
      const res = await axios.post(`${API_BASE}/upload-txt/`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setMessage(res.data.message || 'Uploaded successfully.');
      setUploadForm({ category: '', description: '', file: null });
      const fileInput = document.getElementById('txt-file-input');
      if (fileInput) fileInput.value = '';

      setCurrentPage(1);
      fetchProducts();
    } catch (err) {
      console.error('Upload error:', err);
      const data = err.response?.data;
      const msg =
        data?.file?.[0] ||
        data?.category_name?.[0] ||
        data?.category?.[0] ||
        data?.detail ||
        'Upload failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // ---------- DELETE ----------
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      // DELETE /api/products/<id>/
      await axios.delete(`${API_BASE}/${id}/`);
      if (products.length === 1 && currentPage > 1) {
        setCurrentPage((p) => p - 1);
      } else {
        fetchProducts();
      }
    } catch (err) {
      console.error('Delete error:', err);
      setError('Failed to delete product.');
    }
  };

  // ---------- EDIT ----------
  const handleEdit = (product) => {
    setEditProduct({
      id: product.id,
      category: product.category_name,
      name: product.name,
      description: product.description || '',
      is_active: product.is_active
    });
    setShowModal(true);
  };

  const handleSaveEdit = async () => {
    if (!editProduct.category) {
      alert('Please select a category.');
      return;
    }
    if (!editProduct.name.trim()) {
      alert('Product name is required.');
      return;
    }

    try {
      setLoading(true);
      // PUT /api/products/<id>/
      await axios.put(`${API_BASE}/${editProduct.id}/`, {
        category_name: editProduct.category,
        name: editProduct.name,
        description: editProduct.description,
        is_active: editProduct.is_active
      });
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      console.error('Update error:', err);
      const data = err.response?.data;
      const msg =
        data?.name?.[0] ||
        data?.category_name?.[0] ||
        data?.category?.[0] ||
        'Failed to update product.';
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const startEntry = totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const endEntry = Math.min(currentPage * rowsPerPage, totalItems);

  return (
    <div className="container mt-5 mb-5">
      <h3 className="mb-4">Product Management</h3>

      {/* UPLOAD FORM */}
      <div className="card mb-4">
        <div className="card-header">
          <strong>Upload Products from .txt file</strong>
        </div>
        <div className="card-body">
          <form onSubmit={handleUploadSubmit} className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                name="category"
                value={uploadForm.category}
                onChange={handleUploadChange}
                required
              >
                <option value="">-- Select category --</option>
                {CATEGORY_NAMES.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Description (optional)</label>
              <input
                type="text"
                className="form-control"
                name="description"
                value={uploadForm.description}
                onChange={handleUploadChange}
                placeholder="Default description applied to all lines"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">.txt File</label>
              <input
                id="txt-file-input"
                type="file"
                className="form-control"
                name="file"
                accept=".txt"
                onChange={handleUploadChange}
                required
              />
          
            </div>

            <div className="col-md-2 d-flex align-items-end">
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </form>

          {message && (
            <div className="alert alert-success mt-3 mb-0">{message}</div>
          )}
          {error && (
            <div className="alert alert-danger mt-3 mb-0">{error}</div>
          )}
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
        <h5 className="mb-0">Products</h5>
        <div className="d-flex gap-2">
          <select
            className="form-select w-auto"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All categories</option>
            {CATEGORY_NAMES.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>

          <input
            type="text"
            className="form-control w-auto"
            placeholder="Search products"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="table-responsive">
        <table className="table table-striped table-hover border">
          <thead>
            <tr>
              <th>No</th>
              <th>Name</th>
              <th>Category</th>
              <th>Description</th>
              <th>Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center">Loading...</td>
              </tr>
            ) : products.length > 0 ? (
              products.map((row, index) => (
                <tr key={row.id}>
                  <td>{(currentPage - 1) * rowsPerPage + index + 1}</td>
                  <td>{row.name}</td>
                  <td>{row.category_name}</td>
                  <td>
                    {row.description || <span className="text-muted">—</span>}
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        row.is_active ? 'bg-success' : 'bg-secondary'
                      }`}
                    >
                      {row.is_active ? 'Yes' : 'No'}
                    </span>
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
                <td colSpan="6" className="text-center text-muted">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="d-flex justify-content-between align-items-center mt-3">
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
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            <i className="bi bi-chevron-left"></i>
          </button>
          <button
            className="btn btn-sm btn-outline-secondary"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>

      {/* EDIT MODAL */}
      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Product</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={editProduct.category}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct,
                        category: e.target.value
                      })
                    }
                  >
                    <option value="">-- Select category --</option>
                    {CATEGORY_NAMES.map((name) => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editProduct.name}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct,
                        name: e.target.value
                      })
                    }
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={editProduct.description}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct,
                        description: e.target.value
                      })
                    }
                  />
                </div>

                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="edit-active"
                    checked={editProduct.is_active}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct,
                        is_active: e.target.checked
                      })
                    }
                  />
                  <label className="form-check-label" htmlFor="edit-active">
                    Active
                  </label>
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
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Productcontent;