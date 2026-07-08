import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Cart.module.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Toast from '../Toast/Toast';
const Cart = () => {
    const { cart, clearCart, getCartTotal, removeFromCart } = useCart();
    const [toast, setToast] = useState(null);
    const navigate = useNavigate();

     const handleFinalizar = () => {
        setToast({ mensaje: "¡Gracias por comprar!", tipo: 'exito' });
        setTimeout(() => {
            clearCart();
            navigate('/');
        }, 3000);
    };

    if (cart.length === 0) {
        return (
            <div className={styles.vacio}>
                <h1>El carrito está vacío</h1>
                <p>Agregá productos para continuar la compra.</p>
                <Link to="/productos" className={styles.botonlink}>
                    Ver Servicios
                </Link>
            </div>
        );
    }


    return (
        <div className={styles.contenedor}>
             {toast && <Toast mensaje={toast.mensaje} tipo={toast.tipo} onClose={() => setToast(null)} />}
            <h2 className="titulo-pagina">Carrito de Compras</h2>

            {cart.map(item => (
                <div key={item.id} className={styles.item}>
                    <h4>{item.nombre}</h4>
                    <p>Cantidad: {item.quantity}</p>
                    <p>Precio unitario: ${item.precio}</p>
                    <p className={styles.subtotal}>Subtotal: ${item.precio * item.quantity}</p>
                    <button
                        onClick={() => removeFromCart(item.id)}
                        className={styles.eliminarItem}
                    >
                        Eliminar
                    </button>
                </div>
            ))}

            <hr className={styles.divider} />

            <h3 className={styles.total}>Total a pagar: ${getCartTotal()}</h3>

            <div className={styles.acciones}>
                <button onClick={clearCart} className={styles.vaciar}>
                    Vaciar Carrito
                </button>
                <button className={styles.finalizar} onClick={handleFinalizar}>
                    Finalizar Compra
                </button>
            </div>
        </div>
    );
};

export default Cart;