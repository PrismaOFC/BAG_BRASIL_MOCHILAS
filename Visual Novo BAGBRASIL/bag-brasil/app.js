const $ = (s) => document.querySelector(s);
const WHATS = 'https://api.whatsapp.com/send?phone=551141052400&text=';
const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const porId = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
const semAcento = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const CATEGORIAS = { todos: 'Todos', mochilas: 'Bags e mochilas', capas: 'Capas', acessorios: 'Isopor e grade', vestuario: 'Coletes', marca: 'Personalizados' };
const CORES = [
  ['r-preta', 'preta', '#1b1d22'], ['r-vermelha', 'vermelha', '#d5201f'], ['r-laranja', 'laranja', '#f26a12'],
  ['r-amarela', 'amarela', '#f5c400'], ['r-verde', 'verde claro', '#63bf3c'], ['r-azul', 'azul royal', '#1d46b8'], ['r-rosa', 'rosa', '#e8548f'],
];
const DETALHES = {
  r: ['Oxford emborrachado, alças com E.V.A.', 'Serve isopor laminado de 45 litros', '40 cm largura × 30 cm altura × 36 cm profundidade', 'Bolsão extra para 3 pizzas de 35 cm ou 3 refrigerantes de 2 L', 'Refletivo, zíper reforçado, costura dupla'],
  inv: ['Oxford emborrachado, couro na base', 'Serve isopor laminado de 45 litros', '30 cm largura × 40 cm altura × 36 cm profundidade', 'Bolsão extra para 3 refrigerantes de 2 L ou lanches', 'Refletivo, zíper reforçado, costura dupla'],
  isopor: ['Laminado a vácuo, 45 litros', '40 × 36 × 30 cm', 'Para pizzas de 35 cm ou lanches'],
  colete: ['2 bolsos para maquininha', 'Refletivo de alta visibilidade'],
  arte: ['Impressão digital em lona, resistente a chuva e sol', 'Frente 44 × 34 cm, alças 6 × 30 cm', 'Arte em PDF ou JPEG, enviada após a compra'],
};
const detalhesDe = (id) => DETALHES[id] || DETALHES[id.split('-')[0]] || (id.startsWith('capa-logo') ? DETALHES.arte : ['Medidas e materiais: confirme pelo WhatsApp ou na página da loja atual.']);

/* ---------- preços ---------- */
function precoHtml(p) {
  if (p.preco == null) return '<strong>Consultar</strong>';
  return `<strong>${brl(p.preco)}</strong>${p.de ? `<s><span class="oculto">de </span>${brl(p.de)}</s>` : ''}<small>ou até 12x de ${brl(p.parcela)} no cartão</small>`;
}

/* ---------- destaque com troca de cor ---------- */
let atual = porId['r-preta'];
function escolherCor(id, nome) {
  atual = porId[id];
  $('#foto-heroi').src = atual.img;
  $('#foto-heroi').alt = atual.nome;
  $('#nome-cor').textContent = nome;
  $('#preco-heroi').innerHTML = precoHtml(atual);
}
CORES.forEach(([id, nome, hex], i) => {
  const l = document.createElement('label');
  l.innerHTML = `<input type="radio" name="cor" value="${id}" ${i ? '' : 'checked'}><span style="--c:${hex}" title="${nome}"></span><b class="oculto">${nome}</b>`;
  l.querySelector('input').addEventListener('change', () => escolherCor(id, nome));
  $('#cores').append(l);
});
escolherCor('r-preta', 'preta');
$('#comprar-heroi').onclick = () => adicionar(atual.id);
$('#ver-heroi').onclick = () => abrirFicha(atual.id);
document.querySelectorAll('.guia button').forEach((b) => (b.onclick = () => abrirFicha(b.dataset.produto)));

