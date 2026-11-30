// Solução de referência: Ordenar produtos
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type P={nome:string;preco:number};
function resolver(ps:P[]):P[] { return [...ps].sort((a,b)=>a.preco-b.preco); }
console.log(resolver([{nome:"A",preco:4},{nome:"B",preco:2}]));

export {};
