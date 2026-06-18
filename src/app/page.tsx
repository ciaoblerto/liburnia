import { MenuSection } from "@/components/menu-section";
import { ReservationForm } from "@/components/reservation-form";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="hero-frame" aria-hidden="true" />
        <nav className="shell nav">
          <a href="#">Home</a>
          <a href="#menu">Menu</a>
          <a href="#booking">Reserve</a>
        </nav>

        <div className="shell hero-inner">
          <div className="hero-text">
            <p className="hero-kicker">Restaurant</p>
            <h1 className="brand">Liburnia</h1>
            <p className="tagline">Crafted by tradition</p>
            <div className="hero-rule" aria-hidden="true" />
            <p className="hero-copy">
              Seasonal plates, warm hospitality, and a timeless sense of place—served with quiet
              confidence.
            </p>
          </div>

          <aside className="hero-aside" aria-label="Visit">
            <div className="hero-aside-block">
              <p className="hero-aside-label">Hours</p>
              <p className="hero-aside-value">Daily · 12:00 – 23:30</p>
            </div>
            <div className="hero-aside-rule" aria-hidden="true" />
            <div className="hero-aside-block">
              <p className="hero-aside-label">Visit</p>
              <p className="hero-aside-value">Old harbour quarter</p>
            </div>
            <div className="hero-aside-rule" aria-hidden="true" />
            <div className="hero-aside-block">
              <p className="hero-aside-label">Tables</p>
              <p className="hero-aside-value">
                <a href="#booking">Reserve online</a>
              </p>
            </div>
          </aside>
        </div>
      </header>

      <div className="page-divider shell" aria-hidden="true">
        <span className="page-divider-line" />
        <span className="page-divider-mark" />
        <span className="page-divider-line" />
      </div>

      <MenuSection />
      <ReservationForm />

      <footer className="shell footer">
        <p>Liburnia</p>
        <p>Open daily · 12:00 – 23:30</p>
      </footer>
    </main>
  );
}
