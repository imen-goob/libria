import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiSearch, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import BookCard from './BookCard'

const PER_PAGE = 12;

// Catalogue : recherche, filtre par catégorie, prix, tri et pagination (tout fait côté React avec .filter / .sort)
function Books() {
  const [sp, setSp] = useSearchParams();
  const products = useSelector((state) => state.product.productlist);
  const status = useSelector((state) => state.product.status);
  const q = sp.get("q") || "", category = sp.get("category") || "all", sort = sp.get("sort") || "new";
  const min = sp.get("min") || "", max = sp.get("max") || "", page = +(sp.get("page") || 1);
  const [text, setText] = useState(q);
  useEffect(() => { setText(q); }, [q]);

  const categories = Object.entries(products.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] || 0) + 1 }), {}));

  // 1) filtrer
  let list = products.filter((p) =>
    (p.title + " " + p.author + " " + p.category).toLowerCase().includes(q.toLowerCase()) &&
    (category === "all" || p.category === category) &&
    (!min || p.price >= +min) && (!max || p.price <= +max));
  // 2) trier
  const sorts = {
    new: (a, b) => 0,
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    title: (a, b) => a.title.localeCompare(b.title),
  };
  list = [...list].sort(sorts[sort] || sorts.new);
  // 3) paginer
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const set = (patch) => {
    const n = new URLSearchParams(sp);
    Object.entries(patch).forEach(([k, v]) => (v === "" || v === "all" || v == null ? n.delete(k) : n.set(k, v)));
    if (!("page" in patch)) n.delete("page");
    setSp(n);
  };
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [page]);
  const hasFilter = q || category !== "all" || min || max;

  return (
    <div className="container section page-top">
      <div className="sec-head"><div><span className="eyebrow">Catalogue</span><h2>Tous les livres</h2></div><span className="muted">{list.length} résultat{list.length > 1 ? "s" : ""}</span></div>
      <div className="catalog">
        <aside className="filters">
          <form className="field-icon" onSubmit={(e) => { e.preventDefault(); set({ q: text }); }}>
            <FiSearch /><input className="input" placeholder="Titre, auteur…" value={text} onChange={(e) => setText(e.target.value)} />
          </form>
          <h6>Catégories</h6>
          <button className={`cat-btn ${category === "all" ? "act" : ""}`} onClick={() => set({ category: "all" })}>Toutes<small>{products.length}</small></button>
          {categories.map(([name, count]) => <button key={name} className={`cat-btn ${category === name ? "act" : ""}`} onClick={() => set({ category: name })}>{name}<small>{count}</small></button>)}
          <h6>Prix (€)</h6>
          <div className="price-range">
            <input className="input" type="number" min="0" placeholder="Min" defaultValue={min} key={"a" + min} onBlur={(e) => set({ min: e.target.value })} />
            <input className="input" type="number" min="0" placeholder="Max" defaultValue={max} key={"b" + max} onBlur={(e) => set({ max: e.target.value })} />
          </div>
          {hasFilter && <button className="btn-soft sm mt-3" onClick={() => setSp({})}><FiX /> Réinitialiser</button>}
        </aside>

        <div>
          <div className="toolbar">
            <div className="chips">{q && <span className="chip act">« {q} » <FiX onClick={() => set({ q: "" })} /></span>}{category !== "all" && <span className="chip act">{category} <FiX onClick={() => set({ category: "all" })} /></span>}</div>
            <select className="input select" value={sort} onChange={(e) => set({ sort: e.target.value })}>
              <option value="new">Par défaut</option><option value="priceAsc">Prix croissant</option><option value="priceDesc">Prix décroissant</option><option value="title">Titre A→Z</option>
            </select>
          </div>
          {status === "fail" && <div className="empty">⚠️ Impossible de charger les livres. Le serveur est-il lancé ?</div>}
          {status === "pending" ? <div className="grid-books">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton card-sk" />)}</div>
            : shown.length === 0 && status !== "fail" ? <div className="empty"><h4>Aucun livre trouvé</h4><p className="muted">Essaie d'autres mots-clés ou retire des filtres.</p></div>
            : <div className="grid-books">{shown.map((el) => <BookCard key={el._id} el={el} />)}</div>}
          {pages > 1 && (
            <div className="pager">
              <button className="icon-btn" disabled={page <= 1} onClick={() => set({ page: page - 1 })}><FiChevronLeft /></button>
              {Array.from({ length: pages }).map((_, i) => <button key={i} className={`pg ${page === i + 1 ? "act" : ""}`} onClick={() => set({ page: i + 1 })}>{i + 1}</button>)}
              <button className="icon-btn" disabled={page >= pages} onClick={() => set({ page: page + 1 })}><FiChevronRight /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default Books