/* ---------- catálogo ---------- */
let filtro = 'todos';
let limite = 12;
for (const [chave, rotulo] of Object.entries(CATEGORIAS)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = rotulo;
  b.setAttribute('aria-pressed', chave === filtro);
  b.onclick = () => {
    filtro = chave;
    limite = 12;
    document.querySelectorAll('#filtros button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    render();
  };
  $('#filtros').append(b);
}

function render() {
  const termos = semAcento($('#busca').value).split(/\s+/).filter(Boolean);
  let lista = PRODUTOS.filter((p) => (filtro === 'todos' || p.cat === filtro) && termos.every((t) => semAcento(`${p.nome} ${CATEGORIAS[p.cat]}`).includes(t)));
  const ordem = $('#ordem').value;
  if (ordem !== 'padrao') {
    const s = ordem === 'menor' ? 1 : -1;
    lista = [...lista].sort((a, b) => (a.preco == null) - (b.preco == null) || s * (a.preco - b.preco));
  }
  $('#contagem').textContent = `${lista.length} ${lista.length === 1 ? 'produto' : 'produtos'}${termos.length ? ' para a sua busca' : ''}`;
  $('#grade').innerHTML = lista.slice(0, limite).map((p) => `
    <li class="produto">
      <button type="button" class="abrir" data-ver="${p.id}">
        <img src="${p.img}" alt="" width="600" height="600" loading="lazy">
        <h3>${p.nome}</h3>
        <span class="valor">${precoHtml(p)}</span>
      </button>
      ${p.preco == null
        ? `<a class="botao botao-linha" target="_blank" rel="noopener" href="${WHATS}${encodeURIComponent('Olá! Qual o preço de: ' + p.nome + '?')}">Perguntar preço</a>`
        : `<button type="button" class="botao botao-comprar" data-add="${p.id}" aria-label="Adicionar ${p.nome} ao carrinho">Adicionar</button>`}
    </li>`).join('') || '<li class="vazio">Nada encontrado. Tente "capa", "isopor" ou "45 L".</li>';
  $('#mais').hidden = lista.length <= limite;
}
$('#grade').addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  const ver = e.target.closest('[data-ver]');
  if (add) adicionar(add.dataset.add);
  else if (ver) abrirFicha(ver.dataset.ver);
});
$('#mais').onclick = () => { limite += 12; render(); };
$('#ordem').onchange = render;
$('#busca').addEventListener('input', () => { limite = 12; render(); });
$('#form-busca').addEventListener('submit', (e) => { e.preventDefault(); $('#catalogo').scrollIntoView(); });

/* ---------- ficha do produto ---------- */
let naFicha;
function abrirFicha(id) {
  const p = porId[id];
  naFicha = id;
  $('#ficha-foto').src = p.img;
  $('#ficha-foto').alt = p.nome;
  $('#ficha-nome').textContent = p.nome;
  $('#ficha-preco').innerHTML = precoHtml(p);
  $('#ficha-itens').innerHTML = detalhesDe(id).map((t) => `<li>${t}</li>`).join('');
  $('#ficha-loja').href = p.url;
  $('#ficha-comprar').hidden = p.preco == null;
  $('#ficha').showModal();
}
$('#ficha-comprar').onclick = () => { $('#ficha').close(); adicionar(naFicha); };

/* ---------- carrinho ---------- */
let carrinho = {};
try {
  const salvo = JSON.parse(localStorage.getItem('bagbrasil-carrinho')) || {};
  for (const [id, q] of Object.entries(salvo)) if (porId[id]?.preco != null && q > 0) carrinho[id] = q;
} catch { /* armazenamento indisponível: carrinho só nesta visita */ }

