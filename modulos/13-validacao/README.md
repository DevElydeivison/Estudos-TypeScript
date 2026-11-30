# 13. Dados externos e type guards

## Objetivos de aprendizagem
- Explicar os conceitos sem consultar código.
- Identificar situações adequadas e inadequadas de uso.
- Executar e modificar o exemplo; interpretar erros do compilador.
- Aplicar os conceitos em um problema de domínio.

## Teoria
JSON.parse e respostas HTTP são dados não confiáveis. Tipar um objeto com as não verifica seu conteúdo. Use predicados de tipo e validação de runtime para proteger fronteiras da aplicação.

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
type Pessoa = {nome:string};
function ehPessoa(x: unknown): x is Pessoa {
  return typeof x === "object" && x !== null && "nome" in x && typeof x.nome === "string";
}
const entrada: unknown = JSON.parse("{\"nome\":\"Rui\"}");
if(ehPessoa(entrada)) console.log(entrada.nome);
```

Arquivo executável: `exemplo.ts`.

## Análise crítica
Por que um type guard mal implementado é perigoso?

## Prática orientada
1. Execute `npx tsc --noEmit` na raiz e verifique os tipos.
2. Altere um valor para um tipo incompatível e observe o diagnóstico.
3. Desfaça a alteração e adapte o exemplo para um caso próprio.
4. Explique por escrito uma situação em que a verificação estática não basta.

## Critérios de domínio
Você consegue descrever o problema resolvido, justificar o tipo escolhido e propor um teste de caso-limite.
