

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');

    :root {
      --bg-color: #ffffff;
      --text-main: #000000;
      --text-muted: #666666;
      --border-color: rgba(0, 0, 0, 0.15);
      --accent-color: #000000;
      --bg-muted: #f5f5f5;
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --bg-color: #121212;
        --text-main: #ffffff;
        --text-muted: #a0a0a0;
        --border-color: rgba(255, 255, 255, 0.15);
        --accent-color: #ffffff;
        --bg-muted: #1e1e1e;
      }
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'DM Sans', sans-serif;
      background-color: var(--bg-color);
      color: var(--text-main);
      overflow-x: hidden;
      line-height: 1.5;
      transition: background-color 0.3s, color 0.3s;
    }

    h1, h2, h3, h4, h5, h6, .serif {
      font-family: 'Playfair Display', serif;
      font-weight: 400;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    button {
      font-family: inherit;
      cursor: pointer;
      background: none;
      border: none;
      color: inherit;
    }

    img {
      max-width: 100%;
      display: block;
    }

    .marquee-container {
      overflow: hidden;
      white-space: nowrap;
      border-top: 0.5px solid var(--border-color);
      border-bottom: 0.5px solid var(--border-color);
      padding: 1rem 0;
      background: var(--bg-color);
      display: flex;
    }

    .marquee-content {
      display: flex;
      flex-wrap: nowrap;
      animation: marquee 20s linear infinite;
    }

    .marquee-item {
      padding: 0 1.5rem;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      flex-shrink: 0;
    }

    @keyframes marquee {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }

    .grid-container {
      display: grid;
      grid-template-columns: 1fr;
    }

    @media (min-width: 768px) {
      .grid-2 { grid-template-columns: 1fr 1fr; }
      .grid-3 { grid-template-columns: repeat(3, 1fr); }
      .grid-2x2 { grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; }
    }

    .border-b { border-bottom: 0.5px solid var(--border-color); }
    .border-r { border-right: 0.5px solid var(--border-color); }
    .border-t { border-top: 0.5px solid var(--border-color); }

    @media (max-width: 767px) {
      .md-border-r-none { border-right: none !important; border-bottom: 0.5px solid var(--border-color); }
      .md-border-b-none { border-bottom: none !important }
      .nav-links { display: none !important; }
      .hero-right { display: none !important; }
      .footer-links { flex-direction: column; align-items: center; }
    }
  `}</style>
);

const App = () => {
  return (
    <>
      <GlobalStyle />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', borderLeft: '0.5px solid var(--border-color)', borderRight: '0.5px solid var(--border-color)', maxWidth: '1440px', margin: '0 auto' }}>

        {/* Nav */}
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem', position: 'sticky', top: 0, background: 'var(--bg-color)', zIndex: 10, borderBottom: '0.5px solid var(--border-color)' }}>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', flex: 1 }} className="nav-links">
            <a href="#collection">Collection</a>
            <a href="#about">About</a>
            <a href="#journal">Journal</a>
            <a href="#stockists">Stockists</a>
          </div>
          <div className="serif" style={{ fontSize: '1.75rem', flex: 1, textAlign: 'center', letterSpacing: '0.02em' }}>
            Jiya
          </div>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <button style={{ border: '0.5px solid var(--text-main)', padding: '0.75rem 1.5rem', borderRadius: '999px', fontSize: '0.9rem', transition: 'all 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--text-main)'; e.currentTarget.style.color = 'var(--bg-color)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-main)'; }}>
              Shop now
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section className="grid-container grid-2 border-b" style={{ minHeight: '80vh' }}>
          <div style={{ padding: '4rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRight: '0.5px solid var(--border-color)' }} className="md-border-r-none">
            <span style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '2rem', color: 'var(--text-muted)' }}>
              Spring / Summer 2026
            </span>
            <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
              Redefining <br /><i style={{ fontWeight: 300 }}>modern</i> elegance.
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginBottom: '3rem', maxWidth: '85%' }}>
              Discover curated pieces designed for the contemporary minimalist. Crafted with conscious materials and timeless aesthetics.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button style={{ background: 'var(--text-main)', color: 'var(--bg-color)', padding: '1rem 2.5rem', borderRadius: '999px', fontSize: '1rem' }}>
                Explore Collection
              </button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }} className="secondary-btn">
                View Lookbook <span style={{ fontFamily: 'sans-serif' }}>→</span>
              </button>
            </div>
          </div>
          <div style={{ background: 'var(--bg-muted)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }} className="hero-right">
            <div style={{ width: '100%', height: '100%', minHeight: '500px', background: 'var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>[ Product Image ]</span>
            </div>
            <div style={{ position: 'absolute', bottom: '2rem', right: '2rem', background: 'var(--bg-color)', padding: '1rem 1.5rem', borderRadius: '999px', display: 'flex', alignItems: 'center', gap: '0.75rem', border: '0.5px solid var(--border-color)' }}>
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                {[1, 2, 3, 4, 5].map(i => <span key={i} style={{ color: 'var(--text-main)' }}>★</span>)}
              </div>
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>4.9/5 from 2k+ reviews</span>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="marquee-container border-b" style={{ borderTop: 'none' }}>
          <div className="marquee-content">
            {Array(4).fill([
              "Free Worldwide Shipping", "•", "100% Carbon Neutral", "•", "30-Day Free Returns", "•", "Ethically Crafted", "•", "Lifetime Warranty", "•"
            ]).flat().map((item, i) => (
              <span key={i} className="marquee-item">{item}</span>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <section className="grid-container grid-3 border-b">
          {[
            { name: "The Minimalist Tote", price: "$240", colors: ["#000000", "#d4c5b9", "#5a6b5d"] },
            { name: "Silk Slip Dress", price: "$320", colors: ["#e8e8e8", "#000000"] },
            { name: "Tailored Linen Blazer", price: "$450", colors: ["#f5f5dc", "#2c3e50", "#000000"] }
          ].map((product, idx) => (
            <div key={idx} style={{ borderRight: idx !== 2 ? '0.5px solid var(--border-color)' : 'none', padding: '2rem 2rem 3rem 2rem', display: 'flex', flexDirection: 'column' }} className={idx !== 2 ? "md-border-r-none" : ""}>
              <div style={{ background: 'var(--bg-muted)', aspectRatio: '3/4', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>[ Image Placeholder ]</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.125rem' }}>{product.name}</h3>
                <span style={{ fontSize: '1.125rem' }}>{product.price}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2.5rem' }}>
                {product.colors.map((color, i) => (
                  <div key={i} style={{ width: '12px', height: '12px', borderRadius: '50%', background: color, border: '0.5px solid var(--border-color)' }} />
                ))}
              </div>
              <button style={{ width: '100%', padding: '1rem', border: '0.5px solid var(--border-color)', marginTop: 'auto', transition: 'all 0.2s', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--text-main)'; e.currentTarget.style.color = 'var(--bg-color)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-main)'; }}>
                Add to cart
              </button>
            </div>
          ))}
        </section>

        {/* Split Section */}
        <section className="grid-container grid-2 border-b">
          <div style={{ padding: '6rem 4rem', borderRight: '0.5px solid var(--border-color)' }} className="md-border-r-none">
            <h2 style={{ fontSize: '3rem', marginBottom: '2rem', lineHeight: 1.2 }}>Uncompromising <br /><i style={{ fontWeight: 300 }}>Quality</i></h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
              Every piece we create is a testament to meticulous craftsmanship and our dedication to sustainable practices. Built to last generations, not just seasons.
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-main)' }}>
              {["Sourced from ethical European mills", "Hand-finished details by master artisans", "Designed to outlive fleeting trends"].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <span style={{ marginTop: '0.25rem', fontSize: '0.875rem' }}>—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid-container grid-2x2">
            {[
              { label: "Master Artisans", value: "40+" },
              { label: "Sustainable Materials", value: "95%" },
              { label: "Countries Shipped To", value: "120" },
              { label: "Years of Heritage", value: "15" },
            ].map((stat, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '4rem 2rem', borderBottom: i < 2 ? '0.5px solid var(--border-color)' : 'none', borderRight: i % 2 === 0 ? '0.5px solid var(--border-color)' : 'none' }}>
                <span className="serif" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>{stat.value}</span>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="grid-container grid-3 border-b">
          {[
            { quote: "The attention to detail is remarkable. These are pieces I reach for every single day.", author: "Elena R.", role: "Creative Director" },
            { quote: "Maison has perfected the balance between modern minimalism and enduring quality.", author: "James T.", role: "Architect" },
            { quote: "Finally, a brand that doesn't compromise on ethics or aesthetics. Truly exceptional.", author: "Sarah M.", role: "Stylist" }
          ].map((test, i) => (
            <div key={i} style={{ padding: '5rem 3rem', borderRight: i !== 2 ? '0.5px solid var(--border-color)' : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }} className={i !== 2 ? "md-border-r-none" : ""}>
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '2.5rem' }}>
                {[1, 2, 3, 4, 5].map(k => <span key={k} style={{ fontSize: '0.75rem' }}>★</span>)}
              </div>
              <p className="serif" style={{ fontSize: '1.25rem', marginBottom: '3rem', fontStyle: 'italic', flexGrow: 1, lineHeight: 1.6 }}>
                "{test.quote}"
              </p>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>{test.author}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{test.role}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Email Signup CTA */}
        <section style={{ padding: '8rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} className="border-b">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Join the <i style={{ fontWeight: 300 }}>Inner Circle</i></h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '400px', lineHeight: 1.6 }}>
            Subscribe to receive early access to new collections, exclusive events, and thoughtful musings.
          </p>
          <form style={{ display: 'flex', width: '100%', maxWidth: '480px', position: 'relative' }} onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Email address" style={{ width: '100%', padding: '1rem 120px 1rem 1.5rem', background: 'transparent', border: '0.5px solid var(--border-color)', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }} />
            <button type="submit" style={{ position: 'absolute', right: '0.5rem', top: '0.5rem', bottom: '0.5rem', padding: '0 1.5rem', background: 'var(--text-main)', color: 'var(--bg-color)', fontSize: '0.875rem', transition: 'opacity 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
              Subscribe
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '3rem 4rem', fontSize: '0.875rem', gap: '2rem' }} className="footer-links">
          <div style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Maison. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)' }}>
            <a href="#instagram" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text-main)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>Instagram</a>
            <a href="#pinterest" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text-main)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>Pinterest</a>
            <a href="#terms" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text-main)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>Terms</a>
            <a href="#privacy" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text-main)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>Privacy</a>
          </div>
        </footer>

      </div>
    </>
  );
};

export default App;
