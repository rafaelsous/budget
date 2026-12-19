# Budget

[![CI](https://github.com/rafaelsous/budget/actions/workflows/ci.yml/badge.svg)](https://github.com/rafaelsous/budget/actions/workflows/ci.yml)

Aplicativo mobile para criar, organizar e compartilhar orçamentos de serviços. Permite cadastrar orçamentos com cliente, status, serviços com quantidade e preço, desconto percentual e valor total calculado automaticamente, com busca, filtros e ordenação na listagem.

Os dados ficam salvos localmente no aparelho (AsyncStorage), sem backend e sem necessidade de conta ou variáveis de ambiente.

## Funcionalidades

- **Listagem de orçamentos** com contador de itens em rascunho
- **Busca** por título ou cliente, sem diferenciar acentos
- **Filtros por status** (rascunho, enviado, aprovado e recusado) e **ordenação** por data ou valor
- **Criação e edição** de orçamentos com título, cliente e status
- **Serviços inclusos** com nome, descrição, quantidade e preço unitário, adicionados e editados em bottom sheet
- **Desconto percentual** de 0% a 100%, com subtotal e valor total recalculados automaticamente
- **Detalhes do orçamento** com resumo de valores, datas de criação e atualização
- **Duplicar** um orçamento existente
- **Excluir** com confirmação
- **Compartilhar** o resumo do orçamento em texto pela folha de compartilhamento nativa do sistema (WhatsApp, e-mail etc.)
- Validações com mensagens claras: título e cliente obrigatórios, pelo menos um serviço, preço maior que zero e desconto entre 0% e 100%

## Tecnologias

- [React Native](https://reactnative.dev/) 0.88 com [Expo](https://expo.dev/) SDK 58
- [TypeScript](https://www.typescriptlang.org/) em modo strict
- [React Navigation](https://reactnavigation.org/) (native stack)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) para persistência local
- Fonte [Lato](https://fonts.google.com/specimen/Lato) e ícones SVG próprios
- [Day.js](https://day.js.org/) para formatação de datas

## Como rodar

Pré-requisitos: Node.js 22 e npm.

```bash
# Instalar as dependências
npm ci

# Iniciar o servidor de desenvolvimento (dev client)
npm start
```

Para gerar e instalar o app nativo no aparelho ou emulador:

```bash
# Android
npm run android

# iOS (requer macOS)
npm run ios
```

A splash screen e o ícone do app usam o mesmo símbolo (documento de orçamento branco sobre o roxo da marca): a splash é configurada pelo plugin `expo-splash-screen` no `app.json`, com a imagem em `assets/splash-icon.png`, e fica visível até as fontes carregarem; o ícone fica em `assets/icon.png`, com a versão adaptativa do Android em `assets/adaptive-icon.png` e o favicon web em `assets/favicon.png`. Como são mudanças nativas, só aparecem em build novo do app (dev client, preview ou produção) — não entram por recarregamento do Metro nem aparecem no Expo Go.

## Scripts

| Comando              | Descrição                                                             |
| -------------------- | --------------------------------------------------------------------- |
| `npm start`          | Inicia o Expo em modo dev client                                      |
| `npm run android`    | Compila e instala o app no Android                                    |
| `npm run ios`        | Compila e instala o app no iOS                                        |
| `npm run web`        | Inicia o app no navegador                                             |
| `npm run typecheck`  | Verifica os tipos com o TypeScript (`tsc --noEmit`)                   |
| `npm run lint:sonar` | Analisa o código com as regras do SonarLint (`eslint-plugin-sonarjs`) |

## Estrutura do projeto

```
src/
  @types/       Tipos globais (navegação)
  app/          Telas: Home, NewBudget e BudgetDetails
  assets/       Ícones SVG
  components/   Componentes reutilizáveis (botões, inputs, cards, filtros, modal)
  context/      Contextos de orçamentos, modal e bottom sheet
  hooks/        Hooks utilitários
  routes/       Navegação (native stack)
  storage/      Persistência local com AsyncStorage
  theme/        Tokens de cores, fontes, espaçamentos e raios
  utils/        Status, ordenação, filtros e formatações
```

Os orçamentos e os filtros aplicados são persistidos nas chaves `@budget:budgets` e `@budget:filters` do AsyncStorage. Subtotal, desconto e total são calculados na leitura e não ficam gravados junto do orçamento.

### Build local no Windows

O plugin local `plugins/with-cmake-version.js` força o CMake 3.31.6 no build Android. Isso é necessário porque o Android Gradle Plugin usa o CMake 3.22.1 por padrão, e essa versão falha no Windows com caminhos maiores que 260 caracteres ao compilar o código nativo (erro do Ninja em objetos do codegen). Para o build local funcionar, o CMake 3.31.6 precisa estar instalado no Android SDK (pelo Android Studio ou pela CLI: `android sdk install cmake/3.31.6`) e o projeto deve ficar num caminho curto e sem espaços, como `C:\dev\budget`.

### Teclado

No Android em edge-to-edge a janela não encolhe sozinha quando o teclado abre, então o app empurra telas e modais para cima dele usando a altura real do teclado (`useKeyboardOffset`): rodapés de ação ficam logo acima do teclado, o campo focado rola até ficar totalmente visível e o bottom sheet de serviço limita a altura ao espaço livre, com o conteúdo rolável e o botão Salvar fixo. O `softwareKeyboardLayoutMode` fica em `resize` no `app.json` (em `pan` o Android deslocava a janela inteira ao focar e sobrava um vão abaixo dos botões), e o hook desconta o quanto a janela já encolheu sozinha, empurrando só a diferença onde ela não encolhe — como nos modais; mudar o modo exige novo prebuild e build nativo.

## Qualidade e CI

O workflow de CI do GitHub Actions (`.github/workflows/ci.yml`) roda a cada push e pull request, executando:

1. Instalação limpa das dependências (`npm ci --ignore-scripts`, sem executar scripts de instalação dos pacotes no CI)
2. Verificação de tipos (`npm run typecheck`)
3. Análise com as regras do SonarLint (`npm run lint:sonar`)
4. Geração do bundle Android (`expo export`) para garantir que o app compila

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
