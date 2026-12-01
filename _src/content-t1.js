/* Trilha 1 ê¢â¬â Fundamentos (Emerald): index + 3 mêÂ³dulos (versêÂ£o expandida).
   Define CADA termo inline (#31) e ilustra cada conceito (#29); profundidade 500-800 linhas (#14). */
const L = require('./lib.js');
const acc = 'emerald';

// ---------- SVGs ----------
function svgHook3s(){ return `        <svg viewBox="0 0 800 220" class="w-full h-auto" role="img" aria-label="Linha do tempo dos 3 primeiros segundos: nesse intervalo o espectador decide entre continuar assistindo ou deslizar para o prêÂ³ximo vêÂ­deo">
          <defs>
            <linearGradient id="t1m1-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <filter id="t1m1-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t1m1-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="220" fill="url(#t1m1-grid)"/>
          <line x1="60" y1="120" x2="740" y2="120" stroke="#374151" stroke-width="3"/>
          <g filter="url(#t1m1-glow)"><rect x="60" y="70" width="300" height="100" rx="14" fill="#0e2018" stroke="url(#t1m1-grad)" stroke-width="2.4"/></g>
          <text x="210" y="105" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="15">0s ê¢â¬â 3s</text>
          <text x="210" y="128" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="12">O HOOK</text>
          <text x="210" y="150" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">decide tudo</text>
          <rect x="380" y="80" width="360" height="80" rx="14" fill="#1a1a2e" stroke="#374151" stroke-width="2"/>
          <text x="560" y="112" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-weight="600" font-size="14">resto do vêÂ­deo</text>
          <text x="560" y="134" text-anchor="middle" fill="#6b7280" font-family="Inter,sans-serif" font-size="11">sêÂ³ importa se o hook segurou</text>
          <text x="60" y="195" fill="#9ca3af" font-family="Inter,sans-serif" font-size="12">ê¢âÂ² aqui o dedo decide: continuar ou deslizar</text>
        </svg>`; }

function svgRetention(){ return `        <svg viewBox="0 0 800 240" class="w-full h-auto" role="img" aria-label="Duas curvas de retenêÂ§êÂ£o: com hook forte a curva cai pouco e se mantêÂ©m alta; com hook fraco ela despenca nos 3 primeiros segundos">
          <defs>
            <linearGradient id="t1ret-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <pattern id="t1ret-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="240" fill="url(#t1ret-grid)"/>
          <line x1="70" y1="30" x2="70" y2="200" stroke="#4b5563" stroke-width="2"/>
          <line x1="70" y1="200" x2="760" y2="200" stroke="#4b5563" stroke-width="2"/>
          <text x="40" y="40" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">100%</text>
          <text x="50" y="205" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">0%</text>
          <text x="400" y="228" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">tempo de vêÂ­deo ê¢â â</text>
          <line x1="150" y1="30" x2="150" y2="205" stroke="#374151" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text x="150" y="22" text-anchor="middle" fill="#6b7280" font-family="Inter,sans-serif" font-size="10">3s</text>
          <path class="wf-a" d="M70,40 C 130,46 200,55 760,90" fill="none" stroke="url(#t1ret-grad)" stroke-width="3.5"/>
          <text x="620" y="75" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="12">hook forte (segura)</text>
          <path d="M70,40 C 110,120 140,165 760,188" fill="none" stroke="#f87171" stroke-width="3" stroke-dasharray="6 5"/>
          <text x="300" y="180" fill="#f87171" font-family="Inter,sans-serif" font-weight="600" font-size="12">hook fraco (despenca nos 3s)</text>
        </svg>`; }

function svg3layers(){ return `        <svg viewBox="0 0 800 240" class="w-full h-auto" role="img" aria-label="As 3 camadas empilhadas de um hook: frase falada (o que se ouve), visual hook (o que se vêÂª) e text hook (o texto curto na tela), atuando juntas nos primeiros segundos">
          <defs>
            <linearGradient id="t1m2-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <filter id="t1m2-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t1m2-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="240" fill="url(#t1m2-grid)"/>
          <g filter="url(#t1m2-glow)"><rect x="250" y="20" width="300" height="200" rx="18" fill="#0e2018" stroke="url(#t1m2-grad)" stroke-width="2.4"/></g>
          <text x="400" y="46" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">o telefone do espectador</text>
          <rect x="280" y="60" width="240" height="44" rx="10" fill="#13241c" stroke="#34d399" stroke-width="1.6"/>
          <text x="400" y="80" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="13">ê°Å¸âÂ¬ Frase falada</text>
          <text x="400" y="97" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="10">o que se OUVE</text>
          <rect x="280" y="112" width="240" height="44" rx="10" fill="#13241c" stroke="#697B93" stroke-width="1.6"/>
          <text x="400" y="132" text-anchor="middle" fill="#697B93" font-family="Inter,sans-serif" font-weight="600" font-size="13">ê°Å¸Å½Â¬ Visual Hook</text>
          <text x="400" y="149" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-size="10">o que se VêÅ </text>
          <rect x="280" y="164" width="240" height="44" rx="10" fill="#13241c" stroke="#34d399" stroke-width="1.6"/>
          <text x="400" y="184" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="13">ê°Å¸âÂ¤ Text Hook</text>
          <text x="400" y="201" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="10">o que se LêÅ  na tela</text>
        </svg>`; }

function svgSoundOff(){ return `        <svg viewBox="0 0 800 200" class="w-full h-auto" role="img" aria-label="Com o som desligado, a frase falada some, mas o Visual Hook e o Text Hook continuam funcionando ê¢â¬â por isso o hook precisa das 3 camadas">
          <defs>
            <linearGradient id="t1snd-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <pattern id="t1snd-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
          </defs>
          <rect x="0" y="0" width="800" height="200" fill="url(#t1snd-grid)"/>
          <rect x="60" y="30" width="300" height="140" rx="14" fill="#1a1a2e" stroke="#4b5563" stroke-width="2"/>
          <text x="210" y="24" text-anchor="middle" fill="#9ca3af" font-family="Inter,sans-serif" font-size="11">85% assistem no MUDO ê°Å¸ââ¡</text>
          <text x="210" y="72" text-anchor="middle" fill="#6b7280" font-family="Inter,sans-serif" font-size="12" text-decoration="line-through">ê°Å¸âÂ¬ frase falada (nêÂ£o ouvem)</text>
          <rect x="90" y="92" width="240" height="30" rx="8" fill="#0e1622" stroke="#697B93" stroke-width="1.5"/>
          <text x="210" y="112" text-anchor="middle" fill="#697B93" font-family="Inter,sans-serif" font-size="12">ê°Å¸Å½Â¬ Visual Hook (veem)</text>
          <rect x="120" y="130" width="180" height="26" rx="8" fill="#13241c" stroke="#34d399" stroke-width="1.5"/>
          <text x="210" y="148" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="12">ê°Å¸âÂ¤ AI Took the Job</text>
          <g filter="url(#t1snd-grad)"></g>
          <path d="M410,100 L470,100" stroke="#34d399" stroke-width="2.5" marker-end="url(#t1snd-ah)"/>
          <defs><marker id="t1snd-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#34d399"/></marker></defs>
          <g><rect x="490" y="55" width="270" height="90" rx="14" fill="#0e2018" stroke="url(#t1snd-grad)" stroke-width="2.2"/></g>
          <text x="625" y="92" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">o hook ainda funciona</text>
          <text x="625" y="115" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">visual + texto seguram sem som</text>
        </svg>`; }

