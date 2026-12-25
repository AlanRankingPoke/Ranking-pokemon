const P = "Imagens/";
const S = "Imagens/Sprites/";
const C = "Imagens/Conquistas/";

const sprite = (nome, arquivo, alternativas = []) => ({ nome, arquivo, alternativas });
const treinador = (nome, pokemon, pontos, pokemonsPrincipais = []) => ({
  nome, pokemon, pontos, imagem: P + nome + ".webp", pokemonsPrincipais
});

const INSIGNIAS = {
  dragao: { nome: "Dragão", arquivo: "Dragão" },
  lutador: { nome: "Lutador", arquivo: "Lutador" },
  pedra: { nome: "Pedra", arquivo: "Pedra" },
  eletrico: { nome: "Elétrico", arquivo: "Eletrico" },
  gelo: { nome: "Gelo", arquivo: "Gelo" },
  planta: { nome: "Planta", arquivo: "Planta" },
  valley: { nome: "Valley", arquivo: "Valley" }
};

const CAMPEONATOS = {
  iniciantes: { nome: "Campeonato de Iniciantes", arquivo: "Campeonato de Iniciantes" },
  punhos: { nome: "Punhos de Ferro", arquivo: "Punhos de Ferro" },
  festival: { nome: "Festival Pokémon", arquivo: "Festival Pokémon" },
  primavera: { nome: "Campeonato de Primavera", arquivo: "Campeonato de primavera" }
};

// Campeonato: 0 = participou sem pódio; 1 = campeão; 2 = vice; 3 = terceiro.
// Ausência da chave significa que o jogador não participou.
const CONQUISTAS = {
  Bibi: { insignias: ["lutador", "planta", "pedra", "valley", "eletrico"], campeonatos: { iniciantes: 0, punhos: 2, festival: 0, primavera: 0 } },
  Hana: { insignias: ["planta", "dragao", "lutador", "valley", "gelo"], campeonatos: { iniciantes: 0, punhos: 0, festival: 1, primavera: 0 } },
  Hiro: { insignias: ["planta", "pedra", "valley", "eletrico"], campeonatos: { iniciantes: 1, punhos: 3, festival: 2, primavera: 3 } },
  Verso: { insignias: ["lutador", "planta", "valley", "eletrico", "pedra"], campeonatos: { iniciantes: 2, punhos: 1, festival: 0, primavera: 2 } },
  Match: { insignias: ["lutador", "planta", "dragao", "valley"], campeonatos: { iniciantes: 3, festival: 3, primavera: 0 } },
  Kuran: { insignias: ["dragao", "planta", "pedra", "gelo", "lutador"], campeonatos: { punhos: 0, festival: 0, primavera: 1 } }
};

const RIVALIDADES = {
  Hana: `Desde o primeiro dia na Academia Pokémon, Hana e Hiro construíram uma rivalidade marcada por provocações e batalhas intensas. Com duas vitórias para cada lado, o placar permanece empatado em 2 a 2, e nenhum dos dois parece disposto a ceder.

Curiosamente, Hana também considera a lendária treinadora Cynthia sua rival. O motivo? Ninguém sabe ao certo, e Hana não parece interessado em explicar.`,
  Hiro: `Para Hiro, rivalidade não é uma questão de quantidade, mas de importância. Desde os primeiros dias na Academia Pokémon, Hana se tornou seu maior adversário, protagonizando confrontos intensos e uma disputa que atualmente está empatada em 2 a 2.

Hiro não reconhece nenhum outro treinador como rival. Para ele, esse posto pertence exclusivamente a Hana.`,
  Bibi: `A rivalidade entre Bibi e Ryo nasceu no primeiro campeonato em que se enfrentaram. Desde então, os dois desenvolveram uma relação curiosa: grandes amigos fora das arenas, mas adversários determinados quando uma batalha começa.

Com Lucia Stone, a história é diferente. Após os acontecimentos do Festival Pokémon, Bibi carrega um desejo de vingança e espera ansiosamente pela oportunidade de uma revanche.

Já Hiro entrou nessa lista por um motivo inusitado: o Quilladin de Bibi desenvolveu sua própria rivalidade com ele. E, aparentemente, Bibi decidiu comprar a briga de seu Pokémon!`,
  Kuran: `Até o momento, Kuran não reconheceu nenhum treinador como seu rival. Em sua visão, ninguém demonstrou ser digno de ocupar esse posto.`,
  Verso: `Verso ainda não anunciou nenhuma rivalidade oficial. Para ele, nenhum treinador provou merecer esse título. Resta saber quem será capaz de mudar sua opinião.`,
  Match: `Match não considera ninguém seu rival atualmente. Até agora, nenhum adversário conseguiu conquistar esse reconhecimento.`
};

