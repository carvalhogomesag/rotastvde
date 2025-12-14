import { Vehicle, FuelType, Transmission, BlogPost } from './types';

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: '1',
    make: 'Renault',
    model: 'Megane Sport Tourer',
    year: 2021,
    fuelType: FuelType.DIESEL,
    transmission: Transmission.MANUAL,
    pricePerWeek: 200,
    deposit: 500,
    location: 'Lisboa',
    imageUrl: 'https://picsum.photos/seed/renault/800/600',
    isAvailable: true,
    features: ['Seguro TVDE', 'Manutenção Incluída', 'Via Verde'],
    description: 'Carrinha espaçosa, ideal para transporte de passageiros com bagagem. Baixo consumo.'
  },
  {
    id: '2',
    make: 'Toyota',
    model: 'Corolla Hybrid',
    year: 2022,
    fuelType: FuelType.HYBRID,
    transmission: Transmission.AUTOMATIC,
    pricePerWeek: 230,
    deposit: 600,
    location: 'Porto',
    imageUrl: 'https://picsum.photos/seed/toyota/800/600',
    isAvailable: true,
    features: ['Híbrido Económico', 'Caixa Automática', 'Pneus Incluídos'],
    description: 'A escolha número 1 para TVDE. Fiabilidade Toyota e consumos reduzidos em cidade.'
  },
  {
    id: '3',
    make: 'Peugeot',
    model: 'e-2008',
    year: 2023,
    fuelType: FuelType.ELECTRIC,
    transmission: Transmission.AUTOMATIC,
    pricePerWeek: 280,
    deposit: 700,
    location: 'Lisboa',
    imageUrl: 'https://picsum.photos/seed/peugeot/800/600',
    isAvailable: false,
    features: ['100% Elétrico', 'Autonomia 320km', 'Elegível Uber Green'],
    description: 'SUV elétrico moderno. Aumente os seus ganhos com a categoria Green.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'legislacao-tvde-2024',
    title: 'Guia Essencial: Legislação e Impostos TVDE em 2024',
    date: '12 Out 2024',
    imageUrl: 'https://picsum.photos/seed/law/800/400',
    excerpt: 'Tudo o que precisa saber sobre a Lei 45/2018, emissão de recibos verdes e IVA.',
    content: 'O setor TVDE em Portugal é regulado pela Lei n.º 45/2018. Para operar, necessita de ter atividade aberta nas finanças com o CAE 49320 (Transporte ocasional de passageiros em veículos ligeiros). Neste artigo, explicamos como funciona a retenção na fonte e o IVA para motoristas independentes...'
  },
  {
    id: '2',
    slug: 'manutencao-preventiva',
    title: 'Manutenção Preventiva: Como Poupar Dinheiro',
    date: '28 Set 2024',
    imageUrl: 'https://picsum.photos/seed/mechanic/800/400',
    excerpt: 'Dicas para evitar avarias dispendiosas e manter o seu carro sempre a faturar.',
    content: 'Um dia parado é um dia sem faturar. Verifique a pressão dos pneus semanalmente, troque o óleo a cada 15.000km (ou conforme fabricante) e esteja atento aos travões. O desgaste em TVDE é superior ao uso particular...'
  },
  {
    id: '3',
    slug: 'escolher-melhor-carro',
    title: 'Elétrico, Híbrido ou Diesel? Qual escolher?',
    date: '15 Set 2024',
    imageUrl: 'https://picsum.photos/seed/car/800/400',
    excerpt: 'Análise de custos e rentabilidade para os diferentes tipos de motorização.',
    content: 'A escolha da viatura define a sua margem de lucro. Os elétricos têm custos de manutenção e energia mais baixos, além de acesso a categorias premium. O Diesel ainda é rei na autonomia para quem faz muitos quilómetros em autoestrada...'
  }
];

export const SEO_KEYWORDS = [
  "aluguer viaturas tvde portugal",
  "carros para uber e bolt sem fidelização",
  "aluguer carros tvde lisboa barato",
  "viaturas tvde com seguro incluído",
  "rent-a-car para motoristas tvde"
];