# 08. Classes e orientação a objetos

## Objetivos de aprendizagem
- Explicar os conceitos sem consultar código.
- Identificar situações adequadas e inadequadas de uso.
- Executar e modificar o exemplo; interpretar erros do compilador.
- Aplicar os conceitos em um problema de domínio.

## Teoria
Classes oferecem encapsulamento, herança e polimorfismo. public, private e protected são verificações do TypeScript; #campo é privacidade real de JavaScript. Prefira composição quando herança acoplar comportamentos indevidamente.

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
class Conta {
  #saldo = 0;
  depositar(valor: number): void { if(valor <= 0) throw new Error("valor inválido"); this.#saldo += valor; }
  consultar(): number { return this.#saldo; }
}
const conta = new Conta(); conta.depositar(50); console.log(conta.consultar());
```

Arquivo executável: `exemplo.ts`.

## Análise crítica
Qual a diferença entre private e #campo?

## Prática orientada
1. Execute `npx tsc --noEmit` na raiz e verifique os tipos.
2. Altere um valor para um tipo incompatível e observe o diagnóstico.
3. Desfaça a alteração e adapte o exemplo para um caso próprio.
4. Explique por escrito uma situação em que a verificação estática não basta.

## Critérios de domínio
Você consegue descrever o problema resolvido, justificar o tipo escolhido e propor um teste de caso-limite.
