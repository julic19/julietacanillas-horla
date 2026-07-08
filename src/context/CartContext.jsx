import { useState, useContext, createContext } from 'react';

export const CartContext = createContext();

//custom hook, hook personalizado. tiene q tener use si o si
// consumidor
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart debe ser usado dentro de un CartProvider');
    }
    return context;
};

//proveedor del contexto global. estado del carrito y funciones que modifican el carrito
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);


    //funcion recibe producto y cantidad
    const addToCart = (product, quantity) => {
        //si el producto existe, busca coincidencia de id del arreglo con el del producto
        //cart=[{id=1,...},{id=2, ...}]
        const itemInCart = cart.find(item => item.id === product.id);
        if (itemInCart) {
            const updatedCart = cart.map(item =>
                //si el producto existe, aumento la cantidad
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity } //si no existe, pongo item
                    : item
            );
            setCart(updatedCart);
        } else {
            setCart(prevCart => [...prevCart, { ...product, quantity }]);
        }
    };



    const clearCart = () => {
        setCart([]);
    };

    //obtener cuantos productos hay en el carrito
    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.quantity, 0); //promedio. acc es el acumulador
    };

    //este es el precio total.
    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + item.precio * item.quantity,
            0);
    };

    // NUEVA FUNCIÓN: Obtener la cantidad de un item específico 
    const getCantidadActual = (productId) => {
        const item = cart.find(item => item.id === productId);
        return item ? item.quantity : 0;
    };

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.id !== productId));
    };

    return (
        <CartContext.Provider value={{
            cart, addToCart, clearCart, removeFromCart,
            getCartQuantity, getCartTotal, getCantidadActual
        }}>
            {children}
        </CartContext.Provider>
    );
}; 