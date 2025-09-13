
import React, { ReactNode } from 'react';

interface SectionProps {
    id: string;
    title?: string;
    children: ReactNode;
    className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = '' }) => {
    return (
        <section id={id} className={`py-16 md:py-24 ${className}`}>
            <div className="container mx-auto px-6">
                {title && (
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-dark relative inline-block">
                            {title}
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-brand-red"></span>
                        </h2>
                    </div>
                )}
                {children}
            </div>
        </section>
    );
};

export default Section;
