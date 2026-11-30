// Solução de referência: Usuário opcional
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type U={nome:string;email?:string};
function resolver(u:U):string { return `${u.nome} (${u.email??"sem email"})`; }
console.log(resolver({nome:"Lia"}));

export {};
