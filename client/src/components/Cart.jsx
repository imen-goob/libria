import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiTrash2, FiLock, FiArrowRight, FiShoppingCart } from 'react-icons/fi'
import Cover from './Cover'
import { money } from '../api'
import { removefromcart, clearcart } from '../redux/cartSlice'
import { addorder } from '../redux/orderSlice'
import { getproducts } from '../redux/productSlice'
import { notify } from '../redux/uiSlice'

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);
  const isAuth = useSelector((state) => state.user.isAuth);
  const [busy, setBusy] = useState(false);
  const total = items.reduce((sum, el) => sum + el.price, 0);

  const validate = async () => {
    if (!isAuth) {
      dispatch(notify("Connecte-toi pour valider ta commande", "info"));
      return navigate("/login", { state: { from: "/cart" } });
    }
    setBusy(true);
    let res = await dispatch(addorder(items.map((el) => el._id)));
    setBusy(false);
    if (res.payload?.data?.order) {
      dispatch(clearcart());
      dispatch(getproducts());   // met à jour le stock
      navigate("/success", { state: { order: res.payload.data.order } });
    } else {
      dispatch(notify(res.payload?.data?.msg || "Erreur lors de la commande", "error"));
    }
  };

  if (!items.length) return (
    <div className="container section page-top empty"><FiShoppingCart size={48} /><h3>Ton panier est vide</h3><p className="muted">Découvre notre catalogue et ajoute tes premiers livres.</p><Link to="/books" className="btn-gold">Explorer le catalogue</Link></div>
  );
  return (
    <div className="container section page-top">
      <div className="sec-head"><div><span className="eyebrow">Commande</span><h2>Mon panier</h2></div><button className="btn-soft sm" onClick={() => dispatch(clearcart())}>Vider</button></div>
      <div className="cart">
        <div>
          {items.map((el) => (
            <div key={el._id} className="cart-item">
              <Link to={`/books/${el._id}`}><Cover book={el} size="sm" /></Link>
              <div className="grow"><Link to={`/books/${el._id}`}><h5>{el.title}</h5></Link><p className="muted">{el.author} · {el.category}</p></div>
              <strong className="price">{money(el.price)}</strong>
              <button className="icon-btn" onClick={() => dispatch(removefromcart(el._id))} aria-label="Retirer"><FiTrash2 /></button>
            </div>
          ))}
        </div>
        <aside className="panel summary">
          <h5>Récapitulatif</h5>
          <div className="row-between"><span className="muted">{items.length} livre{items.length > 1 ? "s" : ""}</span><span>{money(total)}</span></div>
          <div className="row-between"><span className="muted">Livraison</span><span className="ok">Instantanée</span></div>
          <hr />
          <div className="row-between total"><span>Total</span><strong>{money(total)}</strong></div>
          <button className="btn-gold lg w-100 mt-3" onClick={validate} disabled={busy}>{busy ? "Validation…" : <>Valider la commande <FiArrowRight /></>}</button>
          <p className="muted sm-text mt-2"><FiLock /> Paiement simulé : aucun argent n'est prélevé.</p>
        </aside>
      </div>
    </div>
  )
}
export default Cart
