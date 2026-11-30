// Solução de referência: Frequência
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(s:string):Record<string,number>{return s.toLowerCase().split(/\s+/).filter(Boolean).reduce<Record<string,number>>((a,w)=>{a[w]=(a[w]??0)+1;return a;},{});}
console.log(resolver("oi oi mundo"));

export {};
