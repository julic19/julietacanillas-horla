import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext'; 
import { useAuth } from '../../../context/AuthContext';
import styles from './Header.module.css';

function Header() {
    const { getCartQuantity } = useCart(); 
    const cantidadCarrito = getCartQuantity(); 
    const { user, logout } = useAuth();

    return (
        <header className={styles.header}>
            <div className={styles.headernombre}>
                
                {/* 🚀 Envolvemos todo en el Link usando una clase para controlarlo con Flexbox */}
                <Link to="/" className={styles.enlaceLogo}> 
                    <figure className={styles.contenedorfoto}>
                        <img src="/images/logo.png" alt="logo" />
                    </figure>
                    <h1>Horla Producciones</h1>
                </Link>
                
            </div>

            <nav>
                <ul className={styles.navList}>
                    <li><Link to="/">Inicio</Link></li>
                    <li><Link to="/productos">Servicios</Link></li>

                    <li>
                        <Link to="/carrito">
                            Carrito 🛒 {cantidadCarrito > 0 && (
                                <span className={styles.badge}>
                                    {cantidadCarrito}
                                </span>
                            )}
                        </Link>
                    </li>

                    {user ? (
                        <>
                            {user.rol === 'admin' && (
                                <>
                                    <li><Link to="/gestion">Gestión Servicios</Link></li>
                                    <li><Link to="/gestionCupones">Gestión Cupones</Link></li>
                                </>
                            )}
                            <span className={styles.usuarioSaludo}>¡Hola, {user.email}!</span>
                            <button onClick={logout} className={styles.botonLogout}>
                                Cerrar Sesión
                            </button>
                        </>
                    ) : (
                        <li><Link to="/login">Login</Link></li>
                    )}
                </ul>
            </nav>
        </header>
    );
}

export default Header;