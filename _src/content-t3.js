/* Trilha 3 ê¢â¬â AvanêÂ§ado (Purple): index + 2 mêÂ³dulos (versêÂ£o expandida).
   Prompts copy-run (#30) + skill Hook Machine; profundidade 500-800 linhas (#14). */
const L = require('./lib.js');
const acc = 'purple';

const lede = (mod,n,h)=>`      <p data-ARCKHê-block="m${mod}-t${n}-p1" class="text-neutral-300 mb-6 leading-relaxed">${h}</p>`;
const para = (mod,n,p,h)=>`      <p data-ARCKHê-block="m${mod}-t${n}-p${p}" class="text-neutral-300 mb-6 leading-relaxed">${h}</p>`;
const tip = (t,h)=>`      <div class="bg-primary/10 rounded-xl border border-primary/40 p-6 mb-6"><h3 class="text-lg font-semibold text-primary mb-2 flex items-center"><span class="mr-2">ê°Å¸âÂ¡</span> ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const novo = (t,h)=>`      <div class="bg-purple-900/20 rounded-xl border border-purple-500/30 p-6 mb-6"><h3 class="text-base font-semibold text-purple-400 mb-2 flex items-center"><span class="mr-2">ê°Å¸â â¢</span> Novo aqui? ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const concept = (t,h,items)=>`      <div class="bg-gradient-to-br from-purple-900/30 to-dark-800 rounded-xl border border-purple-500/30 p-6 mb-6"><h3 class="text-lg font-semibold text-purple-400 mb-3 flex items-center"><span class="mr-2">ê°Å¸Â§Â </span> ${t}</h3><p class="text-neutral-300 mb-3 text-sm">${h}</p>${items?`<ul class="space-y-2 text-neutral-300 text-sm">${items.map(i=>`<li class="flex items-start space-x-2"><span class="text-purple-400 mt-1">ê¢â¬Â¢</span><span>${i}</span></li>`).join('')}</ul>`:''}</div>`;
const alert = (t,h)=>`      <div class="bg-red-900/20 rounded-xl border border-red-500/30 p-6 mb-6"><h3 class="text-lg font-semibold text-red-400 mb-2 flex items-center"><span class="mr-2">ê¢Å¡Â ê¯Â¸Â</span> ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const doDont = (doT, doItems, dontT, dontItems)=>`      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div class="bg-emerald-900/20 rounded-xl border border-emerald-500/30 p-6"><h4 class="font-bold text-emerald-400 mb-4">ê¢Åâ ${doT}</h4><ul class="space-y-3 text-neutral-300 text-sm">${doItems.map(i=>`<li class="flex items-start space-x-2"><span class="text-emerald-400">ê¢Åâ</span><span>${i}</span></li>`).join('')}</ul></div>
        <div class="bg-red-900/20 rounded-xl border border-red-500/30 p-6"><h4 class="font-bold text-red-400 mb-4">ê¢Åâ ${dontT}</h4><ul class="space-y-3 text-neutral-300 text-sm">${dontItems.map(i=>`<li class="flex items-start space-x-2"><span class="text-red-400">ê¢Åâ</span><span>${i}</span></li>`).join('')}</ul></div>
      </div>`;

// Bloco copy-run: objetivo + bloco copiavel + como verificar (erro #30)
function copyRun({objetivo, code, verificar}){
  return `      <div class="bg-dark-800 rounded-xl border border-purple-500/30 overflow-hidden mb-6">
        <div class="px-5 py-3 bg-purple-900/20 border-b border-purple-500/30"><span class="text-purple-400 font-semibold text-sm">ê°Å¸Å½Â¯ Objetivo:</span> <span class="text-neutral-300 text-sm">${objetivo}</span></div>
        <pre class="p-5 overflow-x-auto text-sm font-mono text-neutral-200 leading-relaxed whitespace-pre-wrap">${code}</pre>
        <div class="px-5 py-3 bg-dark-700/40 border-t border-dark-600"><span class="text-emerald-400 font-semibold text-sm">ê¢Åâ¦ Como verificar:</span> <span class="text-neutral-400 text-sm">${verificar}</span></div>
      </div>`;
}
const E = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const svgP = svg => L.svgPanel('purple', svg);

function svgPipe(prefix,label,nodes){
  const w=800; const n=nodes.length; const bw=150; const gap=(w-40-n*bw)/(n-1);
  let x=20; const rects=nodes.map((t,i)=>{ const cx=x+bw/2; const r=`<rect x="${x}" y="70" width="${bw}" height="70" rx="12" fill="#1a1230" stroke="#c084fc" stroke-width="1.8"/><text x="${cx}" y="100" text-anchor="middle" fill="#c084fc" font-family="Inter,sans-serif" font-weight="600" font-size="12">${t[0]}</text><text x="${cx}" y="119" text-anchor="middle" fill="#e9d5ff" font-family="Inter,sans-serif" font-size="10">${t[1]}</text>`; const arrow = i<n-1?`<path class="wf-a" d="M${x+bw},105 L${x+bw+gap},105" fill="none" stroke="#697B93" stroke-width="2" marker-end="url(#${prefix}-ah)"/>`:''; x+=bw+gap; return r+arrow; }).join('\n          ');
  return `        <svg viewBox="0 0 800 180" class="w-full h-auto" role="img" aria-label="${label}">
          <defs>
            <filter id="${prefix}-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="${prefix}-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#c084fc" opacity="0.10"/></pattern>
            <marker id="${prefix}-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#697B93"/></marker>
          </defs>
          <rect x="0" y="0" width="800" height="180" fill="url(#${prefix}-grid)"/>
          ${rects}
        </svg>`;
}

// SVG da rubrica (5 pontos)
function svgRubric(){ return `        <svg viewBox="0 0 800 170" class="w-full h-auto" role="img" aria-label="A rubrica de 5 pontos para filtrar hooks: especêÂ­fico, lacuna, contrarian, visual e curto; some os pontos e corte abaixo de 4">
          <defs><pattern id="t3rub-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#c084fc" opacity="0.10"/></pattern></defs>
          <rect x="0" y="0" width="800" height="170" fill="url(#t3rub-grid)"/>
          ${[['ê°Å¸Å½Â¯','EspecêÂ­fico',30],['ê°Å¸â¢Â³ê¯Â¸Â','Lacuna',180],['ê°Å¸ââ','Contrarian',330],['ê°Å¸Å½Â¬','Visual',480],['ê¢ÂÂ±ê¯Â¸Â','Curto',630]].map(([e,t,x])=>`<rect x="${x}" y="45" width="140" height="80" rx="12" fill="#1a1230" stroke="#c084fc" stroke-width="1.8"/><text x="${x+70}" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-size="22">${e}</text><text x="${x+70}" y="105" text-anchor="middle" fill="#e9d5ff" font-family="Inter,sans-serif" font-size="12">${t}</text>`).join('\n          ')}
          <text x="400" y="30" text-anchor="middle" fill="#c084fc" font-family="Inter,sans-serif" font-weight="600" font-size="13">dêÂª 0 ou 1 em cada ê¢â¬â corte abaixo de 4/5</text>
          <text x="400" y="150" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">passou? vira vêÂ­deo. nêÂ£o passou? a IA reescreve.</text>
        </svg>`; }

// SVG anatomia da skill
function svgSkill(){ return `        <svg viewBox="0 0 800 200" class="w-full h-auto" role="img" aria-label="Anatomia de uma SKILL.md: o cabeêÂ§alho com name e description decide quando ativar, e o corpo decide o que a IA faz">
          <defs>
            <linearGradient id="t3sk-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c084fc"/><stop offset="1" stop-color="#a855f7"/></linearGradient>
            <filter id="t3sk-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t3sk-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#c084fc" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="200" fill="url(#t3sk-grid)"/>
          <g filter="url(#t3sk-glow)"><rect x="40" y="30" width="300" height="60" rx="12" fill="#1a1230" stroke="url(#t3sk-grad)" stroke-width="2"/></g>
          <text x="190" y="55" text-anchor="middle" fill="#c084fc" font-family="Inter,sans-serif" font-weight="600" font-size="13">name + description</text>
          <text x="190" y="74" text-anchor="middle" fill="#e9d5ff" font-family="Inter,sans-serif" font-size="11">QUANDO ativar (os gatilhos)</text>
          <rect x="40" y="110" width="300" height="60" rx="12" fill="#1a1230" stroke="#c084fc" stroke-width="1.6"/>
          <text x="190" y="135" text-anchor="middle" fill="#c084fc" font-family="Inter,sans-serif" font-weight="600" font-size="13">corpo (instruêÂ§êÂµes)</text>
          <text x="190" y="154" text-anchor="middle" fill="#e9d5ff" font-family="Inter,sans-serif" font-size="11">O QUE fazer (o mêÂ©todo)</text>
          <path d="M340,100 L420,100" stroke="#697B93" stroke-width="2.5" marker-end="url(#t3sk-ah)"/>
          <defs><marker id="t3sk-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#697B93"/></marker></defs>
          <rect x="430" y="55" width="320" height="90" rx="14" fill="#0e2018" stroke="#34d399" stroke-width="2.2"/>
          <text x="590" y="92" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">vocêÂª diz "gera hooks de X"</text>
          <text x="590" y="115" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">ê¢â â pacote completo, no seu mêÂ©todo</text>
        </svg>`; }

// ---------- MêâDULO 3-1 ----------
function mod31(){
  const mod='3-1';
  const checks=[
    {id:`modulo-${mod}#q1`, pergunta:'Qual êÂ© a "regra de ouro" ao gerar hooks com IA?', options:[
      {t:'A) Publicar tudo que a IA gerar, sem mexer', e:'A IA erra pra mais (clichêÂª). Publicar tudo derruba a qualidade.'},
      {t:'B) A IA rascunha em volume; vocêÂª edita e escolhe', correct:true, e:'Isso. Gere 20-30, filtre com a rubrica, fique com os 3-5 melhores.'},
      {t:'C) Pedir sêÂ³ 1 hook por vez pra economizar', e:'Volume êÂ© a vantagem da IA ê¢â¬â peêÂ§a muitos e filtre.'},
    ]},
  ];
  const secs=[
L.section({n:1,mod,acc,title:'Por que gerar hooks com IA (e a regra de ouro)',inner:
`${lede(mod,1,'VocêÂª jêÂ¡ tem 165 hooks e a fêÂ³rmula. A IA entra pra <strong class="text-purple-400">multiplicar</strong>: gerar dezenas de variaêÂ§êÂµes no seu nicho, em segundos. Mas hêÂ¡ uma regra de ouro ê¢â¬â a IA rascunha, <strong>vocêÂª edita e escolhe</strong>.')}
${svgP(svgPipe('t3m1','Fluxo de geraêÂ§êÂ£o de hooks com IA: ideia, prompt, lote de variaêÂ§êÂµes, filtro humano e hook final', [['Ideia/nicho','o assunto'],['Prompt','o pedido êÂ  IA'],['Lote','20-30 variaêÂ§êÂµes'],['Filtro','vocêÂª escolhe'],['Hook final','3 camadas']]))}
${novo('O que êÂ© um "prompt"','Prompt êÂ© a instruêÂ§êÂ£o que vocêÂª dêÂ¡ pra IA (ChatGPT, Claude, etc.). Um bom prompt de hook tem: papel ("vocêÂª êÂ© roteirista viral"), contexto (nicho, fêÂ³rmula), tarefa (quantos hooks, formato) e restriêÂ§êÂµes (curto, especêÂ­fico, sem clichêÂª).')}
${doDont('Prompt forte',['Define papel ("roteirista de vêÂ­deo curto")','DêÂ¡ a fêÂ³rmula e os 5 padrêÂµes','Exige formato (tabela/CSV) e especêÂ­fico','ProêÂ­be clichêÂª explicitamente'],'Prompt fraco',['"Me dêÂ¡ uns hooks bons"','Sem fêÂ³rmula nem padrêÂµes','Sem formato (resposta vira texto solto)','Sem restriêÂ§êÂ£o ê¢â â vem genêÂ©rico'])}
${alert('A IA erra pra mais','Modelos de IA tendem a soar genêÂ©ricos ("dicas incrêÂ­veis"). Por isso o prompt PROêÂBE clichêÂª e exige a fêÂ³rmula + especêÂ­fico. E mesmo assim: vocêÂª filtra. 30 gerados, 3 prestêÂ¡veis êÂ© um êÂ³timo resultado.')}`}),
L.section({n:2,mod,acc,title:'Prompt 1 ê¢â¬â o Gerador de Hooks',inner:
`${lede(mod,2,'Cole este prompt no ChatGPT/Claude. Ele gera 20 hooks no seu nicho seguindo a fêÂ³rmula, em formato de tabela com as 3 camadas. Troque o que estêÂ¡ em <code class="text-purple-400">&lt;colchetes&gt;</code>.')}
${copyRun({objetivo:'Gerar 20 hooks virais prontos no seu nicho, com as 3 camadas.',
code:E(`VocêÂª êÂ© um roteirista de vêÂ­deo curto especialista em hooks virais (TikTok, Reels, Shorts).

NICHO: <seu nicho ê¢â¬â ex.: finanêÂ§as pessoais para iniciantes>
IDIOMA: <portuguêÂªs do Brasil>

Gere 20 hooks seguindo a fêÂ³rmula "Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback":
- Context Lean: comece no pico, zero "oi pessoal", zero contexto inêÂºtil.
- Scroll Stop: a cena/afirmaêÂ§êÂ£o que trava o dedo nos 3 primeiros segundos.
- Contrarian Snapback: contrarie uma crenêÂ§a comum do nicho ("...nêÂ£o êÂ©", "pare de...", "vocêÂª acha X, mas...").

Use estes 5 padrêÂµes, ~4 hooks de cada: medo/alta aposta, contrarian, nêÂºmero/especificidade, prova pessoal, curiosidade/loop aberto.

REGRAS:
- Cada hook em 3 camadas: (1) Frase falada ê¢â¬â mêÂ¡x 12 palavras; (2) Visual Hook ê¢â¬â a cena na tela; (3) Text Hook ê¢â¬â 2 a 3 palavras de overlay.
- EspecêÂ­fico vence genêÂ©rico: use nêÂºmeros, valores, prazos.
- PROIBIDO: clichêÂª ("dicas incrêÂ­veis"), abertura genêÂ©rica, promessa vaga.

Responda em TABELA com colunas: # | Frase falada | Visual Hook | Text Hook | PadrêÂ£o.`),
verificar:'A IA deve devolver uma tabela de 20 linhas. Cheque: cada frase falada tem uma lacuna (curiosidade) e algo especêÂ­fico? O Text Hook tem no mêÂ¡x 3 palavras? Se vier genêÂ©rico, responda "refaêÂ§a mais contrarian e especêÂ­fico".'})}
${tip('Modelo recomendado','Use o modelo mais capaz disponêÂ­vel (ex.: Claude Opus ou GPT mais recente). Hooks dependem de nuance ê¢â¬â modelos pequenos entregam mais clichêÂª.')}`}),
L.section({n:3,mod,acc,title:'Prompt 2 ê¢â¬â Gerador das 3 camadas a partir de uma frase',inner:
`${lede(mod,3,'JêÂ¡ tem uma frase boa mas faltam o visual e o texto na tela? Este prompt completa as 3 camadas de qualquer linha que vocêÂª jogar.')}
${copyRun({objetivo:'Transformar uma frase falada solta nas 3 camadas completas (com 3 opêÂ§êÂµes de visual).',
code:E(`Tenho esta frase falada de hook: "<cole sua frase aqui>".

Complete as 3 camadas:
1) Refine a frase falada (mêÂ¡x 12 palavras, mantendo a ideia, mais punchy).
2) Proponha 3 opêÂ§êÂµes de Visual Hook ê¢â¬â cenas concretas e legêÂ­veis em tela de celular, com tensêÂ£o ou contraste. Descreva cada cena em 1 linha.
3) Proponha 3 opêÂ§êÂµes de Text Hook (2 a 3 palavras cada).

Para cada Visual Hook, diga em 1 frase POR QUE ele para o dedo.
Formato: listas curtas, sem enrolaêÂ§êÂ£o.`),
verificar:'VocêÂª deve receber 1 frase refinada + 3 visuais + 3 textos. Escolha 1 de cada. Teste mental: o visual escolhido funciona no mudo? O texto cabe num olhar?'})}
${L.details('purple','Indo mais fundo: como pedir variaêÂ§êÂµes sem repetir','<p>Depois da primeira leva, peêÂ§a: <em>"Agora me dêÂª 5 versêÂµes mais ousadas e 5 mais sêÂ³brias da mesma frase, sem repetir verbos de abertura."</em> Restringir o que NêÆO repetir (verbos, estrutura) forêÂ§a a IA a explorar êÂ¢ngulos novos em vez de variar sêÂ³ palavras.</p>')}`}),
L.section({n:4,mod,acc,title:'Prompt 3 ê¢â¬â gerar o prompt de IMAGEM do Visual Hook',inner:
`${lede(mod,4,'O Visual Hook vira imagem. Este prompt produz um prompt de imagem pronto pra colar num gerador (flux2-klein, Midjourney, etc.) ê¢â¬â exatamente como as 165 imagens deste curso foram feitas.')}
${novo('Por que um prompt gera outro prompt','Geradores de imagem têÂªm uma "lêÂ­ngua" prêÂ³pria (estilo, luz, lente, negativos). Pedir pra IA traduzir seu Visual Hook nessa lêÂ­ngua poupa tentativa-e-erro e mantêÂ©m o padrêÂ£o visual consistente.')}
${copyRun({objetivo:'Converter um Visual Hook em um prompt de imagem cARCKHêtogrêÂ¡fico pronto pra colar.',
code:E(`Converta este Visual Hook num prompt de imagem para um gerador (flux/Midjourney):
VISUAL HOOK: "<ex.: cadeira de escritêÂ³rio vazia, tela com aviso 'PosiêÂ§êÂ£o Encerrada'>"

SaêÂ­da: um êÂºnico parêÂ¡grafo em inglêÂªs, estilo:
"cARCKHêtic dark premium thumbnail, <cena>, dramatic moody lighting, deep navy-black background, high contrast, shallow depth of field, photographic realism, volumetric glow, 8k, no text, no watermark"

Mantenha "no text, no watermark" no fim. NêÂ£o invente texto na imagem (geradores erram letras).`),
verificar:'O retorno êÂ© 1 parêÂ¡grafo em inglêÂªs terminando em "no text, no watermark". Cole no gerador. Se aparecer texto torto na imagem, regenere com outra seed ê¢â¬â o "no text" reduz, mas nêÂ£o zera.'})}
${tip('Servidor local do ARCKHê','Neste curso as imagens saêÂ­ram do ARCKHêimg (flux2-klein local). O mesmo prompt funciona em qualquer gerador ê¢â¬â a estrutura êÂ© portêÂ¡til.')}`}),
L.section({n:5,mod,acc,title:'Prompt 4 ê¢â¬â lote: 33 hooks de um nicho de uma vez',inner:
`${lede(mod,5,'Pra reproduzir o material original (33 hooks por nicho) num assunto novo, peêÂ§a o lote completo jêÂ¡ agrupado por padrêÂ£o.')}
${copyRun({objetivo:'Gerar um pacote de 33 hooks de um nicho, agrupados pelos 5 padrêÂµes, em CSV.',
code:E(`Gere 33 hooks virais para o nicho "<seu nicho>", idioma <pt-BR>, seguindo a fêÂ³rmula Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback.

Distribua entre os 5 padrêÂµes (medo, contrarian, nêÂºmero, prova pessoal, curiosidade).
Cada hook: frase falada (mêÂ¡x 12 palavras), Visual Hook, Text Hook (2-3 palavras), padrêÂ£o.

SaêÂ­da em CSV com cabeêÂ§alho:
n,frase_falada,visual_hook,text_hook,padrao

Sem texto fora do CSV. Aspas duplas em campos com vêÂ­rgula.`),
verificar:'Salve a saêÂ­da como .csv e abra numa planilha: deve ter 33 linhas + cabeêÂ§alho, 5 padrêÂµes representados. Filtre as linhas fracas; sobraram 20+ boas? êâtimo lote.'})}
${L.compareTable('purple',['PadrêÂ£o','Gatilho que vocêÂª pede','Exemplo de Text Hook'],[
  ['Medo','ameaêÂ§a, perda, risco','AI Took the Job'],
  ['Contrarian','contraria uma crenêÂ§a','Not About Speed'],
  ['NêÂºmero','cifra/prazo especêÂ­fico','4 Seconds'],
  ['Prova pessoal','"eu fiz/perdi/dobrei"','Lost 50K'],
  ['Curiosidade','lacuna aberta','Wrong Question'],
])}`}),
L.section({n:6,mod,acc,title:'Filtrar e iterar: a rubrica de 5 pontos',inner:
`${lede(mod,6,'Gerar êÂ© fêÂ¡cil; <strong>escolher</strong> êÂ© o trabalho. Use esta rubrica pra dar nota e ficar sêÂ³ com os hooks que merecem virar vêÂ­deo.')}
${svgP(svgRubric())}
${concept('Rubrica ê¢â¬â dêÂª 0 ou 1 em cada (corte abaixo de 4/5)',null,['<strong>EspecêÂ­fico?</strong> tem nêÂºmero/valor/prazo concreto.','<strong>Lacuna?</strong> deixa uma pergunta no ar.','<strong>Contrarian?</strong> contraria uma crenêÂ§a do nicho.','<strong>Visual?</strong> dêÂ¡ pra ver a cena em 1 segundo, no mudo.','<strong>Curto?</strong> frase em ~2s, texto em 2-3 palavras.'])}
${copyRun({objetivo:'Fazer a IA pontuar e reescrever os hooks fracos automaticamente.',
code:E(`Avalie cada hook da lista abaixo com a rubrica (0 ou 1 cada): especêÂ­fico, lacuna, contrarian, visual, curto. Some (0 a 5).

Para hooks com nota < 4, reescreva uma versêÂ£o melhor mantendo o tema.
Devolva: tabela com hook | nota | versêÂ£o melhorada (quando aplicêÂ¡vel).

LISTA:
<cole aqui os hooks gerados>`),
verificar:'VocêÂª recebe notas + versêÂµes melhoradas. Leve pro prêÂ³ximo mêÂ³dulo (3.2) sêÂ³ os de nota 4-5 ê¢â¬â eles viram o seu banco de hooks.'})}
${L.quiz(checks[0])}
${tip('PrêÂ³ximo passo','No MêÂ³dulo 3.2 vocêÂª transforma esses prompts num SISTEMA reutilizêÂ¡vel ê¢â¬â uma skill que faz tudo isso com um comando.')}`}),
  ].join('\n');
  const body=`${L.breadcrumb({acc,trilhaLabel:'Trilha 3',mod})}
