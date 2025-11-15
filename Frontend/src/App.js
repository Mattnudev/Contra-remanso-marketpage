import './App.css';
import { Navbar } from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ShopContextProvider from './Context/ShopContext';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import Shop from './Pages/Shop';
import Footer from './Components/Footer/Footer';

// --- 1. IMPORTAMOS EL PANEL DE ADMINISTRADOR ---
import AdminPanel from './Pages/AdminPanel';

function App() {
  return (
    <div >
      <ShopContextProvider>
        <BrowserRouter>
          <Navbar/>
          <Routes>
            <Route path='/' element={<Shop/>}/>
            
            {/* Tus categorías personalizadas */}
            <Route path='/artesanias' element={<ShopCategory category="artesanias"/>}/>
            <Route path='/ponchos' element={<ShopCategory category="ponchos"/>}/>
            <Route path='/sombreros' element={<ShopCategory category="sombreros"/>}/>
            
            <Route path="/product" element={<Product/>}>
              <Route path=":productId" element={<Product/>}/>
            </Route>
            
            <Route path='/cart' element={<Cart/>}/>
            <Route path='/login' element={<LoginSignup/>}/>

            {/* --- 2. AGREGAMOS LA RUTA DEL ADMIN --- */}
            <Route path='/admin' element={<AdminPanel/>}/>

          </Routes>
          <Footer/>
        </BrowserRouter>
      </ShopContextProvider>
    </div>
  );
}

export default App;