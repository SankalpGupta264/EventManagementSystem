import React from 'react';
import { 
  Sparkles, 
  CalendarDays, 
  Users, 
  UserRoundCheck, 
  CreditCard, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

/**
 * A beautiful landing page designed for EventOS.
 * Presents features, statistics, and navigation triggers to sign in or register.
 */
export function HomeView({ onNavigate }) {
  const features = [
    {
      title: "Real-time Scheduling",
      description: "Seamlessly schedule, monitor, and coordinate upcoming corporate and private events.",
      icon: <CalendarDays size={22} />
    },
    {
      title: "Client & Account Management",
      description: "Maintain clear communications and record detail cards for each booking client.",
      icon: <Users size={22} />
    },
    {
      title: "Crew Management",
      description: "Track coordinator, photograher, and decorator availability and role allocations.",
      icon: <UserRoundCheck size={22} />
    },
    {
      title: "Financial Tracking",
      description: "Manage invoicing, collected revenue, package prices, and pending payments.",
      icon: <CreditCard size={22} />
    }
  ];

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">
          <Sparkles size={16} /> <span>EventOS Version 1.0.0 Now Live</span>
        </div>
        <h1 className="hero-title">
          Modern Operations for <span>Event Managers</span>
        </h1>
        <p className="hero-subtitle">
          The ultimate scheduling and operations suite. Plan events, coordinate vendor crew allocations, 
          manage client accounts, and track project pricing/payments—all in a dark, high-efficiency cockpit.
        </p>
        <div className="hero-cta">
          <button 
            className="primary-button cta-button primary" 
            onClick={() => onNavigate('login')}
          >
            Launch Console <ArrowRight size={18} />
          </button>
          <button 
            className="cta-button secondary" 
            onClick={() => onNavigate('register')}
          >
            Create Manager Account
          </button>
        </div>
      </section>

      {/* Features Overview */}
      <section className="features-section">
        <h3>Powering your complete event operations workflow</h3>
        <div className="features-grid-landing">
          {features.map((feature, i) => (
            <article key={i} className="feature-card-landing">
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
