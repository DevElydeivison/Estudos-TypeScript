// Solução de referência: Máquina de estados
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type Estado="aberto"|"andamento"|"fechado";
const transicoes:Record<Estado,readonly Estado[]>={aberto:["andamento"],andamento:["fechado","aberto"],fechado:[]};
function resolver(de:Estado,para:Estado):boolean{return transicoes[de].includes(para);}
console.log(resolver("aberto","fechado"));

export {};