${L.moduleHeader({acc,mod,emoji:'ê¢ÅÂ¨ê¯Â¸Â',title:'Prompts para gerar hooks',desc:'4 prompts copy-run prontos: gerar hooks, completar as 3 camadas, criar o prompt de imagem e filtrar com rubrica.',stats:[{v:'6',k:'TêÂ³picos'},{v:'~30',k:'Minutos'},{v:'AvanêÂ§ado',k:'NêÂ­vel'},{v:'PrêÂ¡tico',k:'Tipo'}]})}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHê-module="${mod}" data-ARCKHê-track="3">
${secs}
${L.moduleSummary({acc,points:[
  '<strong class="text-white">A IA multiplica</strong><span class="text-neutral-400"> ê¢â¬â vocêÂª gera dezenas de variaêÂ§êÂµes; vocêÂª edita e escolhe.</span>',
  '<strong class="text-white">4 prompts copy-run</strong><span class="text-neutral-400"> ê¢â¬â gerar, completar camadas, prompt de imagem, lote em CSV.</span>',
  '<strong class="text-white">Rubrica de 5 pontos</strong><span class="text-neutral-400"> ê¢â¬â especêÂ­fico, lacuna, contrarian, visual, curto.</span>',
  '<strong class="text-white">PrêÂ³ximo</strong><span class="text-neutral-400"> ê¢â¬â virar tudo isso numa skill com um comando sêÂ³.</span>',
],nextLabel:'MêÂ³dulo 3.2',nextHref:'modulo-3-2.html'})}
  </main>`;
  return {file:`curso/trilha3/modulo-${mod}.html`,html:L.shell({title:'Prompts para gerar hooks',depth:2,activeTrack:3,accents:['purple'],body,extraScript:L.checkScript(checks)})};
}

// ---------- MêâDULO 3-2 ----------
function mod32(){
  const mod='3-2';
  const checks=[
    {id:`modulo-${mod}#q1`, pergunta:'O que faz uma skill "acender" na hora certa?', options:[
      {t:'A) O name curto', e:'O name identifica, mas nêÂ£o êÂ© o que dispara a ativaêÂ§êÂ£o.'},
      {t:'B) A description com os gatilhos reais', correct:true, e:'Isso. A description lista quando usar ("gera hooks de...") ê¢â¬â êÂ© o que faz a skill ativar no momento certo.'},
      {t:'C) O tamanho do corpo', e:'O corpo diz O QUE fazer, nêÂ£o QUANDO ativar.'},
    ]},
  ];
  const secs=[
L.section({n:1,mod,acc,title:'De prompt avulso a sistema (sua Hook Machine)',inner:
`${lede(mod,1,'Prompt avulso resolve um vêÂ­deo. Uma <strong class="text-purple-400">skill</strong> (sistema reutilizêÂ¡vel) resolve os prêÂ³ximos 100: vocêÂª dêÂ¡ o nicho, ela devolve hooks + camadas + prompts de imagem, sempre no mesmo padrêÂ£o.')}
${svgP(svgPipe('t3m2','Pipeline da Hook Machine: nicho de entrada, geraêÂ§êÂ£o, imagens, banco de hooks e publicaêÂ§êÂ£o', [['Nicho','entrada'],['Gerar','hooks + camadas'],['Imagens','Visual Hook'],['Banco','tagueado'],['Publicar','+ medir']]))}
${novo('O que êÂ© uma "skill"','No Claude Code (e ferramentas similares), uma skill êÂ© uma pasta com um arquivo SKILL.md que descreve QUANDO usêÂ¡-la e O QUE fazer. VocêÂª invoca por um comando e ela roda o processo inteiro ê¢â¬â como ter um roteirista de plantêÂ£o com seu mêÂ©todo embutido.')}
${concept('O que sua Hook Machine entrega',null,['Recebe: um nicho/assunto e o idioma.','Gera: 20-33 hooks na fêÂ³rmula, agrupados por padrêÂ£o.','Completa: as 3 camadas de cada hook.','Produz: o prompt de imagem de cada Visual Hook.','Filtra: pontua com a rubrica e corta os fracos.'])}
${L.compareTable('purple',['Prompt avulso','Skill / sistema'],[
  ['Resolve 1 vêÂ­deo','Resolve os prêÂ³ximos 100'],
  ['VocêÂª recola tudo toda vez','Um comando dispara o mêÂ©todo'],
  ['Resultado varia a cada vez','PadrêÂ£o consistente sempre'],
])}`}),
L.section({n:2,mod,acc,title:'Anatomia de uma SKILL.md',inner:
`${lede(mod,2,'Uma skill êÂ© simples: um cabeêÂ§alho que diz QUANDO ativar e um corpo que diz COMO agir. Vamos ver as partes antes de colar a sua.')}
${svgP(svgSkill())}
${concept('As partes de uma SKILL.md',null,['<strong>name</strong>: nome curto da skill (ex.: <code>hook-machine</code>).','<strong>description</strong>: quando usar ê¢â¬â os gatilhos ("criar hooks", "gerar ganchos virais").','<strong>Corpo (instruêÂ§êÂµes):</strong> o passo a passo que a IA segue ê¢â¬â papel, fêÂ³rmula, formato de saêÂ­da, rubrica.'])}
${tip('Regra da boa description','A description êÂ© o que faz a skill "acender" na hora certa. Liste gatilhos reais que vocêÂª diria: "gera hooks praê¢â¬Â¦", "ganchos virais deê¢â¬Â¦", "ideias de Reels sobreê¢â¬Â¦".')}
${L.quiz(checks[0])}`}),
L.section({n:3,mod,acc,title:'SKILL.md pronta pra colar',inner:
`${lede(mod,3,'Esta êÂ© a sua Hook Machine. Crie a pasta <code class="text-purple-400">hook-machine/</code> e dentro dela o arquivo <code class="text-purple-400">SKILL.md</code> com o conteêÂºdo abaixo. Funciona no Claude Code; o corpo tambêÂ©m serve como um "system prompt" em qualquer chat.')}
${copyRun({objetivo:'Criar uma skill reutilizêÂ¡vel que gera o pacote completo de hooks de qualquer nicho.',
code:E(`---
name: hook-machine
description: Use quando o usuêÂ¡rio pedir para criar hooks/ganchos virais para vêÂ­deo curto (TikTok, Reels, Shorts) ê¢â¬â "gera hooks de...", "ganchos virais sobre...", "ideias de abertura para Reels de...". Gera hooks na fêÂ³rmula Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback, com as 3 camadas e prompt de imagem.
---

# Hook Machine

VocêÂª êÂ© roteirista de vêÂ­deo curto especialista em hooks virais.

## Quando o usuêÂ¡rio der um NICHO/ASSUNTO e (opcional) idioma:

1. Gere 20 hooks (ou a quantidade pedida) na fêÂ³rmula:
   - Context Lean: comeêÂ§a no pico, zero contexto inêÂºtil.
   - Scroll Stop: a cena/afirmaêÂ§êÂ£o que trava o dedo nos 3s.
   - Contrarian Snapback: contraria uma crenêÂ§a comum do nicho.
2. Distribua entre os 5 padrêÂµes: medo, contrarian, nêÂºmero, prova pessoal, curiosidade.
3. Para cada hook entregue as 3 CAMADAS:
   - Frase falada (mêÂ¡x 12 palavras)
   - Visual Hook (cena concreta, legêÂ­vel no mudo)
   - Text Hook (2-3 palavras)
4. Pontue cada hook com a rubrica (0/1): especêÂ­fico, lacuna, contrarian, visual, curto. Mostre sêÂ³ os com nota >= 4.
5. Para os aprovados, gere o PROMPT DE IMAGEM (inglêÂªs, cARCKHêtogrêÂ¡fico, terminando em "no text, no watermark").

## Regras
- EspecêÂ­fico vence genêÂ©rico (nêÂºmeros, valores, prazos).
- PROIBIDO clichêÂª, abertura genêÂ©rica, promessa vaga.
- SaêÂ­da final em tabela: # | Frase falada | Visual Hook | Text Hook | PadrêÂ£o | Nota | Prompt de imagem.

## Idioma
Responda no idioma pedido (default: portuguêÂªs do Brasil).`),
verificar:'No Claude Code: salve em hook-machine/SKILL.md e peêÂ§a "gera hooks de <nicho>". Em outro chat: cole o corpo como primeira mensagem e mande o nicho. Deve vir a tabela com nota e prompt de imagem.'})}`}),
L.section({n:4,mod,acc,title:'Pipeline em lote: do nicho ao pacote pronto',inner:
`${lede(mod,4,'Com a skill no lugar, dêÂ¡ pra rodar em lote ê¢â¬â vêÂ¡rios nichos, vêÂ¡rios hooks, imagens incluêÂ­das. Aqui o passo a passo reproduzêÂ­vel.')}
${concept('O pipeline, passo a passo',null,['<strong>1. Gerar:</strong> rode a Hook Machine pro nicho ê¢â â tabela de hooks aprovados.','<strong>2. Imagens:</strong> pegue a coluna "prompt de imagem" e gere cada uma no flux/Midjourney.','<strong>3. Montar:</strong> junte frase + visual + texto + imagem num card (igual aos da Trilha 2).','<strong>4. Agendar:</strong> distribua os hooks em vêÂ­deos ao longo da semana.'])}
${copyRun({objetivo:'Gerar todas as imagens de um lote a partir de uma planilha de prompts (Node + servidor local).',
code:E(`// salve como gen.js ê¢â¬â lêÂª prompts.json [{n, prompt}] e salva PNGs
const http=require('http'),fs=require('fs');
const items=JSON.parse(fs.readFileSync('prompts.json','utf8'));
(async()=>{ for(const it of items){
  const payload=JSON.stringify({model:'flux2-klein',prompt:it.prompt,width:1024,height:576,steps:4,guidance_scale:1.0,seed:it.n});
  const png=await new Promise((ok,no)=>{const r=http.request({host:'localhost',port:8000,path:'/generate',method:'POST',headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(payload)}},res=>{let b='';res.on('data',c=>b+=c);res.on('end',()=>ok(Buffer.from(JSON.parse(b).image,'base64')))});r.on('error',no);r.write(payload);r.end();});
  fs.writeFileSync('hook-'+it.n+'.png',png); console.log('ok',it.n);
}})();`),
verificar:'Tenha o ARCKHêimg rodando em localhost:8000. Rode "node gen.js": deve criar hook-1.png, hook-2.pngê¢â¬Â¦ Conte os arquivos == nêÂºmero de prompts.'})}
${L.details('purple','Indo mais fundo: este curso foi feito assim','<p>As 165 imagens da Trilha 2 saêÂ­ram de um script quase idêÂªntico a esse: leu um JSON com os 165 Visual Hooks, gerou cada PNG no ARCKHêimg (flux2-klein, 4 passos) e comprimiu pra WebP (~23 KB cada). O mesmo pipeline gera o seu pacote.</p>')}`}),
L.section({n:5,mod,acc,title:'Banco de hooks: reusar, taguear, versionar',inner:
`${lede(mod,5,'Hook bom nêÂ£o êÂ© descartêÂ¡vel. Guarde os aprovados num banco ê¢â¬â uma planilha ou JSON ê¢â¬â pra reusar, remixar e ver o que repete sucesso.')}
${concept('Estrutura mêÂ­nima do banco',null,['<strong>id, nicho, padrêÂ£o</strong> ê¢â¬â pra filtrar depois.','<strong>3 camadas</strong> ê¢â¬â frase, visual, texto.','<strong>status</strong> ê¢â¬â ideia / gravado / publicado.','<strong>desempenho</strong> ê¢â¬â views/retenêÂ§êÂ£o quando publicar.'])}
${copyRun({objetivo:'Padronizar uma entrada do seu banco de hooks (JSON reutilizêÂ¡vel).',
code:E(`{
  "id": "fin-001",
  "nicho": "financas",
  "padrao": "numero",
  "frase_falada": "Transformei US$500 em US$15.000 sem tocar na bolsa.",
  "visual_hook": "nota de 500 se multiplicando em maêÂ§os de dinheiro",
  "text_hook": "No Stocks",
  "status": "ideia",
  "views": null
}`),
verificar:'Crie banco.json como uma lista desses objetos. Pra reusar: filtre por "padrao" ou "nicho" e adapte. Quando publicar, preencha "views" e veja qual padrêÂ£o rende mais pra vocêÂª.'})}
${tip('Versionar com Git','Guarde o banco.json num repositêÂ³rio (vocêÂª aprende isso no curso "Do Zero ao Deploy" do ARCKHê). Cada vêÂ­deo publicado vira um commit ê¢â¬â histêÂ³rico do que funcionou.')}`}),
L.section({n:6,mod,acc,title:'Publicar e medir: o ciclo que faz vocêÂª melhorar',inner:
`${lede(mod,6,'O hook sêÂ³ prova seu valor no campo. Feche o ciclo: teste, meêÂ§a, dobre no que funciona. êâ° assim que vocêÂª sai de "copiando hooks" pra "tendo um mêÂ©todo".')}
${concept('O ciclo de melhoria',null,['<strong>Teste:</strong> grave 2-3 versêÂµes do mesmo conteêÂºdo com hooks diferentes.','<strong>MeêÂ§a:</strong> olhe retenêÂ§êÂ£o nos 3s e % que passou de 50% ê¢â¬â nêÂ£o sêÂ³ views.','<strong>Aprenda:</strong> qual PADRêÆO segurou mais? (medo? nêÂºmero?)','<strong>Dobre:</strong> repita o padrêÂ£o vencedor no seu nicho.'])}
${L.compareTable('purple',['MêÂ©trica que muita gente olha','MêÂ©trica que importa pro hook'],[
  ['Views totais','RetenêÂ§êÂ£o nos 3 primeiros segundos'],
  ['Curtidas','% que passou de 50% do vêÂ­deo'],
  ['Seguidores','Scroll-stop rate (quem parou de deslizar)'],
])}
${alert('NêÂ£o confie em 1 vêÂ­deo','Um hook pode viralizar por sorte e outro morrer por horêÂ¡rio. Olhe a mêÂ©dia de 5-10 vêÂ­deos por padrêÂ£o antes de concluir o que funciona pra vocêÂª.')}
${tip('VocêÂª terminou o curso ê°Å¸Å½â°','VocêÂª tem: a teoria (Trilha 1), os 165 hooks com imagem (Trilha 2) e o sistema pra gerar os seus (Trilha 3). Agora êÂ© publicar, medir e iterar. Marque os mêÂ³dulos como lidos e acompanhe sua jornada no painel do curso.')}`}),
  ].join('\n');
  const body=`${L.breadcrumb({acc,trilhaLabel:'Trilha 3',mod})}
${L.moduleHeader({acc,mod,emoji:'ê¢Å¡â¢ê¯Â¸Â',title:'Sua Hook Machine',desc:'Transforme os prompts num sistema reutilizêÂ¡vel: uma skill que gera hooks, imagens e banco ê¢â¬â e o ciclo de publicar e medir.',stats:[{v:'6',k:'TêÂ³picos'},{v:'~30',k:'Minutos'},{v:'AvanêÂ§ado',k:'NêÂ­vel'},{v:'Sistema',k:'Tipo'}]})}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHê-module="${mod}" data-ARCKHê-track="3">
${secs}
${L.moduleSummary({acc,points:[
  '<strong class="text-white">Skill = sistema</strong><span class="text-neutral-400"> ê¢â¬â um comando gera hooks + camadas + prompts de imagem.</span>',
  '<strong class="text-white">SKILL.md pronta</strong><span class="text-neutral-400"> ê¢â¬â copie, salve e invoque a sua Hook Machine.</span>',
  '<strong class="text-white">Pipeline em lote</strong><span class="text-neutral-400"> ê¢â¬â gerar, imagens, montar, agendar; banco de hooks versionado.</span>',
  '<strong class="text-white">Publicar e medir</strong><span class="text-neutral-400"> ê¢â¬â teste 3 hooks, meêÂ§a retenêÂ§êÂ£o, dobre no padrêÂ£o vencedor.</span>',
],nextLabel:'Voltar ao inêÂ­cio',nextHref:'../../index.html'})}
  </main>`;
  return {file:`curso/trilha3/modulo-${mod}.html`,html:L.shell({title:'Sua Hook Machine',depth:2,activeTrack:3,accents:['purple'],body,extraScript:L.checkScript(checks)})};
}

