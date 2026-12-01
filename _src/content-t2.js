/* Trilha 2 ê¢â¬â TêÂ©cnicas: 5 mêÂ³dulos (1 por nicho), 33 hooks cada com imagem + 3 camadas.
   Agrupa os 33 hooks por PADRêÆO viral e renderiza cards. Exporta pêÂ¡ginas via buildT2(). */
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'hooks.json'), 'utf8'));

// TraduêÂ§êÂ£o / adaptaêÂ§êÂ£o PT-BR de cada hook (chave: "<nicheId>-<n>")
const PT = {
  // AI & Technology
  'ai-1':'A IA acabou de substituir um cargo de US$200 milê¢â¬Â¦ mas o chocante nêÂ£o êÂ© isso.','ai-2':'Todo mundo faz a pergunta errada pro ChatGPT ê¢â¬â esta aqui muda tudo.','ai-3':'Essa nova IA faz o ChatGPT parecer Windows 95.','ai-4':'Pedi o impossêÂ­vel pra IAê¢â¬Â¦ ela fez em 4 segundos.','ai-5':'A maioria acha que IA êÂ© sobre velocidadeê¢â¬Â¦ nêÂ£o êÂ©.','ai-6':'Esse robêÂ´ aprendeu a mentir ê¢â¬â e aqui estêÂ¡ por que isso importa.','ai-7':'A IA nêÂ£o sêÂ³ escreveu issoê¢â¬Â¦ ela previu o que vocêÂª vai fazer depois.','ai-8':'Esse app lêÂª a sua mente ê¢â¬â literalmente.','ai-9':'Todos temem perder o emprego pra IAê¢â¬Â¦ mas ela jêÂ¡ tomou algo mais valioso.','ai-10':'A IA passou no exame da OAB ê¢â¬â e por que isso êÂ© assustador.','ai-11':'Essa ferramenta clona sua voz em 3 segundos ê¢â¬â e isso êÂ© o de menos.','ai-12':'Acha que IA nêÂ£o cria? Olha isso.','ai-13':'A IA construiu um negêÂ³cio inteiro numa tarde.','ai-14':'Esse software vêÂª o futuro ê¢â¬â e acerta.','ai-15':'A IA fez a melhor mêÂºsica que vocêÂª nunca ouviu.','ai-16':'Essa mêÂ¡quina aprende mais rêÂ¡pido que seu cêÂ©rebro ê¢â¬â e estêÂ¡ acelerando.','ai-17':'A maioria usa IA pra economizar tempo. Eu uso pra comprar tempo.','ai-18':'Essa arte de IA nêÂ£o êÂ© desenhada ê¢â¬â êÂ© sonhada.','ai-19':'Seu celular jêÂ¡ tem uma IA mais esperta do que vocêÂª imagina.','ai-20':'A IA jêÂ¡ cria memêÂ³rias falsas ê¢â¬â e vocêÂª nêÂ£o distingue.','ai-21':'Esse programa escreve cêÂ³digo melhor que a maioria dos engenheiros.','ai-22':'A IA passou no Teste de Turing ê¢â¬â e ninguêÂ©m percebeu.','ai-23':'Esse chatbot convenceu um humano a infringir a lei.','ai-24':'Disseram que a IA êÂ© neutraê¢â¬Â¦ nêÂ£o êÂ©.','ai-25':'Isso nêÂ£o êÂ© ficêÂ§êÂ£o cientêÂ­fica ê¢â¬â estêÂ¡ acontecendo agora.','ai-26':'Fiz um clone de IA de mim mesmoê¢â¬Â¦ agora ele trabalha enquanto durmo.','ai-27':'Esse robêÂ´ nêÂ£o sêÂ³ conversa ê¢â¬â ele lembra dos seus segredos.','ai-28':'A maioria teme a IAê¢â¬Â¦ eu temo quem a controla.','ai-29':'A IA projetou um produto que humanos nêÂ£o inventariam em 50 anos.','ai-30':'Essa ferramenta faz deepfake de qualquer um ê¢â¬â atêÂ© ao vivo no Zoom.','ai-31':'Pedi conselho de vida pra IAê¢â¬Â¦ e o plano foi melhor que o do meu terapeuta.','ai-32':'O mais assustador da IA nêÂ£o êÂ© o que ela fazê¢â¬Â¦ êÂ© o que ela farêÂ¡ a seguir.','ai-33':'Essa nova IA nêÂ£o vai te substituirê¢â¬Â¦ vai te tornar irrelevante.',
  // Finance
  'finance-1':'O jeito mais rêÂ¡pido de fazer US$10 mil nêÂ£o êÂ© o que vocêÂª pensa.','finance-2':'Isso nêÂ£o êÂ© uma dica de investimentoê¢â¬Â¦ êÂ© um aviso.','finance-3':'Perdi US$50 mil numa semanaê¢â¬Â¦ e faria de novo.','finance-4':'Todo mundo corre atrêÂ¡s de renda passivaê¢â¬Â¦ veja por que êÂ© uma armadilha.','finance-5':'VocêÂª nêÂ£o precisa de mais clientes ê¢â¬â precisa disto.','finance-6':'A maioria acha que riqueza vem de trabalhar mais. NêÂ£o vem.','finance-7':'Transformei US$500 em US$15 milê¢â¬Â¦ sem tocar na bolsa.','finance-8':'As pessoas mais ricas que conheêÂ§o evitam isto a todo custo.','finance-9':'Esse trabalho extra rende mais que meu emprego fixo.','finance-10':'A maioria economiza do jeito errado ê¢â¬â veja o jeito certo.','finance-11':'Fiz US$2 mil num diaê¢â¬Â¦ sem nenhum produto.','finance-12':'Quer dobrar sua renda? Pare de fazer isto.','finance-13':'Esse êÂ© o maior erro financeiro dos profissionais.','finance-14':'A maioria espera anos por istoê¢â¬Â¦ consegui em 3 meses.','finance-15':'O dinheiro mais fêÂ¡cil que ganhei veio de um êÂºnico movimento.','finance-16':'Pare de poupar pra aposentadoria ê¢â¬â faêÂ§a isto.','finance-17':'Esse investimento de US$100 me rendeu US$20 mil.','finance-18':'A maioria acha dêÂ­vida ruim ê¢â¬â eu uso pra enriquecer.','finance-19':'Essa êÂºnica decisêÂ£o salvou meu negêÂ³cio.','finance-20':'VocêÂª nêÂ£o precisa de mais tempo ê¢â¬â precisa desta habilidade.','finance-21':'Fiz meus primeiros US$100 mil quebrando esta regra.','finance-22':'O jeito mais rêÂ¡pido de enriquecer êÂ© pensar menor.','finance-23':'Demiti metade dos clientes ê¢â¬â e dobrei minha renda.','finance-24':'Os primeiros US$1.000 sêÂ£o os mais difêÂ­ceis ê¢â¬â veja como acelerar.','finance-25':'Sua conta poupanêÂ§a estêÂ¡ te custando dinheiro.','finance-26':'O melhor investimento do ano nêÂ£o me custou nada.','finance-27':'Larguei o emprego sem plano B ê¢â¬â veja o que aconteceu.','finance-28':'Pare de comprar ativos ê¢â¬â compre isto.','finance-29':'Multipliquei meu faturamento por 5 mudando uma frase.','finance-30':'A maioria foca no lucro ê¢â¬â eu foco nisto.','finance-31':'O melhor negêÂ³cio que fechei levou 5 minutos.','finance-32':'Dobrei meu patrimêÂ´nio dizendo "nêÂ£o" com mais frequêÂªncia.','finance-33':'Isto nêÂ£o êÂ© sobre dinheiro ê¢â¬â êÂ© sobre liberdade.',
  // Health
  'health-1':'VocêÂª treina pelo motivo errado ê¢â¬â e isso mata seu progresso.','health-2':'O melhor treino nêÂ£o êÂ© na academiaê¢â¬Â¦ êÂ© na sua cozinha.','health-3':'Todo mundo quer tanquinhoê¢â¬Â¦ veja o que deveriam buscar.','health-4':'Esse hêÂ¡bito queima mais gordura que uma hora de cardio.','health-5':'A maioria das dietas falha por ignorar esta regra.','health-6':'Parei de contar caloriasê¢â¬Â¦ e entrei na melhor forma da vida.','health-7':'VocêÂª nêÂ£o precisa de mais treinos ê¢â¬â precisa disto.','health-8':'Esse truque de recuperaêÂ§êÂ£o cria mêÂºsculo enquanto vocêÂª dorme.','health-9':'Pare de treinar assim ê¢â¬â isso te segura.','health-10':'Fiquei mais forte sem levantar mais peso.','health-11':'Quase todo suplemento êÂ© desperdêÂ­cio ê¢â¬â exceto este.','health-12':'Essa combinaêÂ§êÂ£o de alimentos queima gordura como nada.','health-13':'VocêÂª transforma o corpo em 30 diasê¢â¬Â¦ se comeêÂ§ar por aqui.','health-14':'Esse erro de treino arruêÂ­na seus resultados.','health-15':'As pessoas mais fortes que conheêÂ§o fazem menos disto.','health-16':'VocêÂª nêÂ£o precisa de academia pra ficar definido.','health-17':'Ganhei mais mêÂºsculo cortando o treino pela metade.','health-18':'Esse êÂ© o exercêÂ­cio mais subestimado pra forêÂ§a total.','health-19':'Dobrei minha forêÂ§a ajustando um detalhe minêÂºsculo.','health-20':'Seu corpo nêÂ£o estêÂ¡ travado ê¢â¬â sua rotina estêÂ¡.','health-21':'Esse hêÂ¡bito matinal queima gordura o dia todo.','health-22':'A melhor hora pra treinar nêÂ£o êÂ© o que vocêÂª pensa.','health-23':'VocêÂª nêÂ£o treina o suficiente pra compensar este erro.','health-24':'Esse alongamento curou minha dor nas costas em 5 minutos.','health-25':'A maioria desiste por causa distoê¢â¬Â¦ nêÂ£o desista.','health-26':'Ganhei resistêÂªncia fazendo o oposto do cardio.','health-27':'Esse hêÂ¡bito prêÂ©-treino dobrou meus resultados.','health-28':'As pessoas mais saudêÂ¡veis que conheêÂ§o nunca fazem isto.','health-29':'VocêÂª estêÂ¡ a um ajuste do corpo dos sonhos.','health-30':'A maioria desperdiêÂ§a os 10 primeiros minutos na academia.','health-31':'Esse alimento êÂ© vendido como saudêÂ¡velê¢â¬Â¦ mas mata seu progresso.','health-32':'Seu mêÂºsculo nêÂ£o cresce por causa deste erro de recuperaêÂ§êÂ£o.','health-33':'Ganhei mais energia dormindo menos.',
  // Self-improvement
  'selfimprovement-1':'VocêÂª nêÂ£o tem problema de motivaêÂ§êÂ£o ê¢â¬â tem este problema.','selfimprovement-2':'Acordar cedo êÂ© superestimado ê¢â¬â veja o que funciona.','selfimprovement-3':'Dobre seu foco em 10 minutosê¢â¬Â¦ sem cafêÂ©.','selfimprovement-4':'A maioria trabalha mais ê¢â¬â o topo 1% remove isto.','selfimprovement-5':'Esse hêÂ¡bito mudou meu ano inteiro.','selfimprovement-6':'VocêÂª acha que precisa de disciplina ê¢â¬â mas precisa disto.','selfimprovement-7':'Produtividade nêÂ£o êÂ© fazer maisê¢â¬Â¦ êÂ© deletar isto primeiro.','selfimprovement-8':'Produzi mais trabalhando menos horas.','selfimprovement-9':'Suas metas sêÂ£o grandes demais ê¢â¬â esse êÂ© o problema.','selfimprovement-10':'Esse truque de 2 minutos me deixa imparêÂ¡vel.','selfimprovement-11':'Pare de buscar motivaêÂ§êÂ£o ê¢â¬â construa momentum.','selfimprovement-12':'Essa êÂ© a coisa que estêÂ¡ matando seu foco.','selfimprovement-13':'VocêÂª nêÂ£o precisa de mais apps ê¢â¬â precisa deste sistema.','selfimprovement-14':'Parei de fazer vêÂ¡rias coisas ao mesmo tempo ê¢â¬â e rendi mais.','selfimprovement-15':'Sua rotina matinal êÂ© longa demais ê¢â¬â veja a correêÂ§êÂ£o.','selfimprovement-16':'Recuperei 3 horas por dia fazendo isto.','selfimprovement-17':'VocêÂª planeja errado ê¢â¬â faêÂ§a assim.','selfimprovement-18':'Pare de marcar prazos ê¢â¬â marque isto.','selfimprovement-19':'Larguei esse hêÂ¡bito e dobrei meu tempo livre.','selfimprovement-20':'A maioria falha por causa de uma palavra.','selfimprovement-21':'Rendo mais parando em 80%.','selfimprovement-22':'Seu cêÂ©rebro nêÂ£o aguenta tanto input ê¢â¬â veja a correêÂ§êÂ£o.','selfimprovement-23':'Esse hêÂ¡bito de 5 minutos no fim do dia muda suas manhêÂ£s.','selfimprovement-24':'Venci a procrastinaêÂ§êÂ£o com este truque simples.','selfimprovement-25':'VocêÂª nêÂ£o estêÂ¡ esgotado ê¢â¬â estêÂ¡ pouco desafiado.','selfimprovement-26':'A maioria escreve a lista de tarefas errado ê¢â¬â veja o certo.','selfimprovement-27':'Pare de buscar o perfeito ê¢â¬â busque isto.','selfimprovement-28':'Essa mudanêÂ§a de mentalidade dobrou minha produêÂ§êÂ£o.','selfimprovement-29':'Seu ambiente trabalha contra vocêÂª ê¢â¬â corrija.','selfimprovement-30':'Aprendi mais em 1 mêÂªs do que a maioria em um ano ê¢â¬â veja como.','selfimprovement-31':'A maioria acha que precisa de mais energia ê¢â¬â precisa disto.','selfimprovement-32':'Parei de trabalhar êÂ s sextas ê¢â¬â e meu negêÂ³cio cresceu.','selfimprovement-33':'Sua agenda estêÂ¡ mentindo pra vocêÂª.',
  // Travel
  'travel-1':'Esse êÂ© o lugar mais lindo que vocêÂª nunca vai visitar.','travel-2':'Turistas nunca veem este lado de [Cidade].','travel-3':'Viajei 8 mil km por istoê¢â¬Â¦ e valeu a pena.','travel-4':'O paêÂ­s mais barato do mundo pra viver como rei.','travel-5':'Esse êÂ© o êÂºnico lugar onde eu nunca voltaria.','travel-6':'Achei o paraêÂ­so ê¢â¬â e estêÂ¡ vazio.','travel-7':'A trilha mais perigosa do mundo ê¢â¬â e por que eu a fiz.','travel-8':'Fui enganado 5 minutos depois de pousar.','travel-9':'A melhor refeiêÂ§êÂ£o da minha vida custou US$2.','travel-10':'DêÂ¡ pra viajar o mundo sem largar o emprego.','travel-11':'Esse truque de upgrade de voo parece ilegal.','travel-12':'A cidade mais superestimada do mundo.','travel-13':'Achei a cidade mais limpa do mundo.','travel-14':'Esse paêÂ­s paga pra vocêÂª visitar.','travel-15':'O melhor pêÂ´r do sol da minha vida nêÂ£o foi onde vocêÂª imagina.','travel-16':'Gastei US$0 em 7 dias nesse paêÂ­s.','travel-17':'O paêÂ­s mais subestimado que jêÂ¡ visitei.','travel-18':'Essa vila minêÂºscula mudou minha vida.','travel-19':'Quase nêÂ£o sobrevivi a essa viagem.','travel-20':'O êÂºnico paêÂ­s onde estranhos me convidaram pra casa deles.','travel-21':'O Airbnb mais insano em que jêÂ¡ fiquei.','travel-22':'Esse truque de viagem me economizou US$1.200.','travel-23':'O lugar mais frio em que jêÂ¡ estive.','travel-24':'A recepêÂ§êÂ£o mais calorosa que jêÂ¡ recebi.','travel-25':'O paêÂ­s que mais me chocou.','travel-26':'Essa êÂ© a êÂ¡gua mais azul que jêÂ¡ vi.','travel-27':'Dormi num hotel de US$5 a diêÂ¡ria ê¢â¬â veja o que aconteceu.','travel-28':'O cafêÂ© mais caro do mundo.','travel-29':'A melhor viagem da minha vida foi por acidente.','travel-30':'VocêÂª nêÂ£o vai acreditar que isto fica em [PaêÂ­s].','travel-31':'O lugar mais remoto em que jêÂ¡ estive.','travel-32':'Conheci meu melhor amigo nessa viagem.','travel-33':'Nunca mais viajo sem isto.',
};

