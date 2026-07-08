import { useState } from "react";
import styles from './Item.module.css'
import { Link } from "react-router-dom";
import { useCart } from '../../../context/CartContext';
import Toast from "../../Toast/Toast";

export function Item({ nombre, precio, stock, imagen, id }) {
    const producto = { id, nombre, precio, stock, imagen };
    const [cantidad, setCantidad] = useState(1);
    const [relleno, setRelleno] = useState(true);
    const [toast, setToast] = useState(null); // ← agregá esto

    const incrementar = () => { if (cantidad < stock) setCantidad(cantidad + 1); };
    const decrementar = () => { if (cantidad > 1) setCantidad(cantidad - 1); };
    const marcarComoFavorito = () => setRelleno(!relleno);

    const { addToCart, getCantidadActual } = useCart();
    const cantidadActual = getCantidadActual(producto.id);

    const handleAddToCart = () => {
        addToCart(producto, cantidad);
        // ← reemplazá el alert por esto
        setToast({ mensaje: `Agregaste ${cantidad} unidades de ${nombre} al carrito.`, tipo: 'exito' });
    };

    return (
        <div>
            {toast && <Toast mensaje={toast.mensaje} tipo={toast.tipo} onClose={() => setToast(null)} />}
            <div className={styles.card}>
                <img src={imagen} className={styles.avatar} alt={nombre} />
                <div className={styles.cardbody}>
                    <h6>{nombre}</h6>
                    <p className={styles.valor}>${precio}</p>
                    <p>Stock disponible: {stock}</p>
                    <Link to={`/productos/${id}`} className={styles.botonlink}>Ver más info</Link>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '10px 0' }}>
                        <button className={styles.sumarorestar} onClick={decrementar}>-</button>
                        <p>{cantidad}</p>
                        <button className={styles.sumarorestar} onClick={incrementar}>+</button>
                    </div>
                    <button className={styles.agregar} onClick={handleAddToCart}>Agregar {cantidad} al Carrito</button>
                    <span onClick={marcarComoFavorito}>{relleno ? "⭐" : "☆"}</span>
                    <h5>Agregaste {cantidadActual} unidades al Carrito</h5>
                </div>
            </div>
        </div>
    );
}