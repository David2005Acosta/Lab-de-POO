class Persona {

    constructor(
        public nombre: string,
        public apellido: string,
        public telefono: string,
        public correo: string,
        private codIdentificacion: string
    ) {}

}
const persona1 = new Persona(
    "Edwin",
    "Acosta",
    "6930-4144",
    "edwinacosta@gmail.com",
    "u20240058"
);
console.log(persona1);
