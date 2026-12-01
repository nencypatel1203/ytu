import { FormEvent, useEffect, useState } from 'react'

type Category = 'Face Wash' | 'Moisturizer' | 'Sunscreen' | 'Serum'

type Product = {
  id: number
  category: Category
  name: string
  tagline: string
  description: string
  usage: string
  ingredients: string[]
  image: string
  accent: string
  fit?: 'contain'
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const products: Product[] = [
  {
    id: 1,
    category: 'Face Wash',
    name: 'Bright Complete Face Wash',
    tagline: 'Cleanse away dullness.',
    description:
      'A refreshing vitamin C face wash that lifts away everyday impurities and helps dull-looking skin feel fresh and thoroughly cleansed.',
    usage:
      'Massage a small amount onto damp skin in gentle circles. Rinse with lukewarm water. Use morning and evening.',
    ingredients: ['Vitamin C', 'Citrus extract', 'Plant glycerin'],
    image: asset('images/garnier-vitamin-c-face-wash.jpg'),
    accent: '#fff5b9',
    fit: 'contain',
  },
  {
    id: 2,
    category: 'Moisturizer',
    name: 'Vitamin C Fresh & Bright',
    tagline: 'Fresh hydration, brighter glow.',
    description:
      'A fresh, lightweight moisturizer created with vitamin C, niacinamide, hyaluronic acid and BHA for hydrated, bright-looking skin.',
    usage:
      'Smooth a small amount over clean face and neck. Apply morning and evening, after serum if used.',
    ingredients: ['Vitamin C', 'Niacinamide', 'Hyaluronic acid'],
    image: asset('images/garnier-vitamin-c-moisturizer.jpg'),
    accent: '#fff0a8',
    fit: 'contain',
  },
  {
    id: 3,
    category: 'Sunscreen',
    name: 'Vitamin C Wonder Tint SPF 50+',
    tagline: 'Even. Protect. Brighten.',
    description:
      'A brightening daily skin tint with very high SPF 50+ protection, vitamin C and a lightweight finish designed to help skin look more even.',
    usage:
      'Apply generously as the final step of your morning routine. Blend evenly over face and neck and reapply every two hours when outdoors.',
    ingredients: ['Vitamin C', 'SPF 50+', 'Tinted finish'],
    image: asset('images/garnier-vitamin-c-wonder-tint.jpg'),
    accent: '#ffe47a',
    fit: 'contain',
  },
  {
    id: 4,
    category: 'Serum',
    name: 'Bright Complete Booster Serum',
    tagline: 'A concentrated brightening step.',
    description:
      'A lightweight vitamin C booster serum designed to layer easily into your morning and evening routine for fresh, radiant-looking skin.',
    usage:
      'Apply three to four drops to clean, dry skin. Gently press into face and neck before moisturizer, avoiding the eye area.',
    ingredients: ['30x Vitamin C', 'Brightening actives', 'Hydrating base'],
    image: asset('images/garnier-vitamin-c-serum.jpg'),
    accent: '#fff4ba',
    fit: 'contain',
  },
]

const categories: Array<'All' | Category> = ['All', 'Face Wash', 'Serum', 'Moisturizer', 'Sunscreen']

function Icon({
  name,
  size = 20,
}: {
  name: 'arrow' | 'menu' | 'close' | 'leaf' | 'sun' | 'drop' | 'check' | 'instagram'
  size?: number
}) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C13.4 3.8 18 4 21 3c0 7.5-3.2 13.1-10 14" /><path d="M2 21c3-5 7-8 13-10" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" /></>,
    drop: <path d="M12 2S5 9.1 5 14a7 7 0 0 0 14 0c0-4.9-7-12-7-12Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" /></>,
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const filteredProducts =
    activeCategory === 'All' ? products : products.filter((product) => product.category === activeCategory)

  useEffect(() => {
    if (!selectedProduct) return
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setSelectedProduct(null)
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProduct])

  const closeMenu = () => setMenuOpen(false)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Garnier Skincare Collection home">
          <span className="brand-mark"><Icon name="leaf" size={18} /></span>
          <span>Garnier <b>Skincare</b></span>
        </a>

        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>

        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="nav-cta" href="#products">Shop the collection <Icon name="arrow" size={17} /></a>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Rooted in nature. Backed by care.</div>
            <h1>Fresh skin starts <em>naturally.</em></h1>
            <p className="hero-lead">
              Meet everyday skincare inspired by botanical ingredients and made for simple, feel-good routines.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#products">Explore products <Icon name="arrow" size={18} /></a>
              <a className="text-link" href="#about">Our philosophy <span>↗</span></a>
            </div>
            <div className="hero-proof">
              <div><Icon name="leaf" /><span><b>Botanical inspired</b><small>Thoughtful formulas</small></span></div>
              <div><Icon name="check" /><span><b>Made for daily care</b><small>Simple routines</small></span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="The skincare collection in a sunlit botanical setting">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <img className="hero-main-img contain-product" src={products[0].image} alt="Garnier Bright Complete Vitamin C Face Wash" />
            <img className="hero-small-img hero-jar contain-product" src={products[1].image} alt="Garnier Vitamin C Fresh and Bright Moisturizer" />
            <img className="hero-small-img hero-sun contain-product" src={products[2].image} alt="Garnier Vitamin C Wonder Tint SPF 50+" />
            <div className="floating-note">
              <span><Icon name="sun" size={17} /></span>
              <p><b>Your 3-step glow</b><small>Cleanse · Hydrate · Protect</small></p>
            </div>
          </div>
        </section>

        <section className="marquee" aria-label="Product benefits">
          <span>Fresh by nature</span><i>✦</i><span>Everyday essentials</span><i>✦</i><span>Gentle on skin</span><i>✦</i><span>Simple routines</span><i>✦</i>
        </section>

        <section id="products" className="products-section section-pad">
          <div className="section-heading">
            <div>
              <p className="kicker">The daily collection</p>
              <h2>Good skin days,<br /><em>every day.</em></h2>
            </div>
            <p>Four thoughtful essentials. One uncomplicated routine designed to help your skin feel fresh, bright, hydrated and protected.</p>
          </div>

          <div className="filter-row" role="group" aria-label="Filter products by category">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? 'filter active' : 'filter'}
                onClick={() => setActiveCategory(category)}
              >
                {category}
                {category !== 'All' && <span>01</span>}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <article className="product-card" key={product.id} style={{ '--delay': `${index * 90}ms` } as React.CSSProperties}>
                <button className="product-image-wrap" onClick={() => setSelectedProduct(product)} aria-label={`View ${product.name}`}>
                  <img className={product.fit === 'contain' ? 'contain-product' : ''} src={product.image} alt={product.name} />
                  <span className="quick-view">Quick view <Icon name="arrow" size={16} /></span>
                  <span className="product-number">0{product.id}</span>
                </button>
                <div className="product-info">
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                  <span>{product.tagline}</span>
                  <button onClick={() => setSelectedProduct(product)}>View product <Icon name="arrow" size={17} /></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education-section section-pad" aria-labelledby="education-title">
          <div className="education-heading">
            <div>
              <p className="kicker">Skincare notes</p>
              <h2 id="education-title">Know your routine,<br /><em>love your glow.</em></h2>
            </div>
            <p>Explore the benefits, technology and simple application tips behind three essentials in the brightening collection.</p>
          </div>
          <div className="education-grid">
            <article className="education-card">
              <div className="education-image"><img src={asset('images/garnier-sunscreen-inside.jpg')} alt="Garnier Super UV sunscreen ingredients and cooling benefits" /></div>
              <div><span>01 · Protect</span><h3>What’s inside your SPF?</h3><p>Vitamin C, SPF 50+ protection and cooling menthol come together for a fresh final step.</p></div>
            </article>
            <article className="education-card">
              <div className="education-image"><img src={asset('images/garnier-cleanser-technology.jpg')} alt="Garnier Bright Complete cleanser technology and cleansing benefits" /></div>
              <div><span>02 · Cleanse</span><h3>A deeper daily cleanse</h3><p>Discover the cleanser technology created to remove impurities, dullness and excess oil.</p></div>
            </article>
            <article className="education-card">
              <div className="education-image"><img src={asset('images/garnier-serum-steps.jpg')} alt="Two steps for applying Garnier Bright Complete Vitamin C serum" /></div>
              <div><span>03 · Treat</span><h3>Your serum, made simple</h3><p>Apply two to three drops to a cleansed face, then gently pat the formula into skin.</p></div>
            </article>
          </div>
        </section>

        <section id="about" className="about-section section-pad">
          <div className="about-image">
            <img src={asset('images/garnier-moisturizer-benefits.jpg')} alt="Garnier Vitamin C moisturizer benefits including hydration, light texture and brightening ingredients" />
            <div className="about-badge"><Icon name="leaf" size={30} /><span>Nature<br />meets care</span></div>
          </div>
          <div className="about-copy">
            <p className="kicker">Our philosophy</p>
            <h2>Skincare should feel like <em>a breath of fresh air.</em></h2>
            <p className="about-lead">
              We believe a great routine doesn’t need to be complicated. Our collection brings together nature-inspired ingredients, sensorial textures and simple steps you’ll look forward to every day.
            </p>
            <div className="values-grid">
              <div><span><Icon name="leaf" /></span><h3>Nature inspired</h3><p>Botanical ingredients selected with care.</p></div>
              <div><span><Icon name="drop" /></span><h3>Feel-good textures</h3><p>Fresh, light formulas made for daily use.</p></div>
              <div><span><Icon name="sun" /></span><h3>Simple rituals</h3><p>Easy essentials for morning and evening.</p></div>
            </div>
          </div>
        </section>

        <section className="routine-section section-pad">
          <p className="kicker">Your everyday ritual</p>
          <h2>Four steps to <em>fresh-faced.</em></h2>
          <div className="routine-editorial">
            <img src={asset('images/garnier-brightening-routine.jpg')} alt="Four-step Garnier brightening routine with cleanser, serum, moisturizer and sunscreen" />
            <div>
              <p className="kicker">Bright complete routine</p>
              <h3>Layer your glow,<br />one step at a time.</h3>
              <p>Start fresh with cleanser, follow with a concentrated serum, lock in hydration, then finish every morning with sunscreen.</p>
              <a className="text-link" href="#products">Explore the routine <span>↗</span></a>
            </div>
          </div>
          <div className="routine-steps">
            {[products[0], products[3], products[1], products[2]].map((product, index) => (
              <div className="routine-step" key={product.id}>
                <span>0{index + 1}</span>
                <div><p>{['Cleanse', 'Treat', 'Hydrate', 'Protect'][index]}</p><small>{product.name}</small></div>
                {index < products.length - 1 && <Icon name="arrow" size={22} />}
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section section-pad">
          <div>
            <p className="kicker">Stay in the loop</p>
            <h2>A little more <em>green</em><br />in your inbox.</h2>
          </div>
          <div className="contact-form-wrap">
            <p>Get skincare notes, routine tips and collection updates. No clutter, just the good stuff.</p>
            {submitted ? (
              <div className="success-message"><Icon name="check" /> Thank you — you’re on the list.</div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label className="sr-only" htmlFor="email">Email address</label>
                <input id="email" name="email" type="email" placeholder="Your email address" required />
                <button type="submit" aria-label="Subscribe"><Icon name="arrow" /></button>
              </form>
            )}
            <small>By subscribing, you agree to receive project updates.</small>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark"><Icon name="leaf" size={18} /></span><span>Garnier <b>Skincare</b></span></a>
          <p>Nature-inspired care for fresh, happy skin.</p>
          <div className="footer-links">
            <div><b>Explore</b><a href="#home">Home</a><a href="#products">Products</a><a href="#about">Our story</a></div>
            <div><b>Categories</b>{products.map((p) => <a href="#products" key={p.id} onClick={() => setActiveCategory(p.category)}>{p.category}</a>)}</div>
            <div><b>Say hello</b><a href="mailto:hello@garniercollection.test">Email us</a><a href="#contact">Newsletter</a><a href="#home"><Icon name="instagram" size={16} /> Instagram</a></div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Garnier Skincare Collection</span>
          <span>College project · Original concept design</span>
        </div>
      </footer>

      {selectedProduct && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedProduct(null)}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details"><Icon name="close" size={22} /></button>
            <div className="modal-image" style={{ background: selectedProduct.accent }}>
              <img className={selectedProduct.fit === 'contain' ? 'contain' : ''} src={selectedProduct.image} alt={selectedProduct.name} />
              <span>{selectedProduct.category}</span>
            </div>
            <div className="modal-content">
              <p className="kicker">{selectedProduct.category} · 0{selectedProduct.id}</p>
              <h2 id="modal-title">{selectedProduct.name}</h2>
              <p className="modal-tagline">{selectedProduct.tagline}</p>
              <p className="modal-description">{selectedProduct.description}</p>
              <div className="modal-block">
                <h3>How to use</h3>
                <p>{selectedProduct.usage}</p>
              </div>
              <div className="modal-block">
                <h3>Ingredient highlights</h3>
                <div className="ingredient-list">{selectedProduct.ingredients.map((item) => <span key={item}><Icon name="leaf" size={14} />{item}</span>)}</div>
              </div>
              <button className="button button-primary" onClick={() => setSelectedProduct(null)}>Continue exploring <Icon name="arrow" size={18} /></button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
