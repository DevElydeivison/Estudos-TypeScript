// Solução de referência: Validador composto
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type V=(x:unknown)=>string|null;
function resolver(x:unknown,vs:V[]):string[]{return vs.map(v=>v(x)).filter((e):e is string=>e!==null);}
console.log(resolver(3,[x=>typeof x==="number"?null:"não numérico"]));

export {};
