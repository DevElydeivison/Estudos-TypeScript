// Solução de referência: Atualização imutável
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver<T extends object>(original:T,patch:Partial<T>):T { return {...original,...patch}; }
console.log(resolver({a:1,b:2},{b:3}));

export {};
