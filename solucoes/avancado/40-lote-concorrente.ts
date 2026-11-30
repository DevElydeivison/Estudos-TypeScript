// Solução de referência: Lote concorrente
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
async function resolver<T>(tasks:Array<()=>Promise<T>>,size:number):Promise<T[]>{if(size<1||!Number.isInteger(size))throw new Error("size");const out:T[]=[];for(let i=0;i<tasks.length;i+=size){const lote=tasks.slice(i,i+size);out.push(...await Promise.all(lote.map(t=>t())));}return out;}
resolver([async()=>1,async()=>2],2).then(console.log);

export {};
