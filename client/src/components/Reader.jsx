import React, { useState } from 'react'
import Modal from 'react-bootstrap/Modal'

// Liseuse d'extrait gratuit : taille du texte + thème (clair / sépia / nuit)
function Reader({ book, show, onHide }) {
  const [size, setSize] = useState(18);
  const [mode, setMode] = useState("sepia");
  if (!book) return null;
  return (
    <Modal show={show} onHide={onHide} size="lg" centered scrollable contentClassName="reader-modal">
      <Modal.Header closeButton>
        <Modal.Title>{book.title} <small className="muted">— Extrait gratuit</small></Modal.Title>
      </Modal.Header>
      <div className="reader-bar">
        <button onClick={() => setSize(Math.max(14, size - 2))}>A−</button>
        <button onClick={() => setSize(Math.min(30, size + 2))}>A+</button>
        <span className="sep" />
        {["light", "sepia", "night"].map((m) => <button key={m} className={mode === m ? "act" : ""} onClick={() => setMode(m)}>{m === "light" ? "Clair" : m === "sepia" ? "Sépia" : "Nuit"}</button>)}
      </div>
      <Modal.Body className={`reader-page ${mode}`}>
        <article style={{ fontSize: size }}>
          <h2>{book.title}</h2>
          <p className="by">{book.author}</p>
          {(book.preview || book.description || "").split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
          <p className="locked">🔒 La suite est disponible après l'achat.</p>
        </article>
      </Modal.Body>
    </Modal>
  )
}
export default Reader