// Ranking atualizado em 25/12/2026. Posições mundiais oficiais, com lacunas
// para treinadores que ainda não estão cadastrados no site.
const treinadores = [
  // Classificados para o Mundial
  { ...treinador("Red", "Mega Charizard X", 610, [sprite("Mega Charizard X", "Zard X Red"), sprite("Tyranitar", "Tyranitar Red"), sprite("Espeon", "Espeon Red")]), posicaoOficial: 1 },
  { ...treinador("Cynthia", "Mega Garchomp", 601, [sprite("Mega Garchomp", "Chomp Cynthia"), sprite("Lucario", "Lucario Cynthia"), sprite("Spiritomb", "Spritomb Cynthia")]), posicaoOficial: 2 },
  { ...treinador("Ash", "Mega Lucario", 592, [sprite("Greninja", "Greninja Ash"), sprite("Infernape", "Infernape Ash"), sprite("Pikachu", "Pikachu Ash")]), posicaoOficial: 3 },
  { ...treinador("Yellow", "Mega Raichu Y", 584, [sprite("Mega Raichu Y", "Mega Raichu Y Y"), sprite("Golisopod", "Golisopod Y"), sprite("Rhyperior", "Rhyperior Y")]), posicaoOficial: 4 },
  { ...treinador("Callen", "Greninja Forma Callen", 575, [sprite("Mega Greninja", "Mega greninja Kallen"), sprite("Delphox", "Delphox Kallen"), sprite("Chesnaught", "Chesnaught Kallen")]), posicaoOficial: 5 },
  { ...treinador("Ethan", "Mega Typhlosion", 566, [sprite("Typhlosion", "typlosion Ethan"), sprite("Donphan", "Donphan Ethan"), sprite("Heracross", "Heracross Ethan")]), posicaoOficial: 6 },
  { ...treinador("Alder", "Mega Volcarona", 558, [sprite("Volcarona", "Volcarona Alder"), sprite("Bouffalant", "bouffalant Alder"), sprite("Amoonguss", "amoonguss Alder")]), posicaoOficial: 7 },
  { ...treinador("Alain", "Mega Charizard X", 549, [sprite("Mega Charizard X", "Zard X Alain"), sprite("Metagross", "Metagross Alain"), sprite("Weavile", "Weavile Alain")]), posicaoOficial: 8 },
  { ...treinador("Leaf", "Mega Venusaur", 544), imagem: P + "Leaf.jpg", posicaoOficial: 9 },
  { ...treinador("Blue", "Mega Blastoise", 531, [sprite("Mega Blastoise", "Mega Blastoise Blue"), sprite("Arcanine", "Arcanine Blue"), sprite("Scizor", "scizor Blue")]), posicaoOficial: 10 },

  // Classificados para as qualificatórias
  { ...treinador("Iris", "Mega Haxorus", 514), posicaoOficial: 11 },
  { ...treinador("Silver", "Mega Gengar", 505), posicaoOficial: 12 },
  { ...treinador("Paul", "Mega Electivire", 496), posicaoOficial: 13 },
  { ...treinador("N", "Mega Zoroark", 488), posicaoOficial: 14 },
  { ...treinador("Lucas", "Mega Infernape", 478), imagem: P + "Lucas.jpg", posicaoOficial: 15 },
  { ...treinador("Gladion", "Mega Lycanroc", 455, [sprite("Mega Lycanroc", "Lyncarock Gladion"), sprite("Meowscarada", "Meowscarada Gladion"), sprite("Porygon-Z", "Porygon Z Gladion", ["Porygon-Z Gladion", "Porygon z Gladion", "PorygonZ Gladion", "porygon z Gladion", "porygon-z Gladion", "Porygon  Z Gladion"])]), imagem: P + "Gladion.jpg", posicaoOficial: 16 },
  { ...treinador("Hilda", "Mega Emboar", 452), imagem: P + "Hilda.jpg", posicaoOficial: 17 },
  { ...treinador("Brendon", "Mega Sceptile", 447), imagem: P + "Brendon.jpg", posicaoOficial: 18 },
  { ...treinador("Blaze", "Mega Arcanine", 444), posicaoOficial: 19 },
  { ...treinador("Rosa", "Mega Serperior", 438), imagem: P + "Rosa.jpg", posicaoOficial: 20 },
  { ...treinador("Ritchie", "Mega Raichu X", 432), imagem: P + "Ritchie.jpg", posicaoOficial: 21 },
  { ...treinador("Lance", "Mega Dragonite", 426), posicaoOficial: 22 },
  { ...treinador("Drew", "Mega Flygon", 426), posicaoOficial: 23 },
  { ...treinador("Bea", "Mega Hitmontop", 403), posicaoOficial: 25 },
  { ...treinador("Miriam", "Mega Empoleon", 369), posicaoOficial: 26 },
  { ...treinador("Marnie", "Mega Grimmsnarl", 365), posicaoOficial: 27 },
  { ...treinador("Sawyer", "Mega Sceptile", 360), posicaoOficial: 28 },

  // Novos NPCs — fotos JPG
  { ...treinador("Carmine", "Mega Mightyena", 355), imagem: P + "Carmine.jpg", posicaoOficial: 29 },
  { ...treinador("Glória", "Mega Inteleon", 350), imagem: P + "Gloria.jpg", posicaoOficial: 30 },
  { ...treinador("Crystal", "Mega Xatu", 345), imagem: P + "Crystal.jpg", posicaoOficial: 31 },
  { ...treinador("Lyra", "Mega Meganium", 340), imagem: P + "Lyra.jpg", posicaoOficial: 32 },
  { ...treinador("Sonia", "Mega Boltund", 335), imagem: P + "Sonia.jpg", posicaoOficial: 33 },
  { ...treinador("Lacey", "Mega Excadrill", 330), imagem: P + "Lacey.jpg", posicaoOficial: 34 },
  { ...treinador("Kieran", "Mega Dragonite", 325), imagem: P + "Kieran.jpg", posicaoOficial: 35 },
  { ...treinador("Crispin", "Mega Houndoom", 320), imagem: P + "Crispin.jpg", posicaoOficial: 36 },
  { ...treinador("Tyson", "Mega Metagross", 315), imagem: P + "Tyson.jpg", posicaoOficial: 37 },
  { ...treinador("Virgil", "Mega Eevee", 310), imagem: P + "Virgil.jpg", posicaoOficial: 38 },
  { ...treinador("Nemona", "Mega Medicham", 305), imagem: P + "Nemona.jpg", posicaoOficial: 39 },
  { ...treinador("Lillie", "Mega Raichu X", 300), imagem: P + "Lillie.jpg", posicaoOficial: 40 },

  // Lorelei
  { ...treinador("Lorelei", "Mega Aurorus", 295), posicaoOficial: 41 },

  // Jogadores da campanha
  { ...treinador("Verso", "Mega Typhlosion", 285, [sprite("Donphan", "donphan Verso"), sprite("Typhlosion", "Typlosion Verso"), sprite("Whimsicott", "whimscott Verso", ["whimsicott Verso", "Whimsicott Verso", "Whimscott Verso", "whimscot Verso", "whimsicott verso"]), sprite("Bewear", "Bewear Verso")]), jogador: true, posicaoOficial: 42 },
  { ...treinador("Hiro", "Greninja", 272, [sprite("Decidueye", "decidueye Hiro"), sprite("Gabite", "Gabite Hiro"), sprite("Greninja", "Greninja Hiro"), sprite("Larvesta", "Larvesta Hiro"), sprite("Metang", "Metang Hiro")]), jogador: true, posicaoOficial: 43 },
  { ...treinador("Kuran", "Feraligatr", 265, [sprite("Bellibolt", "bellibolt Kuran"), sprite("Feraligatr", "Feralighator Kuran"), sprite("Grovyle", "Groavyle Kuran"), sprite("Infernape", "infernape Kuran"), sprite("Noibat", "Noibat Kuran"), sprite("Ursaring", "Ursaring Kuran")]), jogador: true, posicaoOficial: 44 },
  { ...treinador("Bibi", "Charizard", 250, [sprite("Azumarill", "Azulmaril Bibi", ["Azumarill Bibi"]), sprite("Charizard", "Charizard Bibi"), sprite("Pikachu", "Pikachu bibi"), sprite("Quilladin", "Quiladin Bibi"), sprite("Rockruff", "rockruff Bibi"), sprite("Vivillon", "Vivillon Bibi")]), jogador: true, posicaoOficial: 45 },
  { ...treinador("Match", "Cinderace", 248, [sprite("Cinderace", "cinderace Match"), sprite("Delphox", "Delphox Match"), sprite("Rotom-Heat", "rotom-heat Match"), sprite("Turtonator", "turtonator Match")]), jogador: true, posicaoOficial: 46 },
  { ...treinador("Hana", "Mega Swampert", 227, [sprite("Mega Swampert", "Mega swampert Hana"), sprite("Scovillain", "scovillain Hana"), sprite("Sylveon", "sylveon Hana"), sprite("Corviknight", "corviknight Hana")]), jogador: true, posicaoOficial: 47 },

  // Demais NPCs
  { ...treinador("Bruno suzuky", "Mega Blaziken", 220), imagem: P + "Bruno suzuky.png", posicaoOficial: 48 },
  { ...treinador("Maya", "Mega Empoleon", 218), imagem: P + "Maya.png", posicaoOficial: 49 },
  { ...treinador("Leon Filho", "Mega Charizard Y", 217), imagem: P + "Leon Filho.png", posicaoOficial: 50 },
  { ...treinador("Lumi", "Mega Claydol", 216), imagem: P + "Lumi.png", posicaoOficial: 51 },
  { ...treinador("Liora", "Mega Poliwrath", 215), imagem: P + "Liora.webp", posicaoOficial: 52 },
  { ...treinador("Arkyn", "Mega Samurott", 210), imagem: P + "Arkyn.webp", posicaoOficial: 53 },
  { ...treinador("Ryo", "Mega Lucario", 188), imagem: P + "Ryo.webp", posicaoOficial: 89 },
  { ...treinador("Yhgom", "Mega Flygon", 172), imagem: P + "Yhgom.webp", posicaoOficial: 90 },
  { ...treinador("Hyuuga", "Greninja Hyuuga", 168), imagem: P + "Hyuuga.webp", posicaoOficial: 104 },
  { ...treinador("Lucia Stone", "Mega Incineroar", 134), imagem: P + "Lúcia Stone.webp", posicaoOficial: 124 }
];

