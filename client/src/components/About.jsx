import React from 'react'
import { Link } from 'react-router-dom'
import { FiBookOpen, FiZap, FiShield, FiDatabase, FiServer, FiCode, FiCpu } from 'react-icons/fi'

function About() {
  return (
    <div className="page-top">
      <section className="container section about-hero">
        <span className="eyebrow">About</span>
        <h1>La lecture, <span className="grad">sans frontières.</span></h1>
        <p className="lead">Libria est une librairie en ligne 100% numérique. Le client crée un compte, parcourt le catalogue, ajoute des livres à son panier puis valide sa commande.</p>
      </section>
      <section className="container section">
        <div className="features">
          <div className="feature"><span><FiBookOpen /></span><h5>Un catalogue varié</h5><p className="muted">Romans classiques, aventure, science-fiction, philosophie, jeunesse, informatique…</p></div>
          <div className="feature"><span><FiZap /></span><h5>Instantané</h5><p className="muted">Pas de livraison : tout est numérique.</p></div>
          <div className="feature"><span><FiShield /></span><h5>Sécurisé</h5><p className="muted">Mots de passe hachés (bcrypt) et sessions JWT.</p></div>
        </div>
      </section>
      <section className="container section">
        <div className="sec-head"><div><span className="eyebrow">Sous le capot</span><h2>La stack MERN</h2></div></div>
        <div className="features">
          <div className="feature"><span><FiDatabase /></span><h5>MongoDB + Mongoose</h5><p className="muted">3 collections : User, Product et Order, avec relations (populate).</p></div>
          <div className="feature"><span><FiServer /></span><h5>Express + Node</h5><p className="muted">API REST, authentification bcrypt + JWT, middleware isAuth.</p></div>
          <div className="feature"><span><FiCode /></span><h5>React + Router</h5><p className="muted">Pages dynamiques, design responsive, mode sombre / clair.</p></div>
          <div className="feature"><span><FiCpu /></span><h5>Redux Toolkit</h5><p className="muted">État global : utilisateur connecté, catalogue, panier et commande.</p></div>
        </div>
      </section>
      <section className="container section"><div className="cta"><h2>Prêt à lire ?</h2><p>Découvre le catalogue et commence dès maintenant.</p><Link to="/books" className="btn-gold lg">Voir le catalogue</Link></div></section>
    </div>
  )
}
export default About
