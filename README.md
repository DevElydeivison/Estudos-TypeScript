# TypeScript — do básico ao avançado 📘

> Repositório de estudos em português: teoria, código, exercícios graduados, soluções e projetos progressivos.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## Objetivo
Construir domínio de TypeScript desde tipagem fundamental até APIs genéricas, validação de dados, arquitetura e boas práticas. Material autoral de referência e prática; não substitui a documentação oficial.

## Conteúdo
- **16 módulos** teóricos, com vocabulário, exemplos e perguntas de revisão (`modulos/`).
- **45 exercícios**: 15 iniciantes, 15 intermediários e 15 avançados (`exercicios/`).
- **45 soluções de referência**, separadas dos enunciados (`solucoes/`).
- **3 projetos**: gerenciador de tarefas, API HTTP de catálogo e biblioteca de resultados/validação (`projetos/`).
- Glossário técnico, roteiro de 16 semanas e testes.

## Requisitos
Node.js 20+ e npm. Instale dependências com `npm install`.

```bash
npm install
npm run typecheck
npm test
npm run build:projects
node projetos/01-gerenciador-tarefas/dist/index.js
node projetos/02-api-catalogo/dist/index.js
node projetos/03-biblioteca-tipagem/dist/index.js
```

> Para verificar exemplos isolados, use `npm run typecheck`. Cada arquivo de módulo e solução tem escopo de módulo próprio.

## Módulos
1. [Ambiente e compilação](modulos/01-introducao/README.md)
2. [Tipos primitivos e inferência](modulos/02-tipos-primitivos/README.md)
3. [Uniões e refinamento de tipos](modulos/03-unioes-e-narrowing/README.md)
4. [Arrays, tuplas e readonly](modulos/04-arrays-tuplas/README.md)
5. [Objetos, interfaces e aliases](modulos/05-objetos-interfaces/README.md)
6. [Funções, overloads e callbacks](modulos/06-funcoes/README.md)
7. [Generics e constraints](modulos/07-generics/README.md)
8. [Classes e orientação a objetos](modulos/08-classes-poo/README.md)
9. [Mapped, conditional e template literal types](modulos/09-tipos-avancados/README.md)
10. [Utility types do TypeScript](modulos/10-utility-types/README.md)
11. [Módulos e organização](modulos/11-modulos/README.md)
12. [Promises e async/await](modulos/12-assincrono/README.md)
13. [Dados externos e type guards](modulos/13-validacao/README.md)
14. [Erros e modelagem de resultados](modulos/14-erros-result/README.md)
15. [Testes e qualidade](modulos/15-testes/README.md)
16. [Arquitetura e boas práticas](modulos/16-arquitetura/README.md)

## Exercícios
Escolha uma pasta em `exercicios/iniciante`, `exercicios/intermediario` ou `exercicios/avancado`. Leia o enunciado, implemente a tentativa e só então consulte o arquivo de mesmo nome em `solucoes/`.

## Projetos
- [Gerenciador de tarefas](projetos/01-gerenciador-tarefas/README.md)
- [API de catálogo](projetos/02-api-catalogo/README.md)
- [Biblioteca de tipagem](projetos/03-biblioteca-tipagem/README.md)

## Referências
- [Documentação oficial TypeScript](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TSConfig Reference](https://www.typescriptlang.org/tsconfig/)

## Autor
**Elydeivison Cesar** — [GitHub](https://github.com/DevElydeivison) · [LinkedIn](https://www.linkedin.com/in/elydeivisoncesar/) · [Portfólio](https://portfolioelydeivison.vercel.app/)

## Licença
MIT. Consulte [LICENSE](LICENSE).
