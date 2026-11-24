/* Trilha 1 â€” Fundamentos (Emerald): index + 3 mÃ³dulos (versÃ£o expandida).
   Define CADA termo inline (#31) e ilustra cada conceito (#29); profundidade 500-800 linhas (#14). */
const L = require('./lib.js');
const acc = 'emerald';

// ---------- SVGs ----------
function svgHook3s(){ return `        <svg viewBox="0 0 800 220" class="w-full h-auto" role="img" aria-label="Linha do tempo dos 3 primeiros segundos: nesse intervalo o espectador decide entre continuar assistindo ou deslizar para o prÃ³ximo vÃ­deo">
          <defs>
            <linearGradient id="t1m1-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <filter id="t1m1-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t1m1-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="220" fill="url(#t1m1-grid)"/>
          <line x1="60" y1="120" x2="740" y2="120" stroke="#374151" stroke-width="3"/>
          <g filter="url(#t1m1-glow)"><rect x="60" y="70" width="300" height="100" rx="14" fill="#0e2018" stroke="url(#t1m1-grad)" stroke-width="2.4"/></g>
          <text x="210" y="105" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="15">0s â€” 3s</text>
          <text x="210" y="128" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="12">O HOOK</text>
          <text x="210" y="150" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">decide tudo</text>
          <rect x="380" y="80" width="360" height="80" rx="14" fill="#1a1a2e" stroke="#374151" stroke-width="2"/>
          <text x="560" y="112" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-weight="600" font-size="14">resto do vÃ­deo</text>
          <text x="560" y="134" text-anchor="middle" fill="#6b7280" font-family="Inter,sans-serif" font-size="11">sÃ³ importa se o hook segurou</text>
          <text x="60" y="195" fill="#9ca3af" font-family="Inter,sans-serif" font-size="12">â–² aqui o dedo decide: continuar ou deslizar</text>
        </svg>`; }

function svgRetention(){ return `        <svg viewBox="0 0 800 240" class="w-full h-auto" role="img" aria-label="Duas curvas de retenÃ§Ã£o: com hook forte a curva cai pouco e se mantÃ©m alta; com hook fraco ela despenca nos 3 primeiros segundos">
          <defs>
            <linearGradient id="t1ret-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <pattern id="t1ret-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="240" fill="url(#t1ret-grid)"/>
          <line x1="70" y1="30" x2="70" y2="200" stroke="#4b5563" stroke-width="2"/>
          <line x1="70" y1="200" x2="760" y2="200" stroke="#4b5563" stroke-width="2"/>
          <text x="40" y="40" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">100%</text>
          <text x="50" y="205" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">0%</text>
          <text x="400" y="228" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">tempo de vÃ­deo â†’</text>
          <line x1="150" y1="30" x2="150" y2="205" stroke="#374151" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text x="150" y="22" text-anchor="middle" fill="#6b7280" font-family="Inter,sans-serif" font-size="10">3s</text>
          <path class="wf-a" d="M70,40 C 130,46 200,55 760,90" fill="none" stroke="url(#t1ret-grad)" stroke-width="3.5"/>
          <text x="620" y="75" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="12">hook forte (segura)</text>
          <path d="M70,40 C 110,120 140,165 760,188" fill="none" stroke="#f87171" stroke-width="3" stroke-dasharray="6 5"/>
          <text x="300" y="180" fill="#f87171" font-family="Inter,sans-serif" font-weight="600" font-size="12">hook fraco (despenca nos 3s)</text>
        </svg>`; }

function svg3layers(){ return `        <svg viewBox="0 0 800 240" class="w-full h-auto" role="img" aria-label="As 3 camadas empilhadas de um hook: frase falada (o que se ouve), visual hook (o que se vÃª) e text hook (o texto curto na tela), atuando juntas nos primeiros segundos">
          <defs>
            <linearGradient id="t1m2-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <filter id="t1m2-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t1m2-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="240" fill="url(#t1m2-grid)"/>
          <g filter="url(#t1m2-glow)"><rect x="250" y="20" width="300" height="200" rx="18" fill="#0e2018" stroke="url(#t1m2-grad)" stroke-width="2.4"/></g>
          <text x="400" y="46" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">o telefone do espectador</text>
          <rect x="280" y="60" width="240" height="44" rx="10" fill="#13241c" stroke="#34d399" stroke-width="1.6"/>
          <text x="400" y="80" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="13">ðŸ’¬ Frase falada</text>
          <text x="400" y="97" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="10">o que se OUVE</text>
          <rect x="280" y="112" width="240" height="44" rx="10" fill="#13241c" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="400" y="132" text-anchor="middle" fill="#38bdf8" font-family="Inter,sans-serif" font-weight="600" font-size="13">ðŸŽ¬ Visual Hook</text>
          <text x="400" y="149" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-size="10">o que se VÃŠ</text>
          <rect x="280" y="164" width="240" height="44" rx="10" fill="#13241c" stroke="#34d399" stroke-width="1.6"/>
          <text x="400" y="184" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="13">ðŸ”¤ Text Hook</text>
          <text x="400" y="201" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="10">o que se LÃŠ na tela</text>
        </svg>`; }

function svgSoundOff(){ return `        <svg viewBox="0 0 800 200" class="w-full h-auto" role="img" aria-label="Com o som desligado, a frase falada some, mas o Visual Hook e o Text Hook continuam funcionando â€” por isso o hook precisa das 3 camadas">
          <defs>
            <linearGradient id="t1snd-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <pattern id="t1snd-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="200" fill="url(#t1snd-grid)"/>
          <rect x="60" y="30" width="300" height="140" rx="14" fill="#1a1a2e" stroke="#4b5563" stroke-width="2"/>
          <text x="210" y="24" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">85% assistem no MUDO ðŸ”‡</text>
          <text x="210" y="72" text-anchor="middle" fill="#6b7280" font-family="Inter,sans-serif" font-size="12" text-decoration="line-through">ðŸ’¬ frase falada (nÃ£o ouvem)</text>
          <rect x="90" y="92" width="240" height="30" rx="8" fill="#0e1622" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="210" y="112" text-anchor="middle" fill="#38bdf8" font-family="Inter,sans-serif" font-size="12">ðŸŽ¬ Visual Hook (veem)</text>
          <rect x="120" y="130" width="180" height="26" rx="8" fill="#13241c" stroke="#34d399" stroke-width="1.5"/>
          <text x="210" y="148" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="12">ðŸ”¤ AI Took the Job</text>
          <g filter="url(#t1snd-grad)"></g>
          <path d="M410,100 L470,100" stroke="#34d399" stroke-width="2.5" marker-end="url(#t1snd-ah)"/>
          <defs><marker id="t1snd-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#34d399"/></marker></defs>
          <g><rect x="490" y="55" width="270" height="90" rx="14" fill="#0e2018" stroke="url(#t1snd-grad)" stroke-width="2.2"/></g>
          <text x="625" y="92" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">o hook ainda funciona</text>
          <text x="625" y="115" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">visual + texto seguram sem som</text>
        </svg>`; }

