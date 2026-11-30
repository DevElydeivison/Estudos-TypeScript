// Solução de referência: Mapear registros
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type Pessoa={id:number;nome:string};
function resolver(ps:Pessoa[]):string[] { return ps.map(p=>p.nome); }
console.log(resolver([{id:1,nome:"Ana"}]));

export {};
