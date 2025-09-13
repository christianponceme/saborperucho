import React, { useState } from 'react';
import type { Page } from '../App';
import { NAV_LINKS } from '../constants';
import { MenuIcon, XIcon } from './icons';

interface HeaderProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleNavClick = (page: Page) => {
        setActivePage(page);
        setIsMobileMenuOpen(false);
    };

    return (
        <header className="bg-brand-dark/80 backdrop-blur-md text-white fixed top-0 left-0 right-0 z-50 shadow-lg">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <div 
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => handleNavClick('inicio')}
                >
                    {/* Logo Placeholder */}
                    <div className="w-10 h-10 bg-brand-gold/20 border-2 border-brand-gold/50 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A8 8 0 0117.657 18.657z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1014.12 11.88a3 3 0 00-4.242 4.242z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-brand-gold">
                        Sabor Perucho
                    </h1>
                </div>
                <nav className="hidden md:flex items-center space-x-6">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            className={`text-lg font-medium transition-colors duration-300 hover:text-brand-gold ${activePage === link.id ? 'text-brand-gold' : 'text-white'}`}
                        >
                            {link.label}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNavClick('reservas')}
                        className="bg-brand-red text-white font-bold py-2 px-4 rounded-md hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
                    >
                        Reservar Mesa
                    </button>
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                    </button>
                </div>
            </div>
            {isMobileMenuOpen && (
                <div className="md:hidden bg-brand-dark">
                    <nav className="flex flex-col items-center py-4 space-y-4">
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleNavClick(link.id)}
                                className={`text-lg font-medium transition-colors duration-300 hover:text-brand-gold ${activePage === link.id ? 'text-brand-gold' : 'text-white'}`}
                            >
                                {link.label}
                            </button>
                        ))}
                        <button
                            onClick={() => handleNavClick('reservas')}
                            className="bg-brand-red text-white font-bold py-2 px-6 rounded-md hover:bg-red-700 transition-all duration-300"
                        >
                            Reservar Mesa
                        </button>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;