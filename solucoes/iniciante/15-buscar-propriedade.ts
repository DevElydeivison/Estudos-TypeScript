// Solução de referência: Buscar propriedade
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver<T,K extends keyof T>(obj:T,key:K):T[K] { return obj[key]; }
console.log(resolver({a:1},"a"));

export {};
