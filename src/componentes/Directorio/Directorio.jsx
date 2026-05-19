import React, { useState, useEffect } from 'react';
import TarjetaContacto from './TarjetaContacto';
import styles from './Directorio.module.css';

function Directorio({ Mensaje }) {
    const [contactos, setContactos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    useEffect(() => {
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

    }, []);
    if (cargando) {
        return <p>Cargando equipo, por favor espere...</p>;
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