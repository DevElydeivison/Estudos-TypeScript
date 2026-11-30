// Solução de referência: Interface repositório
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
interface Repo<T>{buscar(id:string):T|undefined};
class Memoria<T extends {id:string}> implements Repo<T>{constructor(private itens:T[]){} buscar(id:string){return this.itens.find(i=>i.id===id);} }
console.log(new Memoria([{id:"1",nome:"Ana"}]).buscar("1"));

export {};
