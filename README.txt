QPOLICE — VERSÃO WEB INSTALÁVEL (PWA)

O QUE ESTA VERSÃO FAZ
- Interface responsiva para Android.
- Questões demonstrativas com filtros por disciplina, assunto, banca e dificuldade.
- Correção automática com explicações.
- Histórico e desempenho salvos no armazenamento local do navegador.
- Treinador que destaca disciplinas abaixo da meta configurada.
- Cache para abrir offline após a primeira visita online.

IMPORTANTE
Esta versão ainda NÃO possui cadastro, login nem sincronização em nuvem. O histórico fica no aparelho/navegador e pode ser perdido se os dados do site forem apagados. As questões são exemplos demonstrativos e precisam de revisão jurídica/editorial antes de uso como material de preparação.

COMO PUBLICAR PELO CELULAR
1. Extraia o ZIP no celular.
2. Use um serviço de hospedagem estática com HTTPS, como GitHub Pages ou Netlify, pelo navegador.
3. Envie todos os arquivos mantendo a estrutura das pastas.
4. Abra o endereço HTTPS no Chrome Android.
5. No menu do Chrome, escolha “Adicionar à tela inicial” ou “Instalar app”, se aparecer.
6. Abra uma vez com internet; depois teste o modo avião para verificar o cache offline.

REQUISITOS PWA
- O service worker e a instalação exigem hospedagem HTTPS (localhost é exceção para testes).
- Não abra o index.html diretamente como arquivo local: service worker não funciona assim.

PRÓXIMA ETAPA
Adicionar autenticação por e-mail e senha e sincronização bidirecional com Firebase, preservando o uso offline. Configurar regras de segurança antes de armazenar dados pessoais.
