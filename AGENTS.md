# Motora Frota: instruções para o Codex

- Responda em português do Brasil, de forma simples e direta.
- Comece pelo assunto no `GUIA-CODIGO.md`. Busque o nome exato da função ou tela no `MAPA-LINHAS.md` ou no arquivo correspondente. Não carregue o mapa inteiro.
- Leia só o trecho necessário (comece com 40 a 120 linhas e amplie se precisar de contexto). Não abra o `index.html` inteiro. Para regras de negócio, consulte apenas a seção pertinente do `CLAUDE.md`.
- Se alterar código, rode o teste mais específico para a mudança e atualize o mapa com `node ferramentas/mapa.mjs`. Se criar um assunto novo, acrescente-o ao `GUIA-CODIGO.md`.
- Não leia nem exponha segredos para tarefas que não precisam deles. Não faça push, deploy ou mudanças em produção sem autorização explícita para a tarefa.
- Ao concluir, diga o que mudou, o que foi testado e o que não conseguiu verificar.
