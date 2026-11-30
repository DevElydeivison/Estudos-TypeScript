// Solução de referência: Memoização
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver<A,R>(fn:(x:A)=>R):(x:A)=>R{const m=new Map<A,R>();return x=>{if(m.has(x))return m.get(x)!;const v=fn(x);m.set(x,v);return v;};}
console.log(resolver((n:number)=>n*n)(5));

export {};
