import { Link } from 'react-router-dom';
import styles from './Inicio.module.css'
import { ItemListContainer } from '../Productos/ItemListContainer/ItemListContainer';
function Inicio() {
    return (
        <div className={styles.inicio}>
            <div className={styles.contenedorgrid}>
                <div className={styles.contenedorimagen}>
                    <img src="images/fotoinicio.jpg" alt="rodaje de fotografia" />
                </div>
                <div className={styles.info}>
                    <h2 className={styles.titulo}>¿Querés empezar tu proyecto audiovisual y no sabés cómo?</h2>
                    <h3>¡Conocenos!</h3>
                    <button className={styles.botoncta}><Link to="/productos" >Servicios</Link></button>
                </div>
            </div>

            <ItemListContainer Mensaje="Servicios Destacados"  Destacados={true}/>

        </div>

    );
}
export default Inicio;