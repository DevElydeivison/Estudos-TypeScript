function obter<T, K extends keyof T>(obj: T, chave: K): T[K] {
  return obj[chave];
}
console.log(obter({nome:"Lia", idade:25}, "idade"));

export {};
