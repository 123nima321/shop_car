export type SpecialCategory = 'trucks' | 'buses' | 'trailers' | 'construction' | 'agricultural';

export interface SpecialCategoryInfo {
  id: SpecialCategory;
  count: number;
  image: string;
}

export const specialCategories: SpecialCategoryInfo[] = [
  {
    id: 'trucks',
    count: 156,
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
  },
  {
    id: 'buses',
    count: 42,
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
  },
  {
    id: 'trailers',
    count: 89,
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
  },
  {
    id: 'construction',
    count: 73,
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
  },
  {
    id: 'agricultural',
    count: 64,
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
  },
];

export interface SpecialEquipment {
  id: string;
  category: SpecialCategory;
  brand: string;
  model: string;
  year: number;
  price: number;
  image: string;
  description: string;
  specifications: {
    capacity?: string;
    power?: string;
    weight?: string;
    dimensions?: string;
  };
  condition: 'new' | 'used';
  location: string;
  sellerName: string;
  sellerPhone: string;
}

// Mock data for trucks category as example
export const mockTrucks: SpecialEquipment[] = [
  {
    id: 't1',
    category: 'trucks',
    brand: 'MAN',
    model: 'TGX 18.500',
    year: 2023,
    price: 95000,
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    description: 'Седельный тягач высокой мощности',
    specifications: {
      capacity: '18 тонн',
      power: '500 л.с.',
      weight: '7500 кг',
      dimensions: '6.5 x 2.5 x 3.2 м'
    },
    condition: 'new',
    location: 'Ташкент',
    sellerName: 'MAN Официальный дилер',
    sellerPhone: '+998 71 200 10 01'
  },
  {
    id: 't2',
    category: 'trucks',
    brand: 'Mercedes-Benz',
    model: 'Actros 2551',
    year: 2022,
    price: 88000,
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    description: 'Надежный седельный тягач для дальних перевозок',
    specifications: {
      capacity: '25 тонн',
      power: '510 л.с.',
      weight: '8200 кг',
      dimensions: '7.0 x 2.5 x 3.3 м'
    },
    condition: 'used',
    location: 'Самарканд',
    sellerName: 'Trucks & More',
    sellerPhone: '+998 66 200 10 01'
  },
  {
    id: 't3',
    category: 'trucks',
    brand: 'Volvo',
    model: 'FH16 750',
    year: 2024,
    price: 125000,
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    description: 'Самый мощный тягач в линейке Volvo',
    specifications: {
      capacity: '28 тонн',
      power: '750 л.с.',
      weight: '8500 кг',
      dimensions: '7.2 x 2.6 x 3.4 м'
    },
    condition: 'new',
    location: 'Ташкент',
    sellerName: 'Volvo Trucks Узбекистан',
    sellerPhone: '+998 71 200 10 02'
  },
  {
    id: 't4',
    category: 'trucks',
    brand: 'KAMAZ',
    model: '6520-43',
    year: 2023,
    price: 42000,
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    description: 'Самосвал для строительных работ',
    specifications: {
      capacity: '20 м³',
      power: '400 л.с.',
      weight: '12500 кг',
      dimensions: '8.0 x 2.5 x 3.1 м'
    },
    condition: 'new',
    location: 'Бухара',
    sellerName: 'KAMAZ Центр',
    sellerPhone: '+998 65 200 10 01'
  },
];
