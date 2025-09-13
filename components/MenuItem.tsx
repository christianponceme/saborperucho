import React, { useState, useEffect, useRef } from 'react';

interface MenuItemProps {
    name: string;
    description: string;
    price: string;
    imageUrl: string;
    index: number;
}

const MenuItem: React.FC<MenuItemProps> = ({ name, description, price, imageUrl, index }) => {
    const [isVisible, setIsVisible] = useState(false);
    const itemRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = itemRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.1, // Animate when 10% of the item is visible
            }
        );

        observer.observe(element);

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, []);

    return (
        <div
            ref={itemRef}
            className={`bg-brand-light rounded-lg shadow-md overflow-hidden flex flex-col sm:flex-row items-center hover:shadow-xl hover:scale-105 transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            <img src={imageUrl} alt={name} className="w-full sm:w-40 h-40 object-cover" />
            <div className="p-4 flex-grow">
                <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-bold text-brand-dark">{name}</h3>
                    <p className="text-lg font-semibold text-brand-red">{price}</p>
                </div>
                <p className="text-gray-600 mt-2">{description}</p>
            </div>
        </div>
    );
};

export default MenuItem;