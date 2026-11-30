class Conta {
  #saldo = 0;
  depositar(valor: number): void { if(valor <= 0) throw new Error("valor inválido"); this.#saldo += valor; }
  consultar(): number { return this.#saldo; }
}
const conta = new Conta(); conta.depositar(50); console.log(conta.consultar());

export {};
