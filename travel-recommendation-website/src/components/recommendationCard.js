import React from 'react';

const RecommendationCard = ({ destination }) => {
    return (
        <div className="recommendation-card">
            <img src={destination.imageUrl} alt={destination.name} className="destination-image" />
            <h3 className="destination-name">{destination.name}</h3>
            <p className="destination-description">{destination.description}</p>
        </div>
    );
};

export default RecommendationCard;