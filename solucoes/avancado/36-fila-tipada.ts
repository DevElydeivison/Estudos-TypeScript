// Solução de referência: Fila tipada
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
class Fila<T>{private dados:T[]=[];entrar(v:T){this.dados.push(v);}sair():T|undefined{return this.dados.shift();}}
const f=new Fila<number>();f.entrar(7);console.log(f.sair());

export {};
