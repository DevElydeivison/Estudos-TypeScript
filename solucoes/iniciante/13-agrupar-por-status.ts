// Solução de referência: Agrupar por status
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type T={titulo:string;feito:boolean};
function resolver(ts:T[]) { return {concluidas:ts.filter(t=>t.feito),pendentes:ts.filter(t=>!t.feito)}; }
console.log(resolver([{titulo:"ler",feito:true}]));

export {};
