"use client";

import { useEffect, useState } from "react";

type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  featured: boolean;
};

type MenuCategory = {
  id: number;
  name: string;
  description: string;
  items: MenuItem[];
};

export function MenuSection() {
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/menu");
        if (!response.ok) {
          throw new Error("Failed to load menu.");
        }
        const payload = (await response.json()) as { categories: MenuCategory[] };
        setCategories(payload.categories);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load menu.");
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  return (
    <section id="menu" className="section shell">
      <p className="eyebrow">The Menu</p>
      <h2 className="section-title">Crafted by tradition</h2>
      <p className="section-lede muted">
        A concise selection that changes with the season—built for sharing, lingering, and the
        odd glass of something special.
      </p>

      {loading && <p className="muted">Loading tonight&apos;s menu...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="menu-grid">
        {categories.map((category) => (
          <article key={category.id} className="menu-card">
            <h3>{category.name}</h3>
            <p className="muted">{category.description}</p>
            <ul>
              {category.items.map((item) => (
                <li key={item.id} className="menu-item">
                  <div>
                    <p className="item-name">
                      {item.name}
                      {item.featured ? <span className="badge">Chef&apos;s pick</span> : null}
                    </p>
                    <p className="muted">{item.description}</p>
                  </div>
                  <p className="price">EUR {item.price.toFixed(2)}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
