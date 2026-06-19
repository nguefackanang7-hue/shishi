import { Link } from 'react-router-dom';
import './PropertyCard.css';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80';

export default function PropertyCard({ property, onDelete, onEdit, showActions = false }) {
  const { _id, title, price, city, country, propertyType, listingType, imageUrls } = property;
  const img = imageUrls?.[0] || PLACEHOLDER;

  const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

  return (
    <article className="property-card">
      <Link to={`/properties/${_id}`} className="card-img-link">
        <img src={img} alt={title} className="card-img" onError={(e) => { e.target.src = PLACEHOLDER; }} />
        <div className="card-badges">
          <span className={`tag tag-${listingType}`}>{listingType === 'rent' ? 'For Rent' : 'For Sale'}</span>
          <span className="tag tag-type">{propertyType}</span>
        </div>
      </Link>
      <div className="card-body">
        <p className="card-location">📍 {city}, {country}</p>
        <Link to={`/properties/${_id}`} className="card-title">{title}</Link>
        <p className="card-price">{formatted}{listingType === 'rent' ? ' /mo' : ''}</p>
        {showActions && (
          <div className="card-actions">
            <button className="btn btn-ghost btn-sm" onClick={() => onEdit(property)}>Edit</button>
            <button className="btn btn-danger btn-sm" onClick={() => onDelete(_id)}>Delete</button>
          </div>
        )}
      </div>
    </article>
  );
}