function svgFormula(){ return `        <svg viewBox="0 0 800 200" class="w-full h-auto" role="img" aria-label="A fêÂ³rmula em 3 passos: Context Lean, Scroll Stop e Contrarian Snapback, encadeados">
          <defs>
            <linearGradient id="t1m3-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <filter id="t1m3-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t1m3-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
            <marker id="t1m3-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#697B93"/></marker>
          </defs>
          <rect x="0" y="0" width="800" height="200" fill="url(#t1m3-grid)"/>
          <g fill="none" stroke="#697B93" stroke-width="2" opacity="0.6"><path class="wf-a" d="M250,100 L290,100" marker-end="url(#t1m3-ah)"/><path class="wf-a" d="M510,100 L550,100" marker-end="url(#t1m3-ah)"/></g>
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

function svgAdapt(){ return `        <svg viewBox="0 0 800 210" class="w-full h-auto" role="img" aria-label="Um mesmo esqueleto de hook adaptado para trêÂªs nichos diferentes, mantendo a estrutura e trocando sêÂ³ o contexto">
          <defs>
            <linearGradient id="t1ad-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <pattern id="t1ad-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
            <marker id="t1ad-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#697B93"/></marker>
          </defs>
          <rect x="0" y="0" width="800" height="210" fill="url(#t1ad-grid)"/>
          <rect x="40" y="80" width="230" height="56" rx="12" fill="#0e2018" stroke="url(#t1ad-grad)" stroke-width="2.2"/>
          <text x="155" y="103" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="12">ESQUELETO</text>
          <text x="155" y="122" text-anchor="middle" fill="#a7f3d0" font-family="monospace" font-size="11">"Most think Xê¢â¬Â¦ it's not."</text>
          <g fill="none" stroke="#697B93" stroke-width="2" opacity="0.6">
            <path class="wf-a" d="M270,95 C 330,95 330,45 390,45" marker-end="url(#t1ad-ah)"/>
            <path class="wf-a" d="M270,108 L390,108" marker-end="url(#t1ad-ah)"/>
            <path class="wf-a" d="M270,121 C 330,121 330,170 390,170" marker-end="url(#t1ad-ah)"/>
          </g>
          ${[['ê°Å¸Â¤â IA','velocidade',26],['ê°Å¸âÂ° FinanêÂ§as','trabalhar mais',89],['ê°Å¸âÂª Fitness','tanquinho',151]].map(([t,c,y])=>`<rect x="390" y="${y}" width="370" height="38" rx="10" fill="#1a1a2e" stroke="#34d399" stroke-width="1.5"/><text x="405" y="${y+24}" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="12">${t}: "ê¢â¬Â¦sobre ${c}? NêÂ£o êÂ©."</text>`).join('\n          ')}
        </svg>`; }

// helper boxes
const tip = (t,h)=>`      <div class="bg-primary/10 rounded-xl border border-primary/40 p-6 mb-6"><h3 class="text-lg font-semibold text-primary mb-2 flex items-center"><span class="mr-2">ê°Å¸âÂ¡</span> ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const novo = (t,h)=>`      <div class="bg-emerald-900/20 rounded-xl border border-emerald-500/30 p-6 mb-6"><h3 class="text-base font-semibold text-emerald-400 mb-2 flex items-center"><span class="mr-2">ê°Å¸â â¢</span> Novo aqui? ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const data = (t,items)=>`      <div class="bg-blue-900/20 rounded-xl border border-blue-500/30 p-6 mb-6"><h3 class="text-lg font-semibold text-blue-400 mb-3 flex items-center"><span class="mr-2">ê°Å¸âÅ </span> ${t}</h3><ul class="space-y-2 text-neutral-300 text-sm">${items.map(i=>`<li class="flex items-start space-x-2"><span class="text-blue-400 mt-1">ê¢â¬Â¢</span><span>${i}</span></li>`).join('')}</ul></div>`;
const alert = (t,h)=>`      <div class="bg-red-900/20 rounded-xl border border-red-500/30 p-6 mb-6"><h3 class="text-lg font-semibold text-red-400 mb-2 flex items-center"><span class="mr-2">ê¢Å¡Â ê¯Â¸Â</span> ${t}</h3><p class="text-neutral-300 text-sm">${h}</p></div>`;
const concept = (t,h,items)=>`      <div class="bg-gradient-to-br from-emerald-900/30 to-dark-800 rounded-xl border border-emerald-500/30 p-6 mb-6"><h3 class="text-lg font-semibold text-emerald-400 mb-3 flex items-center"><span class="mr-2">ê°Å¸Â§Â </span> ${t}</h3><p class="text-neutral-300 mb-3 text-sm">${h}</p>${items?`<ul class="space-y-2 text-neutral-300 text-sm">${items.map(i=>`<li class="flex items-start space-x-2"><span class="text-emerald-400 mt-1">ê¢â¬Â¢</span><span>${i}</span></li>`).join('')}</ul>`:''}</div>`;
const doDont = (doT, doItems, dontT, dontItems)=>`      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div class="bg-emerald-900/20 rounded-xl border border-emerald-500/30 p-6"><h4 class="font-bold text-emerald-400 mb-4">ê¢Åâ ${doT}</h4><ul class="space-y-3 text-neutral-300 text-sm">${doItems.map(i=>`<li class="flex items-start space-x-2"><span class="text-emerald-400">ê¢Åâ</span><span>${i}</span></li>`).join('')}</ul></div>
        <div class="bg-red-900/20 rounded-xl border border-red-500/30 p-6"><h4 class="font-bold text-red-400 mb-4">ê¢Åâ ${dontT}</h4><ul class="space-y-3 text-neutral-300 text-sm">${dontItems.map(i=>`<li class="flex items-start space-x-2"><span class="text-red-400">ê¢Åâ</span><span>${i}</span></li>`).join('')}</ul></div>
      </div>`;
const keygrid = (items)=>`      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-2">${items.map(i=>`<div class="bg-dark-800 rounded-xl p-4 border border-dark-600 text-center"><div class="text-2xl mb-1">${i.e}</div><div class="text-sm font-semibold text-emerald-400">${i.t}</div><p class="text-xs text-neutral-400 mt-1">${i.d}</p></div>`).join('')}</div>`;
const lede = (mod,n,h)=>`      <p data-ARCKHê-block="m${mod}-t${n}-p1" class="text-neutral-300 mb-6 leading-relaxed">${h}</p>`;
const para = (mod,n,p,h)=>`      <p data-ARCKHê-block="m${mod}-t${n}-p${p}" class="text-neutral-300 mb-6 leading-relaxed">${h}</p>`;
const svgP = svg => L.svgPanel('emerald', svg);

// ---------- MêâDULO 1-1 ----------
function mod11(){
  const mod='1-1';
  const checks=[
    {id:`modulo-${mod}#q1`, pergunta:'VocêÂª tem 2 versêÂµes da mesma frase de abertura. Qual para mais o dedo?', options:[
      {t:'A) "Hoje vou dar dicas incrêÂ­veis de produtividade."', e:'GenêÂ©rica e vaga ê¢â¬â confirma o padrêÂ£o do feed, o dedo desliza.'},
      {t:'B) "Recuperei 3 horas por dia cortando uma êÂºnica reuniêÂ£o."', correct:true, e:'EspecêÂ­fica (3 horas, uma reuniêÂ£o) e abre lacuna ("qual reuniêÂ£o?"). êâ° um pattern interrupt.'},
      {t:'C) "Produtividade êÂ© muito importante para todos nêÂ³s."', e:'êâbvia e sem tensêÂ£o ê¢â¬â nêÂ£o hêÂ¡ lacuna nem especificidade.'},
    ]},
  ];
  const secs=[
L.section({n:1,mod,acc,title:'O que êÂ© um hook (e por que ele decide o vêÂ­deo)',inner:
`${lede(mod,1,'Um <strong class="text-emerald-400">hook</strong> êÂ© a isca dos primeiros segundos de um vêÂ­deo: a primeira frase + a primeira imagem que aparecem antes de qualquer explicaêÂ§êÂ£o. Ele tem uma êÂºnica missêÂ£o ê¢â¬â fazer a pessoa <strong>nêÂ£o deslizar pro prêÂ³ximo</strong>.')}
${para(mod,1,2,'Repare que "hook" nêÂ£o êÂ© "introduêÂ§êÂ£o". IntroduêÂ§êÂ£o prepara o assunto; o hook ataca a atenêÂ§êÂ£o. Num vêÂ­deo curto nêÂ£o existe tempo pra preparar nada: ou vocêÂª fisga em segundos, ou perdeu.')}
${svgP(svgHook3s())}
${novo('O que êÂ© "scroll"?','"Scroll" êÂ© o ato de deslizar o feed com o dedo (TikTok, Reels, Shorts). "Scroll stop" ê¢â¬â travar o scroll ê¢â¬â êÂ© o objetivo do hook: a cena que faz o polegar parar no seu vêÂ­deo em vez de seguir pro prêÂ³ximo.')}
${concept('Por que os 3 primeiros segundos valem mais que o resto','Nas redes de vêÂ­deo curto, a pessoa decide em ~1 a 3 segundos se continua. Se o hook falha, ela desliza e o algoritmo entende que seu vêÂ­deo "nêÂ£o segura" ê¢â¬â e para de entregar.',['O resto do roteiro sêÂ³ êÂ© assistido se o hook segurar.','Um vêÂ­deo bom com hook fraco morre; um vêÂ­deo mêÂ©dio com hook forte viraliza.','Por isso criadores profissionais gastam mais tempo no hook do que em todo o resto.'])}
${L.worked('emerald','Um hook desmontado','"A IA substituiu um cargo de US$200 milê¢â¬Â¦ mas o chocante nêÂ£o êÂ© isso."','cadeira de escritêÂ³rio vazia, tela com aviso "PosiêÂ§êÂ£o Encerrada"','AI Took the Job','As 3 camadas apontam pra mesma ameaêÂ§a nos primeiros frames ê¢â¬â e a frase ainda abre uma lacuna ("entêÂ£o o que choca?").')}
${keygrid([{e:'ê°Å¸Å½Â£',t:'Hook',d:'a isca dos 3s iniciais'},{e:'ê°Å¸âºâ',t:'Scroll stop',d:'travar o dedo'},{e:'ê¢ÂÂ±ê¯Â¸Â',t:'3 segundos',d:'a janela de decisêÂ£o'},{e:'ê°Å¸âË',t:'Entrega',d:'algoritmo recompensa retenêÂ§êÂ£o'}])}`}),
L.section({n:2,mod,acc,title:'RetenêÂ§êÂ£o, watch-time e CTR ê¢â¬â as mêÂ©tricas que o hook move',inner:
`${lede(mod,2,'O hook nêÂ£o êÂ© estêÂ©tica: ele move <strong>nêÂºmeros</strong> que o algoritmo usa pra decidir se te entrega pra mais gente. Vale definir cada um, porque o curso inteiro gira em torno deles.')}
${novo('Os 3 termos, em uma frase cada','<strong>RetenêÂ§êÂ£o</strong> = quantos % do vêÂ­deo a pessoa assiste antes de sair. <strong>Watch-time</strong> = o tempo total somado que as pessoas passam assistindo. <strong>CTR</strong> (click/swipe-through rate) = quantos % que viram o vêÂ­deo realmente pararam pra assistir em vez de deslizar.')}
${L.compareTable('emerald',['MêÂ©trica','O que êÂ©','O que o hook faz nela'],[
  ['RetenêÂ§êÂ£o','% do vêÂ­deo assistido','Segura os 3s e mantêÂ©m a curva alta'],
  ['Watch-time','tempo total somado','Mais gente êâ mais segundos = mais combustêÂ­vel'],
  ['CTR / scroll-stop','% que parou em vez de deslizar','Visual + contrarian aumentam quem para'],
  ['Re-watch','quem assiste de novo','Hook intrigante puxa o "voltar pro inêÂ­cio"'],
])}
${L.details('emerald','Indo mais fundo: a curva de retenêÂ§êÂ£o', svgRetention() + '<p class="mt-3">Toda plataforma mostra um grêÂ¡fico de retenêÂ§êÂ£o: o eixo horizontal êÂ© o tempo do vêÂ­deo, o vertical êÂ© quantos % ainda estêÂ£o assistindo. A queda mais brutal quase sempre acontece nos <strong>3 primeiros segundos</strong> ê¢â¬â êÂ© ali que o hook fraco perde a audiêÂªncia. Um hook forte "achata" essa queda inicial e mantêÂ©m a curva alta, o sinal nêÂº 1 que o algoritmo procura.</p>')}
${tip('A regra do "primeiro frame"','O primeiro frame (a imagem congelada que aparece antes de tocar) jêÂ¡ êÂ© parte do hook. Se ele for genêÂ©rico, a pessoa desliza antes do êÂ¡udio comeêÂ§ar. Por isso, neste curso, todo hook tem uma camada VISUAL.')}`}),
L.section({n:3,mod,acc,title:'Pattern interrupt: por que o cêÂ©rebro para no inesperado',inner:
`${lede(mod,3,'O <strong class="text-emerald-400">pattern interrupt</strong> (quebra de padrêÂ£o) êÂ© o mecanismo psicolêÂ³gico por trêÂ¡s de todo hook que funciona: o cêÂ©rebro ignora o esperado e acorda diante do inesperado.')}
${novo('O que êÂ© "pattern interrupt"','êâ° qualquer coisa que rompe o esperado: uma afirmaêÂ§êÂ£o absurda, uma imagem estranha, um nêÂºmero especêÂ­fico demais. O feed êÂ© uma sequêÂªncia previsêÂ­vel; o que quebra a previsêÂ£o recebe atenêÂ§êÂ£o automêÂ¡tica ê¢â¬â antes mesmo da pessoa decidir prestar atenêÂ§êÂ£o.')}
${doDont('Quebra o padrêÂ£o (para o dedo)',['AfirmaêÂ§êÂ£o que contraria o senso comum ("nêÂ£o êÂ© sobre velocidade")','Imagem inesperada (cadeira de escritêÂ³rio vazia + "PosiêÂ§êÂ£o Encerrada")','NêÂºmero especêÂ­fico demais ("fez em 4 segundos")'],'Confirma o padrêÂ£o (o dedo desliza)',['Abertura genêÂ©rica ("Oi pessoal, hoje vou falar sobreê¢â¬Â¦")','Imagem clichêÂª sem tensêÂ£o','Promessa vaga ("dicas incrêÂ­veis de IA")'])}
${concept('3 alavancas de quebra de padrêÂ£o',null,['<strong>Absurdo plausêÂ­vel:</strong> algo que parece impossêÂ­vel mas pode ser real ("esse robêÂ´ aprendeu a mentir").','<strong>EspecêÂ­fico demais:</strong> nêÂºmero que ninguêÂ©m inventaria ("US$500 em US$15.000").','<strong>Tabu / proibido:</strong> "convenceu um humano a infringir a lei", "o que ninguêÂ©m percebeu".'])}
${tip('EspecêÂ­fico vence genêÂ©rico','"Ganhei dinheiro" nêÂ£o para ninguêÂ©m. "Transformei US$500 em US$15.000 sem tocar na bolsa" para ê¢â¬â porque o especêÂ­fico cria uma imagem concreta e uma pergunta ("como?").')}
${L.quiz(checks[0])}`}),
L.section({n:4,mod,acc,title:'A anatomia: gancho + tensêÂ£o + promessa',inner:
`${lede(mod,4,'Todo hook forte tem trêÂªs engrenagens internas. ReconhecêÂª-las te deixa <strong>desmontar e remontar</strong> qualquer hook viral.')}
${concept('As 3 engrenagens',null,['<strong>Gancho (atenêÂ§êÂ£o):</strong> a quebra de padrêÂ£o que para o dedo ê¢â¬â a parte chocante ou estranha.','<strong>TensêÂ£o (lacuna):</strong> a pergunta que fica no ar e exige resposta ("mas nêÂ£o êÂ© isso que chocaê¢â¬Â¦").','<strong>Promessa (recompensa):</strong> a entrega implêÂ­cita de que vale a pena ficar ê¢â¬â vocêÂª vai descobrir algo êÂºtil ou surpreendente.'])}
${L.compareTable('emerald',['Hook','Gancho','TensêÂ£o','Promessa'],[
  ['"Perdi US$50 mil numa semanaê¢â¬Â¦ e faria de novo."','perda enorme','por que faria de novo?','hêÂ¡ uma liêÂ§êÂ£o contraintuitiva'],
  ['"Esse app lêÂª sua mente ê¢â¬â literalmente."','afirmaêÂ§êÂ£o absurda','êÂ© metêÂ¡fora ou real?','demonstraêÂ§êÂ£o impressionante'],
  ['"Pare de poupar pra aposentadoria ê¢â¬â faêÂ§a isto."','contraria o êÂ³bvio','fazer o quêÂª, entêÂ£o?','estratêÂ©gia melhor revelada'],
])}
${L.worked('emerald','Desmontando "Most people fear AIê¢â¬Â¦ I fear the people controlling it."','"A maioria teme a IAê¢â¬Â¦ eu temo quem a controla."','silhueta controlando uma rede de robêÂ´s','Who Controls AI','Gancho: medo reconhecêÂ­vel. TensêÂ£o: a virada ("eu temo OUTRA coisa"). Promessa: uma visêÂ£o mais sofisticada do tema.')}
${alert('Faltou uma engrenagem? O hook capenga','SêÂ³ gancho = choca e esvazia. SêÂ³ promessa = soa vago. A tensêÂ£o êÂ© a cola que segura entre o choque e a entrega.')}`}),
L.section({n:5,mod,acc,title:'Por que o algoritmo recompensa hooks',inner:
`${lede(mod,5,'O algoritmo nêÂ£o "gosta" do seu vêÂ­deo ê¢â¬â ele <strong>mede reaêÂ§êÂµes</strong> e entrega o que prende atenêÂ§êÂ£o. O hook êÂ© o que dispara as reaêÂ§êÂµes certas no inêÂ­cio.')}
${concept('O ciclo de entrega',null,['VocêÂª publica ê¢â â a plataforma mostra pra um lote pequeno de pessoas.','Se o hook segura (alta retenêÂ§êÂ£o nos 3s, poucos "skips"), ela entende "isto prende" e amplia o lote.','Mais alcance ê¢â â mais sinais ê¢â â mais entrega. O hook êÂ© o gatilho da primeira bola de neve.'])}
${data('O que a plataforma observa nos primeiros segundos',['Quantos deslizaram antes de 3s (quanto menos, melhor).','A inclinaêÂ§êÂ£o da curva de retenêÂ§êÂ£o logo no comeêÂ§o.','Re-watches e idas pro perfil ê¢â¬â sinais de que o inêÂ­cio valeu.','ComentêÂ¡rios/compartilhamentos que o hook provocou.'])}
${L.details('emerald','Indo mais fundo: o "teste de lote"','<p>Pense que cada vêÂ­deo passa por uma sêÂ©rie de "testes de lote". O lote 1 sêÂ£o ~200-500 pessoas. Se a retenêÂ§êÂ£o e o engajamento batem certo limiar, vem o lote 2 (alguns milhares), depois o lote 3, e assim por diante. O hook êÂ© o que decide se vocêÂª passa do lote 1 ê¢â¬â por isso dois vêÂ­deos com o mesmo conteêÂºdo e hooks diferentes têÂªm destinos completamente opostos.</p>')}
${tip('Hook bom nêÂ£o salva conteêÂºdo ruim ê¢â¬â mas conteêÂºdo bom morre com hook ruim','Pense no hook como o porteiro: ele decide quem entra. Sem ele, ninguêÂ©m chega ao seu melhor conteêÂºdo.')}`}),
L.section({n:6,mod,acc,title:'Mitos que travam criadores iniciantes',inner:
`${lede(mod,6,'Antes de partir pra prêÂ¡tica, vale derrubar as crenêÂ§as que fazem o iniciante desperdiêÂ§ar bons vêÂ­deos com hooks fracos.')}
${doDont('Verdade',['O hook êÂ© a parte mais importante ê¢â¬â merece mais tempo.','Pode (e deve) reusar fêÂ³rmulas de hook que jêÂ¡ provaram funcionar.','O visual e o texto na tela fazem parte do hook, nêÂ£o sêÂ³ a fala.'],'Mito',['"Se o conteêÂºdo êÂ© bom, ele acha o pêÂºblico sozinho."','"Usar fêÂ³rmula êÂ© trapaêÂ§a / nêÂ£o êÂ© autêÂªntico."','"Hook êÂ© sêÂ³ a primeira frase falada."'])}
${L.compareTable('emerald',['CrenêÂ§a comum','Realidade'],[
  ['"Preciso de equipamento caro"','Um hook forte vale mais que uma cêÂ¢mera 4K'],
  ['"Tenho que aparecer / falar bem"','Visual + texto seguram mesmo sem vocêÂª na tela'],
  ['"êâ° sorte / viralizou do nada"','PadrêÂ£o repetêÂ­vel: hook ê¢â â retenêÂ§êÂ£o ê¢â â entrega'],
])}
${tip('PrêÂ³ximo passo','No MêÂ³dulo 1.2 vocêÂª vai destrinchar as <strong>3 camadas</strong> de todo hook deste curso ê¢â¬â a frase falada, o Visual Hook e o Text Hook ê¢â¬â e ver como elas se reforêÂ§am.')}`}),
  ].join('\n');
  const body=`${L.breadcrumb({acc,trilhaLabel:'Trilha 1',mod})}
${L.moduleHeader({acc,mod,emoji:'ê°Å¸Å½Â£',title:'Anatomia de um hook',desc:'O que êÂ© um hook, por que ele decide se o vêÂ­deo vive ou morre, e as engrenagens internas que fazem o dedo parar.',stats:[{v:'6',k:'TêÂ³picos'},{v:'~30',k:'Minutos'},{v:'Base',k:'NêÂ­vel'},{v:'Teoria',k:'Tipo'}]})}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHê-module="${mod}" data-ARCKHê-track="1">
${secs}
${L.moduleSummary({acc,points:[
  '<strong class="text-white">Hook = isca dos 3s</strong><span class="text-neutral-400"> ê¢â¬â a primeira frase + primeira imagem que evitam o scroll.</span>',
  '<strong class="text-white">Move mêÂ©tricas reais</strong><span class="text-neutral-400"> ê¢â¬â retenêÂ§êÂ£o, watch-time e CTR, que guiam o algoritmo.</span>',
  '<strong class="text-white">Pattern interrupt</strong><span class="text-neutral-400"> ê¢â¬â o cêÂ©rebro para no inesperado; especêÂ­fico vence genêÂ©rico.</span>',
  '<strong class="text-white">Gancho + tensêÂ£o + promessa</strong><span class="text-neutral-400"> ê¢â¬â as 3 engrenagens de todo hook forte.</span>',
],nextLabel:'MêÂ³dulo 1.2',nextHref:'modulo-1-2.html'})}
  </main>`;
  return {file:`curso/trilha1/modulo-${mod}.html`,html:L.shell({title:'Anatomia de um hook',depth:2,activeTrack:1,accents:['emerald'],body,extraScript:L.checkScript(checks)})};
}

// ---------- MêâDULO 1-2 ----------
function mod12(){
  const mod='1-2';
  const checks=[
    {id:`modulo-${mod}#q1`, pergunta:'85% das pessoas comeêÂ§am vêÂ­deos no mudo. Qual camada NêÆO chega nelas?', options:[
      {t:'A) O Visual Hook', e:'O visual êÂ© exatamente o que funciona no mudo ê¢â¬â chega sim.'},
      {t:'B) A frase falada', correct:true, e:'Isso. Sem som, a frase falada nêÂ£o êÂ© ouvida ê¢â¬â por isso visual + texto sêÂ£o obrigatêÂ³rios.'},
      {t:'C) O Text Hook', e:'O texto na tela êÂ© lido mesmo sem som ê¢â¬â chega.'},
    ]},
  ];
  const secs=[
L.section({n:1,mod,acc,title:'As 3 camadas de todo hook deste curso',inner:
`${lede(mod,1,'Cada um dos 165 hooks deste curso êÂ© montado em <strong>3 camadas</strong> que tocam ao mesmo tempo nos primeiros segundos. Entender as camadas êÂ© o que te deixa montar hooks novos do zero.')}
${svgP(svg3layers())}
${concept('As 3 camadas','Elas atuam em canais sensoriais diferentes ê¢â¬â ouvido, olho e leitura ê¢â¬â e por isso se reforêÂ§am.',['<strong>ê°Å¸âÂ¬ Frase falada</strong> (spoken line): o que vocêÂª narra ou diz no inêÂ­cio. êâ° a tensêÂ£o verbal.','<strong>ê°Å¸Å½Â¬ Visual Hook:</strong> a cena/imagem que aparece ê¢â¬â o que trava o dedo antes do êÂ¡udio.','<strong>ê°Å¸âÂ¤ Text Hook:</strong> o texto curto (2-3 palavras) sobreposto na tela, pra quem assiste sem som.'])}
${L.compareTable('emerald',['Camada','Canal','FunêÂ§êÂ£o','Exemplo'],[
  ['Frase falada','ouvido','tensêÂ£o verbal, lacuna','"ê¢â¬Â¦mas nêÂ£o êÂ© isso que choca"'],
  ['Visual Hook','olho','para o dedo no frame 0','cadeira vazia + "PosiêÂ§êÂ£o Encerrada"'],
  ['Text Hook','leitura','hook no mudo','AI Took the Job'],
])}
${tip('Por que 3 e nêÂ£o 1','85% das pessoas comeêÂ§am vêÂ­deos no mudo. Sem Text Hook e Visual, elas nunca ouvem sua melhor frase. As 3 camadas garantem que o hook funcione com ou sem som.')}`}),
L.section({n:2,mod,acc,title:'Camada 1 ê¢â¬â a frase falada (spoken line)',inner:
`${lede(mod,2,'A <strong class="text-emerald-400">frase falada</strong> êÂ© a linha que vocêÂª narra nos primeiros segundos. êâ° onde mora a tensêÂ£o verbal ê¢â¬â a lacuna que exige resposta.')}
${novo('Spoken line ê¢â°Â  legenda','A frase falada êÂ© o roteiro do que vocêÂª DIZ. A legenda automêÂ¡tica transcreve isso, mas o Text Hook (camada 3) êÂ© diferente: êÂ© um resumo curtêÂ­ssimo, escolhido a dedo, em destaque.')}
${data('O que faz uma boa frase falada',['Cabe em ~2 segundos de fala (curta).','Abre uma lacuna ("ê¢â¬Â¦mas nêÂ£o êÂ© isso que choca").','Usa especêÂ­fico (nêÂºmero, nome, valor) em vez de adjetivo vago.','Termina deixando a pergunta no ar, nêÂ£o a resposta.'])}
${doDont('Frase falada forte',['"Pedi o impossêÂ­vel pra IAê¢â¬Â¦ ela fez em 4 segundos."','"Perdi US$50 mil numa semanaê¢â¬Â¦ e faria de novo."'],'Frase falada fraca',['"Hoje vou mostrar umas coisas legais de IA."','"Investir êÂ© importante, hoje vamos falar sobre dinheiro."'])}
${L.details('emerald','Indo mais fundo: 4 aberturas que sempre abrem lacuna','<ul class="space-y-2"><li>ê¢â¬Â¢ <strong>"Most people think Xê¢â¬Â¦"</strong> ê¢â â contraria uma crenêÂ§a.</li><li>ê¢â¬Â¢ <strong>"I [resultado absurdo]ê¢â¬Â¦"</strong> ê¢â â prova pessoal + curiosidade.</li><li>ê¢â¬Â¢ <strong>"This [coisa] can [feito impossêÂ­vel]ê¢â¬Â¦"</strong> ê¢â â demonstraêÂ§êÂ£o.</li><li>ê¢â¬Â¢ <strong>"The [superlativo] ê¢â¬Â¦ nêÂ£o êÂ© onde se espera."</strong> ê¢â â quebra de expectativa.</li></ul>')}`}),
L.section({n:3,mod,acc,title:'Camada 2 ê¢â¬â o Visual Hook',inner:
`${lede(mod,3,'O <strong class="text-emerald-400">Visual Hook</strong> êÂ© a cena que aparece na tela no segundo zero. Muitas vezes êÂ© o que REALMENTE para o dedo ê¢â¬â antes do cêÂ©rebro processar qualquer palavra.')}
${novo('Visual Hook em uma frase','êâ° a imagem ou micro-cena que ilustra (ou contrasta com) a frase falada: uma cadeira de escritêÂ³rio vazia, um grêÂ¡fico despencando em vermelho, um cofrinho quebrando. Concreto, com tensêÂ£o, e legêÂ­vel em telinha de celular.')}
${concept('3 tipos de Visual Hook que funcionam',null,['<strong>Mostra a consequêÂªncia:</strong> "PosiêÂ§êÂ£o Encerrada" na tela, conta bancêÂ¡ria despencando.','<strong>Cria contraste:</strong> ChatGPT êâ UI ultra-futurista lado a lado.','<strong>TransformaêÂ§êÂ£o rêÂ¡pida:</strong> US$100 virando barras de ouro, halter virando frigideira.'])}
${L.worked('emerald','Visual carregando o hook sozinho','"Esse truque clona sua voz em 3 segundos."','onda de êÂ¡udio transformando de uma voz em outra','Voice Cloning','Mesmo sem som, a onda mudando "conta" a histêÂ³ria ê¢â¬â o visual jêÂ¡ êÂ© o hook.')}
${tip('No curso, cada hook tem uma imagem de referêÂªncia','Na Trilha 2, vocêÂª vêÂª uma imagem gerada por IA pra cada um dos 165 Visual Hooks ê¢â¬â exatamente pra vocêÂª visualizar a cena antes de gravar.')}`}),
L.section({n:4,mod,acc,title:'Camada 3 ê¢â¬â o Text Hook (overlay)',inner:
`${lede(mod,4,'O <strong class="text-emerald-400">Text Hook</strong> êÂ© o texto curto que fica sobreposto na tela ê¢â¬â geralmente 2 a 3 palavras grandes. êâ° o hook pra quem assiste no mudo.')}
${svgP(svgSoundOff())}
${novo('Text Hook em uma frase','êâ° o resumo brutalmente curto da promessa, em destaque visual: "AI Took the Job", "Lost 50K", "Passive Income Trap". NêÂ£o êÂ© a legenda inteira ê¢â¬â êÂ© a manchete.')}
${data('Regras do Text Hook',['Curto: 2-3 palavras. Se nêÂ£o cabe num olhar, êÂ© longo demais.','Alto contraste, fonte grande, no terêÂ§o superior ou central.','ReforêÂ§a a tensêÂ£o da frase falada, nêÂ£o repete ela inteira.','Aparece jêÂ¡ no frame 0, junto com o visual.'])}
${tip('English vs PortuguêÂªs','Os Text Hooks do material vêÂªm em inglêÂªs (mercado global). VocêÂª pode usêÂ¡-los assim ou adaptar: "Lost 50K" ê¢â â "Perdi 50 mil". Na Trilha 2 cada card mostra o original + a versêÂ£o PT-BR.')}
${L.quiz(checks[0])}`}),
L.section({n:5,mod,acc,title:'Como as 3 camadas se reforêÂ§am (e os erros comuns)',inner:
`${lede(mod,5,'A mêÂ¡gica nêÂ£o estêÂ¡ em cada camada isolada, e sim na <strong>sobreposiêÂ§êÂ£o</strong>. Quando as trêÂªs apontam pra mesma tensêÂ£o, o hook fica difêÂ­cil de ignorar.')}
${concept('Empilhamento certo ê¢â¬â exemplo','Hook "AI Took the Job":',['ê°Å¸âÂ¬ Falada: "A IA substituiu um cargo de US$200 milê¢â¬Â¦ mas o chocante nêÂ£o êÂ© isso."','ê°Å¸Å½Â¬ Visual: cadeira de escritêÂ³rio vazia, tela com aviso "PosiêÂ§êÂ£o Encerrada".','ê°Å¸âÂ¤ Texto: AI Took the Job.'])}
${doDont('Camadas alinhadas',['As 3 apontam pra mesma ideia (ameaêÂ§a do emprego).','Visual concreto que dêÂ¡ pra "ler" em 1 segundo.','Texto curto que reforêÂ§a sem repetir a fala.'],'Camadas brigando',['Fala fala de IA, visual mostra paisagem genêÂ©rica.','Texto longo demais (uma frase inteira na tela).','Visual bonito mas sem tensêÂ£o nenhuma.'])}
${L.details('emerald','Indo mais fundo: o teste dos 3 cortes','<p>Pegue seu hook pronto e faêÂ§a 3 testes isolados: <strong>(1)</strong> leia sêÂ³ o Text Hook ê¢â¬â desperta curiosidade sozinho? <strong>(2)</strong> veja sêÂ³ o Visual no mudo ê¢â¬â dêÂ¡ pra entender a tensêÂ£o? <strong>(3)</strong> ouêÂ§a sêÂ³ a fala de olhos fechados ê¢â¬â abre uma lacuna? Se passar nos trêÂªs, suas camadas estêÂ£o alinhadas e o hook funciona em qualquer condiêÂ§êÂ£o de consumo.</p>')}`}),
L.section({n:6,mod,acc,title:'ExercêÂ­cio: monte suas 3 camadas',inner:
`${lede(mod,6,'Hora de praticar. Pegue uma ideia sua e preencha as 3 camadas ê¢â¬â esse êÂ© exatamente o formato que vocêÂª vai reusar pro resto da vida.')}
${concept('Template das 3 camadas',null,['<strong>ê°Å¸âÂ¬ Frase falada:</strong> _________ (curta, com lacuna + especêÂ­fico)','<strong>ê°Å¸Å½Â¬ Visual Hook:</strong> _________ (cena concreta com tensêÂ£o)','<strong>ê°Å¸âÂ¤ Text Hook:</strong> _________ (2-3 palavras)'])}
      <div class="bg-dark-800 rounded-xl border border-dark-600 p-6 mb-6">
        <h4 class="font-semibold text-white mb-3">Exemplo preenchido (nicho fitness)</h4>
        <div class="bg-dark-700 rounded-lg p-4 font-mono text-sm space-y-1">
          <p class="text-emerald-400">ê°Å¸âÂ¬ "O melhor treino nêÂ£o êÂ© na academiaê¢â¬Â¦ êÂ© na sua cozinha."</p>
          <p class="text-sky-400">ê°Å¸Å½Â¬ halter se transformando numa frigideira</p>
          <p class="text-primary">ê°Å¸âÂ¤ Kitchen Gains</p>
        </div>
      </div>
${L.worked('emerald','Mesmo exercêÂ­cio, nicho finanêÂ§as','"Sua conta poupanêÂ§a estêÂ¡ te custando dinheiro."','cofre de banco vazando notas pelo chêÂ£o','Losing Money','Falada com paradoxo (poupanêÂ§a que custa), visual de perda concreta, texto-manchete de 2 palavras.')}
${tip('Checagem rêÂ¡pida','Leia sêÂ³ o Text Hook: ele sozinho desperta curiosidade? Olhe sêÂ³ o Visual: dêÂ¡ pra entender a tensêÂ£o sem som? Se sim nos dois, suas camadas estêÂ£o fortes.')}`}),
  ].join('\n');
  const body=`${L.breadcrumb({acc,trilhaLabel:'Trilha 1',mod})}
${L.moduleHeader({acc,mod,emoji:'ê°Å¸Â§Â±',title:'As 3 camadas do hook',desc:'Frase falada, Visual Hook e Text Hook: o que cada camada faz, como se reforêÂ§am e como montar as suas.',stats:[{v:'6',k:'TêÂ³picos'},{v:'~30',k:'Minutos'},{v:'Base',k:'NêÂ­vel'},{v:'PrêÂ¡tico',k:'Tipo'}]})}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHê-module="${mod}" data-ARCKHê-track="1">
${secs}
${L.moduleSummary({acc,points:[
  '<strong class="text-white">3 camadas</strong><span class="text-neutral-400"> ê¢â¬â frase falada, Visual Hook e Text Hook, atuando juntas.</span>',
  '<strong class="text-white">Som opcional</strong><span class="text-neutral-400"> ê¢â¬â o hook precisa funcionar no mudo (visual + texto).</span>',
  '<strong class="text-white">Alinhamento</strong><span class="text-neutral-400"> ê¢â¬â as 3 camadas apontam pra mesma tensêÂ£o.</span>',
  '<strong class="text-white">Template reutilizêÂ¡vel</strong><span class="text-neutral-400"> ê¢â¬â vocêÂª jêÂ¡ sabe montar suas prêÂ³prias 3 camadas.</span>',
],nextLabel:'MêÂ³dulo 1.3',nextHref:'modulo-1-3.html'})}
  </main>`;
  return {file:`curso/trilha1/modulo-${mod}.html`,html:L.shell({title:'As 3 camadas do hook',depth:2,activeTrack:1,accents:['emerald'],body,extraScript:L.checkScript(checks)})};
}

// ---------- MêâDULO 1-3 ----------
function mod13(){
  const mod='1-3';
  const checks=[
    {id:`modulo-${mod}#q1`, pergunta:'O que caracteriza o "Contrarian Snapback"?', options:[
      {t:'A) ComeêÂ§ar com uma longa introduêÂ§êÂ£o do tema', e:'Isso êÂ© o oposto ê¢â¬â Context Lean manda cortar a introduêÂ§êÂ£o.'},
      {t:'B) Tocar numa crenêÂ§a comum e contrariêÂ¡-la', correct:true, e:'Exato. O snapback vira a expectativa ("ê¢â¬Â¦nêÂ£o êÂ©", "pare deê¢â¬Â¦") e cria a lacuna que segura.'},
      {t:'C) Mostrar a imagem mais bonita possêÂ­vel', e:'Beleza sem tensêÂ£o nêÂ£o vira o snapback ê¢â¬â êÂ© preciso contrariar uma crenêÂ§a.'},
    ]},
  ];
  const secs=[
L.section({n:1,mod,acc,title:'A fêÂ³rmula: Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback',inner:
`${lede(mod,1,'O PDF organiza todos os 165 hooks numa fêÂ³rmula de 3 passos. Ela êÂ© o esqueleto que vocêÂª aplica pra criar hooks novos em qualquer nicho.')}
${svgP(svgFormula())}
${concept('Os 3 passos','Cada passo corresponde a uma decisêÂ£o do espectador.',['<strong>Context Lean:</strong> entre direto, com o mêÂ­nimo de contexto. Zero "oi pessoal".','<strong>Scroll Stop:</strong> entregue a cena/afirmaêÂ§êÂ£o que trava o dedo nos primeiros frames.','<strong>Contrarian Snapback:</strong> vire a expectativa ê¢â¬â contrarie o que a pessoa acredita.'])}
${L.compareTable('emerald',['Passo','Pergunta do espectador','O que vocêÂª entrega'],[
  ['Context Lean','"isso êÂ© pra mim?"','o pico, sem rodeio'],
  ['Scroll Stop','"uêÂ©, o que êÂ© isso?"','a cena/afirmaêÂ§êÂ£o que trava'],
  ['Contrarian Snapback','"peraêÂ­, nêÂ£o era assim?"','a virada que segura atêÂ© o fim'],
])}`}),
L.section({n:2,mod,acc,title:'Passo 1 ê¢â¬â Context Lean (corta o contexto)',inner:
`${lede(mod,2,'<strong class="text-emerald-400">Context Lean</strong> = "magro de contexto". A maioria dos vêÂ­deos morre porque gasta os 3 segundos de ouro se apresentando. A fêÂ³rmula manda comeêÂ§ar jêÂ¡ no pico.')}
${novo('"Lean" aqui significa enxuto','Nada de aquecimento. A primeira palavra jêÂ¡ êÂ© parte do hook. Pense em comeêÂ§ar o vêÂ­deo no meio da frase mais interessante, nêÂ£o no "antes dela".')}
${doDont('Context Lean (entra no pico)',['"A IA substituiu um cargo de US$200 milê¢â¬Â¦"','"Perdi US$50 mil numa semanaê¢â¬Â¦"'],'Contexto gordo (perde os 3s)',['"Oi gente, tudo bem? EntêÂ£o, hoje eu queria falar sobreê¢â¬Â¦"','"Antes de comeêÂ§ar, se inscreve no canalê¢â¬Â¦"'])}
${L.details('emerald','Indo mais fundo: o teste do "corte na frase 1"','<p>Grave seu vêÂ­deo e tente <strong>deletar a primeira frase inteira</strong>. Na maioria das vezes o vêÂ­deo melhora ê¢â¬â aquela frase era sêÂ³ aquecimento. Repita atêÂ© a primeira frase que sobrar jêÂ¡ ser interessante por si sêÂ³. Esse êÂ© o Context Lean na prêÂ¡tica.</p>')}`}),
L.section({n:3,mod,acc,title:'Passo 2 ê¢â¬â Scroll Stop (trava o dedo)',inner:
`${lede(mod,3,'<strong class="text-emerald-400">Scroll Stop</strong> êÂ© o momento em que a cena ou a afirmaêÂ§êÂ£o para o dedo. êâ° onde o Visual Hook brilha ê¢â¬â a imagem inesperada que interrompe o feed.')}
${data('O que gera scroll stop',['Imagem com tensêÂ£o (algo prestes a dar errado, um contraste forte).','AfirmaêÂ§êÂ£o que parece impossêÂ­vel ou perigosa.','NêÂºmero especêÂ­fico demais pra ser inventado.','Movimento ou transformaêÂ§êÂ£o logo no primeiro frame.'])}
${L.worked('emerald','Scroll stop pelo visual','"Esse hêÂ¡bito queima mais gordura que uma hora de cardio."','relêÂ³gio correndo enquanto o % de gordura corporal cai','Faster Than Cardio','O nêÂºmero descendo êÂ© o scroll stop ê¢â¬â o olho trava na transformaêÂ§êÂ£o antes da fala terminar.')}
${tip('O scroll stop acontece ANTES da palavra','Muitas vezes a pessoa para pelo VISUAL e sêÂ³ depois ouve a frase. Por isso a fêÂ³rmula trata o visual como protagonista, nêÂ£o enfeite.')}`}),
L.section({n:4,mod,acc,title:'Passo 3 ê¢â¬â Contrarian Snapback (vira a expectativa)',inner:
`${lede(mod,4,'<strong class="text-emerald-400">Contrarian Snapback</strong> êÂ© a virada: vocêÂª toca numa crenêÂ§a comum e a contraria ê¢â¬â "ê¢â¬Â¦nêÂ£o êÂ©", "ê¢â¬Â¦estêÂ¡ errado", "pare de fazer isso". êâ° o que transforma atenêÂ§êÂ£o em curiosidade.')}
${novo('"Snapback" = o estalo da virada','êâ° aquele momento "uêÂ©?". A pessoa acreditava em X, vocêÂª diz "nêÂ£o êÂ© X" ê¢â¬â e agora ela precisa ficar pra entender por quêÂª. A lacuna criada êÂ© o que segura atêÂ© o fim.')}
${concept('PadrêÂµes de Contrarian Snapback',null,['"Todo mundo faz Xê¢â¬Â¦ aqui estêÂ¡ por que êÂ© uma armadilha."','"VocêÂª acha que precisa de X ê¢â¬â mas precisa de Y."','"Pare de X ê¢â¬â faêÂ§a Y."','"Disseram que Xê¢â¬Â¦ nêÂ£o êÂ©."'])}
${alert('Sem a virada, vira clickbait vazio','O snapback precisa entregar a virada no conteêÂºdo. Prometer "nêÂ£o êÂ© isso que choca" e nêÂ£o ter revelaêÂ§êÂ£o real queima sua reputaêÂ§êÂ£o e a retenêÂ§êÂ£o cai nas prêÂ³ximas vezes.')}
${L.quiz(checks[0])}`}),
L.section({n:5,mod,acc,title:'Os 5 nichos e seus objetivos',inner:
`${lede(mod,5,'O material cobre os <strong>5 nichos mais populares</strong>. Cada um vende um desejo diferente ê¢â¬â e o hook precisa falar com esse desejo. Esta êÂ© a ponte pra Trilha 2.')}
      <div class="space-y-4 mb-6">
        ${[['ê°Å¸Â¤â','AI & Technology','Futuro e medo de ficar pra trêÂ¡s','ameaêÂ§a, espanto, bastidor proibido'],['ê°Å¸âÂ°','FinanêÂ§as & NegêÂ³cios','Atalho e status financeiro','nêÂºmero especêÂ­fico, confissêÂ£o, regra contraintuitiva'],['ê°Å¸âÂª','SaêÂºde & Fitness','Resultado com menos sacrifêÂ­cio','o erro que te trava, o atalho, o mito da indêÂºstria'],['ê°Å¸Å¡â¬','Autodesenvolvimento','Controle e clareza','reposicionar o problema, prometer sistema simples'],['ê¢ÅËê¯Â¸Â','Viagem & Aventura','Desejo e descoberta','lugar secreto, extremo, choque de preêÂ§o']].map(([e,n,o,c])=>`<div class="flex items-start space-x-4"><div class="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-2xl">${e}</div><div class="flex-1 bg-dark-800 rounded-xl p-5 border border-dark-600"><h4 class="font-semibold text-white mb-1">${n}</h4><p class="text-sm text-neutral-400"><strong class="text-emerald-400">Vende:</strong> ${o}. <strong class="text-emerald-400">Hooks têÂ­picos:</strong> ${c}.</p></div></div>`).join('\n        ')}
      </div>
${tip('Mesma fêÂ³rmula, desejo diferente','A fêÂ³rmula êÂ© igual nos 5 nichos. O que muda êÂ© o DESEJO que vocêÂª aperta. Acertar o desejo do nicho êÂ© metade do hook.')}`}),
L.section({n:6,mod,acc,title:'Escolhendo seu nicho e adaptando os hooks',inner:
`${lede(mod,6,'VocêÂª nêÂ£o precisa inventar do zero: pega um hook que jêÂ¡ funciona e adapta pro seu nicho/idioma. Esse êÂ© o atalho que a Trilha 3 automatiza com IA.')}
${svgP(svgAdapt())}
${concept('Como adaptar um hook em 3 passos',null,['<strong>1. Escolha o padrêÂ£o:</strong> medo, contrarian, nêÂºmero, prova ou curiosidade.','<strong>2. Troque o contexto:</strong> mantenha a estrutura, mude o assunto pro seu nicho.','<strong>3. Reescreva as 3 camadas:</strong> frase falada + visual + texto na tela.'])}
      <div class="bg-dark-800 rounded-xl border border-dark-600 p-6 mb-6">
        <h4 class="font-semibold text-white mb-3">Exemplo de adaptaêÂ§êÂ£o (mesmo esqueleto, 3 nichos)</h4>
        <div class="bg-dark-700 rounded-lg p-4 font-mono text-sm space-y-2">
          <p class="text-neutral-400"># Esqueleto: "Most people think Xê¢â¬Â¦ it's not."</p>
          <p class="text-emerald-400">IA: "A maioria acha que IA êÂ© sobre velocidadeê¢â¬Â¦ nêÂ£o êÂ©."</p>
          <p class="text-emerald-400">FinanêÂ§as: "A maioria acha que riqueza vem de trabalhar mais. NêÂ£o vem."</p>
          <p class="text-emerald-400">Fitness: "Todo mundo persegue o tanquinhoê¢â¬Â¦ veja o que buscar."</p>
        </div>
      </div>
${tip('Pronto pra Trilha 2','Agora vocêÂª tem a base: hook, 3 camadas e a fêÂ³rmula. Na Trilha 2 vocêÂª vêÂª os 165 hooks reais, com imagem, agrupados pelos padrêÂµes ê¢â¬â e na Trilha 3 aprende a gerar os seus com IA.')}`}),
  ].join('\n');
  const body=`${L.breadcrumb({acc,trilhaLabel:'Trilha 1',mod})}
${L.moduleHeader({acc,mod,emoji:'ê°Å¸Â§Âª',title:'A fêÂ³rmula e os 5 nichos',desc:'Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback, e o desejo que cada um dos 5 nichos vende.',stats:[{v:'6',k:'TêÂ³picos'},{v:'~30',k:'Minutos'},{v:'Base',k:'NêÂ­vel'},{v:'Teoria',k:'Tipo'}]})}

  <main id="conteudo" class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-ARCKHê-module="${mod}" data-ARCKHê-track="1">
${secs}
${L.moduleSummary({acc,points:[
  '<strong class="text-white">A fêÂ³rmula</strong><span class="text-neutral-400"> ê¢â¬â Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback.</span>',
  '<strong class="text-white">Entre no pico</strong><span class="text-neutral-400"> ê¢â¬â corte o contexto, trave o dedo, vire a expectativa.</span>',
  '<strong class="text-white">5 nichos, 5 desejos</strong><span class="text-neutral-400"> ê¢â¬â mesma fêÂ³rmula, gatilho diferente por nicho.</span>',
  '<strong class="text-white">Adaptar > inventar</strong><span class="text-neutral-400"> ê¢â¬â pegue um esqueleto que funciona e troque o contexto.</span>',
],nextLabel:'Ir para a Trilha 2',nextHref:'../trilha2/index.html'})}
  </main>`;
  return {file:`curso/trilha1/modulo-${mod}.html`,html:L.shell({title:'A fêÂ³rmula e os 5 nichos',depth:2,activeTrack:1,accents:['emerald'],body,extraScript:L.checkScript(checks)})};
}

// ---------- INDEX T1 ----------
function t1Index(){
  const heroSvg = L.svgPanel('emerald', `        <svg viewBox="0 0 800 220" class="w-full h-auto" role="img" aria-label="Fundamentos em 3 mêÂ³dulos: anatomia do hook, as 3 camadas e a fêÂ³rmula com os 5 nichos">
          <defs>
            <linearGradient id="t1hero-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#10b981"/></linearGradient>
            <filter id="t1hero-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <pattern id="t1hero-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r="1.3" fill="#34d399" opacity="0.10"/></pattern>
            <marker id="t1hero-ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 L2,4 Z" fill="#697B93"/></marker>
          </defs>
          <rect x="0" y="0" width="800" height="220" fill="url(#t1hero-grid)"/>
          <g fill="none" stroke="#697B93" stroke-width="2" opacity="0.6"><path class="wf-a" d="M250,110 L290,110" marker-end="url(#t1hero-ah)"/><path class="wf-a" d="M510,110 L550,110" marker-end="url(#t1hero-ah)"/></g>
          <rect x="40" y="70" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1hero-grad)" stroke-width="2"/>
          <text x="145" y="105" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">ê°Å¸Å½Â£ Anatomia</text>
          <text x="145" y="125" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">o que êÂ© um hook</text>
          <g filter="url(#t1hero-glow)"><rect x="295" y="70" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1hero-grad)" stroke-width="2.4"/></g>
          <text x="400" y="105" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">ê°Å¸Â§Â± 3 camadas</text>
          <text x="400" y="125" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">falada êÂ· visual êÂ· texto</text>
          <rect x="550" y="70" width="210" height="80" rx="14" fill="#0e2018" stroke="url(#t1hero-grad)" stroke-width="2"/>
          <text x="655" y="105" text-anchor="middle" fill="#34d399" font-family="Inter,sans-serif" font-weight="600" font-size="14">ê°Å¸Â§Âª FêÂ³rmula</text>
          <text x="655" y="125" text-anchor="middle" fill="#a7f3d0" font-family="Inter,sans-serif" font-size="11">+ os 5 nichos</text>
        </svg>`);

  const modulesMeta = [
    {mod:'1-1',emoji:'ê°Å¸Å½Â£',title:'Anatomia de um hook',sub:'Por que os 3s decidem tudo',dur:'~30 min',
      topics:[['ê°Å¸âÂ¬','O que êÂ© um hook','isca + scroll stop'],['ê°Å¸âÅ ','RetenêÂ§êÂ£o, watch-time, CTR','as mêÂ©tricas do hook'],['ê°Å¸Â§Â ','Pattern interrupt','o cêÂ©rebro para no inesperado'],['ê°Å¸âÂ§','Gancho + tensêÂ£o + promessa','as 3 engrenagens'],['ê°Å¸âË','Por que o algoritmo recompensa','o ciclo de entrega'],['ê°Å¸Å¡Â«','Mitos de iniciante','o que trava criadores']]},
    {mod:'1-2',emoji:'ê°Å¸Â§Â±',title:'As 3 camadas do hook',sub:'Falada êÂ· visual êÂ· texto na tela',dur:'~30 min',
      topics:[['ê°Å¸Â§Â±','As 3 camadas','visêÂ£o geral'],['ê°Å¸âÂ¬','Frase falada','a tensêÂ£o verbal'],['ê°Å¸Å½Â¬','Visual Hook','o que trava o dedo'],['ê°Å¸âÂ¤','Text Hook','o overlay no mudo'],['ê°Å¸ââ','Como se reforêÂ§am','alinhamento das camadas'],['ê°Å¸Å½Â¯','ExercêÂ­cio','monte suas 3 camadas']]},
    {mod:'1-3',emoji:'ê°Å¸Â§Âª',title:'A fêÂ³rmula e os 5 nichos',sub:'Context Lean ê¢â â Scroll Stop ê¢â â Snapback',dur:'~30 min',
      topics:[['ê°Å¸Â§Âª','A fêÂ³rmula','os 3 passos'],['ê¢Åâê¯Â¸Â','Context Lean','corta o contexto'],['ê°Å¸âºâ','Scroll Stop','trava o dedo'],['ê°Å¸ââ','Contrarian Snapback','vira a expectativa'],['ê°Å¸ââê¯Â¸Â','Os 5 nichos','desejo de cada um'],['ê°Å¸Å½âºê¯Â¸Â','Escolher e adaptar','do esqueleto ao seu hook']]},
  ];

  const mapaCards = modulesMeta.map(m=>`        <a href="#modulo-${m.mod}" class="group bg-dark-800 rounded-xl border border-dark-600 hover:border-emerald-500/30 p-5 transition-all">
          <div class="flex items-center justify-between mb-2"><span class="text-emerald-400 font-bold text-sm">${m.mod.replace('-','.')}</span><span class="text-xs text-neutral-500">${m.dur}</span></div>
          <h3 class="font-semibold mb-1 group-hover:text-emerald-400 transition-colors">${m.emoji} ${m.title}</h3>
          <p class="text-xs text-neutral-400">${m.sub}</p>
        </a>`).join('\n');

  const moduleCards = modulesMeta.map(m=>{
    const topics = m.topics.map((t,i)=>L.accordion({acc:'emerald',n:i+1,emoji:t[0],title:t[1],sub:t[2],
      oque:`Conceito-chave do têÂ³pico "${t[1]}", explicado do zero com os termos definidos na hora.`,
      porque:'Faz parte da base que sustenta as Trilhas 2 e 3 ê¢â¬â sem ela, os hooks viram cêÂ³pia sem entendimento.',
      conceitos:t[2]+'.'})).join('\n');
    return L.moduleCard({acc:'emerald',mod:m.mod,dur:m.dur,emoji:m.emoji,title:m.title,desc:m.sub+'.',topics});
  }).join('\n');

  const modals = modulesMeta.map(m=>L.modal({acc:'emerald',mod:m.mod,title:m.title})).join('\n');

  const body=`${L.trilhaHeader({acc:'emerald',n:1,emoji:'ê°Å¸Â§Â­',title:'Fundamentos',desc:'Antes dos 165 hooks: o que êÂ© um hook, as 3 camadas que o compêÂµem e a fêÂ³rmula Context Lean ê¢â â Scroll Stop ê¢â â Contrarian Snapback. Todos os termos definidos do zero.',stats:[{v:'3',k:'MêÂ³dulos'},{v:'18',k:'TêÂ³picos'},{v:'~1h30',k:'DuraêÂ§êÂ£o'},{v:'Base',k:'NêÂ­vel'}]})}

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

  return {file:'curso/trilha1/index.html',html:L.shell({title:'Trilha 1: Fundamentos',depth:2,activeTrack:1,accents:['emerald'],body})};
}

function buildT1(){ return [ t1Index(), mod11(), mod12(), mod13() ]; }
module.exports = { buildT1 };
