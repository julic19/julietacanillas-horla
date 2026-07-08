import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

// Importamos el archivo CSS Module
import styles from './Registro.module.css';

const Registro = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const auth = getAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null); 

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (error) {
            if (error.code === 'auth/email-already-in-use') {
                console.error("Código de error:", error.code);
                console.error("Mensaje:", error.message);
                
                const quiereLoguearse = window.confirm(
                    'Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?'
                );

                if (quiereLoguearse) {
                    navigate('/login');
                } else {
                    navigate('/');
                }
            } else {
                setError('Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.');
                console.error("Error en el registro:", error.message);
            }
        }
    };

    return (
        <div className={styles.contenedorRegistro}>
            <div className={styles.tarjeta}>
                
                {/* 🚀 Clase global de título unificado */}
                <h2 className="titulo-pagina">Crear una nueva cuenta</h2>
                
                <form onSubmit={handleSubmit} className={styles.form}>
                    
                    <div className={styles.grupoForm}>
                        <label>Correo Electrónico</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="ejemplo@correo.com"
                        />
                    </div>
                    
                    <div className={styles.grupoForm}>
                        <label>Contraseña</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Mínimo 6 caracteres"
                        />
                    </div>
                    
                    {/* Contenedor de error estilizado */}
                    {error && <p className={styles.mensajeError}>{error}</p>}
                    
                    <button type="submit" className={styles.botonRegistrarse}>
                        Registrarse
                    </button>
                    
                </form>
            </div>
        </div>
    );
};

export default Registro;