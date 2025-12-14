// Definição do Esquema de Dados (Simulação de DB)

export enum FuelType {
  DIESEL = 'Gasóleo',
  ELECTRIC = 'Elétrico',
  HYBRID = 'Híbrido',
  LPG = 'GPL'
}

export enum Transmission {
  MANUAL = 'Manual',
  AUTOMATIC = 'Automático'
}

// Tabela: Veiculos
export interface Vehicle {
  id: string;
  make: string; // ex: Renault
  model: string; // ex: Megane
  year: number;
  fuelType: FuelType;
  transmission: Transmission;
  pricePerWeek: number; // Preço semanal em Euros
  deposit: number; // Caução em Euros
  location: string; // ex: Lisboa, Porto
  imageUrl: string;
  isAvailable: boolean;
  features: string[]; // ex: ['Via Verde', 'Seguro Incluído']
  description: string;
}

// Tabela: Utilizadores (Motoristas/Proprietários)
export interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  role: 'driver' | 'owner' | 'admin';
  licenseNumber?: string; // Carta de Condução
  tvdeCertificate?: string; // CMTVDE
  createdAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  imageUrl: string;
  slug: string;
}