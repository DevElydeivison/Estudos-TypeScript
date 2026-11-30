// Solução de referência: Resultado tipado
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type R={ok:true;valor:number}|{ok:false;erro:string};
function resolver(a:number,b:number):R {return b===0?{ok:false,erro:"zero"}:{ok:true,valor:a/b};}
console.log(resolver(6,2));

export {};
