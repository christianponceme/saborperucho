import React, { useState, useEffect, useRef } from 'react';
import Section from './Section';
import MenuItem from './MenuItem';
import { MENU_ITEMS } from '../constants';

const Menu: React.FC = () => {
    const categories = ['Todos', ...new Set(MENU_ITEMS.map(item => item.category))];
    const [activeCategory, setActiveCategory] = useState('Todos');
    const [isFiltersVisible, setIsFiltersVisible] = useState(false);
    const filtersRef = useRef<HTMLDivElement>(null);

    const filteredItems = activeCategory === 'Todos' 
        ? MENU_ITEMS 
        : MENU_ITEMS.filter(item => item.category === activeCategory);
    
    useEffect(() => {
        const element = filtersRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsFiltersVisible(true);
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.1,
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
        <Section id="menu" title="Nuestro Menú" className="bg-white">
            <div 
                ref={filtersRef}
                className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12"
            >
                {categories.map((category, index) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 py-2 rounded-full font-medium text-sm md:text-base transition-all duration-700 ease-out ${
                            activeCategory === category 
                                ? 'bg-brand-red text-white shadow-md' 
                                : 'bg-gray-200 text-brand-dark hover:bg-gray-300'
                        } ${isFiltersVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                        style={{ transitionDelay: `${index * 100}ms` }}
                    >
                        {category}
                    </button>
                ))}
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {filteredItems.map((item, index) => (
                    <MenuItem 
                        key={item.name}
                        index={index}
                        name={item.name}
                        description={item.description}
                        price={item.price}
                        imageUrl={item.imageUrl}
                    />
                ))}
            </div>
        </Section>
    );
};

export default Menu;