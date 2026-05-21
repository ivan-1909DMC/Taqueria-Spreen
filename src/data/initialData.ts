import { Product, InventoryItem } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // Tacos (Variety!)
  {
    id: 'taco-pastor',
    name: 'Taco al Pastor',
    category: 'tacos',
    price: 18,
    description: 'Carne de cerdo adobada, piña, cebolla y cilantro.',
    emoji: '🌮',
  },
  {
    id: 'taco-suadero',
    name: 'Taco de Suadero',
    category: 'tacos',
    price: 18,
    description: 'Suadero de res cocido a fuego lento, tierno y jugoso.',
    emoji: '🌮',
  },
  {
    id: 'taco-campechano',
    name: 'Taco Campechano',
    category: 'tacos',
    price: 20,
    description: 'Mezcla perfecta de suadero, chorizo y chicharrón seco.',
    emoji: '🌮',
  },
  {
    id: 'taco-barbacoa',
    name: 'Taco de Barbacoa',
    category: 'tacos',
    price: 22,
    description: 'Barbacoa de borrego tierna, sazonada con hojas de aguacate.',
    emoji: '🌮',
  },
  {
    id: 'taco-tripa',
    name: 'Taco de Tripa',
    category: 'tacos',
    price: 22,
    description: 'Tripa de res bien frita y crujiente al gusto.',
    emoji: '🌮',
  },
  {
    id: 'taco-cabeza',
    name: 'Taco de Cabeza',
    category: 'tacos',
    price: 18,
    description: 'Carne al vapor súper suave, servida calientita.',
    emoji: '🌮',
  },
  {
    id: 'taco-bistec',
    name: 'Taco de Bistec',
    category: 'tacos',
    price: 19,
    description: 'Bistec de res fresco asado al momento.',
    emoji: '🌮',
  },
  {
    id: 'taco-chorizo',
    name: 'Taco de Chorizo',
    category: 'tacos',
    price: 18,
    description: 'Chorizo artesanal bien sazonado.',
    emoji: '🌮',
  },

  // Bebidas
  {
    id: 'bebida-horchata',
    name: 'Agua de Horchata Grande',
    category: 'bebidas',
    price: 25,
    description: 'Agua fresca tradicional de arroz, canela y leche picada.',
    emoji: '🥤',
  },
  {
    id: 'bebida-jamaica',
    name: 'Agua de Jamaica Grande',
    category: 'bebidas',
    price: 25,
    description: 'Agua refrescante 100% natural de flor de jamaica.',
    emoji: '🥤',
  },
  {
    id: 'bebida-cocacola',
    name: 'Coca-Cola Vidrio',
    category: 'bebidas',
    price: 20,
    description: 'Refresco clásico frío en botella de vidrio de 355ml.',
    emoji: '🥤',
  },
  {
    id: 'bebida-boing-guayaba',
    name: 'Boing de Guayaba',
    category: 'bebidas',
    price: 18,
    description: 'Jugo natural tradicional de pulpa de guayaba mexicana.',
    emoji: '🥤',
  },
  {
    id: 'bebida-boing-mango',
    name: 'Boing de Mango',
    category: 'bebidas',
    price: 18,
    description: 'Delicioso jugo de mango bien frío.',
    emoji: '🥤',
  },

  // Extras
  {
    id: 'extra-cebollitas',
    name: 'Cebollitas Asadas',
    category: 'extras',
    price: 15,
    description: 'Orden de cebollitas cambray tiernas asadas a la plancha.',
    emoji: '🧅',
  },
  {
    id: 'extra-nopales',
    name: 'Nopales Asados',
    category: 'extras',
    price: 15,
    description: 'Nopalitos asados sazonados con sal de grano.',
    emoji: '🌵',
  },
  {
    id: 'extra-aguacate',
    name: 'Aguacate Extra',
    category: 'extras',
    price: 15,
    description: 'Porción generosa de aguacate fresco en rebanadas.',
    emoji: '🥑',
  },
  {
    id: 'extra-queso',
    name: 'Queso Derretido',
    category: 'extras',
    price: 10,
    description: 'Quesito oaxaca derretido para acompañar tus tacos.',
    emoji: '🧀',
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { productId: 'taco-pastor', stock: 15, maxStock: 50, refillNeeded: false },
  { productId: 'taco-suadero', stock: 12, maxStock: 40, refillNeeded: false },
  { productId: 'taco-campechano', stock: 20, maxStock: 40, refillNeeded: false },
  { productId: 'taco-barbacoa', stock: 8, maxStock: 30, refillNeeded: false },
  { productId: 'taco-tripa', stock: 5, maxStock: 25, refillNeeded: false },
  { productId: 'taco-cabeza', stock: 0, maxStock: 30, refillNeeded: true }, // Out of stock initially for demo!
  { productId: 'taco-bistec', stock: 18, maxStock: 40, refillNeeded: false },
  { productId: 'taco-chorizo', stock: 14, maxStock: 30, refillNeeded: false },
  
  { productId: 'bebida-horchata', stock: 30, maxStock: 60, refillNeeded: false },
  { productId: 'bebida-jamaica', stock: 25, maxStock: 60, refillNeeded: false },
  { productId: 'bebida-cocacola', stock: 6, maxStock: 40, refillNeeded: false },
  { productId: 'bebida-boing-guayaba', stock: 0, maxStock: 30, refillNeeded: true }, // Out of stock initially!
  { productId: 'bebida-boing-mango', stock: 15, maxStock: 30, refillNeeded: false },
  
  { productId: 'extra-cebollitas', stock: 25, maxStock: 50, refillNeeded: false },
  { productId: 'extra-nopales', stock: 20, maxStock: 40, refillNeeded: false },
  { productId: 'extra-aguacate', stock: 12, maxStock: 30, refillNeeded: false },
  { productId: 'extra-queso', stock: 35, maxStock: 50, refillNeeded: false },
];
