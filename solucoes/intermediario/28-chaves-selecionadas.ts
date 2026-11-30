// Solução de referência: Chaves selecionadas
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver<T,K extends keyof T>(obj:T,key:K):Pick<T,K> { return {[key]:obj[key]} as Pick<T,K>; }
console.log(resolver({nome:"A",idade:2},"nome"));

export {};
