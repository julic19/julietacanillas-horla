import style from './Footer.module.css'
import Directorio from '../../Directorio/Directorio';
function Footer() {
    return(
        <footer className={style.footer}>
            <Directorio />
            <p>&copy; 2026 - Horla Producciones</p>
            
        </footer>
        
    )
}
export default Footer;