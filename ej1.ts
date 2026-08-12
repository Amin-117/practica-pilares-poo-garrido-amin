class Producto {
  nombre: string;
  precio: number;
  categoria: string;
  stock: number;

  constructor(
    nombre: string,
    precio: number,
    categoria: string,
    stock: number,
  ) {
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
    this.stock = stock;
  }

  describir(): string {
    return `${this.nombre} (${this.categoria}): $${this.precio} — ${this.stock} unidades`;
  }

  hayStock(cantidad: number): boolean {
    return cantidad <= this.stock;
  }

  venderUnidades(cantidad: number): void {
    if (!this.hayStock(cantidad)) {
      throw new Error(
        `No hay stock suficiente de "${this.nombre}". Pedido: ${cantidad}, disponible: ${this.stock}`,
      );
    }
    this.stock -= cantidad;
  }

  aplicarDescuento(porcentaje: number): number {
    return this.precio - (this.precio * porcentaje) / 100;
  }
}

// --- Pruebas ---
const teclado = new Producto("Teclado", 10000, "electrónica", 5);
console.log(teclado.describir());

console.log("¿Hay stock para 3?", teclado.hayStock(3));
console.log("¿Hay stock para 10?", teclado.hayStock(10));

teclado.venderUnidades(2);
console.log("Después de vender 2:", teclado.describir());

console.log("Precio con 15% de descuento:", teclado.aplicarDescuento(15));
console.log("Precio original sin cambios:", teclado.precio);

try {
  teclado.venderUnidades(100);
} catch (e) {
  console.log("Error esperado:", (e as Error).message);
}

export {};
s;
