// En /componentes/ItemListContainer/ItemListContainer.jsx 

//{ id: '1234', nombre: 'Edicion de video', precio: 20000, stock: 15 },
//      { id: '2344', nombre: 'Motion Graphics', precio: 40000, stock: 5 },
//        { id: '2545', nombre: 'Edición de Reels', precio: 15000, stock: 20 },];
import { ItemList } from "../ItemList/Itemlist";
import styles from './ItemListContainer.module.css'
import { useState, useEffect } from "react";
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { db } from '../../../firebase/config';
import Spinner from "../../Spinner/Spinner";


export function ItemListContainer({ Mensaje, Destacados }) {

    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [categoriaActiva, setCategoriaActiva] = useState('Todas');
    /*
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
    }, []);*/

    useEffect(() => {
        const prodDB = collection(db, "productos") //aca va el nombre de la coleccion de firestore
        getDocs(prodDB)
            .then((resp) => {
                setProductos(
                    resp.docs.map((doc) => {
                        return { ...doc.data(), idFirestore: doc.id }
                    })
                );
                setCargando(false);
            })
            .catch((error) => {
                setError("No se pudieron cargar los productos. Intentá de nuevo más tarde.");
                setCargando(false);
            });
    }, []);



    if (cargando) {
        return <Spinner mensaje="Cargando servicios..." />;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    const categorias = ['Todas', ...new Set(productos.map(p => p.categoria).filter(Boolean))];

    const productosAMostrar = productos.filter(prod => {
        const pasaDestacado = Destacados ? prod.destacado : true;
        const pasaCategoria = categoriaActiva === 'Todas' ? true : prod.categoria === categoriaActiva;
        return pasaDestacado && pasaCategoria;
    });

    return (
        <div className={styles.servicios}>
            <h2 className="titulo-pagina">{Mensaje}</h2>
            {!Destacados && (
                <div className={styles.filtros}>
                    {categorias.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setCategoriaActiva(cat)}
                            className={`${styles.filtroBton} ${categoriaActiva === cat ? styles.filtroActivo : ''}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            )}
            <div className={styles.productos}>
                <ItemList productos={productosAMostrar} />
            </div>
        </div>
    );
}