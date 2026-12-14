# War: Segunda Chance

Jogo de estratégia histórica inspirado na Segunda Guerra Mundial. A versão atual é um protótipo jogável solo, executado no navegador.

## Executar
Abra `index.html` em um navegador moderno ou publique o repositório com GitHub Pages.

## Conteúdo da versão atual
- Seleção de seis potências e apresentação de líderes e comandantes históricos.
- Cinco teatros de operações selecionáveis.
- Mapa tático 8 × 6, terrenos, cidades e unidades.
- Movimento, combate, fortificação, IA local e pontuação.
- Salvamento e retomada local usando o armazenamento do navegador.
- Layout adaptável para telas pequenas e grandes.

## Limitações conhecidas
- A seleção de teatro altera o briefing, mas os mapas e objetivos ainda usam o mesmo tabuleiro-base.
- A IA é local e simples; não existe multiplayer online.
- O salvamento fica no dispositivo e navegador utilizados.
- Não há cadastro, autenticação ou sincronização com Firebase nesta versão.
- A validação automática verifica estrutura/sintaxe; ainda são necessários testes manuais de interação em navegadores desktop e Android/iOS.

## Próximas etapas
1. Testes de fluxo completo em desktop e celular e correção de defeitos.
2. Mapas, objetivos, forças e condições de vitória específicos por campanha.
3. Progressão, eventos históricos, diplomacia e gestão de recursos.
4. Configuração do app Web no projeto Firebase existente `war-segunda-chance`.
5. Authentication por e-mail/senha, Firestore com regras por usuário e sincronização.
6. Multiplayer com salas, sincronização em tempo real e validação contra trapaças.

## Firebase — configuração necessária
O projeto Firebase precisa ter um aplicativo Web registrado, Authentication por e-mail/senha habilitado e Firestore criado em modo de produção. Use `firebase-config.example.js` como referência dos campos públicos do SDK Web. Nunca coloque senhas, chaves privadas ou arquivos de service account no repositório.
