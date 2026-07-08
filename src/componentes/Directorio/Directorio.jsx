import React, { useState, useEffect } from 'react';
import TarjetaContacto from './TarjetaContacto';
import styles from './Directorio.module.css';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import Spinner from '../Spinner/Spinner';
function Directorio({ Mensaje }) {
    const [contactos, setContactos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    /*useEffect(() => {
        fetch('/data/nosotros.json')
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar la información de los contactos del equipo');
                }
                return respuesta.json();
            })
            .then((datos) => {
                setContactos(datos);
                setCargando(false);
                console.log("Contactos del equipo obtenidos de la falsa api")
            })
            .catch((error) => {
                setError(error.message);
                setCargando(false);
            })

    }, []);*/

    useEffect(() => {
        const equipoDB = collection(db, "equipo") //aca va el nombre de la coleccion de firestore
        getDocs(equipoDB)
            .then((resp) => {
                setContactos(
                    resp.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
                );
                setCargando(false);
            })
            .catch((error) => {
                setError("No se pudo cargar el equipo. Intentá de nuevo más tarde.");
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return <Spinner mensaje="Cargando equipo..." />;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className={styles.contenedorflex}>

            {contactos.map(user => (
                <TarjetaContacto key={user.id} {...user} />
            ))}



        </div>
    );
}

export default Directorio; 