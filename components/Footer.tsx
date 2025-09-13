import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-dark text-white py-8">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-2xl font-bold text-brand-gold mb-4">Sabor Perucho</h2>
                <div className="flex justify-center space-x-6 mb-6">
                    {SOCIAL_LINKS.map(link => (
                         <button key={link.name} aria-label={link.name} className="hover:text-brand-gold transition-colors duration-300">
                           <link.icon className="h-6 w-6" />
                         </button>
                    ))}
                </div>
                <p className="text-gray-400">&copy; {new Date().getFullYear()} Sabor Perucho. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;