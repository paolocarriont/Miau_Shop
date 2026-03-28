class Categoria {
    constructor () {
        this.estados = [];
        this.categoria_elementos = [];
    };

    contenido() {
        const Categoria_Contenido = document.createElement("div");
        Categoria_Contenido.id = "Categoria_Contenido";
        Categoria_Contenido.className = "Categoria_Contenido";

        const Categoria_Titulo = document.createElement("div");
        Categoria_Titulo.id = "Categoria_Titulo";
        Categoria_Titulo.className = "Categoria_Titulo";
        Categoria_Titulo.textContent = "Categoria"

        const Categoria_Productos = document.createElement("div");
        Categoria_Productos.id = "Categoria_Productos";
        Categoria_Productos.className = "Categoria_Productos";

        this.categoria_elementos.forEach(categoria_elemento => {
            categoria_elemento.Configurar_Estados();
            categoria_elemento.estados[0].Modificar_Valor(this.estados[0][0]);
            categoria_elemento.estados[1].Modificar_Valor(this.estados[0][1]);
            Categoria_Productos.insertAdjacentElement("afterbegin", categoria_elemento.contenido());
        });

        Categoria_Contenido.append(Categoria_Titulo, Categoria_Productos);

        return Categoria_Contenido;
    };

    estilos () {
        const Categoria_Estilos = document.createElement("link");
        Categoria_Estilos.rel = "stylesheet";
        Categoria_Estilos.href = "./Componentes/Categoria/Categoria.css";

        const Categoria_Estilos_Lista = [Categoria_Estilos];

        this.categoria_elementos.forEach((categoria_elemento) => {
            Categoria_Estilos_Lista.push(categoria_elemento.estilos());
        });

        return Categoria_Estilos_Lista;
    }
};

export default Categoria;