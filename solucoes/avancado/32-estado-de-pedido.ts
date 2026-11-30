// Solução de referência: Estado de pedido
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type P={estado:"pendente"}|{estado:"pago";comprovante:string}|{estado:"cancelado";motivo:string};
function resolver(p:P):string {switch(p.estado){case "pendente":return "aguardando";case "pago":return p.comprovante;case "cancelado":return p.motivo;}}
console.log(resolver({estado:"pago",comprovante:"OK"}));

export {};
