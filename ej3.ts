// Ejercicio 3 — Herencia
// Empleado es la clase base: sabe describirse a sí misma, pero NO sabe
// calcular sueldos reales (eso depende del tipo de empleado). Por eso
// calcularSueldo() devuelve 0 acá: es un "placeholder" que las subclases
// van a sobreescribir.

class Empleado {
  protected nombre: string;
  protected antiguedad: number;

  constructor(nombre: string, antiguedad: number) {
    this.nombre = nombre;
    this.antiguedad = antiguedad;
  }

  calcularSueldo(): number {
    return 0;
  }

  // Este método NO se reescribe en las subclases. Funciona para cualquier
  // tipo de empleado porque llama a this.calcularSueldo(), y en tiempo de
  // ejecución JS/TS usa la versión sobreescrita de la subclase real
  // (esto es polimorfismo).
  describir(): string {
    return `${this.nombre} (${this.antiguedad} años) — sueldo: $${this.calcularSueldo()}`;
  }
}

class EmpleadoFijo extends Empleado {
  private sueldoBase: number;

  constructor(nombre: string, antiguedad: number, sueldoBase: number) {
    super(nombre, antiguedad);
    this.sueldoBase = sueldoBase;
  }

  calcularSueldo(): number {
    const bono = this.sueldoBase * 0.02 * this.antiguedad;
    return this.sueldoBase + bono;
  }
}

// --- Pruebas ---
const fijo = new EmpleadoFijo("Juan", 3, 500000);
console.log(fijo.describir());
// sueldoBase 500000 + (500000 * 0.02 * 3) = 500000 + 30000 = 530000

export {};
