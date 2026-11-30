// Solução de referência: Agrupamento genérico
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver<T,K extends keyof T>(xs:T[],key:K):Map<T[K],T[]>{const m=new Map<T[K],T[]>();for(const x of xs){const k=x[key];m.set(k,[...(m.get(k)??[]),x]);}return m;}
console.log([...resolver([{tipo:"A"},{tipo:"A"}],"tipo")]);

export {};
