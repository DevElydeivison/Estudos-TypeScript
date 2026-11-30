// Solução de referência: Paginação
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver<T>(xs:T[],p:number,t:number):T[] { if(!Number.isInteger(p)||!Number.isInteger(t)||p<1||t<1) throw new Error("paginação"); return xs.slice((p-1)*t,p*t); }
console.log(resolver([1,2,3,4],2,2));

export {};
