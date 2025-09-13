
import React, { useState, useEffect, useRef } from 'react';
import Section from './Section';

const About: React.FC = () => {
    const useAnimateOnScroll = (options = { threshold: 0.1 }) => {
        const [isVisible, setIsVisible] = useState(false);
        const ref = useRef<HTMLDivElement>(null);

        useEffect(() => {
            const element = ref.current;
            if (!element) return;

            const observer = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            }, options);

            observer.observe(element);

            return () => {
                if (element) observer.unobserve(element);
            };
        }, [options]);

        return [ref, isVisible] as const;
    };

    const [introRef, introVisible] = useAnimateOnScroll();
    const [missionVisionRef, missionVisionVisible] = useAnimateOnScroll();
    const [founderRef, founderVisible] = useAnimateOnScroll();

    return (
        <Section id="nosotros" title="Nuestra Historia">
            <div className="space-y-20">
                {/* Introduction */}
                <div ref={introRef} className={`grid md:grid-cols-2 gap-12 items-center transition-opacity duration-1000 ${introVisible ? 'opacity-100' : 'opacity-0'}`}>
                    <div className={`w-full h-80 md:h-full rounded-lg shadow-xl overflow-hidden transform transition-transform duration-1000 ${introVisible ? 'translate-x-0' : '-translate-x-10'}`}>
                        <video
                            // Reemplaza esta URL con la de tu video.
                            // Te recomiendo usar un servicio de hosting de video para un mejor rendimiento.
                            src="https://videos.pexels.com/video-files/8026521/8026521-hd_1920_1080_30fps.mp4" 
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        >
                            Tu navegador no soporta el tag de video.
                        </video>
                    </div>
                    <div className={`text-lg text-gray-700 space-y-4 transform transition-transform duration-1000 delay-200 ${introVisible ? 'translate-x-0' : 'translate-x-10'}`}>
                        <p>
                            En <span className="font-bold text-brand-red">Sabor Perucho</span>, celebramos la riqueza y diversidad de la gastronomía peruana. Nacimos de un sueño: traer los auténticos sabores de los Andes y la costa del Pacífico a su mesa. 
                        </p>
                        <p>
                            Nuestra cocina es un homenaje a las tradiciones culinarias que han pasado de generación en generación, combinando ingredientes frescos y locales con las técnicas que han hecho de la comida peruana una de las más reconocidas del mundo.
                        </p>
                        <p>
                            Cada plato cuenta una historia, desde el ceviche que evoca la brisa del mar hasta el lomo saltado que fusiona la herencia criolla y oriental. Le invitamos a unirse a nosotros en este viaje gastronómico.
                        </p>
                    </div>
                </div>

                {/* Mission and Vision */}
                <div ref={missionVisionRef} className="text-center">
                     <div className="grid md:grid-cols-2 gap-12">
                        <div className={`bg-white p-8 rounded-lg shadow-lg transition-all duration-1000 ${missionVisionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <h3 className="text-3xl font-bold text-brand-dark mb-4">Nuestra Misión</h3>
                            <p className="text-lg text-gray-700">
                                Ser un auténtico rincón de Perú, ofreciendo una experiencia culinaria que celebre la riqueza de nuestros sabores, la frescura de nuestros ingredientes y la calidez de nuestra cultura. Buscamos conectar a nuestros comales con la historia y el alma de la gastronomía peruana en cada plato.
                            </p>
                        </div>
                         <div className={`bg-white p-8 rounded-lg shadow-lg transition-all duration-1000 delay-200 ${missionVisionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <h3 className="text-3xl font-bold text-brand-dark mb-4">Nuestra Visión</h3>
                            <p className="text-lg text-gray-700">
                                Aspiramos a ser el restaurante peruano de referencia, reconocido por nuestra innovación arraigada en la tradición y la excelencia en el servicio. Queremos llevar el Sabor Perucho más allá de nuestras fronteras, convirtiéndonos en embajadores de la cocina peruana en el mundo.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Founder */}
                <div ref={founderRef} className={`grid md:grid-cols-2 gap-12 items-center transition-opacity duration-1000 ${founderVisible ? 'opacity-100' : 'opacity-0'}`}>
                     <div className={`text-lg text-gray-700 space-y-4 order-2 md:order-1 transform transition-transform duration-1000 ${founderVisible ? 'translate-x-0' : '-translate-x-10'}`}>
                        <h3 className="text-3xl font-bold text-brand-dark mb-4">Conoce al Fundador</h3>
                        <p className="font-semibold text-xl">Chef Mateo Quispe</p>
                        <p>
                           Nacido en el corazón de Cusco, el Chef Mateo Quispe creció rodeado de los aromas y sabores de la cocina andina tradicional. Aprendió sus primeras recetas de su abuela, quien le enseñó el respeto por la Pachamama (Madre Tierra) y la importancia de cada ingrediente.
                        </p>
                        <p>
                            Con esa pasión, Mateo viajó por todo el Perú —desde la costa desértica hasta la selva amazónica— para perfeccionar su arte. Sabor Perucho es la culminación de ese viaje: un tributo personal a la diversidad y riqueza de la tierra que lo vio nacer.
                        </p>
                    </div>
                    <div className={`w-full h-80 md:h-full rounded-lg shadow-xl overflow-hidden order-1 md:order-2 transform transition-transform duration-1000 delay-200 ${founderVisible ? 'translate-x-0' : 'translate-x-10'}`}>
                        <img 
                            src="https://picsum.photos/800/600?random=25" 
                            alt="Chef Mateo Quispe, fundador de Sabor Perucho"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default About;
