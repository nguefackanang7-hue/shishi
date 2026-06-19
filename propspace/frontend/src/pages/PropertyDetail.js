import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchPropertyById } from '../api';
import './PropertyDetail.css';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=900&q=80';

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true); setError('');
      try {
        const data = await fetchPropertyById(id);
        if (!cancelled) setProperty(data.property);
      } catch (err) {
        if (!cancelled) setError(err.status === 404 ? 'This property no longer exists.' : 'Failed to load property.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (error) return (
    <div className="container" style={{ paddingTop: 60, textAlign: 'center' }}>
      <div className="alert alert-error" style={{ display: 'inline-block', marginBottom: 20 }}>{error}</div>
      <br />
      <button className="btn btn-ghost" onClick={() => navigate('/properties')}>← Back to listings</button>
    </div>
  );
  if (!property) return null;

  const { title, description, price, listingType, propertyType, city, country, imageUrls, author, createdAt } = property;
  const images = imageUrls?.length ? imageUrls : [PLACEHOLDER];
  const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

  return (
    <div className="detail-page container">
      <Link to="/properties" className="back-link">← Back to listings</Link>

      <div className="detail-grid">
        <div className="detail-gallery">
          <img
            src={images[activeImg]}
            alt={title}
            className="gallery-main"
            onError={(e) => { e.target.src = PLACEHOLDER; }}
          />
          {images.length > 1 && (
            <div className="gallery-thumbs">
              {images.map((img, i) => (
                <img
                  key={i} src={img} alt={`view ${i + 1}`}
                  className={`gallery-thumb${i === activeImg ? ' active' : ''}`}
                  onClick={() => setActiveImg(i)}
                  onError={(e) => { e.target.src = PLACEHOLDER; }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <div className="detail-badges">
            <span className={`tag tag-${listingType}`}>{listingType === 'rent' ? 'For Rent' : 'For Sale'}</span>
            <span className="tag tag-type">{propertyType}</span>
          </div>
          <h1 className="detail-title">{title}</h1>
          <p className="detail-location">📍 {city}, {country}</p>
          <p className="detail-price">{formatted}{listingType === 'rent' ? ' /month' : ''}</p>
          <hr className="divider" />
          <h3 className="detail-section-h">About this property</h3>
          <p className="detail-description">{description}</p>
          <hr className="divider" />
          {author && (
            <div className="detail-author">
              <div className="author-avatar">
                {author.avatarUrl
                  ? <img src={author.avatarUrl} alt={author.username} />
                  : <span>{(author.fullName || author.username || '?')[0].toUpperCase()}</span>}
              </div>
              <div>
                <p className="author-name">{author.fullName || author.username}</p>
                <p className="author-sub">Listed on {new Date(createdAt).toLocaleDateString()}</p>
                {author.phone && <p className="author-contact">📞 {author.phone}</p>}
                {author.email && <p className="author-contact">✉️ {author.email}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
