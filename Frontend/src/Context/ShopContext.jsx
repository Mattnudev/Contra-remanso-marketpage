import React, { createContext, useState, useMemo, useEffect } from 'react'; // <--- OJO: Agregamos useEffect
import all_product_data from '../Components/Assets/all_product.js';

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {
  
  // 1. PRODUCTOS: Intentamos leerlos del localStorage, si no, usamos el archivo por defecto
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts ? JSON.parse(savedProducts) : all_product_data;
  });

  // 2. CARRITO: (Tu lógica normal)
  const [cartItems, setCartItems] = useState({});

  // 3. PEDIDOS (ORDERS): Intentamos leerlos del localStorage, si no, array vacío
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // --- EFECTOS: Guardar en el navegador cada vez que cambien ---
  
  // Cada vez que 'orders' cambie, lo guardamos en localStorage
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // Cada vez que 'products' cambie (si agregas nuevos), lo guardamos
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);


  // --- HELPERS (Igual que antes) ---
  const cartCount = useMemo(() => {
    return Object.values(cartItems).reduce((sum, q) => sum + q, 0);
  }, [cartItems]);

  const cartProducts = useMemo(() => {
    return Object.entries(cartItems).map(([id, qty]) => {
      const prod = products.find(p => String(p.id) === String(id));
      return prod ? { ...prod, qty } : null;
    }).filter(Boolean);
  }, [cartItems, products]);

  const cartTotal = useMemo(() => {
    return cartProducts.reduce((sum, p) => sum + (p.new_price || 0) * p.qty, 0);
  }, [cartProducts]);

  // --- FUNCIONES (Igual que antes) ---
  const addToCart = (id, amount = 1) => {
    setCartItems(prev => {
      const prevQty = prev[id] || 0;
      return { ...prev, [id]: prevQty + amount };
    });
  };

  const removeOneFromCart = (id) => {
    setCartItems(prev => {
      const prevQty = prev[id] || 0;
      if (prevQty <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: prevQty - 1 };
    });
  };

  const removeItem = (id) => {
    setCartItems(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const clearCart = () => setCartItems({});

  // --- ADMIN ACTIONS ---
  const addProduct = (newProductData) => {
    const newId = Date.now(); 
    const productWithId = { ...newProductData, id: newId };
    setProducts([...products, productWithId]);
  };

  const removeProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
    removeItem(id); 
  };

  // --- CHECKOUT ---
  const checkout = () => {
    if (cartProducts.length === 0) return alert("El carrito está vacío");

    const newOrder = {
      id: `PED-${Date.now()}`, 
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(), // Agregué hora
      items: cartProducts, 
      total: cartTotal,
      status: "Pendiente",
      customer: "Cliente Web" 
    };

    setOrders([...orders, newOrder]); // Esto disparará el useEffect y guardará en localStorage
    clearCart();
    alert(`¡Pedido guardado! ID: ${newOrder.id}`);
  };

  const contextValue = {
    all_product: products,
    cartItems,
    cartCount,
    cartProducts,
    cartTotal,
    orders, 
    addToCart,
    removeOneFromCart,
    removeItem,
    clearCart,
    addProduct,
    removeProduct,
    checkout 
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider;