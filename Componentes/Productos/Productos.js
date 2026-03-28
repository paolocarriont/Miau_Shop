class Productos {
    constructor () {
        this.estados = [];
        this.productos_elementos = [];
    };

    contenido() {
        const Productos_Contenido = document.createElement("div");
        Productos_Contenido.id = "Productos_Contenido";
        Productos_Contenido.className = "Productos_Contenido";

        this.productos_elementos.forEach((productos_elemento) => {
            Productos_Contenido.insertAdjacentElement("afterbegin", productos_elemento.contenido());
        });

        return Productos_Contenido;
    };

    estilos () {
        const Productos_Estilos = document.createElement("link");
        Productos_Estilos.rel = "stylesheet";
        Productos_Estilos.href = "./Componentes/Productos/Productos.css";

        const Productos_Estilos_Lista = [Productos_Estilos];

        this.productos_elementos.forEach((productos_elemento) => {
            Productos_Estilos_Lista.push(productos_elemento.estilos());
        });

        return Productos_Estilos_Lista;
    }
};

export default Productos;