export type SourceName = 'Skypass' | 'TravelNow' | 'JetDeals' | 'OpenFlights';

export interface FlightOffer {
  id: string;
  source: SourceName;
  airline: string;
  origin: string;
  destination: string;
  outboundDate: string;
  returnDate?: string;
  stops: number;
  durationMinutes: number;
  departureTime: string;
  arrivalTime: string;
  price: number;
  oldPrice?: number;
  seatClass: 'Econômica' | 'Executiva';
  score: number;
  tags: string[];
}

export const mockFlightOffers: FlightOffer[] = [
  {
    id: '1',
    source: 'Skypass',
    airline: 'LATAM',
    origin: 'JPA',
    destination: 'GRU',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-18',
    stops: 0,
    durationMinutes: 205,
    departureTime: '06:20',
    arrivalTime: '09:45',
    price: 798,
    oldPrice: 913,
    seatClass: 'Econômica',
    score: 92,
    tags: ['Melhor preço', 'Direto']
  },
  {
    id: '2',
    source: 'TravelNow',
    airline: 'GOL',
    origin: 'JPA',
    destination: 'GRU',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-18',
    stops: 1,
    durationMinutes: 265,
    departureTime: '08:10',
    arrivalTime: '12:35',
    price: 845,
    oldPrice: 899,
    seatClass: 'Econômica',
    score: 84,
    tags: ['Boa opção']
  },
  {
    id: '3',
    source: 'JetDeals',
    airline: 'Azul',
    origin: 'JPA',
    destination: 'GRU',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-18',
    stops: 0,
    durationMinutes: 210,
    departureTime: '19:00',
    arrivalTime: '22:30',
    price: 879,
    oldPrice: 949,
    seatClass: 'Econômica',
    score: 88,
    tags: ['Menor duração noturna']
  },
  {
    id: '4',
    source: 'OpenFlights',
    airline: 'LATAM',
    origin: 'JPA',
    destination: 'GIG',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-18',
    stops: 1,
    durationMinutes: 250,
    departureTime: '05:50',
    arrivalTime: '10:00',
    price: 732,
    oldPrice: 790,
    seatClass: 'Econômica',
    score: 80,
    tags: ['Rio mais barato']
  },
  {
    id: '5',
    source: 'Skypass',
    airline: 'Azul',
    origin: 'JPA',
    destination: 'BSB',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-18',
    stops: 0,
    durationMinutes: 160,
    departureTime: '14:20',
    arrivalTime: '16:00',
    price: 620,
    oldPrice: 705,
    seatClass: 'Econômica',
    score: 90,
    tags: ['Melhor custo-benefício']
  },
  {
    id: '6',
    source: 'TravelNow',
    airline: 'GOL',
    origin: 'JPA',
    destination: 'REC',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-18',
    stops: 0,
    durationMinutes: 55,
    departureTime: '10:35',
    arrivalTime: '11:30',
    price: 298,
    oldPrice: 360,
    seatClass: 'Econômica',
    score: 93,
    tags: ['Trecho rápido']
  },
  {
    id: '7',
    source: 'JetDeals',
    airline: 'LATAM',
    origin: 'JPA',
    destination: 'SSA',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-18',
    stops: 0,
    durationMinutes: 95,
    departureTime: '12:10',
    arrivalTime: '13:45',
    price: 440,
    oldPrice: 520,
    seatClass: 'Econômica',
    score: 87,
    tags: ['Escapada de fim de semana']
  },
  {
    id: '8',
    source: 'OpenFlights',
    airline: 'Azul',
    origin: 'JPA',
    destination: 'FOR',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-18',
    stops: 0,
    durationMinutes: 65,
    departureTime: '07:00',
    arrivalTime: '08:05',
    price: 320,
    oldPrice: 389,
    seatClass: 'Econômica',
    score: 91,
    tags: ['Rota regional']
  },
  {
    id: '9',
    source: 'Skypass',
    airline: 'LATAM',
    origin: 'JPA',
    destination: 'MIA',
    outboundDate: '2026-04-12',
    returnDate: '2026-04-25',
    stops: 1,
    durationMinutes: 660,
    departureTime: '11:15',
    arrivalTime: '21:15',
    price: 3580,
    oldPrice: 3899,
    seatClass: 'Executiva',
    score: 89,
    tags: ['Internacional', 'Premium']
  }
];

export const priceHistory = [
  { day: 'Seg', menorPreco: 1040, mediaMercado: 1190 },
  { day: 'Ter', menorPreco: 980, mediaMercado: 1160 },
  { day: 'Qua', menorPreco: 930, mediaMercado: 1125 },
  { day: 'Qui', menorPreco: 910, mediaMercado: 1098 },
  { day: 'Sex', menorPreco: 870, mediaMercado: 1075 },
  { day: 'Sáb', menorPreco: 820, mediaMercado: 1020 },
  { day: 'Dom', menorPreco: 798, mediaMercado: 995 }
];
