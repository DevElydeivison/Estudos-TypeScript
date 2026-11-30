// Solução de referência: Map assíncrono
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
async function resolver(xs:number[]):Promise<number[]> { return Promise.all(xs.map(async x=>x*2)); }
resolver([1,2,3]).then(console.log);

export {};
