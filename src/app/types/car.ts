export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  bodyType: 'sedan' | 'suv' | 'hatchback' | 'coupe' | 'pickup' | 'wagon' | 'minivan' | 'convertible';
  fuelType: 'gasoline' | 'diesel' | 'hybrid' | 'electric';
  engineVolume: number; // in liters
  engineType: string; // e.g., "V6", "Inline-4", "Electric"
  horsepower: number;
  transmission: 'manual' | 'automatic' | 'cvt' | 'dct';
  drivetrain: 'fwd' | 'rwd' | 'awd' | '4wd';
  mileage: number; // in km
  color: string;
  fuelConsumption: number; // l/100km or kWh/100km for electric
  description: string;
  images: string[];
  condition: 'new' | 'used';
  isTop?: boolean;
  isFeatured?: boolean;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  sellerEmail: string;
  location: string;
  views?: number;
  createdAt: string;
}

export interface CarFilters {
  search?: string;
  brands?: string[];
  bodyTypes?: string[];
  fuelTypes?: string[];
  transmissions?: string[];
  conditions?: string[];
  priceMin?: number;
  priceMax?: number;
  yearMin?: number;
  yearMax?: number;
  mileageMax?: number;
  horsepowerMin?: number;
}

export type SortOption = 
  | 'price-asc' 
  | 'price-desc' 
  | 'year-desc' 
  | 'year-asc' 
  | 'mileage-asc' 
  | 'mileage-desc'
  | 'popular';
