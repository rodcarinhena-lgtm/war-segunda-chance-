# Finalização do Firebase — War: Segunda Chance

Este guia foi preparado para concluir a configuração no projeto Firebase que já existe. **Não crie outro projeto.**

## 1. Abrir o projeto certo
Acesse https://console.firebase.google.com/ e abra o projeto **war-segunda-chance**.

Confira o ID do projeto nas configurações antes de continuar.

## 2. Registrar o aplicativo Web
1. Na página inicial do projeto, clique no ícone Web `</>` (Adicionar app).
2. Nome sugerido: `War Segunda Chance Web`.
3. Não é necessário configurar Firebase Hosting nesta etapa.
4. Clique em **Registrar app**.
5. Na tela de configuração do SDK, escolha a opção de configuração e copie os campos:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `messagingSenderId`
   - `appId`
6. Não copie nem compartilhe chaves privadas ou arquivos de conta de serviço.

## 3. Habilitar cadastro por e-mail
1. No menu esquerdo, abra **Authentication**.
2. Clique em **Começar**, se aparecer.
3. Abra a aba **Sign-in method** (Método de login).
4. Selecione **E-mail/senha**.
5. Ative a opção E-mail/senha e salve.
6. Não habilite provedores que não serão usados agora.

## 4. Criar o Firestore
1. No menu esquerdo, abra **Firestore Database**.
2. Clique em **Criar banco de dados**.
3. Escolha **Modo de produção** (não modo de teste).
4. Selecione a região mais próxima dos usuários e mantenha a região escolhida para o projeto. A região não poderá ser alterada facilmente depois.
5. Conclua a criação.

## 5. Publicar as regras de segurança
No Firestore, abra a aba **Regras**. Substitua o conteúdo pelo arquivo `firestore.rules` desta branch e clique em **Publicar**.

Essas regras permitem que cada pessoa autenticada acesse somente o próprio perfil em `users/{uid}` e sua campanha em `users/{uid}/games/{gameId}`. Todo o restante fica bloqueado.

## 6. Enviar a configuração pública do app Web
Depois de registrar o app, envie somente os cinco campos listados na etapa 2. Eles são a configuração pública do SDK Web. Não envie:
- senha da conta Google;
- códigos de autenticação/MFA;
- chave privada;
- JSON de service account;
- tokens de acesso.

Com os cinco campos, preencha o arquivo `firebase-config.js` na raiz do projeto (não o arquivo de exemplo). O código já contém a estrutura de cadastro, login, recuperação de senha e gravação/leitura da campanha em `users/{uid}/games/current`. A integração só funcionará depois de preencher os dados reais, ativar E-mail/senha e publicar as regras.

## 7. O que será validado antes de publicar
- Cadastro com e-mail e senha.
- Login e logout.
- Recuperação/erro de senha.
- Bloqueio de leitura e gravação de dados de outro usuário.
- Salvamento e retomada de campanha.
- Testes em computador e celular.

## Situação atual do jogo
A versão atual é um protótipo jogável solo. O perfil e a partida são salvos localmente no navegador. A estrutura de autenticação e sincronização Firebase foi adicionada ao código, mas depende dos dados reais do app Web e da ativação dos serviços no Console. Não considere a integração validada até executar os testes reais. Não há multiplayer online.

## Links úteis
- Console: https://console.firebase.google.com/project/war-segunda-chance/overview
- Configurações do projeto: https://console.firebase.google.com/project/war-segunda-chance/settings/general
- Repositório: https://github.com/rodcarinhena-lgtm/war-segunda-chance-
