import { useState, useEffect, useCallback } from 'react';
import { fetchMyProperties, createProperty, updateProperty, deleteProperty } from '../api';
import PropertyCard from '../components/PropertyCard';
import PropertyForm from '../components/PropertyForm';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const data = await fetchMyProperties();
      setProperties(data.properties);
    } catch (err) {
      setError(err.message || 'Failed to load listings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleOpenCreate = () => { setEditTarget(null); setFormError(''); setShowForm(true); };
  const handleOpenEdit = (p) => { setEditTarget(p); setFormError(''); setShowForm(true); };
  const handleCloseForm = () => { setShowForm(false); setEditTarget(null); };

  const handleSubmit = async (data) => {
    setFormLoading(true); setFormError('');
    try {
      if (editTarget?._id) {
        await updateProperty(editTarget._id, data);
      } else {
        await createProperty(data);
      }
      handleCloseForm();
      load();
    } catch (err) {
      setFormError(err.message || 'Failed to save listing.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProperty(id);
      setConfirmDelete(null);
      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.message || 'Delete failed.');
    }
  };

  return (
    <div className="dashboard-page container">
      <div className="dash-header">
        <div>
          <h1 className="page-title">My Listings</h1>
          <p className="page-sub">Welcome, {user?.fullName || user?.username}</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenCreate}>+ New Listing</button>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: 20 }}>{error}</div>}

      {loading && <div className="loading-center"><div className="spinner" /></div>}

      {!loading && properties.length === 0 && (
        <div className="empty-state">
          <h3>No listings yet</h3>
          <p>Start by creating your first property listing.</p>
          <button className="btn btn-primary" onClick={handleOpenCreate}>Create Listing</button>
        </div>
      )}

      {!loading && properties.length > 0 && (
        <div className="properties-grid">
          {properties.map((p) => (
            <PropertyCard
              key={p._id} property={p} showActions
              onEdit={handleOpenEdit}
              onDelete={(id) => setConfirmDelete(id)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <PropertyForm
          initial={editTarget}
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
          loading={formLoading}
          error={formError}
        />
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setConfirmDelete(null)}>
          <div className="modal" style={{ maxWidth: 400 }}>
            <h2 className="modal-title" style={{ marginBottom: 12 }}>Delete Listing</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 24 }}>
              This will permanently remove the listing. This cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-ghost btn-full" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="btn btn-danger btn-full" onClick={() => handleDelete(confirmDelete)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
