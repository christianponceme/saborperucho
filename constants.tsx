
import type { Page } from './App';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './components/icons';

interface NavLink {
    id: Page;
    label: string;
}

export const NAV_LINKS: NavLink[] = [
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'menu', label: 'Menú' },
    { id: 'contacto', label: 'Contacto' },
];

export const MENU_ITEMS = [
    // Entradas
    {
        name: 'Ceviche Clásico',
        description: 'Pescado fresco marinado en jugo de limón, ají limo, cebolla roja y cilantro.',
        price: 'S/ 45',
        imageUrl: 'https://picsum.photos/400/400?random=3',
        category: 'Entradas',
    },
    {
        name: 'Anticuchos de Corazón',
        description: 'Brochetas de corazón de res marinadas en ají panca, vinagre y especias. A la parrilla.',
        price: 'S/ 35',
        imageUrl: 'https://picsum.photos/400/400?random=6',
        category: 'Entradas',
    },
    {
        name: 'Papa a la Huancaína',
        description: 'Papas cocidas bañadas en una cremosa salsa de ají amarillo y queso fresco.',
        price: 'S/ 30',
        imageUrl: 'https://picsum.photos/400/400?random=9',
        category: 'Entradas',
    },
    {
        name: 'Causa Rellena de Pollo',
        description: 'Pastel de papa prensada y sazonada con ají amarillo, relleno de pollo y mayonesa.',
        price: 'S/ 38',
        imageUrl: 'https://picsum.photos/400/400?random=10',
        category: 'Entradas',
    },
    {
        name: 'Leche de Tigre',
        description: 'Jugo concentrado de ceviche, potente y revitalizante, servido en copa.',
        price: 'S/ 28',
        imageUrl: 'https://picsum.photos/400/400?random=11',
        category: 'Entradas',
    },
    // Platos Principales
    {
        name: 'Lomo Saltado',
        description: 'Trozos de lomo fino salteados con cebolla, tomate y ají amarillo. Servido con papas fritas y arroz.',
        price: 'S/ 55',
        imageUrl: 'https://picsum.photos/400/400?random=4',
        category: 'Platos Principales',
    },
    {
        name: 'Ají de Gallina',
        description: 'Pechuga de gallina deshilachada en una cremosa salsa de ají amarillo, leche y pecanas.',
        price: 'S/ 48',
        imageUrl: 'https://picsum.photos/400/400?random=5',
        category: 'Platos Principales',
    },
    {
        name: 'Arroz con Pollo',
        description: 'Clásico plato peruano con pollo tierno cocido en arroz con cilantro, arvejas y pimiento.',
        price: 'S/ 52',
        imageUrl: 'https://picsum.photos/400/400?random=12',
        category: 'Platos Principales',
    },
    {
        name: 'Seco de Cordero',
        description: 'Estofado de cordero cocido lentamente en salsa de cilantro, servido con frijoles y arroz.',
        price: 'S/ 60',
        imageUrl: 'https://picsum.photos/400/400?random=13',
        category: 'Platos Principales',
    },
    {
        name: 'Rocoto Relleno',
        description: 'Rocoto horneado relleno de carne, maní y pasas, cubierto con queso. Servido con pastel de papa.',
        price: 'S/ 58',
        imageUrl: 'https://picsum.photos/400/400?random=14',
        category: 'Platos Principales',
    },
    // Postres
    {
        name: 'Suspiro a la Limeña',
        description: 'Dulce de manjar blanco cubierto con un merengue al oporto y canela.',
        price: 'S/ 25',
        imageUrl: 'https://picsum.photos/400/400?random=7',
        category: 'Postres',
    },
    {
        name: 'Picarones',
        description: 'Anillos de masa frita a base de zapallo y camote, bañados en miel de chancaca.',
        price: 'S/ 28',
        imageUrl: 'https://picsum.photos/400/400?random=16',
        category: 'Postres',
    },
    {
        name: 'Mazamorra Morada',
        description: 'Postre tradicional a base de maíz morado, frutas secas y especias.',
        price: 'S/ 22',
        imageUrl: 'https://picsum.photos/400/400?random=17',
        category: 'Postres',
    },
    {
        name: 'Arroz con Leche',
        description: 'Clásico postre cremoso de arroz cocido en leche, canela y pasas.',
        price: 'S/ 20',
        imageUrl: 'https://picsum.photos/400/400?random=18',
        category: 'Postres',
    },
    {
        name: 'Alfajores',
        description: 'Dos galletas suaves unidas con manjar blanco y espolvoreadas con azúcar impalpable.',
        price: 'S/ 24',
        imageUrl: 'https://picsum.photos/400/400?random=19',
        category: 'Postres',
    },
    // Bebidas
    {
        name: 'Chicha Morada',
        description: 'Bebida refrescante a base de maíz morado, piña, canela y clavo.',
        price: 'S/ 15',
        imageUrl: 'https://picsum.photos/400/400?random=8',
        category: 'Bebidas',
    },
    {
        name: 'Pisco Sour',
        description: 'El cóctel bandera de Perú, preparado con pisco, jugo de limón, jarabe y clara de huevo.',
        price: 'S/ 25',
        imageUrl: 'https://picsum.photos/400/400?random=20',
        category: 'Bebidas',
    },
    {
        name: 'Inca Kola',
        description: 'La gaseosa dorada de sabor único, un ícono peruano.',
        price: 'S/ 10',
        imageUrl: 'https://picsum.photos/400/400?random=21',
        category: 'Bebidas',
    },
    {
        name: 'Chilcano de Pisco',
        description: 'Refrescante cóctel de pisco, ginger ale y jugo de limón.',
        price: 'S/ 22',
        imageUrl: 'https://picsum.photos/400/400?random=22',
        category: 'Bebidas',
    },
    {
        name: 'Emoliente',
        description: 'Bebida tradicional a base de hierbas, cebada y linaza. Se sirve caliente.',
        price: 'S/ 12',
        imageUrl: 'https://picsum.photos/400/400?random=23',
        category: 'Bebidas',
    },
];

export const SOCIAL_LINKS = [
    { name: 'Facebook', href: '#', icon: FacebookIcon },
    { name: 'Instagram', href: '#', icon: InstagramIcon },
    { name: 'Twitter', href: '#', icon: TwitterIcon },
];
