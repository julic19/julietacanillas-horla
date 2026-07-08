// src/componentes/Toast/Toast.jsx
import { useEffect } from 'react';
import styles from './Toast.module.css';

function Toast({ mensaje, tipo = 'exito', onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className={`${styles.toast} ${styles[tipo]}`}>
            <p>{mensaje}</p>
        </div>
    );
}

export default Toast;