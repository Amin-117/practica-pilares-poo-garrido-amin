// Ejercicio 4 — Polimorfismo
// Repetimos la jerarquía del ejercicio 3 (Empleado, EmpleadoFijo) porque
// cada ejercicio corre como script independiente, y sumamos las dos
// subclases nuevas pedidas acá.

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
    return this.sueldoBase + this.sueldoBase * 0.02 * this.antiguedad;
  }
}

class EmpleadoPorHoras extends Empleado {
  private horasTrabajadas: number;
  private valorHora: number;

  constructor(nombre: string, antiguedad: number, horasTrabajadas: number, valorHora: number) {
    super(nombre, antiguedad);
    this.horasTrabajadas = horasTrabajadas;
    this.valorHora = valorHora;
  }

  calcularSueldo(): number {
    return this.horasTrabajadas * this.valorHora;
  }
}

class EmpleadoPorComision extends Empleado {
  private ventasDelMes: number;
  private porcentajeComision: number;

  constructor(nombre: string, antiguedad: number, ventasDelMes: number, porcentajeComision: number) {
    super(nombre, antiguedad);
    this.ventasDelMes = ventasDelMes;
    this.porcentajeComision = porcentajeComision;
  }

  calcularSueldo(): number {
    return this.ventasDelMes * (this.porcentajeComision / 100);
  }
}

// Función suelta (no método de clase) que suma el sueldo de todos.
// No necesita saber de qué tipo es cada empleado: solo llama a
// calcularSueldo(), y el polimorfismo se encarga del resto.
function calcularNomina(empleados: Empleado[]): number {
  let total = 0;
  for (const empleado of empleados) {
    total += empleado.calcularSueldo();
  }
  return total;
}

// --- Pruebas ---
const empleados: Empleado[] = [
  new EmpleadoFijo("Juan", 3, 500000),
  new EmpleadoPorHoras("Marta", 1, 160, 3000),
  new EmpleadoPorComision("Luis", 5, 2000000, 8),
];

for (const empleado of empleados) {
  console.log(empleado.describir());
}

console.log("Nómina total:", calcularNomina(empleados));

export {};
