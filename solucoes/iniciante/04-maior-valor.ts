// Solução de referência: Maior valor
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(ns:number[]):number { if(!ns.length) throw new Error("vazio"); return Math.max(...ns); }
console.log(resolver([3,9,4]));

export {};
