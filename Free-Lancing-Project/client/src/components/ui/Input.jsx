import React from 'react';
import './Input.css';

const Input = ({ label, type = 'text', value, onChange, error, ...props }) => {
    return (
        <div className={`input-group ${error ? 'error' : ''}`}>
            <input
                className="input-field"
                type={type}
                value={value}
                onChange={onChange}
                placeholder=" "
                {...props}
            />
            <label className="input-label">{label}</label>
            {error && <span className="input-error-msg">{error}</span>}
        </div>
    );
};

export default Input;