// PadrêÂµes virais (5 grupos + 1 intro = 6 topicos por modulo)
const PATTERNS = [
  { key:'medo',   emoji:'ê¢Å¡Â ê¯Â¸Â', title:'Medo & alta aposta', lead:'AmeaêÂ§a, perda ou risco. O cêÂ©rebro nêÂ£o consegue ignorar o que parece perigoso ê¢â¬â êÂ© o "scroll stop" mais primitivo. Funciona quando hêÂ¡ algo a perder.' },
  { key:'contra', emoji:'ê°Å¸ââ', title:'Contrarian & quebra de crenêÂ§a', lead:'O "Contrarian Snapback": comeêÂ§a concordando com o senso comum e vira a mesa ("ê¢â¬Â¦nêÂ£o êÂ©"). A tensêÂ£o entre o que a pessoa acredita e o que vocêÂª afirma prende atêÂ© a resposta aparecer.' },
  { key:'numero', emoji:'ê°Å¸âÂ¢', title:'NêÂºmero & especificidade', lead:'Cifras, prazos e quantidades exatas ($10.000, 4 segundos, 30 dias). O especêÂ­fico soa verdadeiro e mensurêÂ¡vel ê¢â¬â o cêÂ©rebro confia mais em nêÂºmero do que em adjetivo.' },
  { key:'prova',  emoji:'ê°Å¸Ââ ', title:'Prova pessoal & resultado', lead:'Primeira pessoa, resultado concreto ("Eu fiz / perdi / dobrei"). HistêÂ³ria real ativa identificaêÂ§êÂ£o e curiosidade: "como ELE conseguiu?".' },
  { key:'curio',  emoji:'ê°Å¸Â§Â²', title:'Curiosidade & loop aberto', lead:'Abre uma lacuna de informaêÂ§êÂ£o e segura a resposta ("isto", "aqui estêÂ¡ o queê¢â¬Â¦"). O loop aberto cria coceira mental: o espectador fica pra fechar o ciclo.' },
];

