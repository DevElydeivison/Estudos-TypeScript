// Solução de referência: Parser seguro
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(s:string):{ok:true;valor:unknown}|{ok:false;erro:string}{try{return {ok:true,valor:JSON.parse(s) as unknown};}catch{return {ok:false,erro:"JSON inválido"};}}
console.log(resolver("{}"));

export {};