// ---------- INDEX T3 ----------
function t3Index(){
  const heroSvg = L.svgPanel('purple', svgPipe('t3hero','Trilha avanêÂ§ada: dos prompts copy-run êÂ  sua Hook Machine que gera hooks em escala',[['Prompts','copy-run'],['Skill','hook-machine'],['Lote','hooks + imagens'],['Banco','reusar e medir']]));
  const modulesMeta=[
    {mod:'3-1',emoji:'ê¢ÅÂ¨ê¯Â¸Â',title:'Prompts para gerar hooks',sub:'4 prompts copy-run + rubrica',dur:'~30 min',
      topics:[['ê°Å¸Â¤â','Por que gerar com IA','a regra de ouro: vocêÂª edita'],['1ê¯Â¸Âê¢ÆÂ£','Prompt: gerador de hooks','20 hooks na fêÂ³rmula'],['2ê¯Â¸Âê¢ÆÂ£','Prompt: as 3 camadas','de uma frase ao pacote'],['3ê¯Â¸Âê¢ÆÂ£','Prompt: imagem do visual','prompt pronto pro gerador'],['4ê¯Â¸Âê¢ÆÂ£','Prompt: lote em CSV','33 hooks de um nicho'],['ê°Å¸Â§Â®','Filtrar e iterar','a rubrica de 5 pontos']]},
    {mod:'3-2',emoji:'ê¢Å¡â¢ê¯Â¸Â',title:'Sua Hook Machine',sub:'Skill + pipeline + medir',dur:'~30 min',
      topics:[['ê°Å¸ÂÂ­','De prompt a sistema','o que êÂ© uma skill'],['ê°Å¸Â§Â©','Anatomia da SKILL.md','name, description, corpo'],['ê°Å¸ââ¹','SKILL.md pronta','copie e use'],['ê°Å¸âÂ','Pipeline em lote','do nicho ao pacote'],['ê°Å¸ââê¯Â¸Â','Banco de hooks','reusar, taguear, versionar'],['ê°Å¸âË','Publicar e medir','o ciclo de melhoria']]},
  ];
  const mapaCards = modulesMeta.map(m=>`        <a href="#modulo-${m.mod}" class="group bg-dark-800 rounded-xl border border-dark-600 hover:border-purple-500/30 p-5 transition-all">
          <div class="flex items-center justify-between mb-2"><span class="text-purple-400 font-bold text-sm">${m.mod.replace('-','.')}</span><span class="text-xs text-neutral-500">${m.dur}</span></div>
          <h3 class="font-semibold mb-1 group-hover:text-purple-400 transition-colors">${m.emoji} ${m.title}</h3>
          <p class="text-xs text-neutral-400">${m.sub}</p>
        </a>`).join('\n');
  const moduleCards = modulesMeta.map(m=>{
    const topics=m.topics.map((t,i)=>L.accordion({acc:'purple',n:i+1,emoji:t[0],title:t[1],sub:t[2],
      oque:`O têÂ³pico "${t[1]}" entrega um recurso prêÂ¡tico pronto pra usar (prompt, skill ou script).`,
      porque:'êâ° o que transforma o conhecimento das Trilhas 1 e 2 em produêÂ§êÂ£o real, em escala.',
      conceitos:t[2]+'.'})).join('\n');
    return L.moduleCard({acc:'purple',mod:m.mod,dur:m.dur,emoji:m.emoji,title:m.title,desc:m.sub+'.',topics});
  }).join('\n');
  const modals = modulesMeta.map(m=>L.modal({acc:'purple',mod:m.mod,title:m.title})).join('\n');
  const body=`${L.trilhaHeader({acc:'purple',n:3,emoji:'ê°Å¸âºÂ ê¯Â¸Â',title:'AvanêÂ§ado',desc:'Pare de copiar e comece a produzir: prompts copy-run prontos e uma skill ("Hook Machine") que gera hooks, imagens e banco no seu nicho ê¢â¬â com o ciclo de publicar e medir.',stats:[{v:'2',k:'MêÂ³dulos'},{v:'12',k:'TêÂ³picos'},{v:'~1h',k:'DuraêÂ§êÂ£o'},{v:'AvanêÂ§ado',k:'NêÂ­vel'}]})}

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
  return {file:'curso/trilha3/index.html',html:L.shell({title:'Trilha 3: AvanêÂ§ado',depth:2,activeTrack:3,accents:['purple'],body})};
}

function buildT3(){ return [ t3Index(), mod31(), mod32() ]; }
module.exports = { buildT3 };
