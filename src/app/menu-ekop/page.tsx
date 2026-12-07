'use client';

import { useState, useMemo } from 'react';

type MenuItem = {
  id: string;
  name: string;
  price: string;
  description: string;
  tag?: string;
  category: string;
};

const CATEGORIES = [
  { id: 'todos', label: 'Todo el Menú', icon: '🍱' },
  { id: 'ensaladas', label: 'Ensaladas', icon: '🥗' },
  { id: 'entradas', label: 'Entradas & Crudos', icon: '🍤' },
  { id: 'sushi', label: 'Sushi Rolls', icon: '🍣' },
  { id: 'calientes', label: 'Calientes & Burgers', icon: '🍜' },
];

const MENU_ITEMS: MenuItem[] = [
  // ENSALADAS
  {
    id: 'ensalada-dinamita',
    category: 'ensaladas',
    name: 'Ensalada Dinamita',
    price: '$14.99',
    tag: 'Fría',
    description: 'Cangrejo y wakame con topping de aguacate y semillas de sésamo.',
  },
  {
    id: 'ensalada-neptuno',
    category: 'ensaladas',
    name: 'Ensalada Neptuno',
    price: '$15.99',
    tag: 'Fría',
    description: 'Cangrejo, wakame, salmón y atún con topping de aguacate.',
  },
  {
    id: 'quinoa-thai',
    category: 'ensaladas',
    name: 'Quinoa Thai',
    price: '$14.99',
    tag: 'Fría',
    description: 'Camarones al grill y vegetales sobre base de quinoa con topping de semillas de sésamo.',
  },
  {
    id: 'ensalada-salmon',
    category: 'ensaladas',
    name: 'Ensalada de Salmón',
    price: '$15.99',
    tag: 'Fría',
    description: 'Base de quinoa acompañada con un churrasco de salmón, vegetales salteados y topping de salsa anguila.',
  },

  // ENTRADAS & CRUDOS
  {
    id: 'tartar-salmon',
    category: 'entradas',
    name: 'Tartar de Salmón',
    price: '$15.99',
    tag: 'Fresco',
    description: 'Salmón en cubos marinados. Ideal como entrada, fresco y liviano.',
  },
  {
    id: 'tartar-atun',
    category: 'entradas',
    name: 'Tartar de Atún',
    price: '$15.99',
    tag: 'Fresco',
    description: 'Atún en cubos marinados. Ideal como entrada, fresco y liviano.',
  },
  {
    id: 'tiradito-pescado',
    category: 'entradas',
    name: 'Tiraditos de Pescado',
    price: '$11.99',
    tag: 'Nuevo Plato',
    description: 'Plato peruano de pescado crudo cortado estilo sashimi, similar al carpaccio, en salsa picante fría y ácida.',
  },
  {
    id: 'poke-bowl',
    category: 'entradas',
    name: 'Poke Bowl',
    price: '$11.99 / $13.99',
    tag: '2 o 4 Proteínas',
    description: 'Ensalada de pescado crudo estilo hawaiano con camarón, cangrejo y atún. 2 proteínas: $11.99 • 4 proteínas: $13.99.',
  },
  {
    id: 'ceviche-mixto',
    category: 'entradas',
    name: 'Ceviche Normal o Mixto',
    price: '$14.99',
    description: 'Plato frío de pescado o camarones marinados en jugo de limón.',
  },
  {
    id: 'ceviche-griego',
    category: 'entradas',
    name: 'Ceviche de Camarón y Yogurt Griego',
    price: '$14.99',
    description: 'Camarones marinados en jugo de limón con un toque cremoso de yogurt griego.',
  },
  {
    id: 'coquitos',
    category: 'entradas',
    name: 'Coquitos de Cangrejo o Salmón',
    price: '$14.99 / $16.99',
    tag: 'Especial',
    description: 'Cangrejo o salmón recubiertos de plátano para una explosión de sabores. Mixto/Cangrejo: $14.99 • Solo Salmón: $16.99.',
  },
  {
    id: 'camarones-rebozados',
    category: 'entradas',
    name: 'Camarones Rebozados',
    price: '$11.99',
    description: 'Camarones rebozados y fritos al punto crujiente, servidos con salsa tártara.',
  },
  {
    id: 'croquetas-cangrejo',
    category: 'entradas',
    name: 'Croquetas de Cangrejo',
    price: '$7.99',
    description: 'Textura crujiente por fuera con un interior suave y cremoso de cangrejo y patata.',
  },

  // SUSHI ROLLS
  {
    id: 'fresh-roll',
    category: 'sushi',
    name: 'Fresh Roll',
    price: '$16.99',
    tag: 'Fresco',
    description: 'Relleno de cangrejo, queso crema y aguacate, enrollado en salmón y atún con topping de wakame y salsa anguila.',
  },
  {
    id: 'alaska',
    category: 'sushi',
    name: 'Alaska',
    price: '$11.99',
    description: 'Aguacate, queso crema y salmón con topping de salsa anguila y semillas de sésamo.',
  },
  {
    id: 'alaska-especial',
    category: 'sushi',
    name: 'Alaska Especial',
    price: '$14.99',
    tag: 'Especial',
    description: 'Aguacate, queso crema y salmón con topping de salmón, ensalada de wakame y salsa anguila.',
  },
  {
    id: 'tokio-roll',
    category: 'sushi',
    name: 'Tokio Roll',
    price: '$14.99',
    tag: 'Tempurizado',
    description: 'Tempurizado con crocantes camarones, aguacate y queso crema, acompañado de salsa Fuji y anguila.',
  },
  {
    id: 'copper-roll',
    category: 'sushi',
    name: 'Copper Roll',
    price: '$16.99',
    tag: 'Recomendado Frío',
    description: 'Aguacate, salmón, camarón tempura y queso crema con topping de quinoa crocante, salsa anguila y spicy.',
  },
  {
    id: 'tnt-roll',
    category: 'sushi',
    name: 'TNT Roll',
    price: '$17.99',
    tag: 'Súper Dinamita',
    description: 'El favorito de los amantes del sushi: nuestra versión súper dinamita de Ekop Sushi con sabores increíbles.',
  },
  {
    id: 'vietnamita-roll',
    category: 'sushi',
    name: 'Vietnamita Roll',
    price: '$15.99',
    tag: 'Spring Roll',
    description: 'Ingredientes frescos envueltos en hoja de arroz, ideal para una opción ligera y saludable.',
  },
  {
    id: 'big-fuji',
    category: 'sushi',
    name: 'Big Fuji',
    price: '$15.99',
    tag: '10 Piezas',
    description: '200gr de camarones de topping y 10 piezas rellenas de camarón tempura, queso crema y aguacate con salsa Fuji.',
  },
  {
    id: 'explosion-roll',
    category: 'sushi',
    name: 'Explosión Roll',
    price: '$15.99',
    tag: 'Frío o Tempurizado',
    description: 'Relleno de camarón tempura, cangrejo, aguacate y queso crema con topping de ensalada explosión y piña caramelizada.',
  },
  {
    id: 'big-fish',
    category: 'sushi',
    name: 'Big Fish',
    price: '$15.99',
    tag: 'Frío',
    description: 'Sushi con topping de ceviche de pescado o camarones marinados en jugo de limón.',
  },
  {
    id: 'tuna-truffle',
    category: 'sushi',
    name: 'Tuna Truffle',
    price: '$16.99',
    tag: 'Gourmet',
    description: 'Atún crudo con trufa, queso crema y aguacate, topping de tartar trufado con salsa spicy y anguila.',
  },
  {
    id: 'tuna-especial',
    category: 'sushi',
    name: 'Tuna Especial',
    price: '$14.00',
    tag: 'Roll Frío',
    description: 'Relleno de aguacate, queso crema y atún, con topping de tartar de atún, cebollín y salsa anguila.',
  },
  {
    id: 'vulcano-roll',
    category: 'sushi',
    name: 'Vulcano Roll',
    price: '$11.99',
    tag: 'Frío o Tempurizado',
    description: 'Relleno de cangrejo, queso crema y aguacate con topping de ensalada vulcano, salsa Fuji y anguila.',
  },
  {
    id: 'dinamita-roll',
    category: 'sushi',
    name: 'Dinamita Roll',
    price: '$11.99',
    tag: 'Frío o Tempurizado',
    description: 'Relleno de cangrejo, aguacate y queso crema con topping de ensalada de cangrejo, wakame y salsa Fuji.',
  },
  {
    id: 'fuji-roll',
    category: 'sushi',
    name: 'Fuji Roll',
    price: '$11.99',
    tag: 'Frío o Tempurizado',
    description: 'Relleno de camarón tempura, aguacate y queso crema con topping de camarón tempura y salsa Fuji.',
  },
  {
    id: 'platano-roll',
    category: 'sushi',
    name: 'Plátano Roll',
    price: '$9.99',
    tag: 'Frío o Tempurizado',
    description: 'Relleno de cangrejo, aguacate y queso crema con topping de plátano, salsa Fuji y anguila.',
  },
  {
    id: 'california',
    category: 'sushi',
    name: 'California',
    price: '$11.99',
    tag: 'Frío o Tempurizado',
    description: 'Relleno de salmón y cangrejo, aguacate y queso crema con topping de salsa Fuji, anguila y spicy.',
  },
  {
    id: 'tiger-roll',
    category: 'sushi',
    name: 'Tiger Roll',
    price: '$14.00',
    tag: 'Frío o Tempurizado',
    description: 'Relleno de salmón, aguacate y queso crema con topping de pasta dinamita, salsa de anguila y spicy.',
  },

  // CALIENTES & BURGERS
  {
    id: 'yakisoba',
    category: 'calientes',
    name: 'Yakisoba',
    price: '$17.99',
    description: 'Pasta yakisoba entre dulce y salado, acompañada de vegetales frescos y camarones o pollo.',
  },
  {
    id: 'yakisoba-calabacin',
    category: 'calientes',
    name: 'Yakisoba de Calabacín',
    price: '$17.99',
    tag: 'Ligero',
    description: 'Elaborado con pasta de calabacín, acompañado de vegetales frescos y pollo o camarones.',
  },
  {
    id: 'camaron-burger',
    category: 'calientes',
    name: 'Camarón Burger',
    price: '$11.99',
    tag: 'Sándwich',
    description: 'Sándwich de camarón rebozado con salsa tártara, acompañado de pasta de cangrejo, cebollín y papas fritas.',
  },
  {
    id: 'tenders-fish',
    category: 'calientes',
    name: 'Tenders Fish',
    price: '$11.99',
    tag: 'Nuevo Plato',
    description: 'Tiras de filete de pescado cubiertas con una capa crujiente dorada, acompañadas de papas fritas.',
  },
  {
    id: 'mac-and-cheese',
    category: 'calientes',
    name: 'Mac and Cheese',
    price: '$9.99',
    tag: 'Nuevo Plato',
    description: 'Cazuela de macarrones en cremosa salsa de queso cheddar.',
  },
];

