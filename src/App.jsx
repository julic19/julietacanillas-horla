
import './App.css'
import { Layout } from './componentes/Layout/Layout'
import { TarjetaProducto } from './componentes/TarjetaProducto/TarjetaProducto'
import { ItemListContainer } from
  './componentes/Productos/ItemListContainer/ItemListContainer';
import { Contador } from './componentes/Contador/Contador';
import Productos from './componentes/Productos/Productos';
import FormularioProducto from './componentes/FormularioProducto/FormularioProducto';
import FormularioContainer from './componentes/FormularioContainer/FormularioContainer';
import Directorio from './componentes/Directorio/Directorio';
import { Routes, Route } from 'react-router-dom';
import Inicio from './componentes/Inicio/Inicio';
import Cart from './componentes/Cart/Cart';
import ProductoDetalle from './componentes/Productos/ProductoDetalle/ProductoDetalle';

function App() {


  return (
    <Routes>{/*envuelve a las demás para mostrar Header y Footer siempre */}
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<ItemListContainer
          Mensaje={"Servicios"} />} />
          
         <Route path="/productos/:id" element={<ProductoDetalle />} />
        <Route path="/nuevo-producto" element={<FormularioContainer />} />
        <Route path="/carrito" element={<Cart />} />
      </Route>
    </Routes>);
}

export default App
