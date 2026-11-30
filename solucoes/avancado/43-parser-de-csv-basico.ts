// Solução de referência: Parser de CSV básico
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(csv:string):Record<string,string>[]{const [header,...rows]=csv.trim().split(/\r?\n/);if(!header)return [];const keys=header.split(",");return rows.map(r=>Object.fromEntries(r.split(",").map((v,i)=>[keys[i]??`extra${i}`,v])));}
console.log(resolver("nome,idade\nAna,20"));

export {};
