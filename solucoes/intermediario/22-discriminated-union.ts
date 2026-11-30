// Solução de referência: Discriminated union
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type F={tipo:"circulo";raio:number}|{tipo:"retangulo";largura:number;altura:number};
function resolver(f:F):number { return f.tipo==="circulo"?Math.PI*f.raio**2:f.largura*f.altura; }
console.log(resolver({tipo:"circulo",raio:2}));

export {};
