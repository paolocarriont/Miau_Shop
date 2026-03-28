import Estado from "../../Estado/Estado.js";
import Pagina_Contenido from "../../Componentes/Pagina_Contenido/Pagina_Contenido.js";
import Productos from "../../Componentes/Productos/Productos.js";
import Categoria from "../../Componentes/Categoria/Categoria.js";
import Producto from "../../Componentes/Producto/Producto.js";

const Obtener_Productos = async () => {
    try {
        const productos_respuesta = await fetch("https://69c6ab48f272266f3eacf504.mockapi.io/productos");
        if (!productos_respuesta.ok) {
            throw new Error(`Error HTTP: ${productos_respuesta.status} - ${productos_respuesta.statusText}`);
        }
        const productos_informacion = await productos_respuesta.json();
        console.log(productos_informacion);
        return productos_informacion;
    } catch (error) {
        console.error("Error en la petición:", error.message);
        return null;
    };
};

Obtener_Productos();

const Producto_Instancia_1 = new Producto();
const Producto_Instancia_2 = new Producto();
const Producto_Instancia_3 = new Producto();
const Producto_Instancia_4 = new Producto();

const Producto_Instancia_5 = new Producto();
const Producto_Instancia_6 = new Producto();
const Producto_Instancia_7 = new Producto();
const Producto_Instancia_8 = new Producto();

const Producto_Instancia_9 = new Producto();
const Producto_Instancia_10 = new Producto();
const Producto_Instancia_11 = new Producto();
const Producto_Instancia_12 = new Producto();

const Producto_Instancia_13 = new Producto();
const Producto_Instancia_14 = new Producto();
const Producto_Instancia_15 = new Producto();
const Producto_Instancia_16 = new Producto();

const Categoria_Instancia_1 = new Categoria();
Categoria_Instancia_1.estados.push(["Productos", "No_Vendido"]);
Categoria_Instancia_1.categoria_elementos.push(Producto_Instancia_1, Producto_Instancia_2, Producto_Instancia_3, Producto_Instancia_4);

const Categoria_Instancia_2 = new Categoria();
Categoria_Instancia_2.estados.push(["Productos", "No_Vendido"]);
Categoria_Instancia_2.categoria_elementos.push(Producto_Instancia_5, Producto_Instancia_6, Producto_Instancia_7, Producto_Instancia_8);

const Categoria_Instancia_3 = new Categoria();
Categoria_Instancia_3.estados.push(["Productos", "No_Vendido"]);
Categoria_Instancia_3.categoria_elementos.push(Producto_Instancia_9, Producto_Instancia_10, Producto_Instancia_11, Producto_Instancia_12);

const Categoria_Instancia_4 = new Categoria();
Categoria_Instancia_4.estados.push(["Productos", "No_Vendido"]);
Categoria_Instancia_4.categoria_elementos.push(Producto_Instancia_13, Producto_Instancia_14, Producto_Instancia_15, Producto_Instancia_16);

const Productos_Instancia = new Productos();
Productos_Instancia.productos_elementos.push(Categoria_Instancia_1, Categoria_Instancia_2, Categoria_Instancia_3, Categoria_Instancia_4);


const Pagina_Contenido_Estilos = document.createElement("link");
Pagina_Contenido_Estilos.rel = "stylesheet";
Pagina_Contenido_Estilos.href = "./Paginas/Productos/Productos.css";

const Pagina_Contenido_Instancia_Productos = new Pagina_Contenido(Pagina_Contenido_Estilos);
Pagina_Contenido_Instancia_Productos.pagina_contenido_elementos.push(Productos_Instancia);

export default Pagina_Contenido_Instancia_Productos;