function svgFormula(){ return `        <svg viewBox="0 0 800 200" class="w-full h-auto" role="img" aria-label="A fÃ³rmula em 3 passos: Context Lean, Scroll Stop e Contrarian Snapback, encadeados">
          <defs>
            <linearGradient id="t1m3-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <filter id="t1m3-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t1m3-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
            <marker id="t1m3-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#38bdf8"/></marker>
          </defs>
          <rect x="0" y="0" width="800" height="200" fill="url(#t1m3-grid)"/>
          <g fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.6"><path class="wf-a" d="M250,100 L290,100" marker-end="url(#t1m3-ah)"/><path class="wf-a" d="M510,100 L550,100" marker-end="url(#t1m3-ah)"/></g>
          <rect x="40" y="60" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1m3-grad)" stroke-width="2"/>
          <text x="145" y="95" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">Context Lean</text>
          <text x="145" y="115" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">enxuga o contexto</text>
          <g filter="url(#t1m3-glow)"><rect x="295" y="60" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1m3-grad)" stroke-width="2.4"/></g>
          <text x="400" y="95" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">Scroll Stop</text>
          <text x="400" y="115" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">trava o dedo</text>
          <rect x="550" y="60" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1m3-grad)" stroke-width="2"/>
          <text x="655" y="95" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">Contrarian Snapback</text>
          <text x="655" y="115" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">vira a expectativa</text>
        </svg>`; }

function svgAdapt(){ return `        <svg viewBox="0 0 800 210" class="w-full h-auto" role="img" aria-label="Um mesmo esqueleto de hook adaptado para trÃªs nichos diferentes, mantendo a estrutura e trocando sÃ³ o contexto">
          <defs>
            <linearGradient id="t1ad-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <pattern id="t1ad-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
            <marker id="t1ad-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#38bdf8"/></marker>
          </defs>
          <rect x="0" y="0" width="800" height="210" fill="url(#t1ad-grid)"/>
          <rect x="40" y="80" width="230" height="56" rx="12" fill="#0e2018" stroke="url(#t1ad-grad)" stroke-width="2.2"/>
          <text x="155" y="103" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="12">ESQUELETO</text>
          <text x="155" y="122" text-anchor="middle" fill="#a7f3d0" font-family="monospace" font-size="11">"Most think Xâ€¦ it's not."</text>
          <g fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.6">
            <path class="wf-a" d="M270,95 C 330,95 330,45 390,45" marker-end="url(#t1ad-ah)"/>
            <path class="wf-a" d="M270,108 L390,108" marker-end="url(#t1ad-ah)"/>
            <path class="wf-a" d="M270,121 C 330,121 330,170 390,170" marker-end="url(#t1ad-ah)"/>
          </g>
          ${[['ðŸ¤– IA','velocidade',26],['ðŸ’° FinanÃ§as','trabalhar mais',89],['ðŸ’ª Fitness','tanquinho',151]].map(([t,c,y])=>`<rect x="390" y="${y}" width="370" height="38" rx="10" fill="#1a1a2e" stroke="#34d399" stroke-width="1.5"/><text x="405" y="${y+24}" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="12">${t}: "â€¦sobre ${c}? NÃ£o Ã©."</text>`).join('\n          ')}
        </svg>`; }

// helper boxes
const tip = (t,h)=>`      <div class="bg-primary/10 rounded-xl border border-primary/40 p-6 mb-6"><h3 class="text-lg font-semibold text-primary mb-2 flex items-center"><span class="mr-2">ðŸ’¡</span> ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const novo = (t,h)=>`      <div class="bg-emerald-900/20 rounded-xl border border-emerald-500/30 p-6 mb-6"><h3 class="text-base font-semibold text-emerald-400 mb-2 flex items-center"><span class="mr-2">ðŸ†•</span> Novo aqui? ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const data = (t,items)=>`      <div class="bg-blue-900/20 rounded-xl border border-blue-500/30 p-6 mb-6"><h3 class="text-lg font-semibold text-blue-400 mb-3 flex items-center"><span class="mr-2">ðŸ“Š</span> ${t}</h3><ul class="space-y-2 text-neutral-300 text-sm">${items.map(i=>`<li class="flex items-start space-x-2"><span class="text-blue-400 mt-1">â€¢</span><span>${i}</span></li>`).join('')}</ul></div>`;
const alert = (t,h)=>`      <div class="bg-red-900/20 rounded-xl border border-red-500/30 p-6 mb-6"><h3 class="text-lg font-semibold text-red-400 mb-2 flex items-center"><span class="mr-2">âš ï¸</span> ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const concept = (t,h,items)=>`      <div class="bg-gradient-to-br from-emerald-900/30 to-dark-800 rounded-xl border border-emerald-500/30 p-6 mb-6"><h3 class="text-lg font-semibold text-emerald-400 mb-3 flex items-center"><span class="mr-2">ðŸ§ </span> ${t}</h3><p class="text-neutral-300 mb-3 text-sm">${h}</p>${items?`<ul class="space-y-2 text-neutral-300 text-sm">${items.map(i=>`<li class="flex items-start space-x-2"><span class="text-emerald-400 mt-1">â€¢</span><span>${i}</span></li>`).join('')}</ul>`:''}</div>`;
const doDont = (doT, doItems, dontT, dontItems)=>`      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div class="bg-emerald-900/20 rounded-xl border border-emerald-500/30 p-6"><h4 class="font-bold text-emerald-400 mb-4">âœ“ ${doT}</h4><ul class="space-y-3 text-neutral-300 text-sm">${doItems.map(i=>`<li class="flex items-start space-x-2"><span class="text-emerald-400">âœ“</span><span>${i}</span></li>`).join('')}</ul></div>
        <div class="bg-red-900/20 rounded-xl border border-red-500/30 p-6"><h4 class="font-bold text-red-400 mb-4">âœ— ${dontT}</h4><ul class="space-y-3 text-neutral-300 text-sm">${dontItems.map(i=>`<li class="flex items-start space-x-2"><span class="text-red-400">âœ—</span><span>${i}</span></li>`).join('')}</ul></div>
      </div>`;
const keygrid = (items)=>`      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-2">${items.map(i=>`<div class="bg-dark-800 rounded-xl p-4 border border-dark-600 text-center"><div class="text-2xl mb-1">${i.e}</div><div class="text-sm font-semibold text-emerald-400">${i.t}</div><p class="text-xs text-neutral-400 mt-1">${i.d}</p></div>`).join('')}</div>`;
const lede = (mod,n,h)=>`      <p data-ARCKHÉ-block="m${mod}-t${n}-p1" class="text-neutral-300 mb-6 leading-relaxed">${h}</p>`;
const para = (mod,n,p,h)=>`      <p data-ARCKHÉ-block="m${mod}-t${n}-p${p}" class="text-neutral-300 mb-6 leading-relaxed">${h}</p>`;
const svgP = svg => L.svgPanel('emerald', svg);

