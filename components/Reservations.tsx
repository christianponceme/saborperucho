
import React, { useState } from 'react';
import Section from './Section';

const Reservations: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        time: '',
        guests: '1',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`¡Gracias, ${formData.name}! Tu mesa para ${formData.guests} personas ha sido solicitada para el ${formData.date} a las ${formData.time}. Te contactaremos a tu teléfono ${formData.phone} para confirmar.`);
        setFormData({ name: '', phone: '', date: '', time: '', guests: '1' });
    };

    return (
        <Section id="reservas" title="Haz tu Reserva">
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nombre Completo</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red" />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">Teléfono</label>
                        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label htmlFor="date" className="block text-gray-700 font-medium mb-2">Fecha</label>
                            <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red" />
                        </div>
                        <div>
                            <label htmlFor="time" className="block text-gray-700 font-medium mb-2">Hora</label>
                            <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red" />
                        </div>
                        <div>
                            <label htmlFor="guests" className="block text-gray-700 font-medium mb-2">Personas</label>
                            <select id="guests" name="guests" value={formData.guests} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red">
                                {[...Array(8)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-brand-red text-white font-bold py-3 px-6 rounded-md hover:bg-red-700 transition-all duration-300 transform hover:scale-105">
                        Confirmar Reserva
                    </button>
                </form>
            </div>
        </Section>
    );
};

export default Reservations;
