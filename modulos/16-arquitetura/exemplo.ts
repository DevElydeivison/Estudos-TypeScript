interface Repositorio<T> { buscar(id:string): Promise<T|undefined> }
type Cliente = { id:string; nome:string };
class Servico { constructor(private readonly repo: Repositorio<Cliente>) {}
  async nome(id:string): Promise<string> { return (await this.repo.buscar(id))?.nome ?? "não encontrado"; }
}
console.log(typeof Servico);

export {};
