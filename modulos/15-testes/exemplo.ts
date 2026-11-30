function desconto(preco:number,percentual:number):number {
  if(percentual<0 || percentual>100) throw new RangeError("percentual inválido");
  return preco*(1-percentual/100);
}
console.assert(desconto(100,20)===80);
console.log("teste executado");

export {};
