# Bag Brasil Mochilas: análise de design e redesenho

Análise feita em 14/12/2026 sobre a loja publicada, em desktop (1366 px) e celular (375 px), por três subagentes (Claude Sonnet): direção de arte, celular e acessibilidade, conversão e conteúdo. O checkout não foi avaliado.

## Corrigir na loja atual, mesmo sem trocar o visual

1. **Cabeçalho no celular:** o cabeçalho fixo cobre o logo na rolagem, a busca fica cortada à direita e o banner manda tocar num menu "acima" que não aparece na captura.
2. **Popup de e-mail** logo na entrada, cobrindo os produtos.
3. **Depoimento com "Lorem ipsum"** publicado, e um modelo não preenchido (`--PRODUTO_IMAGEM--`) no código da página.
4. **Parcelamento sem aviso de juros:** R$ 139,99 aparece como "até 12x de R$ 15,26", que soma R$ 183,12.
5. **Textos:** "Lalalamove", "Impermeavel" sem acento, e uma subcategoria que é uma lista de palavras-chave ("Delivery,entrega,Isobag,bagmotoboy…").

## Design

| Ponto | Problema | No novo site |
|---|---|---|
| Identidade | O azul do logo quase não aparece; há vermelho e um "Comprar" azul-turquesa | Amarelo para a marca, azul para texto, verde só para comprar |
| Banners | Texto e botões desenhados dentro da imagem; setas cobrem palavras no celular | Título e botões em texto real, sem carrossel |
| Tipografia | Cinza claro, fino e pequeno em preços e parcelas | Archivo, títulos largos e preços em destaque |
| Fotos | Fundos e escalas diferentes, círculos vermelhos de zoom, 300 px | Fotos de 600 px em fundo branco; a bag preta principal sem os círculos |
| Cards | Nomes longos e sem padrão | Nome curto: tipo, litros e cor |
| Categoria | Filtros pequenos em cinza | Botões de filtro, busca e ordenação por preço |
| Flutuantes | Chat, WhatsApp e "topo" cobrem conteúdo | Nenhum botão flutuante |
| Desempenho | 257 imagens na home, produtos repetidos pelos carrosséis | 12 cards por vez, carregados conforme a rolagem |

**Preservado:** logo, amarelo da marca (#FFD900), verde de compra, WhatsApp e a venda de personalização.

## Novo site

Ordem da página: destaque com troca de cor, "Qual bag serve no seu trabalho?", produtos, personalização com prévia do nome, materiais, avaliações e contato.

- O carrinho monta o pedido e abre o WhatsApp da loja. **Não há pagamento nem cálculo de frete.**
- As fotos e o logo são carregados do servidor atual da loja; o site precisa de internet.
- Preços e produtos são uma cópia de 14/12/2026 (38 itens, repetidos removidos). Não atualizam sozinhos.
- É um protótipo independente. Para entrar na Loja Integrada é preciso adaptá-lo ao tema da plataforma.

## Confirmar com a empresa antes de publicar

- A bag de 45 L vem com o isopor? Os endereços dos produtos dizem "com isopor laminado", as descrições dizem "serve isopor", e o isopor é vendido à parte por R$ 65. O novo site diz só que serve.
- A bag laranja Lalamove de R$ 140 é descrita como 80 L sem isopor, mas não há medida no nome. O novo site não informa a litragem dela.
- "Logo ou arte na bag" aparece a R$ 25 e a R$ 50.
- O código do tema define frete grátis em R$ 250 (`frete_gratis.js`). O novo site não promete frete grátis.
- A capa invertida preta está sem preço na loja.
- Uso da marca Lalamove nos produtos.
- A arte da frente (44 × 34 cm) é maior que a bag informada (40 × 30 cm), e 40 × 30 × 36 cm dá 43 L, não 45 L. Conferir as medidas.
- O endereço da capa personalizada de R$ 150 diz "3 unidades", o nome não. Conferir a quantidade.
- As três avaliações reproduzidas vieram da loja atual; confirmar que são de clientes reais.
