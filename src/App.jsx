
import './App.css'
import { Layout } from './componentes/Layout/Layout'
import { TarjetaProducto } from './componentes/TarjetaProducto/TarjetaProducto'
import { ItemListContainer } from
  './componentes/Productos/ItemListContainer/ItemListContainer';
import { Contador } from './componentes/Contador/Contador';
import Productos from './componentes/Productos/Productos';
import FormularioProducto from './componentes/FormularioProducto/FormularioProducto';

import Directorio from './componentes/Directorio/Directorio';
import { Routes, Route } from 'react-router-dom';
import Inicio from './componentes/Inicio/Inicio';
import Cart from './componentes/Cart/Cart';
import ProductoDetalle from './componentes/Productos/ProductoDetalle/ProductoDetalle';
import ProductosHorla from './componentes/Productos/ProductosHorla/ProductosHorla';
import Gestion from './componentes/GestionProductos/GestionProductos';
import GestionCupones from './componentes/GestionCupones/GestionCupones';
import Login from './componentes/Login/Login';
import Registro from './componentes/Registro/Registro';
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute';

function App() {


  return (
    <Routes>{/*envuelve a las demás para mostrar Header y Footer siempre */}
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<ItemListContainer
          Mensaje={"Servicios"} />} />

        <Route path="/productos/:id" element={<ProductoDetalle />} />

        <Route
          path="/gestion"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <Gestion />
            </ProtectedRoute>
          }
        />
      
          <Route
          path="/gestionCupones"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <GestionCupones />
            </ProtectedRoute>
          }
        />
    

      <Route path="/carrito" element={<Cart />} />
      
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
    </Route>
    </Routes >);
}

export default App
