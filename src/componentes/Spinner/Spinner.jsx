// src/componentes/Spinner/Spinner.jsx
import styles from './Spinner.module.css';

function Spinner({ mensaje = "Cargando..." }) {
    return (
        <div className={styles.contenedor}>
            <div className={styles.spinner}></div>
            <p className={styles.mensaje}>{mensaje}</p>
        </div>
    );
}

export default Spinner;