// ---------- MÃ“DULO 1-1 ----------
function mod11(){
  const mod='1-1';
  const checks=[
    {id:`modulo-${mod}#q1`, pergunta:'VocÃª tem 2 versÃµes da mesma frase de abertura. Qual para mais o dedo?', options:[
      {t:'A) "Hoje vou dar dicas incrÃ­veis de produtividade."', e:'GenÃ©rica e vaga â€” confirma o padrÃ£o do feed, o dedo desliza.'},
      {t:'B) "Recuperei 3 horas por dia cortando uma Ãºnica reuniÃ£o."', correct:true, e:'EspecÃ­fica (3 horas, uma reuniÃ£o) e abre lacuna ("qual reuniÃ£o?"). Ã‰ um pattern interrupt.'},
      {t:'C) "Produtividade Ã© muito importante para todos nÃ³s."', e:'Ã“bvia e sem tensÃ£o â€” nÃ£o hÃ¡ lacuna nem especificidade.'},
    ]},
  ];
  const secs=[
L.section({n:1,mod,acc,title:'O que Ã© um hook (e por que ele decide o vÃ­deo)',inner:
`${lede(mod,1,'Um <strong class="text-emerald-400">hook</strong> Ã© a isca dos primeiros segundos de um vÃ­deo: a primeira frase + a primeira imagem que aparecem antes de qualquer explicaÃ§Ã£o. Ele tem uma Ãºnica missÃ£o â€” fazer a pessoa <strong>nÃ£o deslizar pro prÃ³ximo</strong>.')}
${para(mod,1,2,'Repare que "hook" nÃ£o Ã© "introduÃ§Ã£o". IntroduÃ§Ã£o prepara o assunto; o hook ataca a atenÃ§Ã£o. Num vÃ­deo curto nÃ£o existe tempo pra preparar nada: ou vocÃª fisga em segundos, ou perdeu.')}
${svgP(svgHook3s())}
${novo('O que Ã© "scroll"?','"Scroll" Ã© o ato de deslizar o feed com o dedo (TikTok, Reels, Shorts). "Scroll stop" â€” travar o scroll â€” Ã© o objetivo do hook: a cena que faz o polegar parar no seu vÃ­deo em vez de seguir pro prÃ³ximo.')}
${concept('Por que os 3 primeiros segundos valem mais que o resto','Nas redes de vÃ­deo curto, a pessoa decide em ~1 a 3 segundos se continua. Se o hook falha, ela desliza e o algoritmo entende que seu vÃ­deo "nÃ£o segura" â€” e para de entregar.',['O resto do roteiro sÃ³ Ã© assistido se o hook segurar.','Um vÃ­deo bom com hook fraco morre; um vÃ­deo mÃ©dio com hook forte viraliza.','Por isso criadores profissionais gastam mais tempo no hook do que em todo o resto.'])}
${L.worked('emerald','Um hook desmontado','"A IA substituiu um cargo de US$200 milâ€¦ mas o chocante nÃ£o Ã© isso."','cadeira de escritÃ³rio vazia, tela com aviso "PosiÃ§Ã£o Encerrada"','AI Took the Job','As 3 camadas apontam pra mesma ameaÃ§a nos primeiros frames â€” e a frase ainda abre uma lacuna ("entÃ£o o que choca?").')}
${keygrid([{e:'ðŸŽ£',t:'Hook',d:'a isca dos 3s iniciais'},{e:'ðŸ›‘',t:'Scroll stop',d:'travar o dedo'},{e:'â±ï¸',t:'3 segundos',d:'a janela de decisÃ£o'},{e:'ðŸ“ˆ',t:'Entrega',d:'algoritmo recompensa retenÃ§Ã£o'}])}`}),
L.section({n:2,mod,acc,title:'RetenÃ§Ã£o, watch-time e CTR â€” as mÃ©tricas que o hook move',inner:
`${lede(mod,2,'O hook nÃ£o Ã© estÃ©tica: ele move <strong>nÃºmeros</strong> que o algoritmo usa pra decidir se te entrega pra mais gente. Vale definir cada um, porque o curso inteiro gira em torno deles.')}
${novo('Os 3 termos, em uma frase cada','<strong>RetenÃ§Ã£o</strong> = quantos % do vÃ­deo a pessoa assiste antes de sair. <strong>Watch-time</strong> = o tempo total somado que as pessoas passam assistindo. <strong>CTR</strong> (click/swipe-through rate) = quantos % que viram o vÃ­deo realmente pararam pra assistir em vez de deslizar.')}
${L.compareTable('emerald',['MÃ©trica','O que Ã©','O que o hook faz nela'],[
  ['RetenÃ§Ã£o','% do vÃ­deo assistido','Segura os 3s e mantÃ©m a curva alta'],
  ['Watch-time','tempo total somado','Mais gente Ã— mais segundos = mais combustÃ­vel'],
  ['CTR / scroll-stop','% que parou em vez de deslizar','Visual + contrarian aumentam quem para'],
  ['Re-watch','quem assiste de novo','Hook intrigante puxa o "voltar pro inÃ­cio"'],
])}
${L.details('emerald','Indo mais fundo: a curva de retenÃ§Ã£o', svgRetention() + '<p class="mt-3">Toda plataforma mostra um grÃ¡fico de retenÃ§Ã£o: o eixo horizontal Ã© o tempo do vÃ­deo, o vertical Ã© quantos % ainda estÃ£o assistindo. A queda mais brutal quase sempre acontece nos <strong>3 primeiros segundos</strong> â€” Ã© ali que o hook fraco perde a audiÃªncia. Um hook forte "achata" essa queda inicial e mantÃ©m a curva alta, o sinal nÂº 1 que o algoritmo procura.</p>')}
${tip('A regra do "primeiro frame"','O primeiro frame (a imagem congelada que aparece antes de tocar) jÃ¡ Ã© parte do hook. Se ele for genÃ©rico, a pessoa desliza antes do Ã¡udio comeÃ§ar. Por isso, neste curso, todo hook tem uma camada VISUAL.')}`}),
L.section({n:3,mod,acc,title:'Pattern interrupt: por que o cÃ©rebro para no inesperado',inner:
`${lede(mod,3,'O <strong class="text-emerald-400">pattern interrupt</strong> (quebra de padrÃ£o) Ã© o mecanismo psicolÃ³gico por trÃ¡s de todo hook que funciona: o cÃ©rebro ignora o esperado e acorda diante do inesperado.')}
${novo('O que Ã© "pattern interrupt"','Ã‰ qualquer coisa que rompe o esperado: uma afirmaÃ§Ã£o absurda, uma imagem estranha, um nÃºmero especÃ­fico demais. O feed Ã© uma sequÃªncia previsÃ­vel; o que quebra a previsÃ£o recebe atenÃ§Ã£o automÃ¡tica â€” antes mesmo da pessoa decidir prestar atenÃ§Ã£o.')}
${doDont('Quebra o padrÃ£o (para o dedo)',['AfirmaÃ§Ã£o que contraria o senso comum ("nÃ£o Ã© sobre velocidade")','Imagem inesperada (cadeira de escritÃ³rio vazia + "PosiÃ§Ã£o Encerrada")','NÃºmero especÃ­fico demais ("fez em 4 segundos")'],'Confirma o padrÃ£o (o dedo desliza)',['Abertura genÃ©rica ("Oi pessoal, hoje vou falar sobreâ€¦")','Imagem clichÃª sem tensÃ£o','Promessa vaga ("dicas incrÃ­veis de IA")'])}
${concept('3 alavancas de quebra de padrÃ£o',null,['<strong>Absurdo plausÃ­vel:</strong> algo que parece impossÃ­vel mas pode ser real ("esse robÃ´ aprendeu a mentir").','<strong>EspecÃ­fico demais:</strong> nÃºmero que ninguÃ©m inventaria ("US$500 em US$15.000").','<strong>Tabu / proibido:</strong> "convenceu um humano a infringir a lei", "o que ninguÃ©m percebeu".'])}
${tip('EspecÃ­fico vence genÃ©rico','"Ganhei dinheiro" nÃ£o para ninguÃ©m. "Transformei US$500 em US$15.000 sem tocar na bolsa" para â€” porque o especÃ­fico cria uma imagem concreta e uma pergunta ("como?").')}
${L.quiz(checks[0])}`}),
L.section({n:4,mod,acc,title:'A anatomia: gancho + tensÃ£o + promessa',inner:
`${lede(mod,4,'Todo hook forte tem trÃªs engrenagens internas. ReconhecÃª-las te deixa <strong>desmontar e remontar</strong> qualquer hook viral.')}
${concept('As 3 engrenagens',null,['<strong>Gancho (atenÃ§Ã£o):</strong> a quebra de padrÃ£o que para o dedo â€” a parte chocante ou estranha.','<strong>TensÃ£o (lacuna):</strong> a pergunta que fica no ar e exige resposta ("mas nÃ£o Ã© isso que chocaâ€¦").','<strong>Promessa (recompensa):</strong> a entrega implÃ­cita de que vale a pena ficar â€” vocÃª vai descobrir algo Ãºtil ou surpreendente.'])}
${L.compareTable('emerald',['Hook','Gancho','TensÃ£o','Promessa'],[
  ['"Perdi US$50 mil numa semanaâ€¦ e faria de novo."','perda enorme','por que faria de novo?','hÃ¡ uma liÃ§Ã£o contraintuitiva'],
  ['"Esse app lÃª sua mente â€” literalmente."','afirmaÃ§Ã£o absurda','Ã© metÃ¡fora ou real?','demonstraÃ§Ã£o impressionante'],
  ['"Pare de poupar pra aposentadoria â€” faÃ§a isto."','contraria o Ã³bvio','fazer o quÃª, entÃ£o?','estratÃ©gia melhor revelada'],
])}
${L.worked('emerald','Desmontando "Most people fear AIâ€¦ I fear the people controlling it."','"A maioria teme a IAâ€¦ eu temo quem a controla."','silhueta controlando uma rede de robÃ´s','Who Controls AI','Gancho: medo reconhecÃ­vel. TensÃ£o: a virada ("eu temo OUTRA coisa"). Promessa: uma visÃ£o mais sofisticada do tema.')}
${alert('Faltou uma engrenagem? O hook capenga','SÃ³ gancho = choca e esvazia. SÃ³ promessa = soa vago. A tensÃ£o Ã© a cola que segura entre o choque e a entrega.')}`}),
L.section({n:5,mod,acc,title:'Por que o algoritmo recompensa hooks',inner:
`${lede(mod,5,'O algoritmo nÃ£o "gosta" do seu vÃ­deo â€” ele <strong>mede reaÃ§Ãµes</strong> e entrega o que prende atenÃ§Ã£o. O hook Ã© o que dispara as reaÃ§Ãµes certas no inÃ­cio.')}
${concept('O ciclo de entrega',null,['VocÃª publica â†’ a plataforma mostra pra um lote pequeno de pessoas.','Se o hook segura (alta retenÃ§Ã£o nos 3s, poucos "skips"), ela entende "isto prende" e amplia o lote.','Mais alcance â†’ mais sinais â†’ mais entrega. O hook Ã© o gatilho da primeira bola de neve.'])}
${data('O que a plataforma observa nos primeiros segundos',['Quantos deslizaram antes de 3s (quanto menos, melhor).','A inclinaÃ§Ã£o da curva de retenÃ§Ã£o logo no comeÃ§o.','Re-watches e idas pro perfil â€” sinais de que o inÃ­cio valeu.','ComentÃ¡rios/compartilhamentos que o hook provocou.'])}
${L.details('emerald','Indo mais fundo: o "teste de lote"','<p>Pense que cada vÃ­deo passa por uma sÃ©rie de "testes de lote". O lote 1 sÃ£o ~200-500 pessoas. Se a retenÃ§Ã£o e o engajamento batem certo limiar, vem o lote 2 (alguns milhares), depois o lote 3, e assim por diante. O hook Ã© o que decide se vocÃª passa do lote 1 â€” por isso dois vÃ­deos com o mesmo conteÃºdo e hooks diferentes tÃªm destinos completamente opostos.</p>')}
${tip('Hook bom nÃ£o salva conteÃºdo ruim â€” mas conteÃºdo bom morre com hook ruim','Pense no hook como o porteiro: ele decide quem entra. Sem ele, ninguÃ©m chega ao seu melhor conteÃºdo.')}`}),
L.section({n:6,mod,acc,title:'Mitos que travam criadores iniciantes',inner:
`${lede(mod,6,'Antes de partir pra prÃ¡tica, vale derrubar as crenÃ§as que fazem o iniciante desperdiÃ§ar bons vÃ­deos com hooks fracos.')}
${doDont('Verdade',['O hook Ã© a parte mais importante â€” merece mais tempo.','Pode (e deve) reusar fÃ³rmulas de hook que jÃ¡ provaram funcionar.','O visual e o texto na tela fazem parte do hook, nÃ£o sÃ³ a fala.'],'Mito',['"Se o conteÃºdo Ã© bom, ele acha o pÃºblico sozinho."','"Usar fÃ³rmula Ã© trapaÃ§a / nÃ£o Ã© autÃªntico."','"Hook Ã© sÃ³ a primeira frase falada."'])}
${L.compareTable('emerald',['CrenÃ§a comum','Realidade'],[
  ['"Preciso de equipamento caro"','Um hook forte vale mais que uma cÃ¢mera 4K'],
  ['"Tenho que aparecer / falar bem"','Visual + texto seguram mesmo sem vocÃª na tela'],
  ['"Ã‰ sorte / viralizou do nada"','PadrÃ£o repetÃ­vel: hook â†’ retenÃ§Ã£o â†’ entrega'],
])}
${tip('PrÃ³ximo passo','No MÃ³dulo 1.2 vocÃª vai destrinchar as <strong>3 camadas</strong> de todo hook deste curso â€” a frase falada, o Visual Hook e o Text Hook â€” e ver como elas se reforÃ§am.')}`}),
  ].join('\n');
  const body=`${L.breadcrumb({acc,trilhaLabel:'Trilha 1',mod})}
${L.moduleHeader({acc,mod,emoji:'ðŸŽ£',title:'Anatomia de um hook',desc:'O que Ã© um hook, por que ele decide se o vÃ­deo vive ou morre, e as engrenagens internas que fazem o dedo parar.',stats:[{v:'6',k:'TÃ³picos'},{v:'~30',k:'Minutos'},{v:'Base',k:'NÃ­vel'},{v:'Teoria',k:'Tipo'}]})}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHÉ-module="${mod}" data-ARCKHÉ-track="1">
${secs}
${L.moduleSummary({acc,points:[
  '<strong class="text-white">Hook = isca dos 3s</strong><span class="text-neutral-400"> â€” a primeira frase + primeira imagem que evitam o scroll.</span>',
  '<strong class="text-white">Move mÃ©tricas reais</strong><span class="text-neutral-400"> â€” retenÃ§Ã£o, watch-time e CTR, que guiam o algoritmo.</span>',
  '<strong class="text-white">Pattern interrupt</strong><span class="text-neutral-400"> â€” o cÃ©rebro para no inesperado; especÃ­fico vence genÃ©rico.</span>',
  '<strong class="text-white">Gancho + tensÃ£o + promessa</strong><span class="text-neutral-400"> â€” as 3 engrenagens de todo hook forte.</span>',
],nextLabel:'MÃ³dulo 1.2',nextHref:'modulo-1-2.html'})}
  </main>`;
  return {file:`curso/trilha1/modulo-${mod}.html`,html:L.shell({title:'Anatomia de um hook',depth:2,activeTrack:1,accents:['emerald'],body,extraScript:L.checkScript(checks)})};
}