export default function MenuEkopPage() {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [search, setSearch] = useState<string>('');

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'todos' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, search]);

  const groupedSections = useMemo(() => {
    const sectionOrder = ['ensaladas', 'entradas', 'sushi', 'calientes'];
    return sectionOrder
      .map((catId) => {
        const meta = CATEGORIES.find((c) => c.id === catId)!;
        const items = filteredItems.filter((i) => i.category === catId);
        return { ...meta, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [filteredItems]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Poppins:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #0d0b08;
          color: #f4efe6;
          font-family: 'Poppins', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .ekop-wrap {
          min-height: 100vh;
          background:
            radial-gradient(circle at 15% 5%, rgba(201, 168, 76, 0.14), transparent 40%),
            radial-gradient(circle at 85% 20%, rgba(201, 168, 76, 0.08), transparent 45%),
            #0d0b08;
          padding-bottom: 56px;
        }

        /* Header */
        .hero {
          text-align: center;
          padding: 40px 20px 28px;
          border-bottom: 1px solid rgba(201, 168, 76, 0.16);
        }

        .brand-row {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 14px;
        }

        .brand-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.1rem;
          font-weight: 700;
          letter-spacing: 10px;
          line-height: 1;
          background: linear-gradient(135deg, #f3dc97, #c9a84c, #9e7b28);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .brand-sub {
          font-size: 0.68rem;
          letter-spacing: 6px;
          text-transform: uppercase;
          color: rgba(201, 168, 76, 0.72);
          margin-top: 6px;
        }

        .tagline {
          font-size: 0.85rem;
          color: rgba(244, 239, 230, 0.65);
          font-weight: 300;
          margin-bottom: 18px;
        }

        .quick-info {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          font-size: 0.78rem;
        }

        .info-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(201, 168, 76, 0.09);
          border: 1px solid rgba(201, 168, 76, 0.24);
          color: #e6cf8b;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s;
        }

        .info-chip:hover {
          background: rgba(201, 168, 76, 0.18);
          transform: translateY(-1px);
        }

        /* Sticky controls */
        .controls {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(13, 11, 8, 0.92);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(201, 168, 76, 0.14);
          padding: 14px 16px 12px;
        }

        .controls-inner {
          max-width: 820px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .search-box {
          position: relative;
        }

        .search-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(201, 168, 76, 0.24);
          border-radius: 12px;
          padding: 11px 16px 11px 40px;
          color: #fff;
          font-family: 'Poppins', sans-serif;
          font-size: 0.88rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .search-input::placeholder {
          color: rgba(244, 239, 230, 0.42);
        }

        .search-input:focus {
          border-color: #c9a84c;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.95rem;
          opacity: 0.6;
          pointer-events: none;
        }

        .tabs {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 2px;
          scrollbar-width: none;
        }
        .tabs::-webkit-scrollbar { display: none; }

        .tab-btn {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid rgba(201, 168, 76, 0.22);
          background: rgba(255, 255, 255, 0.03);
          color: rgba(244, 239, 230, 0.78);
          padding: 8px 14px;
          border-radius: 999px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tab-btn.active {
          background: linear-gradient(135deg, #c9a84c, #ecd283);
          color: #120f0a;
          border-color: transparent;
          font-weight: 600;
        }

        /* Content */
        .menu-body {
          max-width: 820px;
          margin: 0 auto;
          padding: 24px 16px 0;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(201, 168, 76, 0.18);
        }

        .section-icon {
          font-size: 1.35rem;
        }

        .section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: #e8cf86;
          letter-spacing: 0.8px;
        }

        .section-count {
          margin-left: auto;
          font-size: 0.74rem;
          color: rgba(244, 239, 230, 0.45);
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }

        @media (min-width: 640px) {
          .grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
          }
        }

        .item-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(201, 168, 76, 0.16);
          border-radius: 16px;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
          transition: border-color 0.2s, background 0.2s;
        }

        .item-card:hover {
          border-color: rgba(201, 168, 76, 0.42);
          background: rgba(201, 168, 76, 0.05);
        }

        .item-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }

        .item-name {
          font-size: 1.02rem;
          font-weight: 600;
          color: #fff;
          line-height: 1.3;
        }

        .item-price {
          flex-shrink: 0;
          font-size: 0.98rem;
          font-weight: 700;
          color: #f0cf7b;
          background: rgba(201, 168, 76, 0.12);
          border: 1px solid rgba(201, 168, 76, 0.28);
          padding: 3px 10px;
          border-radius: 8px;
        }

        .item-desc {
          font-size: 0.83rem;
          color: rgba(244, 239, 230, 0.68);
          font-weight: 300;
          line-height: 1.55;
        }

        .item-tag {
          align-self: flex-start;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          color: #e6a95c;
          background: rgba(230, 169, 92, 0.1);
          border: 1px solid rgba(230, 169, 92, 0.28);
          padding: 2px 9px;
          border-radius: 999px;
        }

        .empty {
          text-align: center;
          padding: 48px 20px;
          color: rgba(244, 239, 230, 0.5);
          font-size: 0.92rem;
        }

        .footer {
          max-width: 820px;
          margin: 44px auto 0;
          padding: 28px 16px 0;
          border-top: 1px solid rgba(201, 168, 76, 0.16);
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.35rem;
          color: #e8cf86;
          letter-spacing: 2px;
        }

        .footer-sub {
          font-size: 0.8rem;
          color: rgba(244, 239, 230, 0.52);
          line-height: 1.6;
        }
      `}</style>

      <div className="ekop-wrap">
        <header className="hero">
          <div className="brand-row">
            <h1 className="brand-title">EKOP</h1>
            <span className="brand-sub">Urban Sushi</span>
          </div>
          <p className="tagline">Experience Authentic Japanese Flavors</p>
          <div className="quick-info">
            <a
              href="https://www.instagram.com/ekopsushi"
              target="_blank"
              rel="noopener noreferrer"
              className="info-chip"
            >
              📸 @ekopsushi
            </a>
            <a href="tel:+584145555677" className="info-chip">
              📞 +58 0414-5555677
            </a>
            <span className="info-chip">📍 Seven Club • La Boyera, Caracas</span>
          </div>
        </header>

        <div className="controls">
          <div className="controls-inner">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Buscar roll, ceviche, salmón, tempura..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="tabs" role="tablist" aria-label="Categorías del menú">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <main className="menu-body">
          {groupedSections.length === 0 ? (
            <div className="empty">
              No encontramos platos que coincidan con &ldquo;{search}&rdquo;.
            </div>
          ) : (
            groupedSections.map((section) => (
              <section key={section.id}>
                <div className="section-header">
                  <span className="section-icon">{section.icon}</span>
                  <h2 className="section-title">{section.label}</h2>
                  <span className="section-count">{section.items.length} platos</span>
                </div>

                <div className="grid">
                  {section.items.map((item) => (
                    <article key={item.id} className="item-card">
                      <div>
                        <div className="item-top">
                          <h3 className="item-name">{item.name}</h3>
                          <span className="item-price">{item.price}</span>
                        </div>
                        <p className="item-desc" style={{ marginTop: 8 }}>
                          {item.description}
                        </p>
                      </div>
                      {item.tag && <span className="item-tag">{item.tag}</span>}
                    </article>
                  ))}
                </div>
              </section>
            ))
          )}
        </main>

        <footer className="footer">
          <p className="footer-title">GRACIAS POR PREFERIRNOS</p>
          <p className="footer-sub">
            Una explosión de sabores • La Boyera, Caracas, Venezuela
            <br />
            Dentro de las instalaciones de Seven Club • Tel: +58 0414-5555677
          </p>
        </footer>
      </div>
    </>
  );
}
