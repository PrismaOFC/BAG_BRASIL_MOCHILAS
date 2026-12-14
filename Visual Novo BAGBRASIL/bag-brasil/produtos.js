// Catálogo copiado da loja atual (bagbrasilmochilas.com.br) em 14/12/2026.
// Campos: id, cat, nome, slug (página na loja atual), img, preco, de, parcela
const CDN = 'https://cdn.awsli.com.br/600x600/1746/1746196/produto/';
const LOJA = 'https://www.bagbrasilmochilas.com.br';

const PRODUTOS = [
  ['r-preta','mochilas','Bag reforçada 45 L, preta','/mochila-bag-termica-para-delivery-de-pizza-reforcada-com-isopor-laminado-preta','77120170/452c2fc388374e71812714e941bda6f0-h5285fn50z.png',139.99,150,15.26],
  ['r-vermelha','mochilas','Bag reforçada 45 L, vermelha','/mochila-bag-termica-para-delivery-de-pizza-reforcada-com-isopor-laminado-vermelha-','151549309/2fb845f1160e4059a77ec1e8c3649508-l43jaj652p.png',139.99,150,15.26],
  ['r-laranja','mochilas','Bag reforçada 45 L, laranja','/mochila-bag-termica-para-delivery-de-pizza-couro-levantado-laranja','171926649/0885bdd8cc8243c2a452aac0d5666f87-ab22jabgnd.png',139.99,150,15.26],
  ['r-amarela','mochilas','Bag reforçada 45 L, amarela','/mochila-bag-termica-para-delivery-de-pizza-com-grade-divisoria-amarela','156526274/467a6c31a7ec4478ae69afacfd9f7ed9-osqp91grw2.png',139.99,150,15.26],
  ['r-verde','mochilas','Bag reforçada 45 L, verde claro','/mochila-bag-termica-para-delivery-de-pizza-reforcada-com-isopor-laminado-verde-claro','223328990/a64f188400e44ea38eb0ba2538931d6c-o5wczatobi.png',139.99,150,15.26],
  ['r-azul','mochilas','Bag reforçada 45 L, azul royal','/mochila-bag-termica-para-delivery-de-pizza-reforcada-com-isopor-laminado-azul','77120045/cd90f5ae63374d0a8b12044b74d5c9a2-qm1dwrmbfk.jpg',139.99,150,15.26],
  ['r-rosa','mochilas','Bag reforçada 45 L, rosa','/mochila-bag-termica-para-delivery-de-pizza-reforcada-com-isopor-laminado-rosa-','171177210/cb75df255c544229a6cc1020ee3ff94c-iner31igfm.png',139.99,150,15.26],
  ['inv-preta','mochilas','Bag invertida 45 L, preta','/mochila-bag-termica-delivery-comida-chinesa-invertida-reforcada-com-isopor-laminado-preta','77120610/583d9fed51.jpg',139.99,150,15.26],
  ['inv-vermelha','mochilas','Bag invertida 45 L, vermelha','/mochila-bag-termica-delivery-comida-chinesa-invertida-reforcada-com-isopor-laminado-vermelha','77119793/9d2866e9b1.jpg',139.99,150,15.26],
  ['maq-preta','mochilas','Bag 45 L com bolso para maquininha, preta','/bag-bolso-p-maquininha-reforcada-preta','119435759/340c02d98a.jpg',139.99,150,15.26],
  ['maq-vermelha','mochilas','Bag com bolso para maquininha, vermelha','/mochila-bag-bolso-p-maquininha--vermelha-couro-levantado','172043234/3368b3b040.jpg',139.99,150,15.26],
  ['lala-45','mochilas','Bag Lalamove 45 L com isopor laminado','/mochila-bag-delivery-lalalamove-45-litros-isopor-laminado','371799967/tradicional-perspectiva-r3y4e6jzmi.jpg',134.99,150,14.71],
  ['lala-80','mochilas','Bag térmica Lalamove, laranja','/mochila-bag-motoboy-termica-laranja-lalamove','372349790/mochil-o-perspectiva-u62xigkm0b.jpg',140,200,15.26],
  ['xl-80','mochilas','Bag térmica 80 L, laranja e roxa','/mochila-bag-motoboy-termica-laranja-roxa-80lt','377443326/mochil-o-roxo-01-uygpol67v9.jpg',199.99,220,21.80],
  ['c-preta','capas','Capa reforçada, preta','/capa-mochila-bag-termica-para-delivery-de-pizza-reforcada-preta','77119681/51ae0943bf.jpg',104.99,120,11.44],
  ['c-imper','capas','Capa impermeável reforçada 45 L','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-vermelha-2022-05-14-10-55-48','155814011/8a294404d7.jpg',104.99,120,11.44],
  ['c-vermelha','capas','Capa reforçada, vermelha','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-vermelha','155816491/2cf3fe9170.jpg',104.99,120,11.44],
  ['c-laranja','capas','Capa reforçada, laranja','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-laranja','155823454/b4e65311fb.jpg',104.99,120,11.44],
  ['c-amarela','capas','Capa reforçada, amarela','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-amarela','163290872/66341f5966.jpg',104.99,120,11.44],
  ['c-verde','capas','Capa reforçada, verde','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-verde-','155817262/b7a04ebfdd.jpg',104.99,120,11.44],
  ['c-verdec','capas','Capa reforçada, verde claro','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-verde-claro','223330492/verdeclaro-capa-com-couro-levantado-mxvcec8p7n.jpg',104.99,120,11.44],
  ['c-marinho','capas','Capa reforçada, azul marinho','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-azul-marinho','155816803/79e2dd17a8.jpg',104.99,120,11.44],
  ['c-celeste','capas','Capa reforçada, azul celeste','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-azul-celeste','219849154/azul-celeste-ca-fn9iwbhyle.jpg',104.99,120,11.44],
  ['c-rosa','capas','Capa reforçada, rosa','/capa-mochila-bag-termica-delivery-de-pizza-reforcada-rosa-','219848970/rosa-capa-com-co-ooicqjyb6h.jpg',104.99,120,11.44],
  ['c-maq-preta','capas','Capa com bolso para maquininha, preta','/capa-mochila-bag-motoboy-delivery--bolso-refrigerante-maquininha-preta','229752487/capa-preta-maquininha-perspectiva-hzgm7jqchx.jpg',104.99,120,11.44],
  ['c-maq-vermelha','capas','Capa com bolso para maquininha, vermelha','/capa-mochila-bag-motoboy-delivery--bolso-refrigerante-maquininha-vermelha','229755031/capa-vermelha-maquininha-perspectiva-5fwxf0us4g.jpg',104.99,120,11.44],
  ['c-inv-vermelha','capas','Capa invertida 45 L, vermelha','/capa-bag-termica-delivery-comida-chinesa-invertida-reforcada-com-isopor-laminado-vermelha','118974720/fccee9e0b9.jpg',104.99,120,11.44],
  ['c-inv-preta','capas','Capa invertida 45 L, preta','/capa-bag-termica-delivery-comida-chinesa-invertida-reforcada--preta','189090046/b589a8ba4c.jpg',null,null,null],
  ['isopor','acessorios','Isopor laminado 45 L','/isopor-laminado-bag-brasil-a-vacuo-45-l-para-pizza-35-cm','77119775426a7ea2e3.jpg',65,80,7.08],
  ['grade','acessorios','Grade divisória para pizzas de 35 cm','/grade-divisoria-para-pizzas-35-cm-serve-no-isopor-45-litros','77119773/bbfde65960.jpg',65,null,7.08],
  ['colete','vestuario','Colete refletivo com 2 bolsos, vermelho','/colete-para-motoboy-moto-taxi-vermelho','116434927/colete-vermelho3-f20a65m9qx.jpg',99.99,null,10.90],
  ['arte','marca','Impressão do seu logo ou arte na bag','/3a7t51v6l-/logo-ou-arte-na-bag','401601311/4ee19b57eea94fed8f63f4e9fa23ee32-g2x3hogrk5.jpg',25,50,5.66],
  ['capa-logo','marca','Capa preta personalizada','/3-unidades-capa-bag-personalizada','138022865/82415d85a3.jpg',150,null,16.35],
  ['capa-logo-5','marca','5 capas personalizadas (frente e alças)','/5-unidades-capas-bag-delivery-frente-e-alca-personalizada','234651480/kit-5-capas-wvwjvj0844.jpg',700,null,76.32],
].map(([id, cat, nome, slug, img, preco, de, parcela]) =>
  ({ id, cat, nome, url: LOJA + slug, img: CDN + img, preco, de, parcela }));