// Posições oficiais do ranking mundial: há outros treinadores não cadastrados.
// NÃO renumerar os cards em sequência. Manter as posições oficiais.
// As pontuações permanecem registradas, mas não substituem a posição oficial.
treinadores.sort((a, b) =>
  (a.posicaoOficial ?? Infinity) - (b.posicaoOficial ?? Infinity) || b.pontos - a.pontos
);

const ranking = document.getElementById("ranking");
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const extensoesSprites = [".gif", ".png", ".webp", ".jpg", ".jpeg"];
const extensoesConquistas = [".png", ".webp", ".jpg", ".jpeg", ".gif"];

function caminhosImagem(pasta, nomes, extensoes) {
  return nomes.flatMap(nome => extensoes.map(ext => pasta + nome + ext));
}

function carregarImagem(img, caminhos) {
  let tentativa = 0;
  img.onerror = () => {
    tentativa++;
    if (tentativa < caminhos.length) img.src = caminhos[tentativa];
    else {
      img.onerror = null;
      img.alt = "Imagem não encontrada";
      console.warn("Imagem não encontrada:", caminhos);
    }
  };
  if (caminhos.length) img.src = caminhos[0];
}

function configurarImagens(painel, t, aba) {
  if (aba === "pokemons") {
    const lista = t.pokemonsPrincipais || [];
    painel.querySelectorAll(".mini-card img").forEach((img, i) => {
      const p = lista[i];
      if (!p) return;
      carregarImagem(img, caminhosImagem(S, [p.arquivo, ...(p.alternativas || [])], extensoesSprites));
    });
  }
  if (aba === "conquistas") {
    painel.querySelectorAll("img[data-conquista]").forEach(img => {
      carregarImagem(img, caminhosImagem(C, [img.dataset.conquista], extensoesConquistas));
    });
  }
}

