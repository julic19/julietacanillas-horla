// En src/componentens/FormularioProducto/FormularioProducto 
import React from 'react';
import styles from './FormularioProducto.module.css'
// Por ahora, es un componente súper simple. Solo muestra el HTML. ES EL PRESENTACIONAL. solo muestra formulario, los datos los obtiene del contenedor. el presentacional detecta los eventos y usa las funciones que recibe del padre
function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen, loading, modoEdicion, errores }) {

    console.log(datosForm)

    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '24rem',
        margin: '3rem auto',
        padding: '1.5rem',
        border: '1px solid #ddd',
        borderRadius: '8px',
        gap: '16px'
    };
    return (
        <form className={styles.form} onSubmit={manejarEnvio}>

            <h3 className={styles.titulo}>
                {modoEdicion
                    ? "Editar Producto"
                    : "Agregar Nuevo Producto"}
            </h3>
            <div className={styles.campo}>
                <label>Nombre del Servicio:</label>
                <input
                    type="text"
                    placeholder="Ej: Videoclip"
                    name="nombre" // Atributo clave para identificar el input 
                    value={datosForm.nombre}
                    onChange={manejarCambio}

                />
                {errores.nombre && <p className={styles.error}>{errores.nombre}</p>}
            </div>
            <div className={styles.campo}>
                <label>Precio:</label>
                <input type="number" placeholder="Ej: $200000" name="precio" // Atributo clave 
                    value={datosForm.precio}
                    onChange={manejarCambio} />
                    {errores.precio && <p className={styles.error}>{errores.precio}</p>}
            </div>
            <div className={styles.campo}>
                <label>Stock:</label>
                <input type="number" placeholder="Ej: 3"
                    name="stock" // Atributo clave 
                    value={datosForm.stock}
                    onChange={manejarCambio} />
                    {errores.stock && <p className={styles.error}>{errores.stock}</p>}
            </div>

            <div className={styles.campo}>
                <label>Categoría:</label>
                <input
                    type="text"
                    placeholder="Ej: Producciones Audiovisuales"
                    name="categoria"
                    value={datosForm.categoria}
                    onChange={manejarCambio}
                />
                {errores.categoria && <p className={styles.error}>{errores.categoria}</p>}
            </div>

            <div className={styles.campo}>
                <label>Descripción:</label>
                <input
                    type="text"
                    placeholder="Ej: Descripción del servicio"
                    name="descripcion"
                    value={datosForm.descripcion}
                    onChange={manejarCambio}
                />
                 
            </div>

            <div className={styles.campo}>
                <label>Destacado:</label>
                <select name="destacado" value={datosForm.destacado} onChange={manejarCambio}>
                    <option value={false}>No</option>
                    <option value={true}>Sí</option>
                </select>
            </div>



            <div className={styles.campo}>
                <label>Imagen:</label>
                <input type="file" onChange={manejarCambioImagen} />
                    {errores.imagen && <p className={styles.error}>{errores.imagen}</p>}
            </div>

            <button className={styles.agregar}
                type="submit"
                disabled={loading}
            >
                {loading ? "Procesando..."
                    : modoEdicion
                        ? "Actualizar Producto"
                        : "Guardar Producto"}
            </button>
        </form>
    );
}
export default FormularioProducto