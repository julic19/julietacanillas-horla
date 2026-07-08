import { Link } from "react-router-dom"
import React, { useState, useEffect } from 'react';
// Importaciones clave de Firebase 
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { db } from '../../../firebase/config';
import styles from '../Item/Item.module.css';

const ProductosHorla = () => {

    const [productos, setProductos] = useState([]);

    useEffect(() => {
        const prodDB = collection(db, "productos") //aca va el nombre de la coleccion de firestore
        getDocs(prodDB).then((resp) => {
            setProductos(
                resp.docs.map((doc) => {
                    return { ...doc.data(), id: doc.id }
                })
            );
        })
    }, []); // El array vacío asegura que este efecto se ejecute solo una vez
    return (
        <div>
            <h1>Productos</h1>

            <div className={styles.contenedor}>
                {productos.map(prod => (
                    <div className={styles.card} key={prod.id}>
                        <img
                            src={prod.imagen}
                            alt={prod.nombre}
                            className={styles.avatar}
                        />

                        <div className={styles.cardbody}>
                            <h3>{prod.nombre}</h3>
                            <p>Categoría: {prod.categoria}</p>
                            <p className={styles.valor}>${prod.precio}</p>
                            <p>Stock: {prod.stock} unidades</p>

                            <Link
                                to={`/productos/${prod.id}`}
                                className={styles.botonlink}
                            >
                                Ver más info
                            </Link>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
};

export default ProductosHorla;