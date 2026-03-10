import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import type { FlightOffer } from '../data/mockFlights';

interface ChartsSectionProps {
  history: Array<{ day: string; menorPreco: number; mediaMercado: number }>;
  offers: FlightOffer[];
}

const airlinePalette = ['#38bdf8', '#60a5fa', '#22c55e', '#f59e0b', '#a78bfa'];

function buildAirlineChartData(offers: FlightOffer[]) {
  const grouped = offers.reduce<Record<string, { airline: string; average: number; count: number }>>(
    (acc, item) => {
      if (!acc[item.airline]) {
        acc[item.airline] = { airline: item.airline, average: 0, count: 0 };
      }
      acc[item.airline].average += item.price;
      acc[item.airline].count += 1;
      return acc;
    },
    {}
  );

  return Object.values(grouped).map((entry) => ({
    airline: entry.airline,
    average: Math.round(entry.average / entry.count)
  }));
}

function formatCurrency(value: number) {
  return `R$ ${value}`;
}

export function ChartsSection({ history, offers }: ChartsSectionProps) {
  const airlineData = buildAirlineChartData(offers);

  return (
    <section className="charts-grid">
      <article className="card chart-card">
        <div className="chart-card__header">
          <div>
            <p className="eyebrow">Tendência</p>
            <h3>Evolução do menor preço x média do mercado</h3>
          </div>
        </div>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={history} margin={{ top: 12, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#334155" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value: number) => `R$ ${value}`}
              />
              <Tooltip formatter={(value: number) => [formatCurrency(value), '']} />
              <Legend wrapperStyle={{ color: '#cbd5e1' }} />
              <Line
                type="monotone"
                dataKey="menorPreco"
                name="Menor preço"
                stroke="#38bdf8"
                strokeWidth={3}
                dot={{ r: 4, fill: '#38bdf8' }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="mediaMercado"
                name="Média mercado"
                stroke="#a78bfa"
                strokeWidth={3}
                dot={{ r: 4, fill: '#a78bfa' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="card chart-card">
        <div className="chart-card__header">
          <div>
            <p className="eyebrow">Companhias</p>
            <h3>Preço médio por companhia</h3>
          </div>
        </div>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={airlineData} margin={{ top: 18, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#334155" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="airline" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value: number) => `R$ ${value}`}
              />
              <Tooltip formatter={(value: number) => [formatCurrency(value), 'Preço médio']} />
              <Bar dataKey="average" radius={[12, 12, 0, 0]} maxBarSize={92}>
                {airlineData.map((entry, index) => (
                  <Cell key={`${entry.airline}-${index}`} fill={airlinePalette[index % airlinePalette.length]} />
                ))}
                <LabelList dataKey="average" position="top" formatter={(value: number) => `R$ ${value}`} fill="#e2e8f0" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
}
