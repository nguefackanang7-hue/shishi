import { useState } from 'react';
import './FilterSidebar.css';

const initialFilters = { city: '', minPrice: '', maxPrice: '', propertyType: '', listingType: '' };

export default function FilterSidebar({ onApply }) {
  const [filters, setFilters] = useState(initialFilters);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
    onApply(cleaned);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    onApply({});
  };

  return (
    <aside className="filter-sidebar">
      <h3 className="filter-title">Filters</h3>
      <form onSubmit={handleSubmit} className="filter-form">
        <div className="form-group">
          <label className="form-label" htmlFor="city">City</label>
          <input id="city" name="city" className="form-input" placeholder="e.g. Douala" value={filters.city} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="listingType">Listing Type</label>
          <select id="listingType" name="listingType" className="form-input" value={filters.listingType} onChange={handleChange}>
            <option value="">All</option>
            <option value="rent">For Rent</option>
            <option value="sale">For Sale</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="propertyType">Property Type</label>
          <select id="propertyType" name="propertyType" className="form-input" value={filters.propertyType} onChange={handleChange}>
            <option value="">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Studio">Studio</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Price Range (USD)</label>
          <div className="price-row">
            <input name="minPrice" className="form-input" type="number" placeholder="Min" min="0" value={filters.minPrice} onChange={handleChange} />
            <span className="price-sep">–</span>
            <input name="maxPrice" className="form-input" type="number" placeholder="Max" min="0" value={filters.maxPrice} onChange={handleChange} />
          </div>
        </div>
        <div className="filter-actions">
          <button type="submit" className="btn btn-primary btn-full">Apply</button>
          <button type="button" className="btn btn-ghost btn-full" onClick={handleReset}>Reset</button>
        </div>
      </form>
    </aside>
  );
}
