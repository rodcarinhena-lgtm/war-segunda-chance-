# Preparação da integração Firebase — War: Segunda Chance

O jogo atualmente mantém o perfil no próprio navegador (localStorage). O cadastro existente **não cria uma conta online** e não salva dados no Firestore.

## Projeto que será usado
- Firebase project ID: `war-segunda-chance`
- Branch de preparação: `integracao-firebase-preparacao`

## O que falta no console Firebase
1. Criar/registrar um aplicativo **Web** dentro do projeto existente `war-segunda-chance`.
2. Copiar a configuração do SDK Web (apiKey, authDomain, projectId, messagingSenderId e appId).
3. Em Authentication → Sign-in method, habilitar **E-mail/senha**.
4. Criar o banco Firestore em modo de produção.
5. Aplicar regras que permitam a cada usuário autenticado ler e gravar somente o próprio documento em `users/{uid}`.

## Segurança
- Não compartilhar senha Google, senha Firebase, códigos MFA, chave privada ou JSON de service account.
- A configuração do SDK Web identifica o aplicativo e pode ser usada no frontend; ela não substitui as regras de segurança.
- Não publicar regras abertas como `allow read, write: if true`.
- Não habilitar login online até que Authentication e regras do Firestore estejam configurados e testados.

## Estado
Esta branch contém apenas o arquivo-modelo de configuração. A versão principal do jogo continua intacta e funcionando como perfil local. A integração efetiva ainda depende dos dados do app Web e da configuração do console.
