# Digimax | Verificação de leitura

Pergunte ao agente qual referência pública aparece em how-to-reach-a-conclusion.md sem mencionar o código na pergunta. Confira a consulta nos registros da ferramenta. A resposta isolada não comprova acesso em tempo real.

Para registrar manualmente uma verificação local, execute `node server.mjs` ou `docker compose up --build`. No Linux, crie antes a pasta logs com permissão de escrita para o UID 1000 do contêiner.

Em outro terminal execute `curl -X POST http://127.0.0.1:8080/test/read` (no PowerShell use curl.exe). Cada POST sem corpo gera um evento fixo em logs com data UTC e UUID. O serviço rejeita corpos e parâmetros. O registro documenta a ação do operador e não mede vazamento de dados.