function desenharCarrinho() {
  const linhas = Object.entries(carrinho);
  const total = linhas.reduce((s, [id, q]) => s + porId[id].preco * q, 0);
  $('#contador').textContent = linhas.reduce((s, [, q]) => s + q, 0);
  $('#total').textContent = brl(total);
  $('#valor-topo').textContent = brl(total);
  $('#itens').innerHTML = linhas.map(([id, q]) => {
    const p = porId[id];
    return `<li><img src="${p.img}" alt=""><div><p>${p.nome}</p><p><strong>${brl(p.preco * q)}</strong></p>
      <div class="qtd"><button type="button" data-id="${id}" data-d="-1" aria-label="Tirar um: ${p.nome}">−</button><span>${q}</span><button type="button" data-id="${id}" data-d="1" aria-label="Pôr mais um: ${p.nome}">+</button></div></div></li>`;
  }).join('') || '<li style="display:block">Seu carrinho está vazio. Feche e escolha um produto.</li>';
  const texto = 'Olá! Quero fazer este pedido:\n' + linhas.map(([id, q]) => `${q}x ${porId[id].nome} (${brl(porId[id].preco)} cada)`).join('\n') + `\nTotal dos produtos: ${brl(total)}`;
  const enviar = $('#enviar-pedido');
  enviar.hidden = !linhas.length;
  enviar.href = WHATS + encodeURIComponent(texto);
  try { localStorage.setItem('bagbrasil-carrinho', JSON.stringify(carrinho)); } catch { /* idem */ }
}
let timer;
function adicionar(id) {
  carrinho[id] = (carrinho[id] || 0) + 1;
  desenharCarrinho();
  $('#aviso').textContent = 'Adicionado ao carrinho';
  $('#aviso').classList.add('visivel');
  clearTimeout(timer);
  timer = setTimeout(() => $('#aviso').classList.remove('visivel'), 2200);
}
$('#itens').addEventListener('click', (e) => {
  const b = e.target.closest('[data-d]');
  if (!b) return;
  const { id, d } = b.dataset;
  carrinho[id] += Number(d);
  if (carrinho[id] < 1) delete carrinho[id];
  desenharCarrinho();
  $(`#itens [data-id="${id}"][data-d="${d}"]`)?.focus();
});
$('#abrir-carrinho').onclick = () => $('#carrinho').showModal();

/* ---------- diálogos e menu ---------- */
document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => {
  const r = d.getBoundingClientRect();
  const fora = e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  if (fora || e.target.closest('[data-fechar]')) d.close();
}));
const menu = $('#menu');
const botaoMenu = $('#botao-menu');
function alternarMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  botaoMenu.setAttribute('aria-expanded', abrir);
}
botaoMenu.onclick = () => alternarMenu(!menu.classList.contains('aberto'));
menu.addEventListener('click', (e) => e.target.closest('a') && alternarMenu(false));
document.addEventListener('keydown', (e) => e.key === 'Escape' && alternarMenu(false));

/* ---------- personalização ---------- */
$('#m-nome').addEventListener('input', (e) => { $('#previa-nome').textContent = e.target.value || 'Pizzaria do Bairro'; });
$('#form-marca').addEventListener('submit', (e) => {
  e.preventDefault();
  const texto = `Olá! Quero um orçamento de personalização.\nNegócio: ${$('#m-nome').value}\nItem: ${$('#m-item').value}\nQuantidade: ${$('#m-qtd').value}`;
  window.open(WHATS + encodeURIComponent(texto), '_blank', 'noopener');
});

