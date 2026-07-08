/*
// En src/contenedores/FormularioContainer/FormularioContainer.jsx 
import React, { useState } from 'react';
import FormularioProducto from '../FormularioProducto/FormularioProducto';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
export function FormularioContainer() {

    const [datosForm, setDatosForm] = useState({
        nombre: '',
        precio: '',
        stock: '',
        categoria: '',
        id: '',
        descripcion: '',
        destacado: false


    });
    const [imagenFile, setImagenFile] = useState(null);

    const [loading, setLoading] = useState(false);


    const manejarCambioImagen = (evento) => {
        setImagenFile(evento.target.files[0]);
    };


    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosForm({
            ...datosForm,
            [name]: value
        });
    };


    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        // Validamos que el usuario haya seleccionado una imagen 
        if (!imagenFile) {
            alert("Por favor, selecciona una imagen para el producto.");
            return;
        }

        setLoading(true);

        // --- Lógica para subir la imagen a Imgbb --- 
        const apiKey = '9031d83e30b444ad524ab20f54de5f26'; // ¡Reemplazá esto con tu clave! 
        const formData = new FormData();
        formData.append('image', imagenFile);

        try {
            console.log("Subiendo imagen a Imgbb...");
            const respuestaImgbb = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                method: 'POST',
                body: formData,
            });

            const datosImgbb = await respuestaImgbb.json();

            if (datosImgbb.success) {
                console.log("Imagen subida con éxito. URL:", datosImgbb.data.url);

                // Unimos la URL de la imagen con el resto de los datos del formulario 
                const productoCompleto = {
                    ...datosForm,
                    // Agregamos la URL obtenida 
                    urlImagen: datosImgbb.data.url
                };
                // Por el momento hacemos un console.log 
                console.log('Enviando producto a Firebase:',
                    productoCompleto);

                // Obtenemos la instancia de la base de datos 
                const db = getFirestore();
                // Apuntamos a la colección "productos" (si no existe, se crea) 
                const productosCollection = collection(db, "productos");
                // Agregamos el nuevo documento a la colección 

                await addDoc(productosCollection, productoCompleto);

                alert("¡Producto guardado con éxito!");
                setDatosForm({
                    nombre: '',
                    precio: '',
                    stock: '',
                    categoria: '',
                    id: '',
                    descripcion: '',
                    destacado: false
                });
                setImagenFile(null);




            } else {
                throw new Error('La subida de la imagen a Imgbb falló.');
            }

        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            alert("Hubo un error al subir la imagen. Por favor, intentá de nuevo.");
        }
        finally {
            setLoading(false);
        }
    };
    return (
        <FormularioProducto
            datosForm={datosForm}
            manejarCambio={manejarCambio}
            manejarEnvio={manejarEnvio}
            manejarCambioImagen={manejarCambioImagen}
            loading={loading}
        />
    );
}
export default FormularioContainer */