import React from 'react';
import { BadgeIndianRupee, CalendarDays, Users, UserRoundCheck } from 'lucide-react';
import { formatDate, formatMoney } from '../utils/formatters';

/**
 * Dashboard console panel displaying core analytics metrics and upcoming schedules.
 */
export function DashboardView({ events, clients, crews, pricing, payments }) {
  // Compute aggregated stats
  const revenue = payments.reduce((sum, payment) => sum + Number(payment.amount), 0);
  
  const stats = [
    ['Total Events', events.length, <CalendarDays size={21} />],
    ['Clients', clients.length, <Users size={21} />],
    ['Available Crews', crews.filter((crew) => crew.availability).length, <UserRoundCheck size={21} />],
    ['Collected Revenue', formatMoney(revenue), <BadgeIndianRupee size={21} />]
  ];

  return (
    <div className="dashboard-grid">
      {/* Metric Cards */}
      {stats.map(([label, value, icon]) => (
        <article className="metric-card" key={String(label)}>
          <span>{icon}</span>
          <p>{label}</p>
          <strong>{value}</strong>
        </article>
      ))}
      
      {/* Upcoming Events Panel */}
      <section className="panel wide">
        <h2>Upcoming Events</h2>
        <div className="timeline">
          {events.length === 0 ? (
            <p className="muted-copy">No events registered yet.</p>
          ) : (
            events.map((event) => (
              <div key={Number(event.id)}>
                <span className="status-dot" />
                <strong>{event.name}</strong>
                <small>{event.venue} / {formatDate(event.eventDate)}</small>
              </div>
            ))
          )}
        </div>
      </section>
      
      {/* Top Packages Pricing Card */}
      <section className="panel">
        <h2>Top Packages</h2>
        {pricing.length === 0 ? (
          <p className="muted-copy">No pricing packages registered.</p>
        ) : (
          pricing.map((price) => (
            <div className="mini-row" key={Number(price.id)}>
              <span>{price.packageName}</span>
              <strong>{formatMoney(Number(price.amount))}</strong>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
