import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Reservations from './components/Reservations';
import Contact from './components/Contact';

export type Page = 'inicio' | 'nosotros' | 'menu' | 'reservas' | 'contacto';

const App: React.FC = () => {
    const [activePage, setActivePage] = useState<Page>('inicio');
    const [isAnimating, setIsAnimating] = useState(false);

    const handlePageChange = (page: Page) => {
        if (page !== activePage) {
            setIsAnimating(true);
            setTimeout(() => {
                setActivePage(page);
                setIsAnimating(false);
                window.scrollTo(0, 0);
            }, 300); // Duration of the fade-out animation
        }
    };

    const renderPage = () => {
        switch (activePage) {
            case 'inicio':
                return <Hero onReserveClick={() => handlePageChange('reservas')} onMenuClick={() => handlePageChange('menu')} />;
            case 'nosotros':
                return <About />;
            case 'menu':
                return <Menu />;
            case 'reservas':
                return <Reservations />;
            case 'contacto':
                return <Contact />;
            default:
                return <Hero onReserveClick={() => handlePageChange('reservas')} onMenuClick={() => handlePageChange('menu')} />;
        }
    };

    return (
        <div className="bg-brand-light font-poppins text-brand-dark min-h-screen flex flex-col">
            <Header activePage={activePage} setActivePage={handlePageChange} />
            <main className="flex-grow">
                <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                    {renderPage()}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;