// ---------- MÃ“DULO 1-2 ----------
function mod12(){
  const mod='1-2';
  const checks=[
    {id:`modulo-${mod}#q1`, pergunta:'85% das pessoas comeÃ§am vÃ­deos no mudo. Qual camada NÃƒO chega nelas?', options:[
      {t:'A) O Visual Hook', e:'O visual Ã© exatamente o que funciona no mudo â€” chega sim.'},
      {t:'B) A frase falada', correct:true, e:'Isso. Sem som, a frase falada nÃ£o Ã© ouvida â€” por isso visual + texto sÃ£o obrigatÃ³rios.'},
      {t:'C) O Text Hook', e:'O texto na tela Ã© lido mesmo sem som â€” chega.'},
    ]},
  ];
  const secs=[
L.section({n:1,mod,acc,title:'As 3 camadas de todo hook deste curso',inner:
`${lede(mod,1,'Cada um dos 165 hooks deste curso Ã© montado em <strong>3 camadas</strong> que tocam ao mesmo tempo nos primeiros segundos. Entender as camadas Ã© o que te deixa montar hooks novos do zero.')}
${svgP(svg3layers())}
${concept('As 3 camadas','Elas atuam em canais sensoriais diferentes â€” ouvido, olho e leitura â€” e por isso se reforÃ§am.',['<strong>ðŸ’¬ Frase falada</strong> (spoken line): o que vocÃª narra ou diz no inÃ­cio. Ã‰ a tensÃ£o verbal.','<strong>ðŸŽ¬ Visual Hook:</strong> a cena/imagem que aparece â€” o que trava o dedo antes do Ã¡udio.','<strong>ðŸ”¤ Text Hook:</strong> o texto curto (2-3 palavras) sobreposto na tela, pra quem assiste sem som.'])}
${L.compareTable('emerald',['Camada','Canal','FunÃ§Ã£o','Exemplo'],[
  ['Frase falada','ouvido','tensÃ£o verbal, lacuna','"â€¦mas nÃ£o Ã© isso que choca"'],
  ['Visual Hook','olho','para o dedo no frame 0','cadeira vazia + "PosiÃ§Ã£o Encerrada"'],
  ['Text Hook','leitura','hook no mudo','AI Took the Job'],
])}
${tip('Por que 3 e nÃ£o 1','85% das pessoas comeÃ§am vÃ­deos no mudo. Sem Text Hook e Visual, elas nunca ouvem sua melhor frase. As 3 camadas garantem que o hook funcione com ou sem som.')}`}),
L.section({n:2,mod,acc,title:'Camada 1 â€” a frase falada (spoken line)',inner:
`${lede(mod,2,'A <strong class="text-emerald-400">frase falada</strong> Ã© a linha que vocÃª narra nos primeiros segundos. Ã‰ onde mora a tensÃ£o verbal â€” a lacuna que exige resposta.')}
${novo('Spoken line â‰  legenda','A frase falada Ã© o roteiro do que vocÃª DIZ. A legenda automÃ¡tica transcreve isso, mas o Text Hook (camada 3) Ã© diferente: Ã© um resumo curtÃ­ssimo, escolhido a dedo, em destaque.')}
${data('O que faz uma boa frase falada',['Cabe em ~2 segundos de fala (curta).','Abre uma lacuna ("â€¦mas nÃ£o Ã© isso que choca").','Usa especÃ­fico (nÃºmero, nome, valor) em vez de adjetivo vago.','Termina deixando a pergunta no ar, nÃ£o a resposta.'])}
${doDont('Frase falada forte',['"Pedi o impossÃ­vel pra IAâ€¦ ela fez em 4 segundos."','"Perdi US$50 mil numa semanaâ€¦ e faria de novo."'],'Frase falada fraca',['"Hoje vou mostrar umas coisas legais de IA."','"Investir Ã© importante, hoje vamos falar sobre dinheiro."'])}
${L.details('emerald','Indo mais fundo: 4 aberturas que sempre abrem lacuna','<ul class="space-y-2"><li>â€¢ <strong>"Most people think Xâ€¦"</strong> â†’ contraria uma crenÃ§a.</li><li>â€¢ <strong>"I [resultado absurdo]â€¦"</strong> â†’ prova pessoal + curiosidade.</li><li>â€¢ <strong>"This [coisa] can [feito impossÃ­vel]â€¦"</strong> â†’ demonstraÃ§Ã£o.</li><li>â€¢ <strong>"The [superlativo] â€¦ nÃ£o Ã© onde se espera."</strong> â†’ quebra de expectativa.</li></ul>')}`}),
L.section({n:3,mod,acc,title:'Camada 2 â€” o Visual Hook',inner:
`${lede(mod,3,'O <strong class="text-emerald-400">Visual Hook</strong> Ã© a cena que aparece na tela no segundo zero. Muitas vezes Ã© o que REALMENTE para o dedo â€” antes do cÃ©rebro processar qualquer palavra.')}
${novo('Visual Hook em uma frase','Ã‰ a imagem ou micro-cena que ilustra (ou contrasta com) a frase falada: uma cadeira de escritÃ³rio vazia, um grÃ¡fico despencando em vermelho, um cofrinho quebrando. Concreto, com tensÃ£o, e legÃ­vel em telinha de celular.')}
${concept('3 tipos de Visual Hook que funcionam',null,['<strong>Mostra a consequÃªncia:</strong> "PosiÃ§Ã£o Encerrada" na tela, conta bancÃ¡ria despencando.','<strong>Cria contraste:</strong> ChatGPT Ã— UI ultra-futurista lado a lado.','<strong>TransformaÃ§Ã£o rÃ¡pida:</strong> US$100 virando barras de ouro, halter virando frigideira.'])}
${L.worked('emerald','Visual carregando o hook sozinho','"Esse truque clona sua voz em 3 segundos."','onda de Ã¡udio transformando de uma voz em outra','Voice Cloning','Mesmo sem som, a onda mudando "conta" a histÃ³ria â€” o visual jÃ¡ Ã© o hook.')}
${tip('No curso, cada hook tem uma imagem de referÃªncia','Na Trilha 2, vocÃª vÃª uma imagem gerada por IA pra cada um dos 165 Visual Hooks â€” exatamente pra vocÃª visualizar a cena antes de gravar.')}`}),
L.section({n:4,mod,acc,title:'Camada 3 â€” o Text Hook (overlay)',inner:
`${lede(mod,4,'O <strong class="text-emerald-400">Text Hook</strong> Ã© o texto curto que fica sobreposto na tela â€” geralmente 2 a 3 palavras grandes. Ã‰ o hook pra quem assiste no mudo.')}
${svgP(svgSoundOff())}
${novo('Text Hook em uma frase','Ã‰ o resumo brutalmente curto da promessa, em destaque visual: "AI Took the Job", "Lost 50K", "Passive Income Trap". NÃ£o Ã© a legenda inteira â€” Ã© a manchete.')}
${data('Regras do Text Hook',['Curto: 2-3 palavras. Se nÃ£o cabe num olhar, Ã© longo demais.','Alto contraste, fonte grande, no terÃ§o superior ou central.','ReforÃ§a a tensÃ£o da frase falada, nÃ£o repete ela inteira.','Aparece jÃ¡ no frame 0, junto com o visual.'])}
${tip('English vs PortuguÃªs','Os Text Hooks do material vÃªm em inglÃªs (mercado global). VocÃª pode usÃ¡-los assim ou adaptar: "Lost 50K" â†’ "Perdi 50 mil". Na Trilha 2 cada card mostra o original + a versÃ£o PT-BR.')}
${L.quiz(checks[0])}`}),
L.section({n:5,mod,acc,title:'Como as 3 camadas se reforÃ§am (e os erros comuns)',inner:
`${lede(mod,5,'A mÃ¡gica nÃ£o estÃ¡ em cada camada isolada, e sim na <strong>sobreposiÃ§Ã£o</strong>. Quando as trÃªs apontam pra mesma tensÃ£o, o hook fica difÃ­cil de ignorar.')}
${concept('Empilhamento certo â€” exemplo','Hook "AI Took the Job":',['ðŸ’¬ Falada: "A IA substituiu um cargo de US$200 milâ€¦ mas o chocante nÃ£o Ã© isso."','ðŸŽ¬ Visual: cadeira de escritÃ³rio vazia, tela com aviso "PosiÃ§Ã£o Encerrada".','ðŸ”¤ Texto: AI Took the Job.'])}
${doDont('Camadas alinhadas',['As 3 apontam pra mesma ideia (ameaÃ§a do emprego).','Visual concreto que dÃ¡ pra "ler" em 1 segundo.','Texto curto que reforÃ§a sem repetir a fala.'],'Camadas brigando',['Fala fala de IA, visual mostra paisagem genÃ©rica.','Texto longo demais (uma frase inteira na tela).','Visual bonito mas sem tensÃ£o nenhuma.'])}
${L.details('emerald','Indo mais fundo: o teste dos 3 cortes','<p>Pegue seu hook pronto e faÃ§a 3 testes isolados: <strong>(1)</strong> leia sÃ³ o Text Hook â€” desperta curiosidade sozinho? <strong>(2)</strong> veja sÃ³ o Visual no mudo â€” dÃ¡ pra entender a tensÃ£o? <strong>(3)</strong> ouÃ§a sÃ³ a fala de olhos fechados â€” abre uma lacuna? Se passar nos trÃªs, suas camadas estÃ£o alinhadas e o hook funciona em qualquer condiÃ§Ã£o de consumo.</p>')}`}),
L.section({n:6,mod,acc,title:'ExercÃ­cio: monte suas 3 camadas',inner:
`${lede(mod,6,'Hora de praticar. Pegue uma ideia sua e preencha as 3 camadas â€” esse Ã© exatamente o formato que vocÃª vai reusar pro resto da vida.')}
${concept('Template das 3 camadas',null,['<strong>ðŸ’¬ Frase falada:</strong> _________ (curta, com lacuna + especÃ­fico)','<strong>ðŸŽ¬ Visual Hook:</strong> _________ (cena concreta com tensÃ£o)','<strong>ðŸ”¤ Text Hook:</strong> _________ (2-3 palavras)'])}
      <div class="bg-dark-800 rounded-xl border border-dark-600 p-6 mb-6">
        <h4 class="font-semibold text-white mb-3">Exemplo preenchido (nicho fitness)</h4>
        <div class="bg-dark-700 rounded-lg p-4 font-mono text-sm space-y-1">
          <p class="text-emerald-400">ðŸ’¬ "O melhor treino nÃ£o Ã© na academiaâ€¦ Ã© na sua cozinha."</p>
          <p class="text-sky-400">ðŸŽ¬ halter se transformando numa frigideira</p>
          <p class="text-primary">ðŸ”¤ Kitchen Gains</p>
        </div>
      </div>
${L.worked('emerald','Mesmo exercÃ­cio, nicho finanÃ§as','"Sua conta poupanÃ§a estÃ¡ te custando dinheiro."','cofre de banco vazando notas pelo chÃ£o','Losing Money','Falada com paradoxo (poupanÃ§a que custa), visual de perda concreta, texto-manchete de 2 palavras.')}
${tip('Checagem rÃ¡pida','Leia sÃ³ o Text Hook: ele sozinho desperta curiosidade? Olhe sÃ³ o Visual: dÃ¡ pra entender a tensÃ£o sem som? Se sim nos dois, suas camadas estÃ£o fortes.')}`}),
  ].join('\n');
  const body=`${L.breadcrumb({acc,trilhaLabel:'Trilha 1',mod})}
${L.moduleHeader({acc,mod,emoji:'ðŸ§±',title:'As 3 camadas do hook',desc:'Frase falada, Visual Hook e Text Hook: o que cada camada faz, como se reforÃ§am e como montar as suas.',stats:[{v:'6',k:'TÃ³picos'},{v:'~30',k:'Minutos'},{v:'Base',k:'NÃ­vel'},{v:'PrÃ¡tico',k:'Tipo'}]})}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHÉ-module="${mod}" data-ARCKHÉ-track="1">
${secs}
${L.moduleSummary({acc,points:[
  '<strong class="text-white">3 camadas</strong><span class="text-neutral-400"> â€” frase falada, Visual Hook e Text Hook, atuando juntas.</span>',
  '<strong class="text-white">Som opcional</strong><span class="text-neutral-400"> â€” o hook precisa funcionar no mudo (visual + texto).</span>',
  '<strong class="text-white">Alinhamento</strong><span class="text-neutral-400"> â€” as 3 camadas apontam pra mesma tensÃ£o.</span>',
  '<strong class="text-white">Template reutilizÃ¡vel</strong><span class="text-neutral-400"> â€” vocÃª jÃ¡ sabe montar suas prÃ³prias 3 camadas.</span>',
],nextLabel:'MÃ³dulo 1.3',nextHref:'modulo-1-3.html'})}
  </main>`;
  return {file:`curso/trilha1/modulo-${mod}.html`,html:L.shell({title:'As 3 camadas do hook',depth:2,activeTrack:1,accents:['emerald'],body,extraScript:L.checkScript(checks)})};
}

