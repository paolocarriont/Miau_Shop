class Pie_Pagina {
    constructor (estado) {
        this.estado = estado
    };

    contenido() {
        const Pie_Pagina_Contenido = document.createElement("div");
        Pie_Pagina_Contenido.id = "Pie_Pagina_Contenido";
        Pie_Pagina_Contenido.className = "Pie_Pagina_Contenido";
        Pie_Pagina_Contenido.textContent = "© 2026 Miau Shop | Todos los derechos reservados";

        return Pie_Pagina_Contenido;
    };

    estilos () {
        const Pie_Pagina_Estilos = document.createElement("link");
        Pie_Pagina_Estilos.rel = "stylesheet";
        Pie_Pagina_Estilos.href = "./Componentes/Pie_Pagina/Pie_Pagina.css";

        return Pie_Pagina_Estilos;
    };
};

export default Pie_Pagina;