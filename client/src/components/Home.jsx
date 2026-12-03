import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiArrowRight, FiZap, FiSmartphone, FiShield, FiBookOpen } from 'react-icons/fi'
import Cover from './Cover'
import BookCard from './BookCard'

function Home() {
  const products = useSelector((state) => state.product.productlist);
  const status = useSelector((state) => state.product.status);

  // catégories + nombre de livres dans chacune
  const cats = Object.entries(products.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] || 0) + 1 }), {}));
  const hero = products.slice(0, 3);
  const featured = products.slice(0, 8);

  return (
    <div>
      {/* ───── HERO ───── */}
      <section className="hero">
        <div className="aurora a1" /><div className="aurora a2" />
        <div className="container hero-in">
          <div className="hero-text">
            <span className="pill glow"><FiZap /> 100% numérique · lecture immédiate</span>
            <h1>Des milliers d'histoires,<br /><span className="grad">dans ta poche.</span></h1>
            <p className="lead">Choisis un livre, ajoute-le à ton panier et valide ta commande en quelques clics. Classiques, aventure, science-fiction, informatique…</p>
            <div className="hero-cta">
              <Link to="/books" className="btn-gold lg">Explorer le catalogue <FiArrowRight /></Link>
              <Link to="/register" className="btn-ghost lg">Créer un compte gratuit</Link>
            </div>
            <div className="hero-stats">
              <div><strong>{products.length || "—"}</strong><span>livres</span></div>
              <div><strong>{cats.length || "—"}</strong><span>catégories</span></div>
              <div><strong>0 s</strong><span>livraison</span></div>
            </div>
          </div>
          <div className="hero-books" aria-hidden="true">
            {hero.map((b, i) => <Link to={`/books/${b._id}`} key={b._id} className={`float f${i}`}><Cover book={b} size="xl" /></Link>)}
          </div>
        </div>
      </section>

      {/* ───── CATEGORIES ───── */}
      <section className="container section">
        <div className="chips">
          {cats.map(([name, count]) => <Link key={name} to={`/books?category=${encodeURIComponent(name)}`} className="chip">{name} <small>{count}</small></Link>)}
        </div>
      </section>

      {/* ───── SELECTION ───── */}
      <section className="container section">
        <div className="sec-head"><div><span className="eyebrow">Sélection</span><h2>Nos livres</h2></div><Link to="/books" className="link-arrow">Tout voir <FiArrowRight /></Link></div>
        {status === "pending" && <div className="grid-books">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton card-sk" />)}</div>}
        {status === "fail" && <div className="empty">⚠️ Impossible de charger les livres. Le serveur est-il lancé ?</div>}
        <div className="grid-books">{featured.map((el) => <BookCard key={el._id} el={el} />)}</div>
      </section>

      {/* ───── POURQUOI ───── */}
      <section className="container section">
        <div className="features">
          <div className="feature"><span><FiZap /></span><h5>Commande rapide</h5><p className="muted">Panier, validation et confirmation en quelques clics.</p></div>
          <div className="feature"><span><FiBookOpen /></span><h5>Extrait gratuit</h5><p className="muted">Lis les premières pages de chaque livre avant d'acheter.</p></div>
          <div className="feature"><span><FiSmartphone /></span><h5>Sur tous tes écrans</h5><p className="muted">Site adapté au téléphone, à la tablette et à l'ordinateur.</p></div>
          <div className="feature"><span><FiShield /></span><h5>Compte sécurisé</h5><p className="muted">Mot de passe haché (bcrypt) et connexion par token JWT.</p></div>
        </div>
      </section>

      <section className="container section">
        <div className="cta">
          <h2>Ta prochaine lecture t'attend.</h2>
          <p>Crée ton compte et commande ton premier livre numérique.</p>
          <Link to="/register" className="btn-gold lg">Commencer maintenant <FiArrowRight /></Link>
        </div>
      </section>
    </div>
  )
}
export default Home