// ---------- MÃ“DULO 1-3 ----------
function mod13(){
  const mod='1-3';
  const checks=[
    {id:`modulo-${mod}#q1`, pergunta:'O que caracteriza o "Contrarian Snapback"?', options:[
      {t:'A) ComeÃ§ar com uma longa introduÃ§Ã£o do tema', e:'Isso Ã© o oposto â€” Context Lean manda cortar a introduÃ§Ã£o.'},
      {t:'B) Tocar numa crenÃ§a comum e contrariÃ¡-la', correct:true, e:'Exato. O snapback vira a expectativa ("â€¦nÃ£o Ã©", "pare deâ€¦") e cria a lacuna que segura.'},
      {t:'C) Mostrar a imagem mais bonita possÃ­vel', e:'Beleza sem tensÃ£o nÃ£o vira o snapback â€” Ã© preciso contrariar uma crenÃ§a.'},
    ]},
  ];
  const secs=[
L.section({n:1,mod,acc,title:'A fÃ³rmula: Context Lean â†’ Scroll Stop â†’ Contrarian Snapback',inner:
`${lede(mod,1,'O PDF organiza todos os 165 hooks numa fÃ³rmula de 3 passos. Ela Ã© o esqueleto que vocÃª aplica pra criar hooks novos em qualquer nicho.')}
${svgP(svgFormula())}
${concept('Os 3 passos','Cada passo corresponde a uma decisÃ£o do espectador.',['<strong>Context Lean:</strong> entre direto, com o mÃ­nimo de contexto. Zero "oi pessoal".','<strong>Scroll Stop:</strong> entregue a cena/afirmaÃ§Ã£o que trava o dedo nos primeiros frames.','<strong>Contrarian Snapback:</strong> vire a expectativa â€” contrarie o que a pessoa acredita.'])}
${L.compareTable('emerald',['Passo','Pergunta do espectador','O que vocÃª entrega'],[
  ['Context Lean','"isso Ã© pra mim?"','o pico, sem rodeio'],
  ['Scroll Stop','"uÃ©, o que Ã© isso?"','a cena/afirmaÃ§Ã£o que trava'],
  ['Contrarian Snapback','"peraÃ­, nÃ£o era assim?"','a virada que segura atÃ© o fim'],
])}`}),
L.section({n:2,mod,acc,title:'Passo 1 â€” Context Lean (corta o contexto)',inner:
`${lede(mod,2,'<strong class="text-emerald-400">Context Lean</strong> = "magro de contexto". A maioria dos vÃ­deos morre porque gasta os 3 segundos de ouro se apresentando. A fÃ³rmula manda comeÃ§ar jÃ¡ no pico.')}
${novo('"Lean" aqui significa enxuto','Nada de aquecimento. A primeira palavra jÃ¡ Ã© parte do hook. Pense em comeÃ§ar o vÃ­deo no meio da frase mais interessante, nÃ£o no "antes dela".')}
${doDont('Context Lean (entra no pico)',['"A IA substituiu um cargo de US$200 milâ€¦"','"Perdi US$50 mil numa semanaâ€¦"'],'Contexto gordo (perde os 3s)',['"Oi gente, tudo bem? EntÃ£o, hoje eu queria falar sobreâ€¦"','"Antes de comeÃ§ar, se inscreve no canalâ€¦"'])}
${L.details('emerald','Indo mais fundo: o teste do "corte na frase 1"','<p>Grave seu vÃ­deo e tente <strong>deletar a primeira frase inteira</strong>. Na maioria das vezes o vÃ­deo melhora â€” aquela frase era sÃ³ aquecimento. Repita atÃ© a primeira frase que sobrar jÃ¡ ser interessante por si sÃ³. Esse Ã© o Context Lean na prÃ¡tica.</p>')}`}),
L.section({n:3,mod,acc,title:'Passo 2 â€” Scroll Stop (trava o dedo)',inner:
`${lede(mod,3,'<strong class="text-emerald-400">Scroll Stop</strong> Ã© o momento em que a cena ou a afirmaÃ§Ã£o para o dedo. Ã‰ onde o Visual Hook brilha â€” a imagem inesperada que interrompe o feed.')}
${data('O que gera scroll stop',['Imagem com tensÃ£o (algo prestes a dar errado, um contraste forte).','AfirmaÃ§Ã£o que parece impossÃ­vel ou perigosa.','NÃºmero especÃ­fico demais pra ser inventado.','Movimento ou transformaÃ§Ã£o logo no primeiro frame.'])}
${L.worked('emerald','Scroll stop pelo visual','"Esse hÃ¡bito queima mais gordura que uma hora de cardio."','relÃ³gio correndo enquanto o % de gordura corporal cai','Faster Than Cardio','O nÃºmero descendo Ã© o scroll stop â€” o olho trava na transformaÃ§Ã£o antes da fala terminar.')}
${tip('O scroll stop acontece ANTES da palavra','Muitas vezes a pessoa para pelo VISUAL e sÃ³ depois ouve a frase. Por isso a fÃ³rmula trata o visual como protagonista, nÃ£o enfeite.')}`}),
L.section({n:4,mod,acc,title:'Passo 3 â€” Contrarian Snapback (vira a expectativa)',inner:
`${lede(mod,4,'<strong class="text-emerald-400">Contrarian Snapback</strong> Ã© a virada: vocÃª toca numa crenÃ§a comum e a contraria â€” "â€¦nÃ£o Ã©", "â€¦estÃ¡ errado", "pare de fazer isso". Ã‰ o que transforma atenÃ§Ã£o em curiosidade.')}
${novo('"Snapback" = o estalo da virada','Ã‰ aquele momento "uÃ©?". A pessoa acreditava em X, vocÃª diz "nÃ£o Ã© X" â€” e agora ela precisa ficar pra entender por quÃª. A lacuna criada Ã© o que segura atÃ© o fim.')}
${concept('PadrÃµes de Contrarian Snapback',null,['"Todo mundo faz Xâ€¦ aqui estÃ¡ por que Ã© uma armadilha."','"VocÃª acha que precisa de X â€” mas precisa de Y."','"Pare de X â€” faÃ§a Y."','"Disseram que Xâ€¦ nÃ£o Ã©."'])}
${alert('Sem a virada, vira clickbait vazio','O snapback precisa entregar a virada no conteÃºdo. Prometer "nÃ£o Ã© isso que choca" e nÃ£o ter revelaÃ§Ã£o real queima sua reputaÃ§Ã£o e a retenÃ§Ã£o cai nas prÃ³ximas vezes.')}
${L.quiz(checks[0])}`}),
L.section({n:5,mod,acc,title:'Os 5 nichos e seus objetivos',inner:
`${lede(mod,5,'O material cobre os <strong>5 nichos mais populares</strong>. Cada um vende um desejo diferente â€” e o hook precisa falar com esse desejo. Esta Ã© a ponte pra Trilha 2.')}
      <div class="space-y-4 mb-6">
        ${[['ðŸ¤–','AI & Technology','Futuro e medo de ficar pra trÃ¡s','ameaÃ§a, espanto, bastidor proibido'],['ðŸ’°','FinanÃ§as & NegÃ³cios','Atalho e status financeiro','nÃºmero especÃ­fico, confissÃ£o, regra contraintuitiva'],['ðŸ’ª','SaÃºde & Fitness','Resultado com menos sacrifÃ­cio','o erro que te trava, o atalho, o mito da indÃºstria'],['ðŸš€','Autodesenvolvimento','Controle e clareza','reposicionar o problema, prometer sistema simples'],['âœˆï¸','Viagem & Aventura','Desejo e descoberta','lugar secreto, extremo, choque de preÃ§o']].map(([e,n,o,c])=>`<div class="flex items-start space-x-4"><div class="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-2xl">${e}</div><div class="flex-1 bg-dark-800 rounded-xl p-5 border border-dark-600"><h4 class="font-semibold text-white mb-1">${n}</h4><p class="text-sm text-neutral-400"><strong class="text-emerald-400">Vende:</strong> ${o}. <strong class="text-emerald-400">Hooks tÃ­picos:</strong> ${c}.</p></div></div>`).join('\n        ')}
      </div>
${tip('Mesma fÃ³rmula, desejo diferente','A fÃ³rmula Ã© igual nos 5 nichos. O que muda Ã© o DESEJO que vocÃª aperta. Acertar o desejo do nicho Ã© metade do hook.')}`}),
L.section({n:6,mod,acc,title:'Escolhendo seu nicho e adaptando os hooks',inner:
`${lede(mod,6,'VocÃª nÃ£o precisa inventar do zero: pega um hook que jÃ¡ funciona e adapta pro seu nicho/idioma. Esse Ã© o atalho que a Trilha 3 automatiza com IA.')}
${svgP(svgAdapt())}
${concept('Como adaptar um hook em 3 passos',null,['<strong>1. Escolha o padrÃ£o:</strong> medo, contrarian, nÃºmero, prova ou curiosidade.','<strong>2. Troque o contexto:</strong> mantenha a estrutura, mude o assunto pro seu nicho.','<strong>3. Reescreva as 3 camadas:</strong> frase falada + visual + texto na tela.'])}
      <div class="bg-dark-800 rounded-xl border border-dark-600 p-6 mb-6">
        <h4 class="font-semibold text-white mb-3">Exemplo de adaptaÃ§Ã£o (mesmo esqueleto, 3 nichos)</h4>
        <div class="bg-dark-700 rounded-lg p-4 font-mono text-sm space-y-2">
          <p class="text-neutral-400"># Esqueleto: "Most people think Xâ€¦ it's not."</p>
          <p class="text-emerald-400">IA: "A maioria acha que IA Ã© sobre velocidadeâ€¦ nÃ£o Ã©."</p>
          <p class="text-emerald-400">FinanÃ§as: "A maioria acha que riqueza vem de trabalhar mais. NÃ£o vem."</p>
          <p class="text-emerald-400">Fitness: "Todo mundo persegue o tanquinhoâ€¦ veja o que buscar."</p>
        </div>
      </div>
${tip('Pronto pra Trilha 2','Agora vocÃª tem a base: hook, 3 camadas e a fÃ³rmula. Na Trilha 2 vocÃª vÃª os 165 hooks reais, com imagem, agrupados pelos padrÃµes â€” e na Trilha 3 aprende a gerar os seus com IA.')}`}),
  ].join('\n');
  const body=`${L.breadcrumb({acc,trilhaLabel:'Trilha 1',mod})}
${L.moduleHeader({acc,mod,emoji:'ðŸ§ª',title:'A fÃ³rmula e os 5 nichos',desc:'Context Lean â†’ Scroll Stop â†’ Contrarian Snapback, e o desejo que cada um dos 5 nichos vende.',stats:[{v:'6',k:'TÃ³picos'},{v:'~30',k:'Minutos'},{v:'Base',k:'NÃ­vel'},{v:'Teoria',k:'Tipo'}]})}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHÉ-module="${mod}" data-ARCKHÉ-track="1">
${secs}
${L.moduleSummary({acc,points:[
  '<strong class="text-white">A fÃ³rmula</strong><span class="text-neutral-400"> â€” Context Lean â†’ Scroll Stop â†’ Contrarian Snapback.</span>',
  '<strong class="text-white">Entre no pico</strong><span class="text-neutral-400"> â€” corte o contexto, trave o dedo, vire a expectativa.</span>',
  '<strong class="text-white">5 nichos, 5 desejos</strong><span class="text-neutral-400"> â€” mesma fÃ³rmula, gatilho diferente por nicho.</span>',
  '<strong class="text-white">Adaptar > inventar</strong><span class="text-neutral-400"> â€” pegue um esqueleto que funciona e troque o contexto.</span>',
],nextLabel:'Ir para a Trilha 2',nextHref:'../trilha2/index.html'})}
  </main>`;
  return {file:`curso/trilha1/modulo-${mod}.html`,html:L.shell({title:'A fÃ³rmula e os 5 nichos',depth:2,activeTrack:1,accents:['emerald'],body,extraScript:L.checkScript(checks)})};
}

