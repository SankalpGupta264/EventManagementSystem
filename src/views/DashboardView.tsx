import { BadgeIndianRupee, CalendarDays, Users, UserRoundCheck } from 'lucide-react';
import { Entity } from '../models/types';
import { formatDate, formatMoney } from '../utils/formatters';

type DashboardViewProps = {
  events: Entity[];
  clients: Entity[];
  crews: Entity[];
  pricing: Entity[];
  payments: Entity[];
};

export function DashboardView({ events, clients, crews, pricing, payments }: DashboardViewProps) {
  const revenue = payments.reduce((sum, payment) => sum + Number(payment.amount), 0);
  const stats = [
    ['Total Events', events.length, <CalendarDays size={21} />],
    ['Clients', clients.length, <Users size={21} />],
    ['Available Crews', crews.filter((crew) => crew.availability).length, <UserRoundCheck size={21} />],
    ['Collected Revenue', formatMoney(revenue), <BadgeIndianRupee size={21} />]
  ];

  return (
    <div className="dashboard-grid">
      {stats.map(([label, value, icon]) => (
        <article className="metric-card" key={String(label)}>
          <span>{icon}</span>
          <p>{label}</p>
          <strong>{value}</strong>
        </article>
      ))}
      <section className="panel wide">
        <h2>Upcoming Events</h2>
        <div className="timeline">
          {events.map((event) => (
            <div key={Number(event.id)}>
              <span className="status-dot" />
              <strong>{event.name}</strong>
              <small>{event.venue} / {formatDate(event.eventDate)}</small>
            </div>
          ))}
        </div>
      </section>
      <section className="panel">
        <h2>Top Packages</h2>
        {pricing.map((price) => (
          <div className="mini-row" key={Number(price.id)}>
            <span>{price.packageName}</span>
            <strong>{formatMoney(Number(price.amount))}</strong>
          </div>
        ))}
      </section>
    </div>
  );
}
