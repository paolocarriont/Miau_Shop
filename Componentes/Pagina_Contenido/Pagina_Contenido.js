class Pagina_Contenido {
    constructor (pagina_contenido_estilos) {
        this.estados = [];
        this.pagina_contenido_elementos = [];
        this.pagina_contenido_estilos = pagina_contenido_estilos;
    };

    contenido() {
        const Pagina_Contenido_Contenido = document.createElement("div");
        Pagina_Contenido_Contenido.id = "Pagina_Contenido_Contenido";
        Pagina_Contenido_Contenido.className = "Pagina_Contenido_Contenido";

        this.pagina_contenido_elementos.forEach((pagina_contenido_elemento) => {
            pagina_contenido_elemento.estados
            ? Pagina_Contenido_Contenido.insertAdjacentElement("afterbegin", pagina_contenido_elemento.contenido())
            : Pagina_Contenido_Contenido.insertAdjacentElement("beforeend", pagina_contenido_elemento);
        });

        return Pagina_Contenido_Contenido;
    };

    estilos () {
        const Pagina_Contenido_Estilos = document.createElement("link");
        Pagina_Contenido_Estilos.rel = "stylesheet";
        Pagina_Contenido_Estilos.href = "./Componentes/Pagina_Contenido/Pagina_Contenido.css";

        const Pagina_Contenido_Estilos_Lista = [Pagina_Contenido_Estilos, this.pagina_contenido_estilos];

        this.pagina_contenido_elementos.forEach((pagina_contenido_elemento) => {
            pagina_contenido_elemento.estados
            ? Pagina_Contenido_Estilos_Lista.push(pagina_contenido_elemento.estilos())
            : null;
        });

        return Pagina_Contenido_Estilos_Lista;
    };
};

export default Pagina_Contenido;