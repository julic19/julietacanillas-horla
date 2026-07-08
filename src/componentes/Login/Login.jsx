import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import styles from './Login.module.css';
import Toast from '../Toast/Toast'; // ajustá la ruta

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [toast, setToast] = useState(null);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        const auth = getAuth();
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                setToast({ mensaje: "¡Inicio de sesión exitoso!", tipo: 'exito' });
                setTimeout(() => navigate('/'), 2000);
            })
            .catch((error) => {
                console.error("Error en el login:", error.code);
                setToast({ mensaje: "Email o contraseña incorrectos.", tipo: 'error' });
            });
    };

    return (
        <div className={styles.contenedorLogin}>
            {toast && <Toast mensaje={toast.mensaje} tipo={toast.tipo} onClose={() => setToast(null)} />}
            <div className={styles.tarjeta}>
                <h2 className="titulo-pagina">Iniciar Sesión</h2>
                <form onSubmit={handleLogin} className={styles.form}>
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit" className={styles.botonIngresar}>
                        Ingresar
                    </button>
                </form>
                <p className={styles.textoRegistro}>
                    ¿No tenés una cuenta?{' '}
                    <Link to="/registro" className={styles.linkRegistro}>
                        Registrate aquí
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;