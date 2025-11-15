import React, { useContext, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import './Admin.css';

const AdminPanel = () => {
  // Traemos 'orders' (las ventas reales) del contexto
  const { all_product, removeProduct, addProduct, orders } = useContext(ShopContext);
  
  const [menu, setMenu] = useState("inventario");

  // Cálculo de ganancias totales reales
  const totalGanancias = orders.reduce((acc, order) => acc + order.total, 0);

  // --- LÓGICA DE INVENTARIO (Igual que antes) ---
  const categories = ["artesanias", "ponchos", "sombreros"];
  const [productDetails, setProductDetails] = useState({
    name: "", image: "", category: "artesanias", new_price: "", old_price: ""
  });

  const changeHandler = (e) => setProductDetails({...productDetails, [e.target.name]: e.target.value});
  
  const imageHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProductDetails({ ...productDetails, image: URL.createObjectURL(file) });
    }
  }

  const handleAdd = () => {
    if(!productDetails.name || !productDetails.new_price) return alert("Faltan datos");
    addProduct({
        ...productDetails,
        image: productDetails.image || "https://via.placeholder.com/150",
        new_price: Number(productDetails.new_price),
        old_price: Number(productDetails.old_price)
    });
    alert("Producto agregado");
    setProductDetails({...productDetails, name: "", new_price: "", old_price: ""});
  };

  return (
    <div className="admin-container">
      <div className="admin-sidebar">
        <h2>Panel Admin</h2>
        <div className={`sidebar-item ${menu === "inventario" ? "active" : ""}`} onClick={() => setMenu("inventario")}>
          📦 Inventario
        </div>
        <div className={`sidebar-item ${menu === "ventas" ? "active" : ""}`} onClick={() => setMenu("ventas")}>
          💰 Ventas
        </div>
      </div>

      <div className="admin-content">
        
        {/* --- VISTA INVENTARIO --- */}
        {menu === "inventario" && (
          <>
            <h1>Gestión de Productos</h1>
            <div className="add-product-box">
              <h3>Nuevo Producto</h3>
              <div className="form-group">
                <input type="text" value={productDetails.name} name="name" placeholder="Nombre" onChange={changeHandler} />
                <select name="category" value={productDetails.category} onChange={changeHandler}>
                    <option value="artesanias">Artesanías</option>
                    <option value="ponchos">Ponchos</option>
                    <option value="sombreros">Sombreros</option>
                </select>
              </div>
              <div className="form-group" style={{flexDirection: 'column', alignItems: 'start'}}>
                <label htmlFor="file-input" className="btn-upload">
                  {productDetails.image ? "Cambiar Foto" : "📁 Subir Foto desde PC"}
                </label>
                <input onChange={imageHandler} type="file" name="image" id="file-input" hidden />
              </div>
              {productDetails.image && <img src={productDetails.image} alt="preview" className="preview-img"/>}
              <div className="form-group">
                <input type="number" value={productDetails.new_price} name="new_price" placeholder="Precio Actual" onChange={changeHandler} />
              </div>
              <button onClick={handleAdd} className="btn-add">Agregar al Catálogo</button>
            </div>
            <hr style={{margin: "30px 0", border: "1px solid #eee"}}/>
            <div className="inventory-section">
                {categories.map((cat) => {
                  const productsInCat = all_product.filter(p => p.category === cat);
                  if (productsInCat.length === 0) return null;
                  return (
                    <div key={cat} className="category-group">
                      <h3 className="category-title">{cat.toUpperCase()} ({productsInCat.length})</h3>
                      <div className="list-product">
                        {productsInCat.map((product) => (
                          <div key={product.id} className="list-product-item">
                            <img src={product.image} alt="" width="50" height="50" style={{objectFit:"cover", borderRadius:"4px"}} />
                            <div style={{flex: 1, marginLeft: "15px"}}>
                              <p style={{margin: 0, fontWeight: "500"}}>{product.name}</p>
                            </div>
                            <p style={{fontWeight: "bold", marginRight: "15px"}}>${product.new_price}</p>
                            <button onClick={() => removeProduct(product.id)} className="btn-delete">🗑️</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
            </div>
          </>
        )}

        {/* --- VISTA VENTAS (DINÁMICA) --- */}
        {menu === "ventas" && (
          <div className="sales-container">
            <h1>Reporte de Ventas</h1>
            
            <div className="sales-stats">
                <div className="stat-card">
                    <h3>Ganancias</h3>
                    <p>${totalGanancias.toLocaleString()}</p>
                </div>
                <div className="stat-card">
                    <h3>Pedidos Totales</h3>
                    <p>{orders.length}</p>
                </div>
            </div>

            <h3>Historial de Pedidos</h3>
            {orders.length === 0 ? (
                <p style={{color: "#888", fontStyle: "italic"}}>No hay ventas registradas todavía.</p>
            ) : (
                <table className="sales-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Fecha</th>
                            <th>Productos</th>
                            <th>Total</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.date}</td>
                                <td>
                                    {/* Listamos los productos comprados en esa orden */}
                                    <ul style={{listStyle: "none", padding: 0, margin: 0, fontSize: "12px"}}>
                                        {order.items.map((item, idx) => (
                                            <li key={idx}>• {item.qty}x {item.name}</li>
                                        ))}
                                    </ul>
                                </td>
                                <td><strong>${order.total.toLocaleString()}</strong></td>
                                <td>
                                    <span className="status status-pendiente">{order.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;