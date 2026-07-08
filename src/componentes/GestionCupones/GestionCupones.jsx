import { useState, useEffect } from "react";
import { db } from "../../firebase/config";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import styles from "./GestionCupones.module.css";
import Toast from '../Toast/Toast';

function GestionCupones() {
    const [cupones, setCupones] = useState([]);
    const [codigo, setCodigo] = useState("");
    const [descuento, setDescuento] = useState("");
    const [toast, setToast] = useState(null);
    const [modalEliminar, setModalEliminar] = useState(null);

    const obtenerCupones = async () => {
        try {
            const respuesta = await getDocs(collection(db, "cupones"));
            const lista = respuesta.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));
            setCupones(lista);
        } catch (error) {
            console.error("Error al obtener los cupones:", error);
            setToast({ mensaje: "Ocurrió un error al cargar los cupones.", tipo: 'error' });
        }
    };

    useEffect(() => {
        obtenerCupones();
    }, []);

    const crearCupon = async (e) => {
        e.preventDefault();

        if (!codigo || !descuento) {
            setToast({ mensaje: "Completá todos los campos.", tipo: 'error' });
            return;
        }

        const porcentaje = Number(descuento);
        if (porcentaje < 1 || porcentaje > 100) {
            setToast({ mensaje: "El descuento debe estar entre 1 y 100.", tipo: 'error' });
            return;
        }

        try {
            await addDoc(collection(db, "cupones"), {
                codigo: codigo.toUpperCase(),
                descuento: Number(descuento),
            });

            setCodigo("");
            setDescuento("");
            await obtenerCupones();
            setToast({ mensaje: "¡Cupón creado con éxito!", tipo: 'exito' });
        } catch (error) {
            console.error(error);
            setToast({ mensaje: "Error al crear el cupón.", tipo: 'error' });
        }
    };

    const eliminarCupon = async () => {
        try {
            await deleteDoc(doc(db, "cupones", modalEliminar));
            await obtenerCupones();
            setModalEliminar(null);
            setToast({ mensaje: "Cupón eliminado.", tipo: 'exito' });
        } catch (error) {
            console.error(error);
            setToast({ mensaje: "Error al eliminar el cupón.", tipo: 'error' });
        }
    };

    return (
        <div className={styles.seccionGestion}>
            <h2 className="titulo-pagina">Gestión de Cupones</h2>
            <hr />

            <div className={styles.panelContenedor}>

                <div className={styles.columnaFormulario}>
                    <form onSubmit={crearCupon} className={styles.form}>
                        <input
                            type="text"
                            placeholder="Código (Ej: PROMO20)"
                            required
                            value={codigo}
                            onChange={(e) => setCodigo(e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="Porcentaje Descuento"
                            min="1"
                            max="100"
                            required
                            value={descuento}
                            onChange={(e) => setDescuento(e.target.value)}
                        />
                        <button type="submit" className={styles.botonCrear}>
                            Crear Cupón
                        </button>
                    </form>
                </div>

                <div className={styles.columnaLista}>
                    <h3>Listado de Cupones</h3>
                    <div className={styles.listaCupones}>
                        {cupones.map((cupon) => (
                            <div key={cupon.id} className={styles.filaCupon}>
                                <div className={styles.infoCupon}>
                                    <p className={styles.codigoTexto}>{cupon.codigo}</p>
                                    <p className={styles.descuentoTexto}>
                                        Beneficio: <span>{cupon.descuento}% OFF</span>
                                    </p>
                                </div>
                                <button
                                    onClick={() => setModalEliminar(cupon.id)}
                                    className={styles.botonEliminar}
                                >
                                    Eliminar
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {modalEliminar && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <p>¿Estás seguro de que querés eliminar este cupón?</p>
                        <div className={styles.modalAcciones}>
                            <button onClick={() => setModalEliminar(null)} className={styles.botonCancelar}>
                                Cancelar
                            </button>
                            <button onClick={eliminarCupon} className={styles.botonEliminar}>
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
}

export default GestionCupones;