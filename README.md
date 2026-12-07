# Finanças: web app para iPhone

App simples para registar despesas e receitas do mês, ver gráficos, definir metas mensais e acompanhar objetivos de poupança. Não custa nada e não precisa de Mac nem de conta Apple paga.

## O que tem
- **Início:** saldo, receitas, despesas e taxa de poupança do mês. Donut por categoria (toca numa categoria), barras com receitas e despesas dos últimos 6 meses, comparação com o mês anterior, metas e objetivos.
- **Movimentos:** lista do mês agrupada por dia, pesquisa e filtro entre despesas e receitas. Toca num movimento para o editar, duplicar ou apagar.
- **Botão +:** registo rápido com teclado numérico e categorias em grelha.
- **Objetivos:** anel de progresso, quanto falta e quanto poupar por mês até ao prazo. Celebração quando concluis um objetivo.
- **Mais:** metas mensais (total e por categoria, com aviso a 80% e 100%), cópia de segurança, exportação CSV para Excel e dados de exemplo.
- Modo claro e escuro automáticos, funciona sem internet.

## Ficheiros
| Ficheiro | Para que serve |
|---|---|
| `index.html` | Estrutura da página e barra de separadores |
| `styles.css` | Aspeto (cores, cartões, modo escuro) |
| `app.js` | Toda a lógica: dados, ecrãs, gráficos |
| `manifest.webmanifest` | Nome e ícone quando instalada no ecrã principal |
| `sw.js` | Faz a app funcionar sem internet |
| `icons/` | Ícones da app |

## Os teus dados
Ficam guardados só no teu iPhone, dentro da app. Ninguém mais os vê, nem o site onde a app está alojada. Faz de vez em quando **Mais › Guardar cópia de segurança** e guarda o ficheiro no iCloud Drive. Se mudares de telemóvel, usa **Restaurar cópia de segurança**.

## Pôr a app online (grátis, GitHub Pages)
1. Cria um repositório **público** no GitHub (ex.: `financas`) e envia estes ficheiros.
2. No repositório: **Settings › Pages › Branch: main / (root) › Save**.
3. Passado um minuto, a app fica em `https://<o-teu-utilizador>.github.io/financas/`.

## Instalar no iPhone
1. Abre esse endereço no **Safari**.
2. Toca em **Partilhar** e depois em **Adicionar ao ecrã principal**.
3. Abre a app a partir do ícone novo. Abre em ecrã inteiro, como uma app normal.

## Atualizar a app
Envia os ficheiros alterados para o GitHub e aumenta a versão em `sw.js` (`financas-v1` passa a `financas-v2`). Os teus dados não são afetados.

## Experimentar no computador
Na pasta da app, corre `python3 -m http.server 8000` e abre `http://localhost:8000`.
