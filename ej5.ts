// Ejercicio 5 — Getters y setters

class Persona {
  private readonly dni: string;
  nombre: string;

  private _edad: number;
  private _email: string;

  constructor(dni: string, nombre: string, edad: number, email: string) {
    this.dni = dni;
    this.nombre = nombre;
    // Usamos los setters también en el constructor para no duplicar
    // las validaciones: si alguien crea una Persona con edad inválida,
    // también tiene que fallar.
    this._edad = 0;
    this._email = "";
    this.edad = edad;
    this.email = email;
  }

  get edad(): number {
    return this._edad;
  }

  set edad(valor: number) {
    if (valor < 0 || valor > 120) {
      throw new Error(`Edad inválida: ${valor}. Debe estar entre 0 y 120`);
    }
    this._edad = valor;
  }

  get email(): string {
    return this._email;
  }

  set email(valor: string) {
    if (!valor.includes("@")) {
      throw new Error(`Email inválido: "${valor}"`);
    }
    this._email = valor;
  }

  // Getter de solo lectura: no hay `set esMayorDeEdad`, así que no se puede
  // asignar desde afuera. Se recalcula cada vez que se lee.
  get esMayorDeEdad(): boolean {
    return this._edad >= 18;
  }

  // También de solo lectura, y deliberadamente NO incluye dni ni email
  // porque son datos sensibles que no queremos exponer juntos con el resto.
  get datosPublicos(): string {
    return `${this.nombre} — ${this.esMayorDeEdad ? "mayor de edad" : "menor de edad"}`;
  }
}

// --- Pruebas ---
const persona = new Persona("30111222", "Sofía", 25, "sofia@mail.com");

console.log("Edad:", persona.edad);
console.log("Email:", persona.email);
console.log("¿Es mayor de edad?", persona.esMayorDeEdad);
console.log("Datos públicos:", persona.datosPublicos);

persona.edad = 17;
console.log("Después de cambiar edad a 17 -> esMayorDeEdad:", persona.esMayorDeEdad);
console.log("Datos públicos:", persona.datosPublicos);

try {
  persona.edad = 200;
} catch (e) {
  console.log("Error esperado:", (e as Error).message);
}

try {
  persona.email = "sin-arroba.com";
} catch (e) {
  console.log("Error esperado:", (e as Error).message);
}

// persona.dni // <- esto daría error de compilación: 'dni' es privado y readonly

export {};
