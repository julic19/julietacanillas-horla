// En /components/ItemList/ItemList.jsx 
import { Item } from "../Item/Item";
import styles from "./ItemList.module.css"
export function ItemList({ productos }) {
   
    return (
        <div className={styles.contenedor}>
             {productos.map(prod => {
                console.log(prod); // ← adentro del map
                return (
                    <Item
                        key={prod.idFirestore}
                        id={prod.id}
                        nombre={prod.nombre}
                        precio={prod.precio}
                        stock={prod.stock}
                        imagen={prod.urlImagen || prod.imagen}
                    />
                );
            })}
        </div>
    );
} 