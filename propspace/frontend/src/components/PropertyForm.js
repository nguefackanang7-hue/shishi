import { useState, useEffect } from 'react';

const EMPTY = {
  title: '', description: '', price: '', listingType: 'rent',
  propertyType: 'Apartment', city: '', country: '', imageUrls: '',
};

export default function PropertyForm({ initial, onSubmit, onClose, loading, error }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (initial) {
      setForm({ ...initial, price: String(initial.price), imageUrls: (initial.imageUrls || []).join(', ') });
    } else {
      setForm(EMPTY);
    }
  }, [initial]);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const imageUrls = form.imageUrls.split(',').map((u) => u.trim()).filter(Boolean);
    onSubmit({ ...form, price: Number(form.price), imageUrls });
  };

  const isEditing = Boolean(initial?._id);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{isEditing ? 'Edit Listing' : 'New Listing'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input name="title" className="form-input" required maxLength={120} value={form.title} onChange={handleChange} placeholder="Cozy studio near city center" />
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea name="description" className="form-input" required value={form.description} onChange={handleChange} placeholder="Describe the property..." />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Listing Type *</label>
              <select name="listingType" className="form-input" value={form.listingType} onChange={handleChange}>
                <option value="rent">For Rent</option>
                <option value="sale">For Sale</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Property Type *</label>
              <select name="propertyType" className="form-input" value={form.propertyType} onChange={handleChange}>
                <option>Apartment</option>
                <option>House</option>
                <option>Studio</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Price (USD) *</label>
            <input name="price" type="number" className="form-input" required min="0" value={form.price} onChange={handleChange} placeholder="500" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-group">
              <label className="form-label">City *</label>
              <input name="city" className="form-input" required value={form.city} onChange={handleChange} placeholder="Douala" />
            </div>
            <div className="form-group">
              <label className="form-label">Country *</label>
              <input name="country" className="form-input" required value={form.country} onChange={handleChange} placeholder="Cameroon" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Image URLs (comma-separated)</label>
            <input name="imageUrls" className="form-input" value={form.imageUrls} onChange={handleChange} placeholder="https://example.com/img1.jpg, https://..." />
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button type="button" className="btn btn-ghost btn-full" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Saving…' : isEditing ? 'Save Changes' : 'Create Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