function faixa(titulo, descricao, classe) {
  const li = document.createElement("li");
  li.className = "faixa-ranking " + classe;
  li.innerHTML = `<strong>${titulo}</strong><span>${descricao}</span>`;
  ranking.appendChild(li);
}

function resultadoCampeonato(posicao) {
  if (posicao === 0) return { texto: "Participou — Sem pódio", cor: "#9ca3af" };
  return ({
    1: { texto: "🥇 1º lugar — Campeão", cor: "#f5c542" },
    2: { texto: "🥈 2º lugar — Vice-campeão", cor: "#c4ccd8" },
    3: { texto: "🥉 3º lugar", cor: "#d9945b" }
  })[posicao] || { texto: `${posicao}º lugar`, cor: "#9ca3af" };
}

function conteudoConquistas(t) {
  const dados = CONQUISTAS[t.nome] || { insignias: [], campeonatos: {} };
  const insignias = dados.insignias.map(id => INSIGNIAS[id]).filter(Boolean);
  const campeonatos = Object.entries(dados.campeonatos)
    .filter(([id]) => CAMPEONATOS[id])
    .map(([id, posicao]) => ({ ...CAMPEONATOS[id], posicao }));

  const galeriaInsignias = insignias.length ? `
    <div class="galeria">
      ${insignias.map(insignia => `
        <div class="mini-card">
          <img data-conquista="${esc(insignia.arquivo)}" alt="Insígnia ${esc(insignia.nome)}" loading="lazy">
          <span>${esc(insignia.nome)}</span>
        </div>`).join("")}
    </div>` : `<p class="vazio">Nenhuma insígnia conquistada ainda.</p>`;

  const galeriaCampeonatos = campeonatos.length ? `
    <div class="lista-campeonatos">
      ${campeonatos.map(c => {
        const resultado = resultadoCampeonato(c.posicao);
        return `<div class="card-campeonato" style="display:flex;align-items:center;gap:14px;padding:12px;margin-bottom:12px;border:1px solid ${resultado.cor}77;border-left:4px solid ${resultado.cor};border-radius:12px;background:rgba(128,128,128,0.07);">
          <img data-conquista="${esc(c.arquivo)}" alt="${esc(c.nome)}" loading="lazy" style="width:85px;height:85px;object-fit:contain;flex-shrink:0;">
          <div style="display:flex;flex-direction:column;gap:7px;min-width:0;">
            <strong style="font-size:15px;overflow-wrap:anywhere;">${esc(c.nome)}</strong>
            <span style="color:${resultado.cor};font-weight:bold;font-size:13px;">${esc(resultado.texto)}</span>
          </div>
        </div>`;
      }).join("")}
    </div>` : `<p class="vazio">Nenhuma participação em campeonatos registrada.</p>`;

  return `<div class="bloco-conquistas">
    <h3>🎖️ Insígnias Conquistadas</h3>${galeriaInsignias}
    <h3 style="margin-top:24px;">🏆 Histórico de Campeonatos</h3>${galeriaCampeonatos}
  </div>`;
}

