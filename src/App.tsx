import { useMemo, useState, type ChangeEvent } from 'react';
import { Activity, BadgeDollarSign, ChartNoAxesCombined, Plane } from 'lucide-react';
import { SearchPanel } from './components/SearchPanel';
import { MetricCard } from './components/MetricCard';
import { ChartsSection } from './components/ChartsSection';
import { OfferCard } from './components/OfferCard';
import { mockFlightOffers, priceHistory } from './data/mockFlights';

interface FiltersState {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  seatClass: string;
  maxStops: string;
}

const initialFilters: FiltersState = {
  origin: 'JPA',
  destination: 'GRU',
  departureDate: '2026-04-12',
  returnDate: '2026-04-18',
  passengers: 2,
  seatClass: 'Todas',
  maxStops: 'Todas'
};

function App() {
  const [filters, setFilters] = useState<FiltersState>(initialFilters);

  const filteredOffers = useMemo(() => {
    return mockFlightOffers
      .filter((offer) => offer.origin.toLowerCase().includes(filters.origin.toLowerCase()))
      .filter((offer) => offer.destination.toLowerCase().includes(filters.destination.toLowerCase()))
      .filter((offer) => (filters.departureDate ? offer.outboundDate === filters.departureDate : true))
      .filter((offer) => (filters.returnDate ? offer.returnDate === filters.returnDate : true))
      .filter((offer) => (filters.seatClass === 'Todas' ? true : offer.seatClass === filters.seatClass))
      .filter((offer) => {
        if (filters.maxStops === 'Todas') return true;
        return offer.stops <= Number(filters.maxStops);
      })
      .sort((a, b) => a.price - b.price);
  }, [filters]);

  const bestDeal = filteredOffers[0];
  const passengers = Math.max(1, Number(filters.passengers) || 1);
  const cheapestPrice = bestDeal?.price ?? 0;
  const averagePrice =
    filteredOffers.length > 0
      ? Math.round(filteredOffers.reduce((acc, item) => acc + item.price, 0) / filteredOffers.length)
      : 0;
  const biggestDiscount =
    filteredOffers.length > 0
      ? Math.max(...filteredOffers.map((item) => (item.oldPrice ? item.oldPrice - item.price : 0)))
      : 0;

  const totalBestDeal = cheapestPrice * passengers;
  const totalAveragePrice = averagePrice * passengers;
  const totalBiggestDiscount = biggestDiscount * passengers;

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setFilters((previous) => ({
      ...previous,
      [name]: name === 'passengers' ? Math.max(1, Number(value) || 1) : value
    }));
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">MVP comparador de passagens</p>
          <h1>FlightScope</h1>
          <p className="hero__subtitle">
            Encontre o menor preço entre várias fontes, acompanhe tendência de tarifa e destaque as melhores oportunidades.
          </p>
          <div className="hero-summary">
            <span>{filters.departureDate || 'Sem data de ida'}</span>
            <span>{filters.returnDate || 'Sem data de volta'}</span>
            <span>{passengers} viajante{passengers > 1 ? 's' : ''}</span>
          </div>
        </div>
        <div className="hero-badge card">
          <span>Próximo passo</span>
          <strong>Integrar múltiplas APIs e criar engine de ranking</strong>
        </div>
      </header>

      <SearchPanel filters={filters} onChange={handleChange} />

      <section className="metrics-grid">
        <MetricCard
          title="Menor preço total"
          value={cheapestPrice ? `R$ ${totalBestDeal}` : 'Sem dados'}
          hint={`R$ ${cheapestPrice || 0} por pessoa`}
          icon={<BadgeDollarSign size={22} />}
        />
        <MetricCard
          title="Preço médio total"
          value={averagePrice ? `R$ ${totalAveragePrice}` : 'Sem dados'}
          hint={`R$ ${averagePrice || 0} por pessoa`}
          icon={<ChartNoAxesCombined size={22} />}
        />
        <MetricCard
          title="Maior economia estimada"
          value={`R$ ${totalBiggestDiscount}`}
          hint={`Considerando ${passengers} viajante${passengers > 1 ? 's' : ''}`}
          icon={<Activity size={22} />}
        />
        <MetricCard
          title="Ofertas comparadas"
          value={String(filteredOffers.length)}
          hint="Volume de voos na pesquisa filtrada"
          icon={<Plane size={22} />}
        />
      </section>

      <ChartsSection history={priceHistory} offers={filteredOffers.length ? filteredOffers : mockFlightOffers} />

      <section className="results-section">
        <div className="results-section__header">
          <div>
            <p className="eyebrow">Resultados</p>
            <h2>Ofertas ranqueadas</h2>
          </div>
          {bestDeal ? (
            <div className="highlight-chip">
              Melhor oportunidade atual: {bestDeal.airline} por R$ {bestDeal.price} por pessoa • total R$ {totalBestDeal}
            </div>
          ) : null}
        </div>

        <div className="offers-grid">
          {filteredOffers.length > 0 ? (
            filteredOffers.map((offer) => <OfferCard key={offer.id} offer={offer} passengers={passengers} />)
          ) : (
            <article className="card empty-state">
              <h3>Nenhum voo encontrado</h3>
              <p className="muted">Tente alterar origem, destino, datas, quantidade de pessoas ou filtros.</p>
            </article>
          )}
        </div>
      </section>

      <section className="roadmap card">
        <div>
          <p className="eyebrow">Sugestão de evolução do produto</p>
          <h2>O que eu implementaria na próxima fase</h2>
        </div>
        <div className="roadmap-grid">
          <div>
            <strong>1. Motor de agregação</strong>
            <p className="muted">Conectar múltiplos provedores, normalizar payloads e remover voos duplicados.</p>
          </div>
          <div>
            <strong>2. Alertas de preço</strong>
            <p className="muted">Usuário acompanha rota e recebe aviso quando o preço cair abaixo da meta.</p>
          </div>
          <div>
            <strong>3. Score de melhor compra</strong>
            <p className="muted">Pontuar voo por preço, duração, escalas, reputação da companhia e horário.</p>
          </div>
          <div>
            <strong>4. Histórico por rota</strong>
            <p className="muted">Dashboard com sazonalidade, picos de preço e melhor janela para compra.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
