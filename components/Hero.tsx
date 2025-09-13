import React from 'react';
import { ChiliIcon, PotatoIcon, FusionIcon } from './icons';

interface HeroProps {
    onReserveClick: () => void;
    onMenuClick: () => void;
}

const HeroImage: React.FC<{ src: string, alt: string, delay: number }> = ({ src, alt, delay }) => (
    <div className="rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition-transform duration-500" style={{ animation: `fadeInUp 0.8s ${delay}s ease-out forwards`, opacity: 0 }}>
        <img src={src} alt={alt} className="w-full h-40 object-cover" />
    </div>
);

const PillarCard: React.FC<{ icon: React.ReactNode, title: string, children: string, delay: string }> = ({ icon, title, children, delay }) => (
     <div className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300" style={{ animation: `fadeInUp 0.8s ${delay} ease-out forwards`, opacity: 0 }}>
        <div className="mx-auto bg-brand-red text-white w-16 h-16 rounded-full flex items-center justify-center mb-4">
            {icon}
        </div>
        <h3 className="text-2xl font-bold text-brand-dark mb-2">{title}</h3>
        <p className="text-gray-600">{children}</p>
    </div>
);


const Hero: React.FC<HeroProps> = ({ onReserveClick, onMenuClick }) => {
    return (
        <>
            <section className="min-h-screen bg-cover bg-center flex items-center relative py-20 md:py-0" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?random=1&grayscale&blur=3')" }}>
                <div className="absolute inset-0 bg-brand-dark bg-opacity-70"></div>
                
                <style>
                    {`
                        @keyframes fadeInUp {
                            from {
                                opacity: 0;
                                transform: translateY(20px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }
                    `}
                </style>

                <div className="container mx-auto px-6 z-10">
                    <div className="grid md:grid-cols-5 gap-12 items-center">
                        {/* Text Content */}
                        <div className="md:col-span-3 text-white text-center md:text-left">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-brand-gold drop-shadow-lg leading-tight" style={{ animation: 'fadeInUp 0.8s 0.2s ease-out forwards', opacity: 0 }}>
                                Sabor Perucho
                            </h1>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl text-white mb-6" style={{ animation: 'fadeInUp 0.8s 0.4s ease-out forwards', opacity: 0 }}>
                                La Tradición en Cada Bocado.
                            </h2>
                            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto md:mx-0" style={{ animation: 'fadeInUp 0.8s 0.6s ease-out forwards', opacity: 0 }}>
                                Bienvenido a Sabor Perucho, donde la pasión por la cocina peruana cobra vida. Nuestra misión es transportarte directamente a Perú a través de un viaje culinario que honra nuestras raíces. Usamos ingredientes frescos y recetas ancestrales para crear platos que no solo alimentan el cuerpo, sino también el alma.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start" style={{ animation: 'fadeInUp 0.8s 0.8s ease-out forwards', opacity: 0 }}>
                                <button
                                    onClick={onReserveClick}
                                    className="bg-brand-red text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
                                >
                                    Reservar Mesa
                                </button>
                                 <button
                                    onClick={onMenuClick}
                                    className="bg-transparent border-2 border-brand-gold text-brand-gold font-bold py-3 px-8 rounded-md text-lg hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 transform hover:scale-105"
                                >
                                    Ver el Menú
                                </button>
                            </div>
                        </div>

                        {/* Image Gallery */}
                        <div className="md:col-span-2 space-y-4 hidden md:block">
                            <HeroImage src="https://picsum.photos/400/400?random=3" alt="Ceviche Clásico" delay={1} />
                            <HeroImage src="https://picsum.photos/400/400?random=4" alt="Lomo Saltado" delay={1.2} />
                            <HeroImage src="https://picsum.photos/400/400?random=7" alt="Suspiro a la Limeña" delay={1.4} />
                        </div>
                    </div>
                </div>
            </section>
            
            <section id="pilares" className="py-16 md:py-24 bg-brand-light">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-dark relative inline-block">
                            Los Pilares de Nuestro Sabor
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-brand-red"></span>
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <PillarCard icon={<ChiliIcon className="w-8 h-8"/>} title="Ají Amarillo: El Sol de la Cocina" delay="0.2s">
                            Este ají es el alma de incontables platos peruanos. Su picor sutil y su color vibrante aportan una profundidad de sabor única, desde la Causa Limeña hasta el Ají de Gallina.
                        </PillarCard>
                         <PillarCard icon={<PotatoIcon className="w-8 h-8"/>} title="Papas Nativas: Tesoros Andinos" delay="0.4s">
                            Perú es la cuna de la papa, con más de 3,000 variedades. Honramos esta herencia utilizando papas nativas que aportan texturas y sabores únicos, un legado milenario en su plato.
                        </PillarCard>
                         <PillarCard icon={<FusionIcon className="w-8 h-8"/>} title="Fusión de Culturas" delay="0.6s">
                            Nuestra cocina es un crisol de historias. La influencia de inmigrantes chinos (Chifa) y japoneses (Nikkei) ha enriquecido nuestro recetario, dando lugar a platos icónicos y deliciosos.
                        </PillarCard>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Hero;