// Solução de referência: Cache genérico
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
class Cache<T>{private dados=new Map<string,T>();set(k:string,v:T){this.dados.set(k,v);}get(k:string):T|undefined{return this.dados.get(k);}}
const c=new Cache<number>();c.set("x",3);console.log(c.get("x"));

export {};
