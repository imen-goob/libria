import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiShoppingCart, FiBookOpen, FiZap, FiFileText, FiGlobe, FiCalendar, FiLayers } from 'react-icons/fi'
import Cover from './Cover'
import BookCard from './BookCard'
import Reader from './Reader'
import { money } from '../api'
import { addtocart } from '../redux/cartSlice'
import { notify } from '../redux/uiSlice'

function BookDetail() {
  const { id } = useParams();   // l'id du livre dans l'adresse /books/:id
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.product.productlist);
  const status = useSelector((state) => state.product.status);
  const inCart = useSelector((state) => state.cart.items.some((i) => i._id === id));
  const [read, setRead] = useState(false);
  const b = products.find((p) => p._id === id);

  if (!b) return <div className="container section page-top empty">
    {status === "pending" ? <div className="spinner" /> : <><h3>Livre introuvable</h3><Link to="/books" className="btn-gold">Retour au catalogue</Link></>}
  </div>;

  const similar = products.filter((p) => p.category === b.category && p._id !== b._id).slice(0, 4);
  const item = { _id: b._id, title: b.title, author: b.author, price: b.price, category: b.category };
  const add = () => { dispatch(addtocart(item)); dispatch(notify(`« ${b.title} » ajouté au panier`)); };
  const buyNow = () => { dispatch(addtocart(item)); navigate("/cart"); };

  return (
    <div className="container section page-top">
      <div className="crumbs"><Link to="/books">Catalogue</Link> / <Link to={`/books?category=${encodeURIComponent(b.category)}`}>{b.category}</Link> / <span>{b.title}</span></div>
      <div className="detail">
        <div className="detail-cover"><Cover book={b} size="xxl" /></div>
        <div>
          <span className="pill">{b.category}</span>
          <h1 className="detail-title">{b.title}</h1>
          <p className="by">par <strong>{b.author}</strong></p>
          <p className="lead-sm">{b.description}</p>
          <div className="meta-grid">
            <div><FiLayers /><span>{b.pages} pages</span></div>
            <div><FiFileText /><span>PDF + EPUB</span></div>
            <div><FiGlobe /><span>Français</span></div>
            <div><FiCalendar /><span>{!b.publishedYear ? "—" : b.publishedYear < 0 ? "Antiquité" : b.publishedYear}</span></div>
          </div>
          <div className="buy-box">
            <div><div className="price big">{money(b.price)}</div><small className={b.stock < 15 ? "warn" : "muted"}>{b.stock < 1 ? "Épuisé" : b.stock < 15 ? `Plus que ${b.stock} exemplaires !` : "Disponible"}</small></div>
            <div className="buy-actions">
              <button className="btn-gold lg" onClick={buyNow} disabled={b.stock < 1}><FiZap /> Acheter</button>
              <button className="btn-ghost lg" onClick={add} disabled={inCart || b.stock < 1}><FiShoppingCart /> {inCart ? "Dans le panier" : "Panier"}</button>
              <button className="btn-ghost lg" onClick={() => setRead(true)}><FiBookOpen /> Lire un extrait</button>
            </div>
          </div>
        </div>
      </div>
      {similar.length > 0 && <section className="mt-5"><h3>Dans la même catégorie</h3><div className="grid-books mt-3">{similar.map((s) => <BookCard key={s._id} el={s} />)}</div></section>}
      <Reader book={b} show={read} onHide={() => setRead(false)} />
    </div>
  )
}
export default BookDetail
