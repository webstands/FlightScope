import type { ChangeEvent } from 'react';

interface SearchState {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  seatClass: string;
  maxStops: string;
}

interface SearchPanelProps {
  filters: SearchState;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export function SearchPanel({ filters, onChange }: SearchPanelProps) {
  return (
    <section className="search-panel card">
      <div>
        <p className="eyebrow">Pesquisa inteligente</p>
        <h2>Compare preços de várias fontes em uma única tela</h2>
        <p className="muted">
          Hoje está mockado, mas a estrutura já foi pensada para plugar APIs de
          parceiros, consolidar ofertas e ranquear melhor custo-benefício.
        </p>
      </div>

      <div className="search-grid">
        <label>
          Origem
          <input name="origin" value={filters.origin} onChange={onChange} placeholder="Ex: JPA" />
        </label>

        <label>
          Destino
          <input
            name="destination"
            value={filters.destination}
            onChange={onChange}
            placeholder="Ex: GRU"
          />
        </label>

        <label>
          Data de ida
          <input name="departureDate" type="date" value={filters.departureDate} onChange={onChange} />
        </label>

        <label>
          Data de volta
          <input name="returnDate" type="date" value={filters.returnDate} onChange={onChange} />
        </label>

        <label>
          Passageiros
          <input
            name="passengers"
            type="number"
            min="1"
            max="9"
            value={filters.passengers}
            onChange={onChange}
            placeholder="Ex: 2"
          />
        </label>

        <label>
          Classe
          <select name="seatClass" value={filters.seatClass} onChange={onChange}>
            <option value="Todas">Todas</option>
            <option value="Econômica">Econômica</option>
            <option value="Executiva">Executiva</option>
          </select>
        </label>

        <label>
          Escalas
          <select name="maxStops" value={filters.maxStops} onChange={onChange}>
            <option value="Todas">Todas</option>
            <option value="0">Direto</option>
            <option value="1">Até 1 escala</option>
          </select>
        </label>
      </div>
    </section>
  );
}
