class Barra_Navegacion {
    constructor (estado) {
        this.estado = estado;
    };

    contenido () {
        // Barra de navegacion

        const Barra_Navegacion_Contenido = document.createElement("div");
        Barra_Navegacion_Contenido.id = "Barra_Navegacion_Contenido";
        Barra_Navegacion_Contenido.className = "Barra_Navegacion_Contenido";

        // Logo empresa

        const Logo_Empresa_Contenedor_Barra_Navegacion = document.createElement("div")
        Logo_Empresa_Contenedor_Barra_Navegacion.id = "Logo_Empresa_Contenedor_Barra_Navegacion";
        Logo_Empresa_Contenedor_Barra_Navegacion.classList.add("Logo_Empresa_Contenedor_Barra_Navegacion");
        Logo_Empresa_Contenedor_Barra_Navegacion.classList.add("Elemento_Barra_Navegacion");

        const Logo_Empresa_Barra_Navegacion = document.createElement("div");
        Logo_Empresa_Barra_Navegacion.id = "Logo_Empresa_Barra_Navegacion";
        Logo_Empresa_Barra_Navegacion.className = "Logo_Empresa_Barra_Navegacion";
        Logo_Empresa_Barra_Navegacion.textContent = "Miau Shop";

        Logo_Empresa_Contenedor_Barra_Navegacion.append(Logo_Empresa_Barra_Navegacion);

        // Iniciar sesion

        const Boton_Iniciar_Sesion_Contenedor = document.createElement("div");
        Boton_Iniciar_Sesion_Contenedor.id = "Boton_Iniciar_Sesion_Contenedor";
        Boton_Iniciar_Sesion_Contenedor.classList.add("Boton_Iniciar_Sesion_Contenedor");
        Boton_Iniciar_Sesion_Contenedor.classList.add("Elemento_Barra_Navegacion");

        const Boton_Iniciar_Sesion = document.createElement("div");
        Boton_Iniciar_Sesion.id = "Boton_Iniciar_Sesion";
        Boton_Iniciar_Sesion.classList.add("Boton_Iniciar_Sesion");
        Boton_Iniciar_Sesion.classList.add("Boton_Usuario_No_Iniciar_Sesion");
        Boton_Iniciar_Sesion.textContent = "Iniciar Sesion";

        Boton_Iniciar_Sesion_Contenedor.append(Boton_Iniciar_Sesion);

        // Crear cuenta

        const Boton_Crear_Cuenta_Contenedor = document.createElement("div");
        Boton_Crear_Cuenta_Contenedor.id = "Boton_Crear_Cuenta_Contenedor";
        Boton_Crear_Cuenta_Contenedor.classList.add("Boton_Crear_Cuenta_Contenedor");
        Boton_Crear_Cuenta_Contenedor.classList.add("Elemento_Barra_Navegacion");

        const Boton_Crear_Cuenta = document.createElement("div");
        Boton_Crear_Cuenta.id = "Boton_Crear_Cuenta";
        Boton_Crear_Cuenta.classList.add("Boton_Crear_Cuenta");
        Boton_Crear_Cuenta.classList.add("Boton_Usuario_No_Iniciar_Sesion");
        Boton_Crear_Cuenta.textContent = "Crear Cuenta";

        Boton_Crear_Cuenta_Contenedor.append(Boton_Crear_Cuenta);

        // Carrito compras

        const Boton_Carrito_Compras_Contenedor = document.createElement("div");
        Boton_Carrito_Compras_Contenedor.id = "Boton_Carrito_Compras_Contenedor";
        Boton_Carrito_Compras_Contenedor.classList.add("Boton_Carrito_Compras_Contenedor");
        Boton_Carrito_Compras_Contenedor.classList.add("Elemento_Barra_Navegacion");

        const Boton_Carrito_Compras = document.createElement("div");
        Boton_Carrito_Compras.id = "Boton_Carrito_Compras";
        Boton_Carrito_Compras.classList.add("Boton_Carrito_Compras");
        Boton_Carrito_Compras.classList.add("Boton_Usuario_Iniciar_Sesion");

        Boton_Carrito_Compras_Contenedor.append(Boton_Carrito_Compras);

        // Perfil de usuario

        const Boton_Perfil_Usuario_Contenedor = document.createElement("div");
        Boton_Perfil_Usuario_Contenedor.id = "Boton_Perfil_Usuario_Contenedor";
        Boton_Perfil_Usuario_Contenedor.classList.add("Boton_Perfil_Usuario_Contenedor");
        Boton_Perfil_Usuario_Contenedor.classList.add("Elemento_Barra_Navegacion");

        const Boton_Perfil_Usuario = document.createElement("div");
        Boton_Perfil_Usuario.id = "Boton_Perfil_Usuario";
        Boton_Perfil_Usuario.classList.add("Boton_Perfil_Usuario");
        Boton_Perfil_Usuario.classList.add("Boton_Usuario_Iniciar_Sesion")

        Boton_Perfil_Usuario_Contenedor.append(Boton_Perfil_Usuario);

        // Insertar elementos

        Barra_Navegacion_Contenido.append(Logo_Empresa_Contenedor_Barra_Navegacion, Boton_Iniciar_Sesion_Contenedor, Boton_Crear_Cuenta_Contenedor, Boton_Carrito_Compras_Contenedor, Boton_Perfil_Usuario_Contenedor);

        return Barra_Navegacion_Contenido;
    };
    
    estilos () {        
        const Barra_Navegacion_Estilos = document.createElement("link");
        Barra_Navegacion_Estilos.rel = "stylesheet";
        Barra_Navegacion_Estilos.href = "./Componentes/Barra_Navegacion/Barra_Navegacion.css";

        return Barra_Navegacion_Estilos;
    };
};

export default Barra_Navegacion;