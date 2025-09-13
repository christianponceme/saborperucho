import React from 'react';
import Section from './Section';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from './icons';

const Contact: React.FC = () => {
    return (
        <Section id="contacto" title="Contáctanos" className="bg-white">
            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <h3 className="text-2xl font-semibold text-brand-dark">Visítanos o llámanos</h3>
                        <p className="text-gray-700 mt-2">
                            Estamos listos para recibirte y ofrecerte una experiencia inolvidable. Ponte en contacto con nosotros para cualquier consulta, reserva o evento especial. ¡Será un placer atenderte!
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                            <MapPinIcon className="h-6 w-6 text-brand-red flex-shrink-0" />
                            <span className="text-gray-700">Av. El Sol 123, Cusco, Perú</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <PhoneIcon className="h-6 w-6 text-brand-red flex-shrink-0" />
                            <span className="text-gray-700">+51 987 654 321</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <MailIcon className="h-6 w-6 text-brand-red flex-shrink-0" />
                            <span className="text-gray-700">reservas@saborperucho.com</span>
                        </div>
                    </div>
                     <div>
                        <h3 className="text-2xl font-semibold text-brand-dark mt-8">Horario de Atención</h3>
                         <div className="flex items-center space-x-4 mt-4">
                            <ClockIcon className="h-6 w-6 text-brand-red flex-shrink-0" />
                            <div className="text-gray-700">
                                <p><span className="font-semibold">Lunes a Sábado:</span> 12:00 PM - 11:00 PM</p>
                                <p><span className="font-semibold">Domingos:</span> 12:00 PM - 5:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full h-80 md:h-full rounded-lg shadow-xl overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3879.251419793166!2d-71.97812138517202!3d-13.51672589049444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916dd6738f15e86d%3A0x181a938c3da5313!2sPlaza%20de%20Armas%2C%20Cusco%2008002%2C%20Peru!5e0!3m2!1sen!2sus!4v1678886400000!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ubicación de Sabor Perucho"
                    ></iframe>
                </div>
            </div>
        </Section>
    );
};

export default Contact;