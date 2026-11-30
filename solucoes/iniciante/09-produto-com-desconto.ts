// Solução de referência: Produto com desconto
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(p:number,d:number):number { if(d<0||d>100) throw new Error("desconto"); return p*(1-d/100); }
console.log(resolver(100,15));

export {};
