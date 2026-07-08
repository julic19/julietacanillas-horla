import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";
import styles from './ProductoDetalle.module.css'
import { collection, doc, getDoc, query, where, getDocs } from "firebase/firestore";
import { db } from '../../../firebase/config';
import Spinner from '../../Spinner/Spinner';

const ProductoDetalle = () => {
    const { id } = useParams();
    const [producto, setProducto] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
    if (!id) return;

    // creamos una consulta
    const queryId = query(
        // creamos una referencia a la colección productos
        collection(db, "productos"),
        // solo los documentos cuyo campo id sea igual al valor recibido
        where("id", "==", Number(id))
    );

    // getDocs usa el query
    getDocs(queryId)
        .then((resp) => {
            if (resp.empty) {
                console.log("No se encontró el producto");
                return;
            }

            const data = resp.docs[0].data(); // ← primero guardás en variable
            console.log("Datos del producto:", data); // ← agregá esto

            setProducto({
                ...resp.docs[0].data(),
                idFirestore: resp.docs[0].id
            });
            
        })
        .catch((error) => {
            console.error("Error al cargar el producto:", error);
        });
}, [id]);
    if (!producto) {
        return <Spinner mensaje="Cargando detalle..." />;
    }

    if (!producto.id) {
        return <h2>Producto no encontrado.</h2>;
    }

    if (error) return <p style={{ textAlign: 'center', padding: '2rem', color: '#e53e3e' }}>{error}</p>;

    return (
        <div className={styles.contenedor}>
            <Link to="/productos" >
                <button className={styles.volver}>Volver a servicios</button>
            </Link>
            <h2 className={styles.titulo}>Detalle del Producto: {producto.nombre}</h2>
            <img  src={producto.urlImagen || producto.imagen} alt={producto.nombre}  className={styles.imagen}/>


          
            <h3 className={styles.precio}>${producto.precio}</h3>
            <p className={styles.descripcion}> {producto.descripcion}</p>
        </div>
    );
};

export default ProductoDetalle; 