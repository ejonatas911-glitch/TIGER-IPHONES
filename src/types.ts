export type IPhoneCondition = 'novo' | 'seminovo_premium' | 'seminovo_excelente' | 'acessorio';

export interface StorageOption {
  size: string; // e.g., '128GB', '256GB', '512GB', '1TB'
  priceOffset: number; // Price difference compared to base price
}

export interface ColorOption {
  name: string;
  hex: string;
  image: string; // Placeholder or generated SVG representation
}

export interface IPhoneProduct {
  id: string;
  name: string;
  model: string; // e.g., '16 Pro Max', '15 Pro', '14'
  condition: IPhoneCondition;
  basePrice: number;
  storages: StorageOption[];
  colors: ColorOption[];
  batteryHealthRange: string; // e.g., "92% a 98%" or "100% (Lacrado)"
  warranty: string; // e.g., "1 Ano Apple" or "90 dias Tiger"
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
  cameraSpecs: string;
  chipset: string;
  screenSize: string;
  stock: number;
  includedItems: string[];
  imageUrl?: string;
}

export interface CartItem {
  product: IPhoneProduct;
  selectedStorage: StorageOption;
  selectedColor: ColorOption;
  quantity: number;
}

export interface TradeInDevice {
  model: string;
  storage: string;
  condition: 'perfect' | 'good' | 'scratched';
  batteryAbove85: boolean;
  estimatedValue: number;
}
