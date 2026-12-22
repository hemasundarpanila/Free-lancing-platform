import React from 'react';
import './Card.css';

const Card = ({ title, children, className = '', onClick, style, ...props }) => {
    return (
        <div
            className={`card ${className} ${onClick ? 'card-clickable' : ''}`}
            onClick={onClick}
            style={style}
            {...props}
        >
            {title && <h3 className="card-title">{title}</h3>}
            <div className="card-body">
                {children}
            </div>
        </div>
    );
};

export default Card;
