import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Button from 'react-bootstrap/Button';
import { addtocart } from '../redux/cartSlice';
import Cover from './Cover';

function BookDetails() {
  const {id}=useParams();   // l'id du livre dans l'adresse /book/:id
  const dispatch=useDispatch();
  const products=useSelector((state) => state.product.productlist);
  const cart=useSelector((state) => state.cart.items);
  const el=products.find((p)=>p._id===id);

  if(!el) return <div className="container mt-5"><p>Livre introuvable ou chargement...</p><Link to="/">Retour</Link></div>

  const inCart=cart.find((c)=>c._id===el._id);
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-4"><Cover el={el} big /></div>
        <div className="col-md-8">
          <h2>{el.title}</h2>
          <h5 className="text-muted">par {el.author}</h5>
          <p><span className="badge bg-dark">{el.category}</span></p>
          <p>{el.description}</p>
          <p className="price fs-3">{el.price} €</p>
          <p className="text-muted">{el.stock>0 ? `${el.stock} exemplaires disponibles` : "Épuisé"}</p>
          <Button variant="warning" disabled={inCart || el.stock<1}
            onClick={()=>dispatch(addtocart({_id:el._id, title:el.title, author:el.author, price:el.price, category:el.category}))}>
            {inCart ? "Déjà dans le panier" : "Ajouter au panier 🛒"}
          </Button>{" "}
          <Button as={Link} to="/" variant="outline-dark">Retour au catalogue</Button>
        </div>
      </div>
    </div>
  )
}

export default BookDetails
