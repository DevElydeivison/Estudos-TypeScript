// Solução de referência: Type guard
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(x:unknown):x is {id:number} { return typeof x==="object"&&x!==null&&"id" in x&&typeof x.id==="number"; }
console.log(resolver({id:2}));

export {};
