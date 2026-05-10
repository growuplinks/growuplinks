import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyle = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 ease-in-out";
    
    const variants = {
        primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-secondary)] shadow-md hover:shadow-lg px-6 py-3",
        accent: "bg-[var(--color-accent)] text-white hover:bg-[#00b368] shadow-md hover:shadow-lg px-6 py-3",
        outline: "border-2 border-[var(--color-border-light)] text-[var(--color-text-dark)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] px-6 py-3 bg-white",
        ghost: "text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-bg-light)] px-4 py-2"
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
