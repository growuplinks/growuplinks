import React from 'react';

const SectionHeading = ({ title, subtitle, align = 'center', className = '' }) => {
    const alignments = {
        left: 'text-left',
        center: 'text-center mx-auto',
        right: 'text-right ml-auto'
    };

    return (
        <div className={`max-w-3xl mb-12 lg:mb-16 ${alignments[align]} ${className}`}>
            {subtitle && (
                <span className="text-[var(--color-accent)] font-semibold tracking-wider uppercase text-sm mb-3 block">
                    {subtitle}
                </span>
            )}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-text-dark)] leading-tight">
                {title}
            </h2>
        </div>
    );
};

export default SectionHeading;
