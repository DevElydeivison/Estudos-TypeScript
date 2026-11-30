// Solução de referência: Classe contador
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
class Contador { #n=0; incrementar(){this.#n++;} valor(){return this.#n;} }
const c=new Contador();c.incrementar();console.log(c.valor());

export {};
