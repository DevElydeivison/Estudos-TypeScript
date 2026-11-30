# 11. Módulos e organização

## Objetivos de aprendizagem
- Explicar os conceitos sem consultar código.
- Identificar situações adequadas e inadequadas de uso.
- Executar e modificar o exemplo; interpretar erros do compilador.
- Aplicar os conceitos em um problema de domínio.

## Teoria
ES Modules usam import e export explícitos. Organize por domínio, evitando dependências circulares. type-only imports esclarecem que uma dependência não será necessária em runtime. tsconfig module e moduleResolution devem corresponder ao ambiente.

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
export function somar(a: number,b: number): number { return a+b; }
console.log(somar(2,3));
```

Arquivo executável: `exemplo.ts`.

## Análise crítica
O que muda entre import type e import comum?

## Prática orientada
1. Execute `npx tsc --noEmit` na raiz e verifique os tipos.
2. Altere um valor para um tipo incompatível e observe o diagnóstico.
3. Desfaça a alteração e adapte o exemplo para um caso próprio.
4. Explique por escrito uma situação em que a verificação estática não basta.

## Critérios de domínio
Você consegue descrever o problema resolvido, justificar o tipo escolhido e propor um teste de caso-limite.
