
import { Product, Category } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Air Max Pulse',
    brand: 'Nike',
    price: 159.99,
    category: Category.MEN,
    description: 'Alliant style urbain et confort sportif, l\'Air Max Pulse apporte une touche de fraîcheur à votre garde-robe.',
    images: ['https://picsum.photos/seed/shoe1/800/800', 'https://picsum.photos/seed/shoe1-2/800/800'],
    sizes: [40, 41, 42, 43, 44, 45],
    rating: 4.8,
    reviewsCount: 124,
    isBestSeller: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Cloudfoam Pure',
    brand: 'Adidas',
    price: 85.00,
    category: Category.WOMEN,
    description: 'Une chaussure légère conçue pour les femmes actives. Confort supérieur pour une utilisation quotidienne.',
    images: ['https://picsum.photos/seed/shoe2/800/800', 'https://picsum.photos/seed/shoe2-2/800/800'],
    sizes: [36, 37, 38, 39, 40],
    rating: 4.5,
    reviewsCount: 89,
    isBestSeller: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Classic Leather',
    brand: 'Reebok',
    price: 95.00,
    category: Category.MEN,
    description: 'Le style classique ne meurt jamais. Cuir premium et design épuré pour toutes les occasions.',
    images: ['https://picsum.photos/seed/shoe3/800/800'],
    sizes: [39, 40, 41, 42, 43, 44],
    rating: 4.7,
    reviewsCount: 256,
    isBestSeller: false,
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Chuck Taylor All Star',
    brand: 'Converse',
    price: 70.00,
    category: Category.KIDS,
    description: 'L\'icône intemporelle pour les plus jeunes. Robuste et stylée.',
    images: ['https://picsum.photos/seed/shoe4/800/800'],
    sizes: [30, 31, 32, 33, 34, 35],
    rating: 4.9,
    reviewsCount: 512,
    isBestSeller: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Metcon 9',
    brand: 'Nike',
    price: 139.99,
    category: Category.WOMEN,
    description: 'La référence pour le training intensif. Stabilité et durabilité exceptionnelles.',
    images: ['https://picsum.photos/seed/shoe5/800/800'],
    sizes: [37, 38, 39, 40, 41],
    rating: 4.6,
    reviewsCount: 67,
    isBestSeller: false,
    createdAt: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Old Skool Classic',
    brand: 'Vans',
    price: 75.00,
    category: Category.MEN,
    description: 'La chaussure de skate légendaire qui a traversé les générations.',
    images: ['https://picsum.photos/seed/shoe6/800/800'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    rating: 4.8,
    reviewsCount: 1024,
    isBestSeller: true,
    createdAt: new Date().toISOString()
  }
];
