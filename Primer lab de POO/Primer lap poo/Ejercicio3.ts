class Persona3 {

    constructor(
        public nombre: string,
        public fechaNacimiento: Date
    ) {}

    calcularEdad(): number {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();

        const mes = hoy.getMonth() - this.fechaNacimiento.getMonth();

        if (mes < 0 || (mes === 0 && hoy.getDate() < this.fechaNacimiento.getDate())) {
            edad--;
        }

        return edad;
    }

    clasificarEdad(): void {
        const edad = this.calcularEdad();
        let estado = "";

        if (edad >= 0 && edad <= 2) {
            estado = "Bebé";
        } else if (edad > 2 && edad <= 10) {
            estado = "Niño/Niña";
        } else if (edad > 10 && edad <= 14) {
            estado = "Preadolescente";
        } else if (edad > 14 && edad <= 17) {
            estado = "Adolescente";
        } else if (edad >= 18 && edad <= 30) {
            estado = "Joven";
        } else if (edad > 30 && edad <= 50) {
            estado = "Adulto";
        } else {
            estado = "Adulto Mayor";
        }

        console.log(`Edad: ${edad} años`);
        console.log(`Clasificación: ${estado}`);
    }
}


// Crear objeto (ejemplo)
const persona2 = new Persona3("Edwin", new Date(2004, 8, 20));

// Llamar método
persona2.clasificarEdad();
