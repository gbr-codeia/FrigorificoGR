(() => {
  const $ = (s) => document.querySelector(s);
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const passo = (p) => (p.unidade === "kg" ? 0.1 : 1); // kg: 100 g por clique
  const arred = (q) => Math.round(q * 1000) / 1000;
  const fmtKg = (q) => (q < 1 ? `${Math.round(q * 1000)} g` : `${q.toLocaleString("pt-BR", { maximumFractionDigits: 3 })} kg`);
  const fmtQtd = (p, q) => (p.unidade === "kg" ? fmtKg(q) : `${q} un`);
  const fmtCurto = (p, q) => (p.unidade !== "kg" ? q : q < 1 ? `${Math.round(q * 1000)}g` : q.toLocaleString("pt-BR", { maximumFractionDigits: 2 }));
  const PESOS = [250, 500, 1000, 1500, 2000]; // atalhos em gramas
  const icone = (p) => (CATEGORIAS.find((c) => c.id === p.categoria) || {}).icone || "🥩";
  const foto = (p) => (p.imagem ? `<img src="${p.imagem}" alt="${p.nome}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${icone(p)}'))">` : icone(p));
  const KITS_ = (typeof KITS !== "undefined" ? KITS : []).map((k) => ({ ...k, categoria: "kits", unidade: "un" }));
  const TODOS = [...PRODUTOS, ...KITS_];
  const porId = (id) => TODOS.find((p) => p.id === id);
  // "600g Costela" -> ["600g", "Costela"]
  const partesItem = (t) => { const m = t.match(/^(\d+[.,]?\d*\s?(?:kg|g)|\d+\s+\S+)\s+(.*)$/i); return m ? [m[1], m[2]] : ["", t]; };
  const listaItens = (k) => k.itens.map((t) => { const [q, n] = partesItem(t); return `<li><b>${q.replace(/\s*pacotes?/i, " pct")}</b>${n}</li>`; }).join("");

  // ---------- Estado ----------
  let carrinho = {};
  try { carrinho = JSON.parse(localStorage.getItem("gr_carrinho")) || {}; } catch (e) {}
  for (const id in carrinho) if (!porId(+id)) delete carrinho[id];
  let categoria = "todos";
  let busca = "";
  const salvar = () => { try { localStorage.setItem("gr_carrinho", JSON.stringify(carrinho)); } catch (e) {} };

  // ---------- Textos da loja ----------
  document.title = `${LOJA.nome} | Loja Online`;
  $("#nomeLoja").textContent = LOJA.nome;
  $("#slogan").textContent = LOJA.slogan;
  $("#rodapeNome").textContent = LOJA.nome;
  $("#rodapeCidade").textContent = LOJA.cidade;
  if (LOJA.desde) $("#bannerDesde").textContent = LOJA.desde; else $("#bannerDesde").parentElement.hidden = true;
  $("#bannerEntrega").textContent = LOJA.textoEntrega ? `Entrega ${LOJA.textoEntrega.replace(/\s*\(.*\)/, "")}*` : "Peça online, receba em casa";
  $("#linkInsta").href = LOJA.instagram;
  const comCredito = PRODUTOS.filter((p) => p.imagem && p.credito);
  $("#creditos").hidden = !comCredito.length;
  $("#listaCreditos").innerHTML = comCredito.map((p) => `<li>${p.nome}: ${p.credito}</li>`).join("");
  $("#campoPagamento").innerHTML = LOJA.pagamentos.map((p) => `<option>${p}</option>`).join("");

  // ---------- Categorias ----------
  const cats = [{ id: "todos", nome: "Todos", icone: "🛒" }, ...CATEGORIAS];
  const navCat = $("#categorias");
  navCat.innerHTML = cats.map((c) => `<button class="cat${c.chamada ? " cat-chamada" : ""}" data-cat="${c.id}"><i>${c.icone}${c.chamada ? `<span class="cat-tag">${c.chamada}</span>` : ""}</i>${c.nome}</button>`).join("");
  navCat.addEventListener("click", (e) => {
    const b = e.target.closest(".cat"); if (!b) return;
    categoria = b.dataset.cat; render();
    if (categoria === "kits") navCat.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  // ---------- Sobre o açougue ----------
  const fmtHora = (h) => h.replace(/^0/, "").replace(":00", "h").replace(":", "h");
  if (LOJA.endereco) {
    $("#sobreTexto").textContent = LOJA.sobre || "";
    $("#sobreExtra").textContent = LOJA.tambemTemos || "";
    $("#diferenciais").innerHTML = (LOJA.diferenciais || []).map((d) => `<li>${d}</li>`).join("");
    $("#infoEndereco").textContent = LOJA.endereco;
    $("#infoMapa").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOJA.endereco)}`;
    $("#infoHorarios").innerHTML = (LOJA.horarios || []).map((h) => `<li><span>${h.texto}</span><b>${fmtHora(h.abre)} às ${fmtHora(h.fecha)}</b></li>`).join("");
    $("#infoTel").textContent = LOJA.telefone || "";
    $("#infoCel").textContent = LOJA.celular || "";
    $("#infoWhats").href = `https://wa.me/${LOJA.whatsapp}`;
    // Aberto agora? (horário de Goiânia)
    try {
      const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
        .formatToParts(new Date()).map((x) => [x.type, x.value]));
      const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
      const agora = (+p.hour % 24) * 60 + +p.minute, min = (t) => +t.slice(0, 2) * 60 + +t.slice(3);
      const hoje = (LOJA.horarios || []).find((h) => h.dias.includes(dia));
      const aberto = hoje && agora >= min(hoje.abre) && agora < min(hoje.fecha);
      $("#statusLoja").textContent = aberto ? `Aberto agora · até ${fmtHora(hoje.fecha)}` : "Fechado agora";
      $("#statusLoja").classList.add(aberto ? "aberto" : "fechado");
    } catch (e) {}
  } else $("#sobre").hidden = true;

  // Balão chamando para o catálogo de kits
  const balao = $("#balaoKits");
  if (KITS_.length) {
    $("#balaoPreco").textContent = brl(Math.min(...KITS_.map((k) => k.preco)));
    balao.querySelector("b").nextSibling.textContent = ` ${KITS_.length} kits a partir de `;
  }
  const posicionaSeta = () => {
    const chip = navCat.querySelector('[data-cat="kits"] i'); if (!chip || balao.hidden) return;
    const c = chip.getBoundingClientRect(), b = balao.getBoundingClientRect();
    const x = Math.min(Math.max(c.left + c.width / 2 - b.left, 24), b.width - 24);
    $("#balaoSeta").style.left = `${x}px`;
  };
  navCat.addEventListener("scroll", posicionaSeta, { passive: true });
  addEventListener("resize", posicionaSeta);
  balao.addEventListener("click", () => { categoria = "kits"; render(); navCat.scrollIntoView({ behavior: "smooth", block: "start" }); });

  $("#verKits").addEventListener("click", (e) => {
    e.preventDefault(); categoria = "kits"; render();
    navCat.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#busca").addEventListener("input", (e) => { busca = e.target.value.trim().toLowerCase(); render(); });

  // ---------- Cards ----------
  const card = (p) => {
    const q = carrinho[p.id];
    return `<article class="card" data-id="${p.id}">
      <div class="thumb">${foto(p)}</div>
      <div class="card-corpo">
        <h4>${p.nome}</h4>
        <div class="card-rodape">
          <span class="preco">${brl(p.preco)}<small>/${p.unidade}</small></span>
          <button class="add ${q ? "no-carrinho" : ""}" data-add="${p.id}" aria-label="Adicionar">${q ? fmtCurto(p, q) : "+"}</button>
        </div>
      </div></article>`;
  };

  // ---------- Kits ----------
  const botaoKit = (k) => {
    const q = carrinho[k.id];
    return `<button class="btn btn-kit ${q ? "no-carrinho" : ""}" data-add="${k.id}">${q ? `${q} no carrinho` : "Adicionar kit"}</button>`;
  };
  const kitCard = (k) => `<article class="kit" data-id="${k.id}">
      <div class="kit-foto">${foto(k)}<span class="kit-num">${k.numero}</span>${k.selo ? `<span class="kit-selo">${k.selo}</span>` : ""}</div>
      <div class="kit-corpo">
        <h3>${k.nome}</h3>
        <ul class="kit-itens">${listaItens(k)}</ul>
        <div class="kit-rodape"><span class="kit-preco">${brl(k.preco)}</span>${botaoKit(k)}</div>
      </div></article>`;
  const kitDestaque = (k) => `<article class="kit kit-destaque" data-id="${k.id}">
      <div class="kit-foto">${foto(k)}<span class="kit-num">${k.numero}</span></div>
      <div class="kit-corpo">
        <span class="kit-eyebrow">Kit em destaque${k.selo ? ` · ${k.selo}` : ""}</span>
        <h3>${k.nome}</h3>
        <ul class="kit-itens">${listaItens(k)}</ul>
        <div class="kit-rodape"><span class="kit-preco">${brl(k.preco)}</span>${botaoKit(k)}</div>
      </div></article>`;

  function render() {
    navCat.querySelectorAll(".cat").forEach((b) => b.classList.toggle("ativo", b.dataset.cat === categoria));
    const casa = (p) => !busca || [p.nome, ...(p.itens || [])].join(" ").toLowerCase().includes(busca);
    const kits = KITS_.filter(casa);
    const mostraKits = categoria === "kits"; // kits só aparecem na aba "Kits"
    $("#secKits").hidden = !mostraKits;
    const dest = !busca ? kits.find((k) => k.destaque) : null;
    $("#kitDestaque").innerHTML = dest ? kitDestaque(dest) : "";
    $("#kits").innerHTML = kits.filter((k) => k !== dest).map(kitCard).join("");
    const filtrados = PRODUTOS.filter((p) => (categoria === "todos" || p.categoria === categoria) && casa(p));
    $("#lista").innerHTML = filtrados.map(card).join("");
    $("#produtos").hidden = mostraKits;
    $("#banner").hidden = mostraKits;
    $("#sobre").hidden = !LOJA.endereco || categoria !== "todos" || !!busca;
    $("#balaoKits").hidden = mostraKits || !KITS_.length;
    requestAnimationFrame(posicionaSeta);
    $("#vazioKits").hidden = !mostraKits || kits.length > 0;
    $("#vazio").hidden = filtrados.length > 0;
    const filtrando = categoria !== "todos" || busca;
    $("#secDestaques").hidden = filtrando;
    $("#destaques").innerHTML = PRODUTOS.filter((p) => p.destaque).map(card).join("");
    $("#tituloLista").textContent = busca ? `Resultados para "${busca}"`
      : categoria === "todos" ? "Todos os produtos" : cats.find((c) => c.id === categoria).nome;
    renderCarrinho();
  }

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      e.stopPropagation(); const p = porId(+add.dataset.add);
      if (carrinho[p.id]) abrirProduto(p); else { carrinho[p.id] = 1; salvar(); render(); }
      return;
    }
    const c = e.target.closest(".card, .kit");
    if (c) abrirProduto(porId(+c.dataset.id));
  });

  // + / − no carrinho (kg: 100 g por clique)
  function alterar(p, sinal) {
    const novo = arred((carrinho[p.id] || 0) + sinal * passo(p));
    if (novo <= 0) delete carrinho[p.id]; else carrinho[p.id] = novo;
    salvar(); render();
  }

  // ---------- Modal produto ----------
  let mp = null, mpQtd = 1;
  function abrirProduto(p) {
    mp = p; mpQtd = carrinho[p.id] || 1;
    $("#mpPesos").hidden = p.unidade !== "kg";
    $("#mpGramas").value = "";
    $("#mpImg").innerHTML = foto(p);
    $("#mpTag").textContent = p.categoria === "kits" ? (p.selo || `Kit ${p.numero}`) : p.destaque ? "Mais vendido" : "";
    $("#mpItens").hidden = !p.itens;
    $("#mpItens").innerHTML = p.itens ? listaItens(p) : "";
    $("#mpNome").textContent = p.nome;
    $("#mpPreco").textContent = p.categoria === "kits" ? brl(p.preco) : `${brl(p.preco)} / ${p.unidade}`;
    $("#mpDesc").textContent = p.descricao || "";
    atualizaMp(); abrir("#modalProduto");
  }
  function atualizaMp() {
    $("#mpQtd").textContent = fmtQtd(mp, mpQtd);
    $("#mpChips").innerHTML = PESOS.map((g) =>
      `<button type="button" class="chip ${Math.round(mpQtd * 1000) === g ? "ativo" : ""}" data-g="${g}">${fmtKg(g / 1000)}</button>`).join("");
    $("#mpAdd").textContent = `${carrinho[mp.id] ? "Atualizar" : "Adicionar"} · ${brl(mp.preco * mpQtd)}`;
  }
  $("#mpMenos").onclick = () => { mpQtd = Math.max(passo(mp), arred(mpQtd - passo(mp))); $("#mpGramas").value = ""; atualizaMp(); };
  $("#mpMais").onclick = () => { mpQtd = arred(mpQtd + passo(mp)); $("#mpGramas").value = ""; atualizaMp(); };
  $("#mpChips").addEventListener("click", (e) => {
    const c = e.target.closest("[data-g]"); if (!c) return;
    mpQtd = +c.dataset.g / 1000; $("#mpGramas").value = ""; atualizaMp();
  });
  $("#mpGramas").addEventListener("input", (e) => {
    const g = Math.round(+e.target.value);
    if (g >= 50 && g <= 50000) { mpQtd = g / 1000; atualizaMp(); }
  });
  $("#mpAdd").onclick = () => { carrinho[mp.id] = mpQtd; salvar(); render(); fechar(); };

  // ---------- Carrinho ----------
  const total = () => Object.entries(carrinho).reduce((s, [id, q]) => s + porId(+id).preco * q, 0);

  function renderCarrinho() {
    const ids = Object.keys(carrinho);
    $("#abrirCarrinho").hidden = ids.length === 0;
    $("#fabQtd").textContent = ids.length;
    $("#fabTotal").textContent = brl(total());
    $("#total").textContent = brl(total());
    $("#itens").innerHTML = ids.map((id) => {
      const p = porId(+id), q = carrinho[id];
      return `<li class="item">
        <div class="mini">${foto(p)}</div>
        <div class="item-info"><b>${p.nome}</b><small>${brl(p.preco)}/${p.unidade} · ${brl(p.preco * q)}</small></div>
        <div class="qtd"><button data-menos="${id}">−</button><span>${fmtQtd(p, q)}</span><button data-mais="${id}">+</button></div>
      </li>`;
    }).join("");
    if (!ids.length && !$("#modalCarrinho").hidden) fechar();
  }
  $("#itens").addEventListener("click", (e) => {
    const m = e.target.closest("[data-menos]"), M = e.target.closest("[data-mais]");
    if (m) alterar(porId(+m.dataset.menos), -1);
    if (M) alterar(porId(+M.dataset.mais), 1);
  });
  $("#abrirCarrinho").onclick = () => abrir("#modalCarrinho");

  const form = $("#formPedido");
  const syncTipo = () => {
    const entrega = form.tipo.value === "Entrega";
    $("#campoEndereco").hidden = !entrega;
    $("#campoEndereco").required = entrega;
  };
  form.addEventListener("change", syncTipo); syncTipo();
  try { const d = JSON.parse(localStorage.getItem("gr_cliente")) || {}; form.nome.value = d.nome || ""; form.endereco.value = d.endereco || ""; } catch (e) {}

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    try { localStorage.setItem("gr_cliente", JSON.stringify({ nome: f.nome, endereco: f.endereco })); } catch (err) {}
    const linhas = Object.entries(carrinho).map(([id, q]) => {
      const p = porId(+id);
      return `• ${fmtQtd(p, q)} - ${p.nome} (${brl(p.preco * q)})`;
    });
    const msg = [
      `*Novo pedido - ${LOJA.nome}*`, "",
      ...linhas, "",
      `*Total estimado:* ${brl(total())}`,
      f.tipo === "Entrega" ? `Taxa de entrega: ${LOJA.taxaEntrega ? brl(LOJA.taxaEntrega) : LOJA.textoEntrega || "a combinar"}` : null,
      "",
      `*Nome:* ${f.nome}`,
      `*${f.tipo}*${f.tipo === "Entrega" ? `: ${f.endereco}` : ""}`,
      `*Pagamento:* ${f.pagamento}`,
      f.obs ? `*Obs:* ${f.obs}` : null,
    ].filter((l) => l !== null).join("\n");
    window.open(`https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  });

  // ---------- Modais ----------
  function abrir(sel) { $(sel).hidden = false; document.body.style.overflow = "hidden"; }
  function fechar() { document.querySelectorAll(".overlay").forEach((o) => (o.hidden = true)); document.body.style.overflow = ""; }
  document.querySelectorAll(".overlay").forEach((o) => o.addEventListener("click", (e) => {
    if (e.target === o || e.target.closest("[data-fechar]")) fechar();
  }));
  document.addEventListener("keydown", (e) => e.key === "Escape" && fechar());

  render();
})();
