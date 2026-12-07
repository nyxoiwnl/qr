'use client';

import { useState, useMemo } from 'react';

type MenuItem = {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  imageClass?: string;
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
    image: '/ekop-img/p02-obj109.jpg',
    description: 'Cangrejo y wakame con topping de aguacate y semillas de sésamo.',
  },
  {
    id: 'ensalada-neptuno',
    category: 'ensaladas',
    name: 'Ensalada Neptuno',
    price: '$15.99',
    tag: 'Fría',
    image: '/ekop-img/p02-obj109.jpg',
    description: 'Cangrejo, wakame, salmón y atún con topping de aguacate.',
  },
  {
    id: 'quinoa-thai',
    category: 'ensaladas',
    name: 'Quinoa Thai',
    price: '$14.99',
    tag: 'Fría',
    image: '/ekop-img/p03-obj122.jpg',
    description: 'Camarones al grill y vegetales sobre base de quinoa con topping de semillas de sésamo.',
  },
  {
    id: 'ensalada-salmon',
    category: 'ensaladas',
    name: 'Ensalada de Salmón',
    price: '$15.99',
    tag: 'Fría',
    image: '/ekop-img/p03-obj128.jpg',
    description: 'Base de quinoa acompañada con un churrasco de salmón, vegetales salteados y topping de salsa anguila.',
  },

  // ENTRADAS & CRUDOS
  {
    id: 'tartar-salmon',
    category: 'entradas',
    name: 'Tartar de Salmón',
    price: '$15.99',
    tag: 'Fresco',
    image: '/ekop-img/p04-obj154.jpg',
    imageClass: 'crop-top',
    description: 'Salmón en cubos marinados. Ideal como entrada, fresco y liviano.',
  },
  {
    id: 'tartar-atun',
    category: 'entradas',
    name: 'Tartar de Atún',
    price: '$15.99',
    tag: 'Fresco',
    image: '/ekop-img/p04-obj154.jpg',
    imageClass: 'crop-bottom',
    description: 'Atún en cubos marinados. Ideal como entrada, fresco y liviano.',
  },
  {
    id: 'tiradito-pescado',
    category: 'entradas',
    name: 'Tiraditos de Pescado',
    price: '$11.99',
    tag: 'Nuevo Plato',
    image: '/ekop-img/p05-obj189.jpg',
    description: 'Plato peruano de pescado crudo cortado estilo sashimi, similar al carpaccio, en salsa picante fría y ácida.',
  },
  {
    id: 'poke-bowl',
    category: 'entradas',
    name: 'Poke Bowl',
    price: '$11.99 / $13.99',
    tag: '2 o 4 Proteínas',
    image: '/ekop-img/p06-obj216.jpg',
    description: 'Ensalada de pescado crudo estilo hawaiano con camarón, cangrejo y atún. 2 proteínas: $11.99 • 4 proteínas: $13.99.',
  },
  {
    id: 'ceviche-mixto',
    category: 'entradas',
    name: 'Ceviche Normal o Mixto',
    price: '$14.99',
    image: '/ekop-img/p08-obj236.jpg',
    description: 'Plato frío de pescado o camarones marinados en jugo de limón.',
  },
  {
    id: 'ceviche-griego',
    category: 'entradas',
    name: 'Ceviche de Camarón y Yogurt Griego',
    price: '$14.99',
    image: '/ekop-img/p08-obj277.jpg',
    description: 'Camarones marinados en jugo de limón con un toque cremoso de yogurt griego.',
  },
  {
    id: 'coquitos',
    category: 'entradas',
    name: 'Coquitos de Cangrejo o Salmón',
    price: '$14.99 / $16.99',
    tag: 'Especial',
    image: '/ekop-img/p09-obj308.jpg',
    description: 'Cangrejo o salmón recubiertos de plátano para una explosión de sabores. Mixto/Cangrejo: $14.99 • Solo Salmón: $16.99.',
  },
  {
    id: 'camarones-rebozados',
    category: 'entradas',
    name: 'Camarones Rebozados',
    price: '$11.99',
    image: '/ekop-img/p10-obj323.jpg',
    description: 'Camarones rebozados y fritos al punto crujiente, servidos con salsa tártara.',
  },
  {
    id: 'croquetas-cangrejo',
    category: 'entradas',
    name: 'Croquetas de Cangrejo',
    price: '$7.99',
    image: '/ekop-img/p12-obj381.jpg',
    description: 'Textura crujiente por fuera con un interior suave y cremoso de cangrejo y patata.',
  },

  // SUSHI ROLLS
  {
    id: 'fresh-roll',
    category: 'sushi',
    name: 'Fresh Roll',
    price: '$16.99',
    tag: 'Fresco',
    image: '/ekop-img/p11-obj350.jpg',
    description: 'Relleno de cangrejo, queso crema y aguacate, enrollado en salmón y atún con topping de wakame y salsa anguila.',
  },
  {
    id: 'alaska',
    category: 'sushi',
    name: 'Alaska',
    price: '$11.99',
    image: '/ekop-img/p14-obj436.jpg',
    description: 'Aguacate, queso crema y salmón con topping de salsa anguila y semillas de sésamo.',
  },
  {
    id: 'alaska-especial',
    category: 'sushi',
    name: 'Alaska Especial',
    price: '$14.99',
    tag: 'Especial',
    image: '/ekop-img/p14-obj430.jpg',
    description: 'Aguacate, queso crema y salmón con topping de salmón, ensalada de wakame y salsa anguila.',
  },
  {
    id: 'tokio-roll',
    category: 'sushi',
    name: 'Tokio Roll',
    price: '$14.99',
    tag: 'Tempurizado',
    image: '/ekop-img/p15-obj456.jpg',
    description: 'Tempurizado con crocantes camarones, aguacate y queso crema, acompañado de salsa Fuji y anguila.',
  },
  {
    id: 'copper-roll',
    category: 'sushi',
    name: 'Copper Roll',
    price: '$16.99',
    tag: 'Recomendado Frío',
    image: '/ekop-img/p16-obj473.jpg',
    description: 'Aguacate, salmón, camarón tempura y queso crema con topping de quinoa crocante, salsa anguila y spicy.',
  },
  {
    id: 'tnt-roll',
    category: 'sushi',
    name: 'TNT Roll',
    price: '$17.99',
    tag: 'Súper Dinamita',
    image: '/ekop-img/p17-obj509.jpg',
    description: 'El favorito de los amantes del sushi: nuestra versión súper dinamita de Ekop Sushi con sabores increíbles.',
  },
  {
    id: 'vietnamita-roll',
    category: 'sushi',
    name: 'Vietnamita Roll',
    price: '$15.99',
    tag: 'Spring Roll',
    image: '/ekop-img/p18-obj524.jpg',
    description: 'Ingredientes frescos envueltos en hoja de arroz, ideal para una opción ligera y saludable.',
  },
  {
    id: 'big-fuji',
    category: 'sushi',
    name: 'Big Fuji',
    price: '$15.99',
    tag: '10 Piezas',
    image: '/ekop-img/p19-obj560.jpg',
    description: '200gr de camarones de topping y 10 piezas rellenas de camarón tempura, queso crema y aguacate con salsa Fuji.',
  },
  {
    id: 'explosion-roll',
    category: 'sushi',
    name: 'Explosión Roll',
    price: '$15.99',
    tag: 'Frío o Tempurizado',
    image: '/ekop-img/p20-obj592.jpg',
    description: 'Relleno de camarón tempura, cangrejo, aguacate y queso crema con topping de ensalada explosión y piña caramelizada.',
  },
  {
    id: 'big-fish',
    category: 'sushi',
    name: 'Big Fish',
    price: '$15.99',
    tag: 'Frío',
    image: '/ekop-img/p21-obj608.jpg',
    description: 'Sushi con topping de ceviche de pescado o camarones marinados en jugo de limón.',
  },
  {
    id: 'tuna-truffle',
    category: 'sushi',
    name: 'Tuna Truffle',
    price: '$16.99',
    tag: 'Gourmet',
    image: '/ekop-img/p22-obj634.jpg',
    description: 'Atún crudo con trufa, queso crema y aguacate, topping de tartar trufado con salsa spicy y anguila.',
  },
  {
    id: 'tuna-especial',
    category: 'sushi',
    name: 'Tuna Especial',
    price: '$14.00',
    tag: 'Roll Frío',
    image: '/ekop-img/p23-obj661.jpg',
    description: 'Relleno de aguacate, queso crema y atún, con topping de tartar de atún, cebollín y salsa anguila.',
  },
  {
    id: 'vulcano-roll',
    category: 'sushi',
    name: 'Vulcano Roll',
    price: '$11.99',
    tag: 'Frío o Tempurizado',
    image: '/ekop-img/p24-obj680.jpg',
    description: 'Relleno de cangrejo, queso crema y aguacate con topping de ensalada vulcano, salsa Fuji y anguila.',
  },
  {
    id: 'dinamita-roll',
    category: 'sushi',
    name: 'Dinamita Roll',
    price: '$11.99',
    tag: 'Frío o Tempurizado',
    image: '/ekop-img/p24-obj694.jpg',
    description: 'Relleno de cangrejo, aguacate y queso crema con topping de ensalada de cangrejo, wakame y salsa Fuji.',
  },
  {
    id: 'fuji-roll',
    category: 'sushi',
    name: 'Fuji Roll',
    price: '$11.99',
    tag: 'Frío o Tempurizado',
    image: '/ekop-img/p25-obj701.jpg',
    description: 'Relleno de camarón tempura, aguacate y queso crema con topping de camarón tempura y salsa Fuji.',
  },
  {
    id: 'platano-roll',
    category: 'sushi',
    name: 'Plátano Roll',
    price: '$9.99',
    tag: 'Frío o Tempurizado',
    image: '/ekop-img/p25-obj707.jpg',
    description: 'Relleno de cangrejo, aguacate y queso crema con topping de plátano, salsa Fuji y anguila.',
  },
  {
    id: 'california',
    category: 'sushi',
    name: 'California',
    price: '$11.99',
    tag: 'Frío o Tempurizado',
    image: '/ekop-img/p26-obj722.jpg',
    description: 'Relleno de salmón y cangrejo, aguacate y queso crema con topping de salsa Fuji, anguila y spicy.',
  },
  {
    id: 'tiger-roll',
    category: 'sushi',
    name: 'Tiger Roll',
    price: '$14.00',
    tag: 'Frío o Tempurizado',
    image: '/ekop-img/p26-obj728.jpg',
    description: 'Relleno de salmón, aguacate y queso crema con topping de pasta dinamita, salsa de anguila y spicy.',
  },

  // CALIENTES & BURGERS
  {
    id: 'yakisoba',
    category: 'calientes',
    name: 'Yakisoba',
    price: '$17.99',
    image: '/ekop-img/p13-obj409.jpg',
    description: 'Pasta yakisoba entre dulce y salado, acompañada de vegetales frescos y camarones o pollo.',
  },
  {
    id: 'yakisoba-calabacin',
    category: 'calientes',
    name: 'Yakisoba de Calabacín',
    price: '$17.99',
    tag: 'Ligero',
    image: '/ekop-img/p13-obj409.jpg',
    description: 'Elaborado con pasta de calabacín, acompañado de vegetales frescos y pollo o camarones.',
  },
  {
    id: 'camaron-burger',
    category: 'calientes',
    name: 'Camarón Burger',
    price: '$11.99',
    tag: 'Sándwich',
    image: '/ekop-img/p27-obj759.jpg',
    description: 'Sándwich de camarón rebozado con salsa tártara, acompañado de pasta de cangrejo, cebollín y papas fritas.',
  },
  {
    id: 'tenders-fish',
    category: 'calientes',
    name: 'Tenders Fish',
    price: '$11.99',
    tag: 'Nuevo Plato',
    image: '/ekop-img/p07-obj250.jpg',
    description: 'Tiras de filete de pescado cubiertas con una capa crujiente dorada, acompañadas de papas fritas.',
  },
  {
    id: 'mac-and-cheese',
    category: 'calientes',
    name: 'Mac and Cheese',
    price: '$9.99',
    tag: 'Nuevo Plato',
    image: '/ekop-img/p07-obj244.jpg',
    description: 'Cazuela de macarrones en cremosa salsa de queso cheddar.',
  },
];

