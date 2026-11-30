// Solução de referência: Pipeline
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver<A,B,C>(f:(a:A)=>B,g:(b:B)=>C):(a:A)=>C{return a=>g(f(a));}
console.log(resolver((n:number)=>n+1,n=>String(n))(2));

export {};
