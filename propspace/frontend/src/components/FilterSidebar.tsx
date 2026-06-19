import React, { useState } from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

interface FilterSidebarProps {
    onFilter: (filters: { city: string; minPrice: string; maxPrice: string }) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ onFilter }) => {
    const [city, setCity] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    const handleApplyFilters = () => {
        onFilter({ city, minPrice, maxPrice });
    };

    const handleReset = () => {
        setCity('');
        setMinPrice('');
        setMaxPrice('');
        onFilter({ city: '', minPrice: '', maxPrice: '' });
    };

    return (
        <div className="filter-sidebar">
            <div className="filter-title">
                <SlidersHorizontal size={20} />
                <span>Filters</span>
            </div>

            <div className="filter-section">
                <label className="filter-section-label">City</label>
                <input
                    type="text"
                    className="form-input"
                    placeholder="Search by city..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    id="filter-city"
                />
            </div>

            <div className="filter-section">
                <label className="filter-section-label">Price Range</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <input
                        type="number"
                        className="form-input"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        id="filter-min-price"
                    />
                    <input
                        type="number"
                        className="form-input"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        id="filter-max-price"
                    />
                </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-2)', flexDirection: 'column' }}>
                <button className="btn btn-primary w-full" onClick={handleApplyFilters} id="apply-filters-btn">
                    Apply Filters
                </button>
                <button className="btn btn-secondary w-full" onClick={handleReset} id="reset-filters-btn">
                    <RotateCcw size={14} />
                    Reset
                </button>
            </div>
        </div>
    );
};

export default FilterSidebar;