function conteudoRivalidades(t) {
  const historia = RIVALIDADES[t.nome];
  if (!historia) return `<p class="vazio">As rivalidades deste treinador serão reveladas em breve.</p>`;
  return `<div class="caixa-rivalidade" style="padding:16px;border-radius:12px;border:1px solid rgba(150,150,150,0.3);background:rgba(128,128,128,0.08);line-height:1.75;font-size:14px;white-space:pre-line;overflow-wrap:break-word;">${esc(historia)}</div>`;
}

function conteudo(t, aba) {
  if (aba === "pokemons") {
    const lista = t.pokemonsPrincipais || [];
    return lista.length ? `<div class="galeria">${lista.map(p => `
      <div class="mini-card"><img alt="${esc(p.nome)}" loading="lazy"><span>${esc(p.nome)}</span></div>
    `).join("")}</div>` : `<p class="vazio">Pokémons principais serão adicionados em breve.</p>`;
  }
  if (aba === "rivalidades") return conteudoRivalidades(t);
  if (aba === "conquistas") return conteudoConquistas(t);
  return "";
}

if (ranking) {
  ranking.innerHTML = "";
  let categoriaAnterior = "";
  treinadores.forEach((t, i) => {
    const pos = t.posicaoOficial ?? (i + 1);
    const categoria = pos <= 10 ? "mundial" : pos <= 27 ? "qualificatorias" : "disputa";
    if (categoria !== categoriaAnterior) {
      const faixas = {
        mundial: ["🏆 CLASSIFICADOS PARA O MUNDIAL", "1º ao 10º lugar", "faixa-mundial"],
        qualificatorias: ["🌍 CLASSIFICADOS PARA AS QUALIFICATÓRIAS", "11º ao 27º lugar", "faixa-qualificatorias"],
        disputa: ["⚔️ DISPUTANDO VAGA NAS QUALIFICATÓRIAS", "28º lugar em diante", "faixa-disputa"]
      };
      faixa(...faixas[categoria]);
      categoriaAnterior = categoria;
    }

    const li = document.createElement("li");
    li.className = `card-treinador ${t.jogador ? "jogador" : "npc"}`;
    if (pos <= 3) li.classList.add(["primeiro", "segundo", "terceiro"][pos - 1]);
    const abas = [
      ["pokemons", "🐉 Pokémons Principais"],
      ["rivalidades", "⚔️ Rivalidades"],
      ...(t.jogador ? [["conquistas", "🏅 Conquistas"]] : [])
    ];
    const id = `treinador-${i}`;
    li.innerHTML = `
      <div class="topo-card">
        <img class="foto-treinador" src="${esc(t.imagem)}" alt="${esc(t.nome)}" loading="lazy">
        <div class="info">
          <strong>${pos}º — ${esc(t.nome)}</strong>
          <span class="pokemon-destaque">Pokémon principal: ${esc(t.pokemon)}</span>
          ${t.classe ? `<span>Classe: ${esc(t.classe)}</span>` : ""}
          <span class="pontuacao">⭐ ${t.pontos} pontos</span>
        </div>
      </div>
      <div class="botoes-abas">
        ${abas.map(([aba, titulo]) => `<button type="button" class="botao-aba" data-aba="${aba}" aria-expanded="false" aria-controls="${id}-painel">${titulo}<span class="seta">▾</span></button>`).join("")}
      </div>
      <div class="painel-aba" id="${id}-painel" hidden></div>`;

    const painel = li.querySelector(".painel-aba");
    const botoes = li.querySelectorAll(".botao-aba");
    botoes.forEach(botao => {
      botao.addEventListener("click", () => {
        const aberta = botao.getAttribute("aria-expanded") === "true";
        botoes.forEach(b => { b.setAttribute("aria-expanded", "false"); b.classList.remove("ativo"); });
        painel.hidden = aberta;
        painel.innerHTML = aberta ? "" : conteudo(t, botao.dataset.aba);
        if (!aberta) {
          botao.setAttribute("aria-expanded", "true");
          botao.classList.add("ativo");
          configurarImagens(painel, t, botao.dataset.aba);
        }
      });
    });
    ranking.appendChild(li);
  });
} else {
  console.error('Elemento <ol id="ranking"> não encontrado.');
}
