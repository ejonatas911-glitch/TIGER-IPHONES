import { IPhoneProduct } from './types';

export const IPHONES_CATALOG: IPhoneProduct[] = [
  {
    id: 'iphone-11-64gb-seminovo',
    name: 'iPhone 11 64GB Seminovo',
    model: '11',
    condition: 'seminovo_premium',
    basePrice: 1549,
    storages: [
      { size: '64GB', priceOffset: 0 },
      { size: '128GB', priceOffset: 250 }
    ],
    colors: [
      { name: 'Preto', hex: '#222222', image: 'black' },
      { name: 'Branco', hex: '#f2f1ed', image: 'white' },
      { name: 'Roxo', hex: '#d1ceda', image: 'purple' }
    ],
    batteryHealthRange: '85% a 92% (Original)',
    warranty: '90 dias de Garantia Tiger Store',
    isFeatured: true,
    rating: 4.8,
    reviewCount: 95,
    cameraSpecs: 'Câmera Dupla: Principal 12MP + Ultra Angular 12MP',
    chipset: 'Chip A13 Bionic',
    screenSize: 'Tela Liquid Retina HD de 6,1"',
    stock: 7,
    includedItems: ['iPhone', 'Cabo de Carregamento', 'Carregador premium', 'Caixa Tiger'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1QAYv0vtaG4Q7HK_Ht6FqIlYHo8gadUqR'
  },
  {
    id: 'iphone-11-128gb-seminovo',
    name: 'iPhone 11 128GB Seminovo',
    model: '11',
    condition: 'seminovo_premium',
    basePrice: 1799,
    storages: [
      { size: '128GB', priceOffset: 0 },
      { size: '64GB', priceOffset: -250 }
    ],
    colors: [
      { name: 'Preto', hex: '#222222', image: 'black' },
      { name: 'Branco', hex: '#f2f1ed', image: 'white' },
      { name: 'Roxo', hex: '#d1ceda', image: 'purple' }
    ],
    batteryHealthRange: '85% a 92% (Original)',
    warranty: '90 dias de Garantia Tiger Store',
    isFeatured: true,
    rating: 4.8,
    reviewCount: 74,
    cameraSpecs: 'Câmera Dupla: Principal 12MP + Ultra Angular 12MP',
    chipset: 'Chip A13 Bionic',
    screenSize: 'Tela Liquid Retina HD de 6,1"',
    stock: 5,
    includedItems: ['iPhone', 'Cabo de Carregamento', 'Carregador premium', 'Caixa Tiger'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1xdIRXfuGw4M31gN525Th3k9M6KGTEZK3'
  },
  {
    id: 'iphone-15-pro-max-semi-p',
    name: 'iPhone 15 Pro Max',
    model: '15 Pro Max',
    condition: 'seminovo_premium',
    basePrice: 6299,
    storages: [
      { size: '256GB', priceOffset: 0 },
      { size: '512GB', priceOffset: 850 }
    ],
    colors: [
      { name: 'Titânio Azul', hex: '#2f3c4c', image: 'blue' },
      { name: 'Titânio Natural', hex: '#a6a19a', image: 'natural' },
      { name: 'Titânio Preto', hex: '#3b3c3e', image: 'black' }
    ],
    batteryHealthRange: '92% a 96% (Original)',
    warranty: '180 dias de Garantia Tiger Store',
    isFeatured: true,
    rating: 4.8,
    reviewCount: 67,
    cameraSpecs: 'Câmera Tripla: Principal 48MP + Ultra Angular 12MP + Teleobjetiva 5x 12MP',
    chipset: 'Chip A17 Pro com GPU de 6 núcleos',
    screenSize: 'Tela Super Retina XDR OLED de 6,7"',
    stock: 6,
    includedItems: ['iPhone', 'Cabo USB-C original', 'Carregador Homologado Anker 20W', 'Caixa Tiger'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1TGe0y99ulzrPdS-qxVG2WVDJy92XnLrq'
  },
  {
    id: 'iphone-15-novo',
    name: 'iPhone 15',
    model: '15',
    condition: 'novo',
    basePrice: 5199,
    storages: [
      { size: '128GB', priceOffset: 0 },
      { size: '256GB', priceOffset: 650 }
    ],
    colors: [
      { name: 'Preto', hex: '#222222', image: 'black' },
      { name: 'Azul Claro', hex: '#d2e3eb', image: 'blue' },
      { name: 'Rosa Pastel', hex: '#fae0e4', image: 'pink' },
      { name: 'Verde Pistache', hex: '#e1ebd6', image: 'green' }
    ],
    batteryHealthRange: '100% (Lacrado)',
    warranty: '1 Ano de Garantia Oficial Apple',
    isFeatured: false,
    rating: 4.7,
    reviewCount: 33,
    cameraSpecs: 'Câmera Dupla: Principal 48MP + Ultra Angular 12MP',
    chipset: 'Chip A16 Bionic com GPU de 5 núcleos',
    screenSize: 'Tela Super Retina XDR OLED de 6,1" com Dynamic Island',
    stock: 10,
    includedItems: ['iPhone', 'Cabo USB-C para USB-C original', 'Manual', 'Caixa Original Lacrada'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1i0rgL9f046kVB0sPdZYXHKhn9GSx4HQ3'
  },
  {
    id: 'iphone-7-plus-seminovo',
    name: 'iPhone 7 Plus Seminovo',
    model: '7 Plus',
    condition: 'seminovo_premium',
    basePrice: 899,
    storages: [
      { size: '128GB', priceOffset: 0 },
      { size: '32GB', priceOffset: -100 }
    ],
    colors: [
      { name: 'Preto Matte', hex: '#222222', image: 'black' },
      { name: 'Ouro Rosa', hex: '#fad4d8', image: 'rose_gold' }
    ],
    batteryHealthRange: '80% a 88%',
    warranty: '90 dias de Garantia Tiger Store',
    isFeatured: false,
    rating: 4.7,
    reviewCount: 45,
    cameraSpecs: 'Câmera Dupla: Principal 12MP + Teleobjetiva 12MP',
    chipset: 'Chip A10 Fusion',
    screenSize: 'Tela Retina HD de 5,5"',
    stock: 3,
    includedItems: ['iPhone', 'Cabo Lightning', 'Carregador premium', 'Caixa Tiger'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1rNynGEmm4PP-hI--AzEc9JceGm51nc_1'
  },
  {
    id: 'iphone-14-pro-semi-p',
    name: 'iPhone 14 Pro',
    model: '14 Pro',
    condition: 'seminovo_premium',
    basePrice: 4699,
    storages: [
      { size: '128GB', priceOffset: 0 },
      { size: '256GB', priceOffset: 600 }
    ],
    colors: [
      { name: 'Roxo Escuro', hex: '#3e3546', image: 'purple' },
      { name: 'Dourado', hex: '#f4e5c9', image: 'gold' },
      { name: 'Preto Espacial', hex: '#2c2d30', image: 'black' }
    ],
    batteryHealthRange: '89% a 94%',
    warranty: '90 dias de Garantia Tiger Store',
    isFeatured: true,
    rating: 4.7,
    reviewCount: 54,
    cameraSpecs: 'Câmera Tripla: Principal 48MP + Ultra Angular 12MP + Teleobjetiva 3x 12MP',
    chipset: 'Chip A16 Bionic com GPU de 5 núcleos',
    screenSize: 'Tela Super Retina XDR OLED de 6,1" com ProMotion 120Hz',
    stock: 5,
    includedItems: ['iPhone', 'Cabo Lightning', 'Carregador 20W premium', 'Capa de brinde', 'Película 3D Aplicada'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1snHb48wI1clZjB5CNeSsDLt0r2b_Li2_'
  },
  {
    id: 'iphone-13-novo',
    name: 'iPhone 13 Novos Lacrado',
    model: '13',
    condition: 'novo',
    basePrice: 3899,
    storages: [
      { size: '128GB', priceOffset: 0 },
      { size: '256GB', priceOffset: 500 }
    ],
    colors: [
      { name: 'Meia-Noite', hex: '#1c242f', image: 'midnight' },
      { name: 'Estelar', hex: '#faf6f0', image: 'starlight' },
      { name: 'Azul', hex: '#3b607c', image: 'blue' }
    ],
    batteryHealthRange: '100% (Lacrado)',
    warranty: '1 Ano de Garantia Oficial Apple',
    isFeatured: false,
    rating: 4.8,
    reviewCount: 88,
    cameraSpecs: 'Câmera Dupla: Principal 12MP + Ultra Angular 12MP',
    chipset: 'Chip A15 Bionic com GPU de 4 núcleos',
    screenSize: 'Tela Super Retina XDR OLED de 6,1"',
    stock: 6,
    includedItems: ['iPhone', 'Cabo USB-C para Lightning', 'Manual do Usuário', 'Caixa Original Lacrada'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1z2C_AjgW0n4xXffxsHGf1WSjno1u84Uc'
  },
  {
    id: 'poco-x6-pro',
    name: 'Xiaomi POCO X6 Pro 5G',
    model: 'POCO X6 Pro',
    condition: 'novo',
    basePrice: 3403.99,
    storages: [
      { size: '256GB', priceOffset: 0 },
      { size: '512GB', priceOffset: 400 }
    ],
    colors: [
      { name: 'Amarelo POCO', hex: '#ffcc00', image: 'yellow' },
      { name: 'Cinza', hex: '#555555', image: 'gray' },
      { name: 'Preto', hex: '#111111', image: 'black' }
    ],
    batteryHealthRange: '100% (Novo)',
    warranty: '1 Ano de Garantia Global Xiaomi',
    isFeatured: true,
    rating: 4.9,
    reviewCount: 210,
    cameraSpecs: 'Tripla de 64MP com estabilização OIS + Ultra-Wide 8MP',
    chipset: 'MediaTek Dimensity 8300-Ultra Octa-Core',
    screenSize: 'Tela AMOLED CrystalRes 1.5K de 6,67" 120Hz',
    stock: 15,
    includedItems: ['Smartphone POCO X6 Pro 5G', 'Carregador Turbo 67W', 'Cabo USB-C', 'Capa Protetora Original', 'Chave Extratora de Chip', 'Manual do Usuário'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1PKwomsoC6VPB6usHjN2o2Rn5LEW8W1f3'
  },
  {
    id: 'redmi-note-15',
    name: 'Xiaomi Redmi Note 15',
    model: 'Redmi Note 15',
    condition: 'novo',
    basePrice: 1496,
    storages: [
      { size: '128GB', priceOffset: 0 },
      { size: '256GB', priceOffset: 200 }
    ],
    colors: [
      { name: 'Azul Estelar', hex: '#3b607c', image: 'star_blue' },
      { name: 'Grafite', hex: '#222222', image: 'graphite' }
    ],
    batteryHealthRange: '100% (Novo)',
    warranty: '1 Ano de Garantia Oficial Xiaomi',
    isFeatured: false,
    rating: 4.8,
    reviewCount: 142,
    cameraSpecs: 'Traseira Principal 108MP de Alta Definição',
    chipset: 'MediaTek Helio G99 Ultra',
    screenSize: 'Tela AMOLED FHD+ de 6,67" 120Hz',
    stock: 22,
    includedItems: ['Smartphone Redmi Note 15', 'Carregador Rápido de Parede', 'Cabo de Dados USB-C', 'Capa Protetora de Silicone', 'Manual de Instruções'],
    imageUrl: 'https://lh3.googleusercontent.com/d/17HlvfB0MAJvekIXQ3KMG-e_vjV233tlG'
  },
  {
    id: 'redmi-15c',
    name: 'Xiaomi Redmi 15C',
    model: 'Redmi 15C',
    condition: 'novo',
    basePrice: 980,
    storages: [
      { size: '128GB', priceOffset: 0 },
      { size: '256GB', priceOffset: 150 }
    ],
    colors: [
      { name: 'Verde Hortelã', hex: '#a7f3d0', image: 'mint_green' },
      { name: 'Cinza Espacial', hex: '#4b5563', image: 'space_grey' }
    ],
    batteryHealthRange: '100% (Novo)',
    warranty: '1 Ano de Garantia Nacional',
    isFeatured: false,
    rating: 4.7,
    reviewCount: 98,
    cameraSpecs: 'Câmera Dupla de 50MP com Inteligência Artificial',
    chipset: 'Processador Snapdragon Performance Octa-Core',
    screenSize: 'Tela IPS Dot Drop de 6,74" 90Hz',
    stock: 30,
    includedItems: ['Smartphone Redmi 15C', 'Adaptador de Energia', 'Cabo USB-C para Recarga', 'Chave de Gaveta de Chip', 'Guia de Início Rápido'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1ZxgF781jGMXEheaj7cjbt3PjvXMTDoSC'
  }
];

export const TRADE_IN_MODELS = [
  { name: 'iPhone 15 Pro Max', baseValue: 4800 },
  { name: 'iPhone 15 Pro', baseValue: 4100 },
  { name: 'iPhone 15 Plus', baseValue: 3400 },
  { name: 'iPhone 15', baseValue: 3000 },
  { name: 'iPhone 14 Pro Max', baseValue: 3800 },
  { name: 'iPhone 14 Pro', baseValue: 3200 },
  { name: 'iPhone 14 Plus', baseValue: 2500 },
  { name: 'iPhone 14', baseValue: 2200 },
  { name: 'iPhone 13 Pro Max', baseValue: 2900 },
  { name: 'iPhone 13 Pro', baseValue: 2500 },
  { name: 'iPhone 13', baseValue: 1800 },
  { name: 'iPhone 12 Pro Max', baseValue: 2100 },
  { name: 'iPhone 12 Pro', baseValue: 1800 },
  { name: 'iPhone 12', baseValue: 1300 },
  { name: 'iPhone 11 Pro Max', baseValue: 1400 },
  { name: 'iPhone 11 Pro', baseValue: 1200 },
  { name: 'iPhone 11', baseValue: 900 }
];

export const STORAGE_OPTIONS_LIST = ['64GB', '128GB', '256GB', '512GB', '1TB'];

export const TIGER_STORE_CONFIG = {
  phone: '5598981708894', // WhatsApp format (DDD 98 for Maranhão)
  address: 'Rua Magalhães de Almeida, 845 - Bairro Juçaral, Bacabal - MA, 65700-000',
  instagram: 'tiger_iphones',
  email: 'contato@tigeriphones.com.br',
  hours: 'Segunda a Sábado: 09h às 19h',
  pixDiscount: 10, // 10% discount on Pix/Cash payment
  logoUrl: 'https://lh3.googleusercontent.com/d/1e3GT5H89x2gkSdIdz4suRHwCjY4gImlY'
};
