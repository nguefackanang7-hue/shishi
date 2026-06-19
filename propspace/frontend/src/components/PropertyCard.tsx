import React from 'react';
import { MapPin, Building2 } from 'lucide-react';

interface Property {
    _id: string;
    title: string;
    description: string;
    price: number;
    city: string;
    country: string;
    propertyType: string;
    imageUrls: string[];
    author: { _id: string; username: string; profileName?: string };
    createdAt: string;
}

interface PropertyCardProps {
    property: Property;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
    isOwner?: boolean;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onEdit, onDelete, isOwner = false }) => {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="property-card" id={`property-${property._id}`}>
            <div className="property-card-image">
                {property.imageUrls && property.imageUrls.length > 0 ? (
                    <img
                        src={property.imageUrls[0]}
                        alt={property.title}
                        onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            (e.target as HTMLImageElement).parentElement!.classList.add('property-card-image-placeholder');
                            (e.target as HTMLImageElement).parentElement!.innerHTML = '<span>Image unavailable</span>';
                        }}
                    />
                ) : (
                    <div className="property-card-image-placeholder">
                        <Building2 size={48} strokeWidth={1} />
                    </div>
                )}
                <span className="property-card-badge">{property.propertyType}</span>
            </div>
            <div className="property-card-body">
                <h3 className="property-card-title">{property.title}</h3>
                <div className="property-card-location">
                    <MapPin size={14} />
                    <span>{property.city}, {property.country}</span>
                </div>
                <div className="property-card-price">{formatPrice(property.price)}</div>
                <div className="property-card-footer">
                    <span className="property-card-author">
                        By {property.author?.profileName || property.author?.username || 'Unknown'} · {formatDate(property.createdAt)}
                    </span>
                    {isOwner && (
                        <div className="property-card-actions">
                            <button className="btn btn-ghost btn-sm" onClick={() => onEdit?.(property._id)} aria-label="Edit listing">
                                Edit
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => onDelete?.(property._id)} aria-label="Delete listing">
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;
