# Diário de Bordo — Guia de Instalação e Deploy

## O que você vai precisar

- Uma conta Google (para o Apps Script e a planilha)
- Node.js instalado no computador (já tem do Farol)
- Uma conta no Netlify (já tem do Farol)

## Passo 1: Criar a Planilha

1. Vá ao Google Drive → Novo → Planilha Google
2. Dê o nome: "Diário de Bordo — Dados"
3. Copie o **ID da planilha** da URL:
   - A URL será algo como: `docs.google.com/spreadsheets/d/ESTE_É_O_ID/edit`
   - Copie só o ID (a parte entre `/d/` e `/edit`)
4. Guarde esse ID — vamos usar nos próximos passos

## Passo 2: Configurar o Backend (Apps Script)

1. Acesse **script.google.com** → clique em "Novo projeto"
2. Apague o código que aparece e cole todo o conteúdo do arquivo **Diario_de_Bordo_API_v1_2.txt**
3. Na linha 18, substitua `"COLE_O_ID_DA_SUA_PLANILHA_AQUI"` pelo ID que copiou no Passo 1
4. Salve (Ctrl+S)
5. No menu lateral, clique em **Executar** → selecione a função `setupSheets` → clique em **Executar**
   - Na primeira vez, vai pedir permissões. Autorize.
   - Isso vai criar todas as abas na planilha com os dados iniciais
6. Verifique na planilha: devem aparecer 9 abas (Usuarios, Entradas, Sessoes, Marcos, Competencias, PerguntasCapitulos, PerguntasModulos, MensagensGarrafa, MarcosConfig)

## Passo 3: Publicar o Backend

1. No Apps Script, vá em **Implantar → Nova implantação**
2. Clique na engrenagem → selecione **App da Web**
3. Configure:
   - Descrição: "Diário de Bordo API v1"
   - Executar como: **Eu** (seu email)
   - Quem tem acesso: **Qualquer pessoa**
4. Clique em **Implantar**
5. **COPIE A URL** que aparece — ela começa com `https://script.google.com/macros/s/...`
6. Guarde essa URL!

## Passo 4: Preparar o Frontend (React)

1. Copie toda a pasta `diario-app` para o seu computador
2. Abra o arquivo `src/config.js`
3. Substitua `"COLE_A_URL_DO_SEU_APPS_SCRIPT_AQUI"` pela URL que copiou no Passo 3
4. Salve

## Passo 5: Testar Localmente

1. Abra o terminal na pasta do projeto
2. Execute:
   ```
   npm install
   npm start
   ```
3. O navegador vai abrir em `localhost:3000`
4. Teste: crie uma conta, escreva uma entrada, vá ao portfólio
5. Verifique na planilha se os dados apareceram na aba "Usuarios" e "Entradas"

## Passo 6: Publicar no Netlify

1. No terminal, execute:
   ```
   npm run build
   ```
2. A pasta `build/` será criada com o site pronto
3. Vá ao **netlify.com** → faça login
4. Arraste a pasta `build/` para a área de deploy
5. Pronto! O Netlify vai gerar uma URL

## Passo 7: Preencher as Perguntas

Na planilha, preencha:
- **PerguntasCapitulos**: as perguntas de reflexão de cada competência (P1-P3)
- **PerguntasModulos**: as perguntas dos encontros formativos
- **MensagensGarrafa**: adicione mais mensagens para a garrafa (já tem 15 iniciais)

As colunas já estão com headers explicativos. O app lê automaticamente.

## Notas Importantes

- Se mudar o código do Apps Script, precisa fazer **nova implantação** (Implantar → Gerenciar implantações → editar → Nova versão)
- A planilha é o banco de dados. **Não apague as abas nem os headers.**
- Para limpar sessões expiradas, rode `cleanupExpiredSessions()` no Apps Script periodicamente
- O token da sessão fica guardado no navegador do gestor por 30 dias

## Estrutura dos Arquivos

```
diario-app/
├── public/
│   └── index.html
├── src/
│   ├── index.js          ← Ponto de entrada
│   ├── App.js            ← Componente principal (telas, estado, navegação)
│   ├── App.css           ← Todo o visual
│   ├── config.js         ← URL do backend (você edita aqui)
│   ├── api.js            ← Funções que conversam com o backend
│   └── components/
│       └── Illustrations.js  ← Ilustrações SVG
└── package.json
```