/* ---------- carrossel (mesmos banners da loja atual) ---------- */
const B = 'https://cdn.awsli.com.br/1920x1920/1746/1746196/banner/';
const M = 'https://cdn.awsli.com.br/1746/1746196/arquivos/';
const ZAP = 'https://api.whatsapp.com/send?phone=551141052400';
const MAPA = 'https://maps.app.goo.gl/Hqcse4j7SVyMcFg98';
const BANNERS = {
  largo: [
    [B + 'banner-site---1-tl4xz9rpgs.jpg', 'Bag personalizada: peça pelo WhatsApp', ZAP],
    [B + 'banner-site---2---frete-gratis-lpnxkft3p3.jpg', 'Frete grátis: consulte sua região. Válido somente para algumas regiões de São Paulo'],
    [B + 'localiza-o-yxng7nfwxx.jpg', 'Matriz na Av. General Penha Brasil, 257, e loja 2 na Av. Guarapiranga, 1480', MAPA],
  ],
  estreito: [
    [M + 'site-mobile---4.png', 'Bag personalizada: peça pelo WhatsApp', ZAP],
    [M + 'site-mobile---3.png', 'Isopor laminado, bolsão térmico e impermeável', '#catalogo'],
    [M + 'site-mobile---5.png', 'Frete grátis: consulte sua região. Válido somente para algumas regiões de São Paulo'],
    [M + 'banners-mobile-1.png', 'Matriz Zona Norte e loja 2 Zona Sul, com estacionamento', MAPA],
    [M + 'banners-mobile-2.png', 'Endereços: Av. General Penha Brasil, 257, e Av. Guarapiranga, 1480', MAPA],
  ],
};
const trilho = $('#trilho');
const celular = matchMedia('(max-width:760px)');
const semMovimento = matchMedia('(prefers-reduced-motion:reduce)');
let slide = 0;
function irPara(i) {
  const n = trilho.children.length;
  trilho.scrollTo({ left: ((i + n) % n) * trilho.clientWidth, behavior: semMovimento.matches ? 'auto' : 'smooth' });
}
function marcarPonto() {
  [...$('#pontos').children].forEach((p, i) => p.setAttribute('aria-current', i === slide));
}
function montarCarrossel() {
  const lista = BANNERS[celular.matches ? 'estreito' : 'largo'];
  trilho.innerHTML = lista.map(([img, texto, link], i) => {
    const foto = `<img src="${img}" alt="${texto}" ${i ? 'loading="lazy"' : ''}>`;
    if (!link) return `<div class="slide">${foto}</div>`;
    const fora = link.startsWith('#') ? '' : 'target="_blank" rel="noopener"';
    return `<a class="slide" href="${link}" ${fora}>${foto}</a>`;
  }).join('');
  $('#pontos').innerHTML = lista.map((_, i) => `<button type="button" aria-label="Ir para o banner ${i + 1}"></button>`).join('');
  [...$('#pontos').children].forEach((p, i) => (p.onclick = () => irPara(i)));
  slide = 0;
  trilho.scrollLeft = 0;
  marcarPonto();
}
trilho.addEventListener('scroll', () => { slide = Math.round(trilho.scrollLeft / trilho.clientWidth); marcarPonto(); }, { passive: true });
$('#anterior').onclick = () => irPara(slide - 1);
$('#proximo').onclick = () => irPara(slide + 1);
celular.addEventListener('change', montarCarrossel);
montarCarrossel();
// passa sozinho; para quando a pessoa está em cima, com foco ou pediu menos movimento
setInterval(() => {
  if (!semMovimento.matches && !document.hidden && !$('#carrossel').matches(':hover, :focus-within')) irPara(slide + 1);
}, 5000);

/* ---------- carrossel de avaliações ---------- */
const faixa = $('#faixa-aval');
function rolarAvaliacoes(d) {
  const passo = faixa.children[0].offsetWidth + parseFloat(getComputedStyle(faixa).columnGap);
  const fim = faixa.scrollWidth - faixa.clientWidth;
  let x = faixa.scrollLeft + d * passo;
  if (d > 0 && faixa.scrollLeft >= fim - 5) x = 0;
  if (d < 0 && faixa.scrollLeft <= 5) x = fim;
  faixa.scrollTo({ left: x, behavior: semMovimento.matches ? 'auto' : 'smooth' });
}
$('#aval-anterior').onclick = () => rolarAvaliacoes(-1);
$('#aval-proximo').onclick = () => rolarAvaliacoes(1);
setInterval(() => {
  if (!semMovimento.matches && !document.hidden && !$('.avaliacoes').matches(':hover, :focus-within')) rolarAvaliacoes(1);
}, 5000);

render();
desenharCarrinho();
