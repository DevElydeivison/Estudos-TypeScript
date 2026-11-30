// Solução de referência: Árvore genérica
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type No<T>={valor:T;filhos:No<T>[]};
function resolver<T>(raiz:No<T>):T[]{return [raiz.valor,...raiz.filhos.flatMap(resolver)];}
console.log(resolver({valor:1,filhos:[{valor:2,filhos:[]}]}));

export {};
