import { Clock3, PlaneTakeoff, Ticket, Users } from 'lucide-react';
import type { FlightOffer } from '../data/mockFlights';

interface OfferCardProps {
  offer: FlightOffer;
  passengers: number;
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return `${hours}h ${remaining}min`;
}

export function OfferCard({ offer, passengers }: OfferCardProps) {
  const savings = offer.oldPrice ? offer.oldPrice - offer.price : 0;
  const totalPrice = offer.price * passengers;
  const totalSavings = savings * passengers;

  return (
    <article className="offer-card card">
      <div className="offer-card__top">
        <div>
          <p className="eyebrow">{offer.source}</p>
          <h3>
            {offer.origin} → {offer.destination}
          </h3>
          <p className="muted">
            {offer.airline} • {offer.seatClass} • score {offer.score}/100
          </p>
        </div>
        <div className="offer-card__price-block">
          {offer.oldPrice ? <span className="old-price">R$ {offer.oldPrice}</span> : null}
          <strong>R$ {offer.price}</strong>
          <small>por pessoa</small>
          <div className="offer-card__total">Total estimado: R$ {totalPrice}</div>
          {totalSavings > 0 ? <small>economia de R$ {totalSavings}</small> : null}
        </div>
      </div>

      <div className="offer-card__meta">
        <span>
          <PlaneTakeoff size={16} /> {offer.departureTime} - {offer.arrivalTime}
        </span>
        <span>
          <Clock3 size={16} /> {formatDuration(offer.durationMinutes)}
        </span>
        <span>
          <Ticket size={16} /> {offer.stops === 0 ? 'Direto' : `${offer.stops} escala`}
        </span>
        <span>
          <Users size={16} /> {passengers} viajante{passengers > 1 ? 's' : ''}
        </span>
      </div>

      <div className="tag-list">
        {offer.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
