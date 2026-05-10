import React from 'react';

const Badge = ({ children, className = '' }) => {
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-[var(--color-accent-light)] text-[var(--color-accent)] ${className}`}>
            {children}
        </span>
    );
};

export default Badge;
