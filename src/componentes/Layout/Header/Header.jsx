import styles from './Header.module.css'
import { Link } from 'react-router-dom';
function Header (){
    return(
        <header className={styles.header}>
            <div className={styles.headernombre}>
                <figure className={styles.contenedorfoto}>
                    <img src="/images/logo.png" alt="logo" />
                </figure>
                
                <h1>Horla Producciones</h1>
                
            </div>
            
            <nav>
                <ul style={styles.navList}>
                    <li><Link to="/" >Inicio</Link></li>
                    <li><Link to="/productos" >Servicios</Link></li>
                    <li><Link to="/nuevo-producto" >Nuevo Servicio</Link></li>
                    <li><Link to="/carrito" >Carrito</Link></li>
                    
                </ul>
            </nav>
        </header>
    )
}
export default Header;