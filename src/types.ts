export type CategoryType = 'tacos' | 'bebidas' | 'extras';

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  price: number;
  description: string;
  emoji: string;
}

export interface InventoryItem {
  productId: string;
  stock: number;         // Current count available
  maxStock: number;      // Maximum threshold for reporting
  refillNeeded: boolean; // Computed or static indicator
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'pendiente' | 'preparando' | 'entregado';

export interface OrderTicket {
  id: string;
  ticketNumber: string;
  items: {
    product: Product;
    quantity: number;
  }[];
  totalPrice: number;
  timestamp: string; // ISO String
  status: OrderStatus;
  notes?: string;
  paymentMethod?: 'efectivo' | 'tarjeta';
  customerName?: string;
  customerEmail?: string;
}

export type UserRole = 'cliente' | 'empleado' | 'administrador' | null;

export interface GoogleUser {
  name: string;
  email: string;
  picture: string;
}
