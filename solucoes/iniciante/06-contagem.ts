// Solução de referência: Contagem
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(s:string):number { return s.trim()?s.trim().split(/\s+/).length:0; }
console.log(resolver("olá mundo"));

export {};
