// Solução de referência: Retry assíncrono
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
async function resolver<T>(fn:()=>Promise<T>,tentativas:number):Promise<T>{if(tentativas<1)throw new Error("tentativas");let erro:unknown;for(let i=0;i<tentativas;i++){try{return await fn();}catch(e){erro=e;}}throw erro;}
resolver(async()=>42,3).then(console.log);

export {};
