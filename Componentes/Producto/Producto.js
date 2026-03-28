import Estado from "../../Estado/Estado.js";

class Producto {
    constructor () {
        this.estados = [];
    };

    Configurar_Estados () {
        const Formato = new Estado("Formato", null);
        const Etapa_Venta = new Estado("Etapa_Venta", null);

        this.estados.push(Formato, Etapa_Venta);

        return this.estados;
    }

    contenido() {
        const Producto_Contenido = document.createElement("div");
        Producto_Contenido.id = "Producto_Contenido";

        const Producto_Imagen = document.createElement("div");
        Producto_Imagen.id = "Producto_Imagen";

        const Producto_Nombre = document.createElement("div");
        Producto_Nombre.id = "Producto_Nombre";
        Producto_Nombre.textContent = "Nombre";

        const Producto_Descripcion = document.createElement("div");
        Producto_Descripcion.id = "Producto_Descripcion";
        Producto_Descripcion.textContent = "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt ducimus est vitae dolorem rem eum eos minus maxime culpa nobis! Quod repellat tempore eum voluptate, ut reprehenderit velit similique? Laboriosam!";

        const Producto_Precio = document.createElement("div");
        Producto_Precio.id = "Producto_Precio";
        Producto_Precio.textContent = "Precio";

        const Boton_Ver_Mas_Contenedor = document.createElement("div");
        Boton_Ver_Mas_Contenedor.id = "Boton_Ver_Mas_Contenedor";

        const Boton_Ver_Mas = document.createElement("div");
        Boton_Ver_Mas.id = "Boton_Ver_Mas";
        Boton_Ver_Mas.textContent = "Ver mas";

        Boton_Ver_Mas_Contenedor.append(Boton_Ver_Mas);

        const Boton_Etapa_Venta_Contenedor = document.createElement("div");
        Boton_Etapa_Venta_Contenedor.id = "Boton_Etapa_Venta_Contenedor";

        const Boton_Etapa_Venta = document.createElement("div");
        Boton_Etapa_Venta.id = "Boton_Etapa_Venta";

        Boton_Etapa_Venta_Contenedor.append(Boton_Etapa_Venta);

        Producto_Contenido.append(Producto_Imagen, Producto_Nombre, Producto_Descripcion, Producto_Precio, Boton_Ver_Mas_Contenedor, Boton_Etapa_Venta_Contenedor);
        
        if (this.estados[0].valor == "Productos") {
            Producto_Contenido.className = "Producto_Contenido_Productos";

            Producto_Imagen.classList.add("Producto_Imagen_Productos");
            Producto_Imagen.classList.add("Producto_Elemento_Productos");

            Producto_Nombre.classList.add("Producto_Nombre_Productos");
            Producto_Nombre.classList.add("Producto_Elemento_Productos");

            Producto_Descripcion.classList.add("Producto_Descripcion_Productos");
            Producto_Descripcion.classList.add("Producto_Elemento_Productos");

            Producto_Precio.classList.add("Producto_Precio_Productos");
            Producto_Precio.classList.add("Producto_Elemento_Productos");

            Boton_Ver_Mas_Contenedor.classList.add("Boton_Ver_Mas_Contenedor_Productos");
            Boton_Ver_Mas_Contenedor.classList.add("Producto_Elemento_Productos");

            Boton_Ver_Mas.className = "Boton_Ver_Mas_Productos";

            Boton_Etapa_Venta_Contenedor.classList.add("Boton_Etapa_Venta_Contenedor_Productos");
            Boton_Etapa_Venta_Contenedor.classList.add("Producto_Elemento_Productos");

            Boton_Etapa_Venta.className = "Boton_Etapa_Venta_Productos";

        } else if (this.estados[0].valor == "Producto") {
            Producto_Contenido.className = "Producto_Contenido_Producto";

            Producto_Imagen.classList.add("Producto_Imagen_Producto");
            Producto_Imagen.classList.add("Producto_Elemento_Producto");

            Producto_Nombre.classList.add("Producto_Nombre_Producto");
            Producto_Nombre.classList.add("Producto_Elemento_Producto");

            Producto_Descripcion.classList.add("Producto_Descripcion_Producto");
            Producto_Descripcion.classList.add("Producto_Elemento_Producto");

            Producto_Precio.classList.add("Producto_Precio_Producto");
            Producto_Precio.classList.add("Producto_Elemento_Producto");

            Boton_Ver_Mas_Contenedor.classList.add("Boton_Ver_Mas_Contenedor_Producto");
            Boton_Ver_Mas_Contenedor.classList.add("Producto_Elemento_Producto");

            Boton_Ver_Mas.className = "Boton_Ver_Mas_Producto";

            Boton_Etapa_Venta_Contenedor.classList.add("Boton_Etapa_Venta_Contenedor_Producto");
            Boton_Etapa_Venta_Contenedor.classList.add("Producto_Elemento_Producto");

            Boton_Etapa_Venta.className = "Boton_Etapa_Venta_Producto";
        };

        if (this.estados[1].valor == "No_Vendido") {
            Boton_Etapa_Venta.textContent = "Añadir al carrito";

        } else if (this.estados[1].valor == "Añadido_Carrito_Compras") {
            Boton_Etapa_Venta.textContent = "Eliminar del carrito";
            
        } else if (this.estados[1].valor == "Vendido") {
            Boton_Etapa_Venta.textContent = "Reembolsar";
        };
        
        return Producto_Contenido;
    };

    estilos () {
        const Producto_Estilos = document.createElement("link");
        Producto_Estilos.rel = "stylesheet";
        Producto_Estilos.href = "./Componentes/Producto/Producto.css";

        return Producto_Estilos;
    }
};

export default Producto;