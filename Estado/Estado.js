class Estado {
    constructor (clave, valor) {
        this.clave = clave;
        this.valor = valor;
    };

    Modificar_Valor (nuevo_valor) {
        this.valor = nuevo_valor;
        return this.valor;
    };
};

export default Estado;