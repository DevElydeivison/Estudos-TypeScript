// Solução de referência: Média
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(ns:number[]):number|null { return ns.length?ns.reduce((a,b)=>a+b,0)/ns.length:null; }
console.log(resolver([8,9]));

export {};
