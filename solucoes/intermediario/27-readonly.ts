// Solução de referência: Readonly
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(xs:readonly number[]):number { return xs.reduce((a,b)=>a+b,0); }
console.log(resolver([1,2,3]));

export {};
