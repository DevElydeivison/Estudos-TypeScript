// Solução de referência: Soma por categoria
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type P={categoria:string;preco:number};
function resolver(ps:P[]):Record<string,number> { return ps.reduce<Record<string,number>>((acc,p)=>{acc[p.categoria]=(acc[p.categoria]??0)+p.preco;return acc;},{}); }
console.log(resolver([{categoria:"A",preco:10}]));

export {};
