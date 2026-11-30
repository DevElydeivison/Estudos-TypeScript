function formatar(valor: string | number): string {
  return typeof valor === "number" ? valor.toFixed(2) : valor.trim();
}
console.log(formatar(12.5));

export {};
