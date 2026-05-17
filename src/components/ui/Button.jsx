import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyle = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 ease-in-out px-6 py-3";
    
    const variants = {
        primary: "bg-[var(--color-button)] text-white hover:bg-[var(--color-hover)] shadow-sm hover:-translate-y-0.5 hover:shadow-md",
        accent: "bg-[var(--color-button)] text-white hover:bg-[var(--color-hover)] shadow-sm hover:-translate-y-0.5 hover:shadow-md",
        outline: "border-2 border-[var(--color-button)] text-[var(--color-heading)] hover:bg-[var(--color-button)] hover:text-white hover:-translate-y-0.5",
        ghost: "text-[var(--color-text-muted)] hover:text-[var(--color-heading)] px-4 py-2"
    };

    return (
        <button 
            className={`${baseStyle} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
