import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FiMail, FiLock, FiUser, FiBookOpen } from 'react-icons/fi'
import { login, register } from '../redux/userSlice'
import { notify } from '../redux/uiSlice'

// Une seule page pour Connexion (mode="login") et Inscription (mode="register")
function Auth({ mode }) {
  const isLogin = mode === "login";
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loc = useLocation();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault(); setErr("");
    const res = await dispatch(isLogin ? login({ email: f.email, password: f.password }) : register(f));
    if (res.payload?.data?.token) {
      dispatch(notify(`Bienvenue ${res.payload.data.user.name} !`));
      navigate(loc.state?.from || "/", { replace: true });
    } else setErr(res.payload?.data?.msg || "Erreur serveur : le back est-il lancé ?");
  };

  return (
    <div className="auth-page">
      <div className="aurora a1" /><div className="aurora a2" />
      <form className="auth-card" onSubmit={submit}>
        <div className="brand center"><span className="brand-mark"><FiBookOpen /></span> Libria</div>
        <h2>{isLogin ? "Bon retour parmi nous" : "Crée ton compte"}</h2>
        <p className="muted">{isLogin ? "Connecte-toi pour valider tes commandes." : "Rejoins Libria en quelques secondes."}</p>
        {!isLogin && <div className="field-icon"><FiUser /><input className="input" placeholder="Nom complet" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></div>}
        <div className="field-icon"><FiMail /><input className="input" type="email" placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></div>
        <div className="field-icon"><FiLock /><input className="input" type="password" placeholder="Mot de passe (6 caractères min.)" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></div>
        {err && <div className="alert-err">{err}</div>}
        <button className="btn-gold lg w-100">{isLogin ? "Se connecter" : "Créer mon compte"}</button>
        {isLogin && <div className="demo"><small className="muted">Compte de démonstration :</small>
          <button type="button" onClick={() => setF({ ...f, email: "lecteur@libria.com", password: "Client123!" })}>📖 Remplir</button></div>}
        <p className="muted center-t">{isLogin ? <>Pas encore de compte ? <Link to="/register" className="link">S'inscrire</Link></> : <>Déjà inscrit ? <Link to="/login" className="link">Se connecter</Link></>}</p>
      </form>
    </div>
  )
}
export default Auth
