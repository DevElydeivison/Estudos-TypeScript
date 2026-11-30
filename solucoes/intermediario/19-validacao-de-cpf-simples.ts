// Solução de referência: Validação de CPF simples
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
function resolver(s:string):boolean { return /^\d{11}$/.test(s); }
console.log(resolver("12345678901"));

export {};
