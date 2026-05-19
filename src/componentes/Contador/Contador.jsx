import { useState, useEffect } from 'react';
export function Contador() {
    const [contador, setContador] = useState(0);
    useEffect(() => {
        console.log("El componente se renderizó o el contador cambió.");
    }, [contador]);

    //const [nombreaVariable, nombreFuncionCambiaEstado] = useState(valor inicial de variable). nombre de la funcfion suele empezar con "set"
    const incrementar = () => {
        setContador(contador + 1); //¡Usamos la función para actualizar el estado! 
    };
    const decrementar = () => {
        setContador(contador - 1);
    };
    return (
        <div style={{
            margin: '20px', padding: '20px', border: '1px solid black'
        }}>
            <h3>Contador de Ejemplo</h3>
            <p>Valor actual: {contador}</p>
            <button onClick={incrementar}>Sumar +1</button>
            <button onClick={decrementar}>Restar -1</button>
        </div>
    );
} 