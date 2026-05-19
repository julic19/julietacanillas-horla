// En /componentes/Item/Item.jsx 
// Recibe las props usando destructuring 

import { useState } from "react";
import styles from './Item.module.css'
import { Link } from "react-router-dom";

export function Item({ nombre, precio, stock, imagen, id }) {

    /*const CompraClick = () => {// Quiero que se ejecute cuando le doy clic 
        alert(`¡Agregaste ${nombre} al chango!`);
    };*/

    const [cantidad, setCantidad] = useState(0);
    const incrementar = () => {
        if (cantidad < stock) {
            setCantidad(cantidad + 1);
        }
    };

    const decrementar = () => {
        if (cantidad > 1) {
            setCantidad(cantidad - 1);
        }
    };

    const agregarAlCarrito = () => {
        alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`)
    }


    const [relleno, setRelleno] = useState(true)
    const marcarComoFavorito = () => {

        setRelleno(!relleno)

    }


    return (
        <div>
            <div className={styles.card}>
                <img
                    src={imagen}
                    className={styles.avatar}
                    alt={nombre}
                />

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

                    <button className={styles.agregar} onClick={agregarAlCarrito}>Agregar al Carrito</button>
                    <span onClick={marcarComoFavorito}>
                        {relleno ? "⭐" : "☆"}
                    </span>
                </div>
            </div>
        </div>
    );
} 