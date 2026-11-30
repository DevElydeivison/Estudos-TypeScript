// Solução de referência: Tupla de coordenadas
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type P=readonly[number,number];
function resolver(a:P,b:P):number { return Math.hypot(a[0]-b[0],a[1]-b[1]); }
console.log(resolver([0,0],[3,4]));

export {};
