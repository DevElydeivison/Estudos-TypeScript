# 14. Erros e modelagem de resultados

## Objetivos de aprendizagem
- Explicar os conceitos sem consultar código.
- Identificar situações adequadas e inadequadas de uso.
- Executar e modificar o exemplo; interpretar erros do compilador.
- Aplicar os conceitos em um problema de domínio.

## Teoria
Exceções servem para falhas inesperadas; resultados discriminados são úteis para erros esperados do domínio. never ajuda a garantir que todos os estados de uma união foram tratados.

### Modelo mental
O TypeScript verifica relações entre valores e contratos durante o desenvolvimento. Ao compilar, anotações de tipo são removidas; a lógica JavaScript permanece. Uma anotação não substitui validação de entrada, testes ou regras de negócio. Sempre distinga o que o compilador garante daquilo que depende de execução.

### Vocabulário
- **Tipo:** descrição estática dos valores e operações permitidas.
- **Inferência:** descoberta automática do tipo pelo compilador.
- **Narrowing:** refinamento de um tipo amplo após uma verificação.
- **Runtime:** momento em que o JavaScript gerado é executado.

## Exemplo comentado
Leia o código e tente prever a saída antes de executar.

```typescript
type Resultado = {ok:true; valor:number}|{ok:false; erro:string};
function dividir(a:number,b:number):Resultado { return b===0?{ok:false,erro:"divisão por zero"}:{ok:true,valor:a/b}; }
const r=dividir(10,2); console.log(r.ok?r.valor:r.erro);
```

Arquivo executável: `exemplo.ts`.

## Análise crítica
Quando preferir Result a lançar uma exceção?

## Prática orientada
1. Execute `npx tsc --noEmit` na raiz e verifique os tipos.
2. Altere um valor para um tipo incompatível e observe o diagnóstico.
3. Desfaça a alteração e adapte o exemplo para um caso próprio.
4. Explique por escrito uma situação em que a verificação estática não basta.

## Critérios de domínio
Você consegue descrever o problema resolvido, justificar o tipo escolhido e propor um teste de caso-limite.
