# 09. Mapped, conditional e template literal types

## Objetivos de aprendizagem
- Explicar os conceitos sem consultar código.
- Identificar situações adequadas e inadequadas de uso.
- Executar e modificar o exemplo; interpretar erros do compilador.
- Aplicar os conceitos em um problema de domínio.

## Teoria
Mapped types transformam propriedades; conditional types escolhem um resultado a partir de uma condição de tipo. infer extrai partes de tipos e template literal types criam padrões textuais. Complexidade excessiva pode prejudicar legibilidade.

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
type Opcional<T> = { [K in keyof T]?: T[K] };
type Resposta<T> = T extends string ? "texto" : "outro";
const configuracao: Opcional<{tema:string; idioma:string}> = {tema:"escuro"};
console.log(configuracao);
```

Arquivo executável: `exemplo.ts`.

## Análise crítica
Como impedir distribuição de um conditional type sobre uma união?

## Prática orientada
1. Execute `npx tsc --noEmit` na raiz e verifique os tipos.
2. Altere um valor para um tipo incompatível e observe o diagnóstico.
3. Desfaça a alteração e adapte o exemplo para um caso próprio.
4. Explique por escrito uma situação em que a verificação estática não basta.

## Critérios de domínio
Você consegue descrever o problema resolvido, justificar o tipo escolhido e propor um teste de caso-limite.
