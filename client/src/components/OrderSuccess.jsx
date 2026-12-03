import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'
import { money } from '../api'

// Page de confirmation après la commande (les livres viennent de populate côté serveur)
function OrderSuccess() {
  const { state } = useLocation();
  const order = state?.order;
  if (!order) return <div className="container section page-top empty"><h3>Aucune commande à afficher</h3><Link to="/books" className="btn-gold">Voir le catalogue</Link></div>;
  return (
    <div className="container section page-top">
      <div className="success panel">
        <FiCheckCircle size={56} className="ok" />
        <h2>Merci pour ta commande !</h2>
        <p className="muted">Commande n° <strong>#{order._id.slice(-6).toUpperCase()}</strong> · statut : {order.status}</p>
        <ul>{order.products.map((p) => <li key={p._id}><span>{p.title} <small className="muted">— {p.author}</small></span><span>{money(p.price)}</span></li>)}</ul>
        <div className="row-between total"><span>Total</span><strong>{money(order.total)}</strong></div>
        <Link to="/books" className="btn-gold lg mt-4">Continuer mes achats</Link>
      </div>
    </div>
  )
}
export default OrderSuccess