export default function MenuEkopPage() {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [search, setSearch] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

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
          background: #060504;
          color: #f5efe6;
          font-family: 'Poppins', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .ekop-wrap {
          min-height: 100vh;
          background:
            radial-gradient(ellipse 80% 40% at 50% 0%, rgba(201, 168, 76, 0.16), transparent 65%),
            #060504;
          padding-bottom: 64px;
        }

        /* Hero */
        .hero {
          position: relative;
          text-align: center;
          padding: 28px 20px 30px;
          border-bottom: 1px solid rgba(201, 168, 76, 0.18);
          overflow: hidden;
        }

        .hero-inner {
          max-width: 860px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .logo-img {
          width: 210px;
          max-width: 65vw;
          height: auto;
          mix-blend-mode: lighten;
          margin-bottom: 6px;
          filter: drop-shadow(0 6px 24px rgba(201, 168, 76, 0.25));
        }

        .tagline {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: 1.15rem;
          color: #e6cf8b;
          letter-spacing: 0.8px;
          margin-bottom: 14px;
        }

        .hero-boat-wrap {
          width: 100%;
          max-width: 460px;
          margin: 4px auto 18px;
          position: relative;
        }

        .hero-boat-glow {
          position: absolute;
          inset: 15% 10%;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.22), transparent 70%);
          filter: blur(28px);
          pointer-events: none;
        }

        .hero-boat {
          position: relative;
          width: 100%;
          height: auto;
          display: block;
          mix-blend-mode: lighten;
          border-radius: 16px;
        }

        .quick-info {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          font-size: 0.76rem;
        }

        .info-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border-radius: 999px;
          background: rgba(201, 168, 76, 0.08);
          border: 1px solid rgba(201, 168, 76, 0.26);
          color: #ebd594;
          text-decoration: none;
          transition: all 0.2s;
        }

        .info-chip:hover {
          background: rgba(201, 168, 76, 0.2);
          transform: translateY(-1px);
        }

        /* Sticky controls */
        .controls {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(6, 5, 4, 0.9);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(201, 168, 76, 0.16);
          padding: 12px 16px;
        }

        .controls-inner {
          max-width: 960px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .search-box {
          position: relative;
        }

        .search-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(201, 168, 76, 0.24);
          border-radius: 12px;
          padding: 10px 16px 10px 38px;
          color: #fff;
          font-family: 'Poppins', sans-serif;
          font-size: 0.86rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .search-input::placeholder {
          color: rgba(245, 239, 230, 0.42);
        }

        .search-input:focus {
          border-color: #c9a84c;
        }

        .search-icon {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.9rem;
          opacity: 0.65;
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
          border: 1px solid rgba(201, 168, 76, 0.24);
          background: rgba(255, 255, 255, 0.03);
          color: rgba(245, 239, 230, 0.8);
          padding: 8px 14px;
          border-radius: 999px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.79rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tab-btn.active {
          background: linear-gradient(135deg, #c9a84c, #f0d78c);
          color: #0e0b07;
          border-color: transparent;
          font-weight: 600;
          box-shadow: 0 4px 16px rgba(201, 168, 76, 0.3);
        }

        /* Content */
        .menu-body {
          max-width: 960px;
          margin: 0 auto;
          padding: 26px 16px 0;
          display: flex;
          flex-direction: column;
          gap: 38px;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(201, 168, 76, 0.2);
        }

        .section-icon { font-size: 1.4rem; }

        .section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.9rem;
          font-weight: 700;
          color: #edd48b;
          letter-spacing: 0.8px;
        }

        .section-count {
          margin-left: auto;
          font-size: 0.74rem;
          color: rgba(245, 239, 230, 0.45);
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        @media (min-width: 600px) {
          .grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
        }

        @media (min-width: 900px) {
          .grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }

        .item-card {
          background: linear-gradient(180deg, #000000 0%, #100d09 100%);
          border: 1px solid rgba(201, 168, 76, 0.2);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }

        .item-card:hover {
          transform: translateY(-4px);
          border-color: rgba(201, 168, 76, 0.55);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.65), 0 0 24px rgba(201, 168, 76, 0.12);
        }

        .photo-stage {
          position: relative;
          width: 100%;
          height: 205px;
          background: radial-gradient(circle at 50% 55%, rgba(201, 168, 76, 0.12), #000000 72%);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 10px;
        }

        .dish-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          mix-blend-mode: lighten;
          transition: transform 0.3s ease;
        }

        .item-card:hover .dish-img {
          transform: scale(1.04);
        }

        .dish-img.crop-top {
          object-fit: cover;
          object-position: center 12%;
          transform: scale(1.22);
        }

        .dish-img.crop-bottom {
          object-fit: cover;
          object-position: center 88%;
          transform: scale(1.22);
        }

        .tag-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          font-size: 0.66rem;
          font-weight: 600;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          color: #140f08;
          background: linear-gradient(135deg, #f3dc97, #c9a84c);
          padding: 4px 10px;
          border-radius: 999px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          z-index: 2;
        }

        .price-pill {
          position: absolute;
          bottom: 10px;
          right: 12px;
          font-size: 0.94rem;
          font-weight: 700;
          color: #f6dc8d;
          background: rgba(14, 11, 7, 0.88);
          border: 1px solid rgba(201, 168, 76, 0.45);
          padding: 4px 11px;
          border-radius: 10px;
          backdrop-filter: blur(8px);
          z-index: 2;
        }

        .card-body {
          padding: 14px 16px 18px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }

        .item-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.38rem;
          font-weight: 700;
          color: #fff;
          line-height: 1.2;
        }

        .item-desc {
          font-size: 0.81rem;
          color: rgba(245, 239, 230, 0.68);
          font-weight: 300;
          line-height: 1.55;
        }

        .empty {
          text-align: center;
          padding: 48px 20px;
          color: rgba(245, 239, 230, 0.5);
          font-size: 0.92rem;
        }

        /* Modal */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 60;
          background: rgba(0, 0, 0, 0.84);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .modal-card {
          position: relative;
          width: 100%;
          max-width: 440px;
          background: #0d0a07;
          border: 1px solid rgba(201, 168, 76, 0.4);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.85);
        }

        .modal-close {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 5;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(201, 168, 76, 0.4);
          background: rgba(13, 10, 7, 0.85);
          color: #f3dc97;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-stage {
          background: radial-gradient(circle at 50% 55%, rgba(201, 168, 76, 0.16), #000 72%);
          height: 270px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          overflow: hidden;
        }

        .modal-body {
          padding: 20px 22px 24px;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 10px;
        }

        .modal-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: #f5efe6;
          line-height: 1.15;
        }

        .modal-price {
          font-size: 1.1rem;
          font-weight: 700;
          color: #f6dc8d;
          background: rgba(201, 168, 76, 0.14);
          border: 1px solid rgba(201, 168, 76, 0.35);
          padding: 4px 12px;
          border-radius: 10px;
          flex-shrink: 0;
        }

        .modal-desc {
          font-size: 0.9rem;
          color: rgba(245, 239, 230, 0.78);
          line-height: 1.65;
          font-weight: 300;
        }

        .footer {
          max-width: 960px;
          margin: 52px auto 0;
          padding: 30px 16px 0;
          border-top: 1px solid rgba(201, 168, 76, 0.18);
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem;
          color: #edd48b;
          letter-spacing: 2px;
        }

        .footer-sub {
          font-size: 0.8rem;
          color: rgba(245, 239, 230, 0.55);
          line-height: 1.65;
        }
      `}</style>

      <div className="ekop-wrap">
        <header className="hero">
          <div className="hero-inner">
            <img
              src="/ekop-img/p01-obj81.jpg"
              alt="EKOP Urban Sushi"
              className="logo-img"
            />
            <p className="tagline">Experience Authentic Japanese Flavors</p>

            <div className="hero-boat-wrap">
              <div className="hero-boat-glow" />
              <img
                src="/ekop-img/p01-obj68.jpg"
                alt="Barco de Sushi Ekop"
                className="hero-boat"
              />
            </div>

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
                    <article
                      key={item.id}
                      className="item-card"
                      onClick={() => setSelectedItem(item)}
                    >
                      <div className="photo-stage">
                        {item.tag && <span className="tag-badge">{item.tag}</span>}
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className={`dish-img ${item.imageClass || ''}`}
                        />
                        <span className="price-pill">{item.price}</span>
                      </div>

                      <div className="card-body">
                        <h3 className="item-name">{item.name}</h3>
                        <p className="item-desc">{item.description}</p>
                      </div>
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

      {selectedItem && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Cerrar"
            >
              ✕
            </button>
            <div className="modal-stage">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className={`dish-img ${selectedItem.imageClass || ''}`}
              />
            </div>
            <div className="modal-body">
              <div className="modal-header">
                <h3 className="modal-title">{selectedItem.name}</h3>
                <span className="modal-price">{selectedItem.price}</span>
              </div>
              <p className="modal-desc">{selectedItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