function patternOf(h){
  const s = (h.line + ' ' + h.text).toLowerCase();
  if (/terrif|scary|scariest|kill|warning|danger|\blie|lied|break the law|replace|irrelevant|fear|trap|mistake|costing|scam|surviv|almost|stuck|holding you back|ruin|waste|destroy|\bfail|losing|\blost|never go back/.test(s)) return 'medo';
  if (/isn't|aren't|\bnot\b|wrong|overrated|\bstop\b|most people|you've been|you think|everyone|instead|don't|\bnever\b|myth|do less|fewer|smaller|opposite|too big|too long/.test(s)) return 'contra';
  if (/[$%]|\b\d/.test(s)) return 'numero';
  if (/^i\b|i made|i turned|i built|i quit|i doubled|i got|i fired|i 5x|i gained|i spent|i slept|i met|i traveled|i found|i stopped|i learned|i quit|i lost|i almost|\bmy /.test(s)) return 'prova';
  return 'curio';
}

function escapeAttr(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function hookCard(niche, h){
  const nn = String(h.n).padStart(2,'0');
  const pt = PT[`${niche.id}-${h.n}`] || '';
  const img = `img/${niche.slug}/hook-${nn}.webp`;
  const altText = `Hook ${h.n} ê¢â¬â ${h.visual} (texto na tela: ${h.text})`;
  return `          <div class="bg-dark-800 rounded-xl border border-dark-600 overflow-hidden flex flex-col">
            <img src="${img}" alt="${escapeAttr(altText)}" loading="lazy" class="hook-img" width="1024" height="576">
            <div class="p-4 flex flex-col flex-1">
              <div class="flex items-center justify-between mb-2">
                <span class="text-blue-400 font-bold text-sm">#${nn}</span>
                <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/30" title="Texto na tela (overlay)">${esc(h.text)}</span>
              </div>
              <p class="text-neutral-100 font-medium text-sm mb-2 leading-snug">ê¢â¬Å${esc(h.line)}ê¢â¬Â</p>
              <p class="text-neutral-400 text-xs mb-3"><span class="text-blue-400 font-semibold">PT:</span> ${esc(pt)}</p>
              <p class="text-neutral-500 text-xs mt-auto"><span class="font-semibold text-neutral-400">ê°Å¸Å½Â¬ Visual:</span> ${esc(h.visual)}</p>
            </div>
          </div>`;
}

// SVG do funil da formula (azul/ciano) ê¢â¬â reusavel por nicho, com defs prefixadas
function formulaSvg(prefix){
  return `        <svg viewBox="0 0 800 200" class="w-full h-auto" role="img" aria-label="FêÂ³rmula do hook em 3 passos: Context Lean (contexto mêÂ­nimo), Scroll Stop (a cena que trava o dedo) e Contrarian Snapback (a virada que segura atêÂ© o fim)">
          <defs>
            <linearGradient id="${prefix}-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#3b82f6"/></linearGradient>
            <filter id="${prefix}-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="${prefix}-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#60a5fa" opacity="0.10"/></pattern>
            <marker id="${prefix}-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#697B93"/></marker>
          </defs>
          <rect x="0" y="0" width="800" height="200" fill="url(#${prefix}-grid)"/>
          <g fill="none" stroke="#697B93" stroke-width="2" opacity="0.6">
            <path class="wf-a" d="M250,100 L290,100" marker-end="url(#${prefix}-ah)"/>
            <path class="wf-a" d="M510,100 L550,100" marker-end="url(#${prefix}-ah)"/>
          </g>
          <rect x="40" y="60" width="210" height="80" rx="14" fill="#0e1622" stroke="url(#${prefix}-grad)" stroke-width="2"/>
          <text x="145" y="92" text-anchor="middle" fill="#60a5fa" font-family="Inter,sans-serif" font-weight="600" font-size="14">1 êÂ· Context Lean</text>
          <text x="145" y="112" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-size="11">contexto mêÂ­nimo, zero rodeio</text>
          <g filter="url(#${prefix}-glow)"><rect x="295" y="60" width="210" height="80" rx="14" fill="#0e1622" stroke="url(#${prefix}-grad)" stroke-width="2.4"/></g>
          <text x="400" y="92" text-anchor="middle" fill="#60a5fa" font-family="Inter,sans-serif" font-weight="600" font-size="14">2 êÂ· Scroll Stop</text>
          <text x="400" y="112" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-size="11">a cena que trava o dedo</text>
          <rect x="550" y="60" width="210" height="80" rx="14" fill="#0e1622" stroke="url(#${prefix}-grad)" stroke-width="2"/>
          <text x="655" y="92" text-anchor="middle" fill="#60a5fa" font-family="Inter,sans-serif" font-weight="600" font-size="14">3 êÂ· Contrarian Snapback</text>
          <text x="655" y="112" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-size="11">a virada que segura atêÂ© o fim</text>
          <text x="145" y="40" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">o que falar</text>
          <text x="400" y="40" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">o que mostrar</text>
          <text x="655" y="40" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">o que prometer</text>
        </svg>`;
}

const NICHE_META = {
  ai:             { emoji:'ê°Å¸Â¤â', headTitle:'AI & Technology', objective:'Vender futuro e medo do futuro. O pêÂºblico quer nêÂ£o ficar pra trêÂ¡s ê¢â¬â entêÂ£o o hook entrega ameaêÂ§a ("vai te substituir"), espanto ("fez em 4 segundos") ou bastidor proibido ("o que ninguêÂ©m percebeu").' },
  finance:        { emoji:'ê°Å¸âÂ°', headTitle:'FinanêÂ§as & NegêÂ³cios', objective:'Vender atalho e status. O pêÂºblico quer mais dinheiro com menos esforêÂ§o ê¢â¬â o hook entrega nêÂºmero especêÂ­fico ($10 mil, 5 minutos), confissêÂ£o ("perdi US$50 mil") ou regra contraintuitiva ("pare de poupar").' },
  health:         { emoji:'ê°Å¸âÂª', headTitle:'SaêÂºde & Fitness', objective:'Vender resultado com menos sacrifêÂ­cio. O pêÂºblico quer o corpo/energia sem a dor ê¢â¬â o hook entrega o "erro que te trava", o atalho ("metade do treino") e o mito da indêÂºstria ("vendido como saudêÂ¡vel").' },
  selfimprovement:{ emoji:'ê°Å¸Å¡â¬', headTitle:'Autodesenvolvimento & Produtividade', objective:'Vender controle e clareza. O pêÂºblico se sente travado/disperso ê¢â¬â o hook reposiciona o problema ("nêÂ£o êÂ© motivaêÂ§êÂ£o, êÂ© isto") e promete sistema simples ("recuperei 3 horas por dia").' },
  travel:         { emoji:'ê¢ÅËê¯Â¸Â', headTitle:'Viagem & Aventura', objective:'Vender desejo e descoberta. O pêÂºblico quer escapar e ver o inêÂ©dito ê¢â¬â o hook entrega o lugar secreto, o extremo ("trilha mais perigosa") e o choque de preêÂ§o ("US$2 a refeiêÂ§êÂ£o").' },
};

function nicheModule(niche, idx){
  const mod = `2-${idx+1}`;
  const meta = NICHE_META[niche.id];
  const acc = 'blue';
  // buckets
  const buckets = { medo:[], contra:[], numero:[], prova:[], curio:[] };
  niche.hooks.forEach(h => buckets[patternOf(h)].push(h));

  // Topico 1 ê¢â¬â intro (formula aplicada ao nicho)
  const keyGrid = `      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
        <div class="bg-dark-800 rounded-xl p-4 border border-dark-600 text-center"><div class="text-2xl mb-1">ê°Å¸âÂ¬</div><div class="text-sm font-semibold text-blue-400">Frase falada</div><p class="text-xs text-neutral-400 mt-1">a linha que vocêÂª narra/escreve</p></div>
        <div class="bg-dark-800 rounded-xl p-4 border border-dark-600 text-center"><div class="text-2xl mb-1">ê°Å¸Å½Â¬</div><div class="text-sm font-semibold text-blue-400">Visual Hook</div><p class="text-xs text-neutral-400 mt-1">a cena que aparece na tela</p></div>
        <div class="bg-dark-800 rounded-xl p-4 border border-dark-600 text-center"><div class="text-2xl mb-1">ê°Å¸âÂ¤</div><div class="text-sm font-semibold text-blue-400">Text Hook</div><p class="text-xs text-neutral-400 mt-1">o overlay curto de 2-3 palavras</p></div>
      </div>`;
  const s1 = L.section({ n:1, mod, acc, title:`Como ${meta.headTitle} prende a atenêÂ§êÂ£o`, inner:
`      <p data-ARCKHê-block="m${mod}-t1-p1" class="text-neutral-300 mb-6 leading-relaxed">${meta.objective}</p>
${L.svgPanel(acc, formulaSvg('f'+(idx+1)))}
      <p class="text-neutral-400 text-sm mb-2 text-center">A fêÂ³rmula do PDF ê¢â¬â <strong class="text-blue-400">Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback</strong> ê¢â¬â aplicada aos 33 hooks deste nicho.</p>
      <div class="bg-primary/10 rounded-xl border border-primary/40 p-6 mt-6">
        <h3 class="text-lg font-semibold text-primary mb-2 flex items-center"><span class="mr-2">ê°Å¸âÂ¡</span> Como ler cada card</h3>
        <p data-ARCKHê-block="m${mod}-t1-p2" class="text-neutral-300 text-sm">Cada hook abaixo traz as <strong>3 camadas</strong> empilhadas: a <strong>frase falada</strong> (em inglêÂªs, pronta pra usar ou adaptar), a traduêÂ§êÂ£o PT-BR, o <strong>ê°Å¸Å½Â¬ Visual</strong> (o que mostrar) e o badge azul com o <strong>Text Hook</strong> (o texto curto na tela). A imagem êÂ© uma referêÂªncia visual gerada pra cada exemplo.</p>
      </div>
${keyGrid}` });

  // Topicos 2-6 ê¢â¬â padroes
  const patternSections = PATTERNS.map((p, i) => {
    const list = buckets[p.key];
    const cards = list.length
      ? `      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
${list.map(h => hookCard(niche, h)).join('\n')}
      </div>`
      : `      <p class="text-neutral-400 text-sm">Neste nicho especêÂ­fico esse padrêÂ£o aparece combinado com os outros ê¢â¬â observe os exemplos das demais seêÂ§êÂµes.</p>`;
    return L.section({ n:i+2, mod, acc, title:`${p.emoji} ${p.title}`, inner:
`      <p data-ARCKHê-block="m${mod}-t${i+2}-p1" class="text-neutral-300 mb-6 leading-relaxed">${p.lead} <span class="text-blue-400 font-semibold">${list.length} hook${list.length===1?'':'s'} deste nicho usam esse padrêÂ£o.</span></p>
${cards}` });
  });

  const total = niche.hooks.length;
  const summary = L.moduleSummary({ acc,
    points: [
      `<strong class="text-white">${total} hooks prontos</strong><span class="text-neutral-400"> de ${meta.headTitle}, cada um com frase falada, visual e texto na tela.</span>`,
      `<strong class="text-white">5 padrêÂµes virais</strong><span class="text-neutral-400"> mapeados: medo, contrarian, nêÂºmero, prova pessoal e curiosidade.</span>`,
      `<strong class="text-white">A fêÂ³rmula aplicada</strong><span class="text-neutral-400"> ê¢â¬â Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback ê¢â¬â vista em exemplos reais.</span>`,
      `<strong class="text-white">PrêÂ³ximo passo</strong><span class="text-neutral-400"> ê¢â¬â leve um desses hooks pra Trilha 3 e gere variaêÂ§êÂµes com IA.</span>`,
    ],
    nextLabel: idx < 4 ? 'PrêÂ³ximo nicho' : 'Ir para o AvanêÂ§ado',
    nextHref: idx < 4 ? `modulo-2-${idx+2}.html` : '../trilha3/index.html',
  });

  const body = `${L.breadcrumb({ acc, trilhaLabel:'Trilha 2', mod })}
${L.moduleHeader({ acc, mod, emoji:meta.emoji, title:meta.headTitle, desc:`Os 33 viral hooks de ${meta.headTitle}, com frase falada, visual e texto na tela ê¢â¬â agrupados pelos 5 padrêÂµes que travam o scroll.`, stats:[
    {v:'33', k:'Hooks'}, {v:'6', k:'SeêÂ§êÂµes'}, {v:'~25', k:'Minutos'}, {v:'PrêÂ¡tico', k:'Tipo'} ] })}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHê-module="${mod}" data-ARCKHê-track="2">
${s1}
${patternSections.join('\n')}
${summary}
  </main>`;

  return { file:`curso/trilha2/modulo-${mod}.html`, html:
    L.shell({ title:`${meta.headTitle} ê¢â¬â 33 Hooks`, depth:2, activeTrack:2, accents:['blue'], body }) };
}

// Index da Trilha 2
function t2Index(){
  const acc = 'blue';
  const heroSvg = L.svgPanel(acc, `        <svg viewBox="0 0 900 220" class="w-full h-auto" role="img" aria-label="Os 5 nichos da trilha 2: AI, FinanêÂ§as, SaêÂºde, Autodesenvolvimento e Viagem ê¢â¬â cada um com 33 hooks">
          <defs>
            <linearGradient id="t2h-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#3b82f6"/></linearGradient>
            <filter id="t2h-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t2h-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#60a5fa" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="900" height="220" fill="url(#t2h-grid)"/>
          <g filter="url(#t2h-glow)"><rect x="360" y="20" width="180" height="56" rx="14" fill="#0e1622" stroke="url(#t2h-grad)" stroke-width="2.4"/></g>
          <text x="450" y="46" text-anchor="middle" fill="#60a5fa" font-family="Inter,sans-serif" font-weight="600" font-size="14">165 VIRAL HOOKS</text>
          <text x="450" y="64" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-size="11">5 nichos êâ 33</text>
          <g fill="none" stroke="#697B93" stroke-width="2" opacity="0.5">
            <path d="M450,76 C 200,110 150,120 130,150"/><path d="M450,76 C 320,120 300,130 290,150"/>
            <path d="M450,76 L450,150"/><path d="M450,76 C 580,120 600,130 610,150"/><path d="M450,76 C 700,110 750,120 770,150"/>
          </g>
          ${[['ê°Å¸Â¤â','AI',90],['ê°Å¸âÂ°','FinanêÂ§as',250],['ê°Å¸âÂª','SaêÂºde',410],['ê°Å¸Å¡â¬','Cresc.',570],['ê¢ÅËê¯Â¸Â','Viagem',730]].map(([e,t,x])=>
            `<rect x="${x}" y="150" width="120" height="54" rx="12" fill="#0e1622" stroke="#60a5fa" stroke-width="1.8"/><text x="${x+60}" y="174" text-anchor="middle" fill="#60a5fa" font-family="Inter,sans-serif" font-size="18">${e}</text><text x="${x+60}" y="194" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-size="11">${t} êÂ· 33</text>`).join('\n          ')}
        </svg>`);

  // Mapa da trilha
  const mapaCards = DATA.niches.map((niche, idx) => {
    const mod = `2-${idx+1}`; const meta = NICHE_META[niche.id];
    return `        <a href="#modulo-${mod}" class="group bg-dark-800 rounded-xl border border-dark-600 hover:border-blue-500/30 p-5 transition-all">
          <div class="flex items-center justify-between mb-2"><span class="text-blue-400 font-bold text-sm">${mod.replace('-','.')}</span><span class="text-xs text-neutral-500">~25 min</span></div>
          <h3 class="font-semibold mb-1 group-hover:text-blue-400 transition-colors">${meta.emoji} ${meta.headTitle}</h3>
          <p class="text-xs text-neutral-400">33 hooks, 5 padrêÂµes</p>
        </a>`;
  }).join('\n');

  // Cards de modulo (com topicos = os 5 padroes, resumidos)
  const moduleCards = DATA.niches.map((niche, idx) => {
    const mod = `2-${idx+1}`; const meta = NICHE_META[niche.id];
    const buckets = { medo:[], contra:[], numero:[], prova:[], curio:[] };
    niche.hooks.forEach(h => buckets[patternOf(h)].push(h));
    const topics = [
      L.accordion({ acc:'blue', n:1, emoji:'ê°Å¸Â§Â­', title:`Como ${meta.headTitle} prende`, sub:'objetivo + fêÂ³rmula do nicho',
        oque:`A lêÂ³gica do nicho: ${esc(meta.objective)}`,
        porque:'Entender o desejo por trêÂ¡s do nicho êÂ© o que faz o hook acertar ê¢â¬â vocêÂª fala com a dor/sonho certo.',
        conceitos:'Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback, aplicado aos 33 hooks.' }),
      ...PATTERNS.map((p,i) => L.accordion({ acc:'blue', n:i+2, emoji:p.emoji.replace('ê¯Â¸Â',''), title:p.title, sub:`${buckets[p.key].length} hooks`,
        oque:esc(p.lead),
        porque:'êâ° um dos 5 gatilhos que travam o scroll ê¢â¬â reconhecêÂª-lo te deixa criar variaêÂ§êÂµes infinitas.',
        conceitos: buckets[p.key].slice(0,3).map(h=>`ê¢â¬Å${esc(h.text)}ê¢â¬Â`).join(', ') || 'aparece combinado neste nicho.' }))
    ].join('\n');
    return L.moduleCard({ acc:'blue', mod, dur:'~25 min', emoji:meta.emoji, title:meta.headTitle,
      desc:`Os 33 hooks de ${meta.headTitle}, com imagem, frase falada, visual e texto na tela.`, topics });
  }).join('\n');

  const modals = DATA.niches.map((niche, idx) => {
    const mod = `2-${idx+1}`; const meta = NICHE_META[niche.id];
    return L.modal({ acc:'blue', mod, title:meta.headTitle });
  }).join('\n');

  const body = `${L.trilhaHeader({ acc, n:2, emoji:'ê°Å¸Å½Â¯', title:'TêÂ©cnicas ê¢â¬â os 165 hooks',
    desc:'Os 33 viral hooks de cada um dos 5 nichos mais populares, com a frase falada, o visual e o texto na tela ê¢â¬â e uma imagem de referêÂªncia gerada pra cada exemplo. Agrupados pelos 5 padrêÂµes que fazem o dedo parar.',
    stats:[{v:'5',k:'Nichos'},{v:'165',k:'Hooks'},{v:'30',k:'SeêÂ§êÂµes'},{v:'~2h',k:'DuraêÂ§êÂ£o'}] })}

  <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
${heroSvg}
    <section class="mb-12">
      <h2 class="text-2xl font-bold mb-6">Mapa da trilha</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
${mapaCards}
      </div>
    </section>

    <h2 class="text-2xl font-bold mb-6">ConteêÂºdo detalhado</h2>
${moduleCards}
  </main>

${modals}`;

  return { file:'curso/trilha2/index.html', html:
    L.shell({ title:'Trilha 2: TêÂ©cnicas', depth:2, activeTrack:2, accents:['blue'], body }) };
}

function buildT2(){
  const pages = [ t2Index() ];
  DATA.niches.forEach((niche, idx) => pages.push(nicheModule(niche, idx)));
  return pages;
}

module.exports = { buildT2 };
