import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiShoppingCart } from 'react-icons/fi'
import Cover from './Cover'
import { money } from '../api'
import { addtocart } from '../redux/cartSlice'
import { notify } from '../redux/uiSlice'

function BookCard({ el }) {
  const dispatch = useDispatch();
  const inCart = useSelector((state) => state.cart.items.some((c) => c._id === el._id));

  const add = (e) => {
    e.preventDefault();   // évite d'ouvrir la fiche quand on clique sur le bouton
    dispatch(addtocart({ _id: el._id, title: el.title, author: el.author, price: el.price, category: el.category }));
    dispatch(notify(`« ${el.title} » ajouté au panier`));
  };

  return (
    <Link to={`/books/${el._id}`} className="book-card">
      <div className="book-card-cover"><Cover book={el} /></div>
      <div className="book-card-body">
        <h5>{el.title}</h5>
        <p className="muted">{el.author}</p>
        <div className="row-between"><span className="pill">{el.category}</span><strong className="price">{money(el.price)}</strong></div>
        <button className="btn-gold sm" onClick={add} disabled={inCart || el.stock < 1}>
          <FiShoppingCart /> {el.stock < 1 ? "Épuisé" : inCart ? "Dans le panier" : "Ajouter"}
        </button>
      </div>
    </Link>
  )
}
export default BookCard
