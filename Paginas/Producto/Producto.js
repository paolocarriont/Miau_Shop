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

const Producto_Instancia = new Producto();

const Categoria_Instancia = new Categoria();
Categoria_Instancia.estados.push(["Producto", "Vendido"]);
Categoria_Instancia.categoria_elementos.push(Producto_Instancia);

const Productos_Instancia = new Productos();
Productos_Instancia.productos_elementos.push(Categoria_Instancia);

const Pagina_Contenido_Estilos = document.createElement("link");
Pagina_Contenido_Estilos.rel = "stylesheet";
Pagina_Contenido_Estilos.href = "./Paginas/Producto/Producto.css";

const Pagina_Contenido_Instancia_Producto = new Pagina_Contenido(Pagina_Contenido_Estilos);
Pagina_Contenido_Instancia_Producto.pagina_contenido_elementos.push(Productos_Instancia);

export default Pagina_Contenido_Instancia_Producto;