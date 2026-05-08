export interface Variant {
  color: string;
  sizes: {
    [size: string]: number; // stock
  };
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Camisetas' | 'Hoodies' | 'Sudaderas' | 'Gorras';
  description: string;
  images: string[];
  variants: Variant[];
  isActive: boolean;
  createdAt: any;
}

export interface Order {
  id: string;
  customer: {
    fullName: string;
    phone: string;
    email: string;
    department: string;
    city: string;
    neighborhood: string;
    address: string;
    reference?: string;
    uid?: string;
  };
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    variant: {
      color: string;
      size: string;
    };
  }[];
  total: number;
  status: 'Pendiente pago' | 'Pendiente verificación' | 'Pago confirmado' | 'Preparando' | 'Enviado' | 'Entregado';
  paymentProofUrl?: string;
  createdAt: any;
}

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  image: string;
  createdAt: any;
  isFeatured?: boolean;
}
