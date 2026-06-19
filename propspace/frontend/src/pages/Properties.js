import { useState, useEffect, useCallback } from 'react';
import { fetchProperties } from '../api';
import PropertyCard from '../components/PropertyCard';
import FilterSidebar from '../components/FilterSidebar';
import './Properties.css';

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async (activeFilters, currentPage) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchProperties({ ...activeFilters, page: currentPage, limit: 12 });
      setProperties(data.properties);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.message || 'Failed to load properties.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(filters, page);
  }, [filters, page, load]);

  const handleApplyFilters = (f) => {
    setFilters(f);
    setPage(1);
  };

  return (
    <div className="properties-page container">
      <div className="page-header">
        <h1 className="page-title">Browse Properties</h1>
        <p className="page-sub">Find homes for rent and sale across the globe.</p>
      </div>
      <div className="properties-layout">
        <FilterSidebar onApply={handleApplyFilters} />
        <main className="properties-main">
          {loading && <div className="loading-center"><div className="spinner" /></div>}
          {!loading && error && <div className="alert alert-error">{error}</div>}
          {!loading && !error && properties.length === 0 && (
            <div className="empty-state">
              <h3>No properties found</h3>
              <p>Try adjusting or resetting your filters.</p>
            </div>
          )}
          {!loading && !error && properties.length > 0 && (
            <>
              <p className="results-count">{properties.length} result{properties.length !== 1 ? 's' : ''}</p>
              <div className="properties-grid">
                {properties.map((p) => <PropertyCard key={p._id} property={p} />)}
              </div>
              {totalPages > 1 && (
                <div className="pagination">
                  <button className="btn btn-ghost btn-sm" disabled={page === 1} onClick={() => setPage((n) => n - 1)}>← Prev</button>
                  <span className="page-info">Page {page} of {totalPages}</span>
                  <button className="btn btn-ghost btn-sm" disabled={page === totalPages} onClick={() => setPage((n) => n + 1)}>Next →</button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
