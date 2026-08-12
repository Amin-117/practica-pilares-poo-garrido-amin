class CuentaBancaria {
  readonly titular: string;
  private saldo: number;
  private historial: string[] = [];

  constructor(titular: string, saldoInicial: number = 0) {
    this.titular = titular;
    this.saldo = saldoInicial;
  }

  depositar(monto: number): void {
    if (monto <= 0) throw new Error("El monto a depositar debe ser mayor a 0");
    this.saldo += monto;
    this.historial.push(`depósito: +${monto}`);
  }

  retirar(monto: number): void {
    if (monto <= 0) throw new Error("El monto a retirar debe ser mayor a 0");
    if (monto > this.saldo)
      throw new Error(
        `Fondos insuficientes: saldo $${this.saldo}, se pidieron $${monto}`,
      );
    this.saldo -= monto;
    this.historial.push(`retiro: -${monto}`);
  }

  consultarSaldo(): number {
    return this.saldo;
  }

  obtenerHistorial(): string[] {
    return [...this.historial]; // copia, no el array real
  }
}
