class Producto {

    constructor(
        public nombre: string,
        public precio: number,
        public cantidad: number
    ) {}

    calcularTotal(descuento: number): void {

        const subtotal = this.precio * this.cantidad;
        const montoDescuento = subtotal * (descuento / 100);
        const iva = (subtotal - montoDescuento) * 0.13;
        const total = subtotal - montoDescuento + iva;

        console.log(`****Cantidad de producto: ${this.cantidad}****`);
        console.log(`****Precio: $${this.precio}****`);
        console.log(`****Descuento: $${montoDescuento.toFixed(2)}****`);
        console.log(`****Iva: $${iva.toFixed(2)}****`);
        console.log(`****Total a pagar: $${total.toFixed(2)}****`);
    }
}

const producto1 = new Producto("Laptop", 800, 2);
producto1.calcularTotal(10);
