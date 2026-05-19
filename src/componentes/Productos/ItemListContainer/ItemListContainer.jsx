// En /componentes/ItemListContainer/ItemListContainer.jsx 

//{ id: '1234', nombre: 'Edicion de video', precio: 20000, stock: 15 },
//      { id: '2344', nombre: 'Motion Graphics', precio: 40000, stock: 5 },
//        { id: '2545', nombre: 'Edición de Reels', precio: 15000, stock: 20 },];
import { ItemList } from "../ItemList/Itemlist";
import styles from './ItemListContainer.module.css'
import { useState, useEffect } from "react";


export function ItemListContainer({ Mensaje, Destacados }) {

    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);


    useEffect(() => {
        fetch('/data/productos.json')
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar la información de los productos');
                }
                return respuesta.json();
            })
            .then((datos) => {
                setProductos(datos);
                console.log("Productos obtenidos de la falsa api")
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);
    if (cargando) {
        return <p>Cargando productos, por favor espere...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    const productosAMostrar = Destacados ? productos.filter(prod => prod.destacado) : productos;

    return (
        <div className={styles.servicios}>
            <h2>{Mensaje}</h2>
            <div className={styles.productos}>
                <ItemList productos={productosAMostrar} />
            </div>
        </div>
    );
}