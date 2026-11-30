function aplicar(a: number, b: number, operacao: (x: number,y: number)=>number): number {
  return operacao(a,b);
}
console.log(aplicar(4,3,(a,b)=>a*b));

export {};
