import React, { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiSearch, FiShoppingCart, FiSun, FiMoon, FiUser, FiLogOut, FiBookOpen, FiMenu, FiX } from 'react-icons/fi'
import { logout } from '../redux/userSlice'
import { toggleTheme, notify } from '../redux/uiSlice'

function Navbarr() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuth, user } = useSelector((state) => state.user);
  const count = useSelector((state) => state.cart.items.length);
  const theme = useSelector((state) => state.ui.theme);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // la barre devient floue quand on descend dans la page
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", on); return () => window.removeEventListener("scroll", on);
  }, []);

  const search = (e) => { e.preventDefault(); navigate(`/books?q=${encodeURIComponent(q)}`); setOpen(false); };
  const out = () => { dispatch(logout()); dispatch(notify("À bientôt !", "info")); navigate("/"); };

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-in">
        <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><FiBookOpen /></span> Libria</Link>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" end onClick={() => setOpen(false)}>Accueil</NavLink>
          <NavLink to="/books" onClick={() => setOpen(false)}>Catalogue</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
          <form className="nav-search mobile-only" onSubmit={search}><FiSearch /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher…" /></form>
        </nav>
        <form className="nav-search desktop-only" onSubmit={search}><FiSearch /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Titre, auteur…" /></form>
        <div className="nav-actions">
          <button className="icon-btn" onClick={() => dispatch(toggleTheme())} aria-label="Thème">{theme === "dark" ? <FiSun /> : <FiMoon />}</button>
          <Link to="/cart" className="icon-btn" aria-label="Panier"><FiShoppingCart />{count > 0 && <span className="badge-dot">{count}</span>}</Link>
          {isAuth ? (
            <>
              <span className="hello">Bonjour, {user?.name}</span>
              <button className="icon-btn" onClick={out} aria-label="Déconnexion" title="Déconnexion"><FiLogOut /></button>
            </>
          ) : (
            <Link to="/login" className="btn-gold sm login-btn"><FiUser /> Connexion</Link>
          )}
          <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <FiX /> : <FiMenu />}</button>
        </div>
      </div>
    </header>
  )
}
export default Navbarr
