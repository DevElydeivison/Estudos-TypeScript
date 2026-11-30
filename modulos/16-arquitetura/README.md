# 16. Arquitetura e boas práticas

## Objetivos de aprendizagem
- Explicar os conceitos sem consultar código.
- Identificar situações adequadas e inadequadas de uso.
- Executar e modificar o exemplo; interpretar erros do compilador.
- Aplicar os conceitos em um problema de domínio.

## Teoria
Use módulos pequenos, contratos claros e dependências explícitas. Separe domínio, infraestrutura e interface. strict, noUncheckedIndexedAccess e exactOptionalPropertyTypes ampliam garantias, mas podem exigir refinamentos adicionais.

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
interface Repositorio<T> { buscar(id:string): Promise<T|undefined> }
type Cliente = { id:string; nome:string };
class Servico { constructor(private readonly repo: Repositorio<Cliente>) {}
  async nome(id:string): Promise<string> { return (await this.repo.buscar(id))?.nome ?? "não encontrado"; }
}
console.log(typeof Servico);
```

Arquivo executável: `exemplo.ts`.

## Análise crítica
Como injeção de dependências facilita testes?

## Prática orientada
1. Execute `npx tsc --noEmit` na raiz e verifique os tipos.
2. Altere um valor para um tipo incompatível e observe o diagnóstico.
3. Desfaça a alteração e adapte o exemplo para um caso próprio.
4. Explique por escrito uma situação em que a verificação estática não basta.

## Critérios de domínio
Você consegue descrever o problema resolvido, justificar o tipo escolhido e propor um teste de caso-limite.
