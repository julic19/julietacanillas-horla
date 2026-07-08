import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { collection, getDocs, deleteDoc, doc, addDoc, updateDoc } from "firebase/firestore";
import FormularioProducto from '../FormularioProducto/FormularioProducto';
import Toast from '../Toast/Toast';
import styles from './GestionProductos.module.css';

const Gestion = () => {
    const [productos, setProductos] = useState([]);
    const estadoInicialForm = {
        nombre: '',
        precio: '',
        stock: '',
        categoria: '',
        id: '',
        descripcion: '',
        destacado: false
    };

    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [imagenFile, setImagenFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errores, setErrores] = useState({});
    const [toast, setToast] = useState(null);
    const [modalEliminar, setModalEliminar] = useState(null);

    const manejarCambioImagen = (evento) => {
        setImagenFile(evento.target.files[0]);
    };

    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosForm({ ...datosForm, [name]: value });
    };

    const cargarProductos = async () => {
        const productosRef = collection(db, "productos");
        const resp = await getDocs(productosRef);
        setProductos(resp.docs.map((doc) => ({ ...doc.data(), idFirestore: doc.id })));
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    const handleDelete = async () => {
        const docRef = doc(db, "productos", modalEliminar);
        await deleteDoc(docRef);
        await cargarProductos();
        setModalEliminar(null);
        setToast({ mensaje: "Producto eliminado.", tipo: 'exito' });
    };

    const [productoAEditar, setProductoAEditar] = useState(null);
    const manejarEditar = (producto) => {
        setProductoAEditar(producto);
        setDatosForm(producto);
    };

    const modoEdicion = productoAEditar !== null;

    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        const nuevosErrores = {};
        if (!datosForm.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio.";
        if (!datosForm.precio || Number(datosForm.precio) <= 0) nuevosErrores.precio = "El precio debe ser mayor a 0.";
        if (!datosForm.stock || Number(datosForm.stock) < 0) nuevosErrores.stock = "El stock no puede ser negativo.";
        if (!datosForm.categoria.trim()) nuevosErrores.categoria = "La categoría es obligatoria.";
        if (!imagenFile && !productoAEditar) nuevosErrores.imagen = "Seleccioná una imagen.";

        if (Object.keys(nuevosErrores).length > 0) {
            setErrores(nuevosErrores);
            return;
        }

        setErrores({});
        setLoading(true);

        try {
            let urlImagen = datosForm.imagen || '';

            if (imagenFile) {
                const apiKey = '9031d83e30b444ad524ab20f54de5f26';
                const formData = new FormData();
                formData.append('image', imagenFile);

                const respuestaImgbb = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                    method: 'POST',
                    body: formData,
                });

                const datosImgbb = await respuestaImgbb.json();

                if (datosImgbb.success) {
                    urlImagen = datosImgbb.data.url;
                } else {
                    throw new Error('La subida de la imagen a Imgbb falló.');
                }
            }

            const productoCompleto = { ...datosForm, imagen: urlImagen };

            if (productoAEditar) {
                const docRef = doc(db, "productos", productoAEditar.idFirestore);
                await updateDoc(docRef, productoCompleto);
            } else {
                const productosCollection = collection(db, "productos");
                await addDoc(productosCollection, productoCompleto);
            }

            await cargarProductos();
            setDatosForm(estadoInicialForm);
            setImagenFile(null);
            setProductoAEditar(null);
            setToast({ mensaje: "¡Producto guardado con éxito!", tipo: 'exito' });

        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            setToast({ mensaje: "Hubo un error al procesar el producto.", tipo: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.seccionGestion}>
            <h2 className="titulo-pagina">Gestión de servicios</h2>
            <hr />

            <div className={styles.panelContenedor}>

                <div className={styles.columnaFormulario}>
                    <FormularioProducto
                        datosForm={datosForm}
                        manejarCambio={manejarCambio}
                        manejarCambioImagen={manejarCambioImagen}
                        manejarEnvio={manejarEnvio}
                        modoEdicion={modoEdicion}
                        errores={errores}
                    />
                </div>

                <div className={styles.columnaLista}>
                    <h3>Lista de servicios</h3>
                    <ul className={styles.listaProductos}>
                        {productos.map((prod) => (
                            <li key={prod.idFirestore || prod.id} className={styles.filaServicio}>

                                <div className={styles.bloqueInfo}>
                                    {prod.imagen && (
                                        <img
                                            src={prod.imagen}
                                            alt={prod.nombre}
                                            className={styles.fotoMiniatura}
                                        />
                                    )}
                                    <div className={styles.detalles}>
                                        <h6 className={styles.nombreServicio}>{prod.nombre}</h6>
                                        <p className={styles.precioServicio}>${prod.precio}</p>
                                    </div>
                                </div>

                                <div className={styles.acciones}>
                                    <button
                                        onClick={() => manejarEditar(prod)}
                                        className={styles.botonEditar}
                                    >
                                        Editar
                                    </button>
                                    {/* ✅ paso 3 — abre el modal con el id */}
                                    <button
                                        onClick={() => setModalEliminar(prod.idFirestore)}
                                        className={styles.botonEliminar}
                                    >
                                        Eliminar
                                    </button>
                                </div>

                            </li>
                        ))}
                    </ul>
                </div>

            </div>

            {/* ✅ paso 4 — modal de confirmación */}
            {modalEliminar && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <p>¿Estás seguro de que querés eliminar este producto?</p>
                        <div className={styles.modalAcciones}>
                            <button onClick={() => setModalEliminar(null)} className={styles.botonCancelar}>
                                Cancelar
                            </button>
                            <button onClick={handleDelete} className={styles.botonEliminar}>
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {toast && (
                <Toast
                    mensaje={toast.mensaje}
                    tipo={toast.tipo}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
};

export default Gestion;