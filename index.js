import Barra_Navegacion from "./Componentes/Barra_Navegacion/Barra_Navegacion.js";
import Pagina_Contenido_Instancia_Producto from "./Paginas/Producto/Producto.js";
import Pagina_Contenido_Instancia_Productos from "./Paginas/Productos/Productos.js";
import Pagina_Contenido_Instancia_Carrito_Compras from "./Paginas/Carrito_Compras/Carrito_Compras.js";
import Pie_Pagina from "./Componentes/Pie_Pagina/Pie_Pagina.js";


const Barra_Navegacion_Instancia = new Barra_Navegacion("estado");
const Pie_Pagina_Instancia = new Pie_Pagina("estado");

const Pagina_Principal_Cuerpo = document.getElementsByTagName("body")[0];

const Barra_Navegacion_Contenido = Barra_Navegacion_Instancia.contenido();
const Pagina_Contenido_Contenido_Productos = Pagina_Contenido_Instancia_Productos.contenido();
const Pagina_Contenido_Contenido_Producto = Pagina_Contenido_Instancia_Producto.contenido();
const Pagina_Contenido_Contenido_Carrito_Compras = Pagina_Contenido_Instancia_Carrito_Compras.contenido();
const Pie_Pagina_Contenido = Pie_Pagina_Instancia.contenido();

const Pagina_Principal_Elementos = [Barra_Navegacion_Contenido, Pagina_Contenido_Contenido_Productos, Pie_Pagina_Contenido].reverse();

Pagina_Principal_Elementos.forEach((pagina_principal_elemento) => {
    Pagina_Principal_Cuerpo.insertAdjacentElement("afterbegin", pagina_principal_elemento);
});


const Pagina_Principal_Cabecera = document.getElementsByTagName("head")[0];

const Barra_Navegacion_Estilos = Barra_Navegacion_Instancia.estilos();
const Pagina_Contenido_Estilos_Productos = Pagina_Contenido_Instancia_Productos.estilos();
const Pagina_Contenido_Estilos_Producto = Pagina_Contenido_Instancia_Producto.estilos();
const Pagina_Contenido_Estilos_Carrito_Compras = Pagina_Contenido_Instancia_Carrito_Compras.estilos()
const Pie_Pagina_Estilos = Pie_Pagina_Instancia.estilos();

const Pagina_Principal_Estilos = [Barra_Navegacion_Estilos, Pagina_Contenido_Estilos_Productos, Pie_Pagina_Estilos].flat(Infinity);

Pagina_Principal_Estilos.forEach((pagina_principal_estilo) => {
    Pagina_Principal_Cabecera.insertAdjacentElement("beforeend", pagina_principal_estilo);
});