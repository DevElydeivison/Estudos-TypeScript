// Solução de referência: Remover duplicados
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver<T>(xs:T[]):T[] { return [...new Set(xs)]; }
console.log(resolver([1,2,1]));

export {};
