import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Home from './components/Home'
import Books from './components/Books'
import BookDetail from './components/BookDetail'
import Cart from './components/Cart'
import Auth from './components/Auth'
import OrderSuccess from './components/OrderSuccess'
import About from './components/About'
import Contact from './components/Contact'
import NotFound from './components/NotFound'
import Navbarr from './components/Navbarr'
import Footer from './components/Footer'
import Toasts from './components/Toasts'
import { getcurrent } from './redux/userSlice'
import { getproducts } from './redux/productSlice'

function App() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);
  const { pathname } = useLocation();

  useEffect(() => {
    dispatch(getproducts());
    // s'il y a un token dans le navigateur, on récupère l'utilisateur connecté
    if (localStorage.getItem("token")) dispatch(getcurrent());
  }, [])

  // thème sombre / clair
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="app">
      <Navbarr />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/register" element={<Auth mode="register" />} />
          <Route path="/success" element={<OrderSuccess />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toasts />
    </div>
  )
}

export default App
