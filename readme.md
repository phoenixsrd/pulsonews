# 📰 Pulso News

O **Pulso News** é um agregador de notícias em português que reúne manchetes de vários feeds RSS e as apresenta em uma interface escura, responsiva e com atualização automática. A proposta é oferecer uma visão rápida do que está acontecendo em mundo, Brasil, tecnologia, ciência, economia, esportes e entretenimento.

🌍 **Versão publicada:** [pulsonews.vercel.app](https://pulsonews.vercel.app/)

## Recursos

- Consulta simultânea de 14 feeds RSS por meio do serviço RSS2JSON, com até 10 itens por feed.
- Atualização automática a cada cinco minutos, com contagem regressiva e botão de atualização manual.
- Sete categorias (Mundo, Brasil, Tech, Ciência, Economia, Esportes e Entretenimento), mais "Tudo", com contagem de notícias e filtro instantâneo.
- Ticker "Urgente" com as 12 manchetes mais recentes.
- Na aba "Tudo", destaque principal e três cards laterais para as quatro notícias mais recentes; as demais vão para o grid.
- Grid responsivo com imagem, fonte, categoria, resumo, horário relativo e link original.
- Deduplicação local pelos 60 primeiros caracteres do título.
- Fallback para o feed da BBC Brasil quando nenhum feed retorna resultados.
- Skeleton de carregamento, estado vazio, toast de confirmação a cada atualização e relógio em tempo real.

## Fontes e fluxo

As fontes são declaradas no array `FEEDS` do `index.html`, cada uma com URL RSS, nome da fonte e categoria. O navegador consulta o endpoint RSS2JSON, normaliza os itens, combina as respostas, ordena por data, remove duplicatas e renderiza a interface.

```text
feeds RSS → RSS2JSON → normalização → ordenação/deduplicação → filtros e cards
```

Fontes configuradas: BBC Brasil, Gazeta do Povo, Agência Brasil, Veja, Olhar Digital, Canaltech, Super, Inovação Tecnológica, InfoMoney, Exame, Futboo, Notícias ao Minuto, Rolling Stone e Motor1.

## Rodar localmente

Não há build ou servidor próprio. Para testar com um servidor HTTP:

```bash
git clone https://github.com/phoenixsrd/pulsonews.git
cd pulsonews
python3 -m http.server 8080
```

Abra `http://localhost:8080`.

## Estrutura

```text
index.html  # Marcação, estilos, feeds, lógica de atualização e renderização
.github/    # Configurações auxiliares do GitHub
license     # Licença do projeto
```

## Observações

- O conteúdo pertence às fontes originais; o Pulso News apenas agrega e aponta para os links de origem.
- A disponibilidade depende dos feeds RSS, do serviço RSS2JSON, da rede e de eventuais limites de requisição.
- Quando um feed falha, ele é simplesmente omitido: não há aviso de erro na tela. Se todos falham, aparece só o fallback da BBC Brasil, ou o estado vazio.
- Como o app é totalmente client-side, não há banco de dados nem armazenamento permanente de notícias.
- Para adicionar uma fonte, inclua um objeto em `FEEDS` com `url`, `source` e `cat` (uma das categorias acima).

## Segurança

- Títulos, descrições, imagens e links dos feeds RSS são tratados como dados não confiáveis: a renderização usa `createElement`/`textContent` (sem `innerHTML` com conteúdo de feed) e só URLs `http:`/`https:` são aceitas para links e thumbnails.
- Há uma Content-Security-Policy via `<meta>` e timeout de 10s por feed. O script principal continua inline no `index.html`, por isso a CSP ainda permite `'unsafe-inline'` em `script-src`; mover o script para arquivo próprio permitiria endurecê-la mais.
- Não há segredos nem variáveis de ambiente: é um site estático que só lê feeds públicos via RSS2JSON. Não exponha nenhuma chave no código do cliente.
- Testes estáticos (parse e padrões, sem executar o site): `node tests/static-check.mjs`. O Dependabot acompanha as GitHub Actions; o workflow de CI (`.github/workflows/ci.yml`) não pôde ser enviado pelo app do Muse (403, sem permissão de workflows) e precisa ser adicionado pelo dono do repositório para rodar o mesmo teste em push/PR.
