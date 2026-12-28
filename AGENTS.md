# Training with IA

Este repositório é um ambiente de estudo para desenvolver habilidades técnicas com agentes de inteligência artificial.

## Manutenção do AGENTS.md

Sempre que o projeto ganhar uma funcionalidade, ferramenta, comando, convenção ou regra, atualize este arquivo na mesma tarefa. Registre o que os próximos agentes precisam saber para trabalhar no projeto. Quando algo mudar ou for removido, revise também as instruções correspondentes.

## Análise e formatação

- Use `npm run lint` para verificar o código sem aplicar correções. O arquivo `eslint.config.mjs` usa as regras Core Web Vitals do Next.js e o `eslint-config-prettier` para desativar regras que conflitam com o Prettier.
- O projeto usa ESLint 9 porque o ESLint 10 apresentou incompatibilidade com a configuração do Next.js 16.2.12. Ao atualizar essas dependências, verifique a compatibilidade com `npm run lint`.
- Siga o estilo definido em `.prettierrc.json`. Use aspas simples em JavaScript, omita pontos e vírgulas quando possível e adote 100 caracteres como largura de referência por linha.
- Use `npm run format` para formatar os arquivos do projeto. O Prettier respeita as exclusões de `.prettierignore`, incluindo diretórios de ferramentas, saídas de compilação e arquivos de bloqueio de dependências.
- Use `npm run format:check` para verificar a formatação sem alterar os arquivos.

## GitHub Actions

- Em pull requests, o workflow `.github/workflows/code-quality.yml` usa Node.js 24 e `npm ci` com o Husky desativado. Executa `npm run lint`, `npm run format:check` e `npm test`. Após a instalação bem-sucedida, o Prettier e os testes rodam mesmo se uma verificação anterior falhar, salvo cancelamento.

## Pre-commit

- Use Node.js 22.22.1 ou superior para o lint-staged. Ao instalar as dependências de desenvolvimento com `npm ci` ou `npm install`, o script `prepare` ativa o Husky.
- O hook `.husky/pre-commit` executa `npx lint-staged --continue-on-error`. A configuração em `package.json` verifica apenas os arquivos preparados para o commit com ESLint para JavaScript e TypeScript e Prettier para formatos reconhecidos. Erros bloqueiam o commit sem correção automática. Após corrigir, use `git add` nas alterações desejadas e tente novamente.

## Desempenho e responsividade do jogo

Aplique estas regras desde o início da implementação do jogo. A tela temporária “Em construção” fica fora desse escopo.

- Adapte a interface e os controles para celulares e computadores.
- Otimize imagens e outros recursos para reduzir o volume de dados transferidos.
- Teste o primeiro acesso com cache vazio e conexão lenta.
- Verifique a fluidez das animações e a resposta às interações em celulares e computadores.
- Monitore as Core Web Vitals (LCP, INP e CLS) para identificar regressões de desempenho.

## Testes de integração

- Use `npm test` para gerar o build de produção e executar o Vitest uma vez. Em `tests/routes.test.js`, o Next.js atende em uma porta local dinâmica durante os testes e encerra ao final, inclusive se uma asserção falhar.
- Os testes verificam o status 200 e o título “Em construção” na home e o status 404 em uma rota inexistente. Atualize a expectativa quando a tela temporária mudar.
