// Solução de referência: União segura
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(x:number|string):string { return typeof x==="number"?x.toFixed(2):x.trim(); }
console.log(resolver(3));

export {};