// ---------- INDEX T1 ----------
function t1Index(){
  const heroSvg = L.svgPanel('emerald', `        <svg viewBox="0 0 800 220" class="w-full h-auto" role="img" aria-label="Fundamentos em 3 mÃ³dulos: anatomia do hook, as 3 camadas e a fÃ³rmula com os 5 nichos">
          <defs>
            <linearGradient id="t1hero-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <filter id="t1hero-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t1hero-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
            <marker id="t1hero-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#38bdf8"/></marker>
          </defs>
          <rect x="0" y="0" width="800" height="220" fill="url(#t1hero-grid)"/>
          <g fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.6"><path class="wf-a" d="M250,110 L290,110" marker-end="url(#t1hero-ah)"/><path class="wf-a" d="M510,110 L550,110" marker-end="url(#t1hero-ah)"/></g>
          <rect x="40" y="70" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1hero-grad)" stroke-width="2"/>
          <text x="145" y="105" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">ðŸŽ£ Anatomia</text>
          <text x="145" y="125" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">o que Ã© um hook</text>
          <g filter="url(#t1hero-glow)"><rect x="295" y="70" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1hero-grad)" stroke-width="2.4"/></g>
          <text x="400" y="105" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">ðŸ§± 3 camadas</text>
          <text x="400" y="125" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">falada Â· visual Â· texto</text>
          <rect x="550" y="70" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1hero-grad)" stroke-width="2"/>
          <text x="655" y="105" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">ðŸ§ª FÃ³rmula</text>
          <text x="655" y="125" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">+ os 5 nichos</text>
        </svg>`);

  const modulesMeta = [
    {mod:'1-1',emoji:'ðŸŽ£',title:'Anatomia de um hook',sub:'Por que os 3s decidem tudo',dur:'~30 min',
      topics:[['ðŸ’¬','O que Ã© um hook','isca + scroll stop'],['ðŸ“Š','RetenÃ§Ã£o, watch-time, CTR','as mÃ©tricas do hook'],['ðŸ§ ','Pattern interrupt','o cÃ©rebro para no inesperado'],['ðŸ”§','Gancho + tensÃ£o + promessa','as 3 engrenagens'],['ðŸ“ˆ','Por que o algoritmo recompensa','o ciclo de entrega'],['ðŸš«','Mitos de iniciante','o que trava criadores']]},
    {mod:'1-2',emoji:'ðŸ§±',title:'As 3 camadas do hook',sub:'Falada Â· visual Â· texto na tela',dur:'~30 min',
      topics:[['ðŸ§±','As 3 camadas','visÃ£o geral'],['ðŸ’¬','Frase falada','a tensÃ£o verbal'],['ðŸŽ¬','Visual Hook','o que trava o dedo'],['ðŸ”¤','Text Hook','o overlay no mudo'],['ðŸ”—','Como se reforÃ§am','alinhamento das camadas'],['ðŸŽ¯','ExercÃ­cio','monte suas 3 camadas']]},
    {mod:'1-3',emoji:'ðŸ§ª',title:'A fÃ³rmula e os 5 nichos',sub:'Context Lean â†’ Scroll Stop â†’ Snapback',dur:'~30 min',
      topics:[['ðŸ§ª','A fÃ³rmula','os 3 passos'],['âœ‚ï¸','Context Lean','corta o contexto'],['ðŸ›‘','Scroll Stop','trava o dedo'],['ðŸ”„','Contrarian Snapback','vira a expectativa'],['ðŸ—‚ï¸','Os 5 nichos','desejo de cada um'],['ðŸŽ›ï¸','Escolher e adaptar','do esqueleto ao seu hook']]},
  ];

  const mapaCards = modulesMeta.map(m=>`        <a href="#modulo-${m.mod}" class="group bg-dark-800 rounded-xl border border-dark-600 hover:border-emerald-500/30 p-5 transition-all">
          <div class="flex items-center justify-between mb-2"><span class="text-emerald-400 font-bold text-sm">${m.mod.replace('-','.')}</span><span class="text-xs text-neutral-500">${m.dur}</span></div>
          <h3 class="font-semibold mb-1 group-hover:text-emerald-400 transition-colors">${m.emoji} ${m.title}</h3>
          <p class="text-xs text-neutral-400">${m.sub}</p>
        </a>`).join('\n');

  const moduleCards = modulesMeta.map(m=>{
    const topics = m.topics.map((t,i)=>L.accordion({acc:'emerald',n:i+1,emoji:t[0],title:t[1],sub:t[2],
      oque:`Conceito-chave do tÃ³pico "${t[1]}", explicado do zero com os termos definidos na hora.`,
      porque:'Faz parte da base que sustenta as Trilhas 2 e 3 â€” sem ela, os hooks viram cÃ³pia sem entendimento.',
      conceitos:t[2]+'.'})).join('\n');
    return L.moduleCard({acc:'emerald',mod:m.mod,dur:m.dur,emoji:m.emoji,title:m.title,desc:m.sub+'.',topics});
  }).join('\n');

  const modals = modulesMeta.map(m=>L.modal({acc:'emerald',mod:m.mod,title:m.title})).join('\n');

  const body=`${L.trilhaHeader({acc:'emerald',n:1,emoji:'ðŸ§­',title:'Fundamentos',desc:'Antes dos 165 hooks: o que Ã© um hook, as 3 camadas que o compÃµem e a fÃ³rmula Context Lean â†’ Scroll Stop â†’ Contrarian Snapback. Todos os termos definidos do zero.',stats:[{v:'3',k:'MÃ³dulos'},{v:'18',k:'TÃ³picos'},{v:'~1h30',k:'DuraÃ§Ã£o'},{v:'Base',k:'NÃ­vel'}]})}

  <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
${heroSvg}
    <section class="mb-12">
      <h2 class="text-2xl font-bold mb-6">Mapa da trilha</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
${mapaCards}
      </div>
    </section>
    <h2 class="text-2xl font-bold mb-6">ConteÃºdo detalhado</h2>
${moduleCards}
  </main>

${modals}`;

  return {file:'curso/trilha1/index.html',html:L.shell({title:'Trilha 1: Fundamentos',depth:2,activeTrack:1,accents:['emerald'],body})};
}

function buildT1(){ return [ t1Index(), mod11(), mod12(), mod13() ]; }
module.exports = { buildT1 };
