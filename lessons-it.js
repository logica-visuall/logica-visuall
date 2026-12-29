const lessonsIt = [
  {
    id: 'potenciacao',
    track: 'base',
    level: 'fácil',
    badge: '2³ = 8',
    title: 'Potenze: come si calcolano',
    desc: 'Base, esponente zero, numeri negativi e scorciatoie rapide.',
    keywords: 'potenza esponente base quadrato cubo negativo zero',
    summary5s: 'Moltiplica la <span class="text-blue-600 font-bold">base</span> per se stessa tante volte quanto indica l’<span class="text-emerald-600 font-bold">esponente</span>.',
    formulaHtml: `<span class="text-blue-600">2</span><sup class="text-emerald-600">3</sup> = <span class="text-blue-600">2</span> × <span class="text-blue-600">2</span> × <span class="text-blue-600">2</span> = <span class="text-indigo-600">8</span>`,
    legend: 'Blu: Base (chi si ripete) • Verde: Esponente (quante volte) • Viola: Potenza (risultato)',
    examples: [
      { q: '3⁴', steps: ['Ripeti il 3 quattro volte: 3 × 3 × 3 × 3', '3 × 3 = 9 e 9 × 9 = 81'], a: '81' },
      { q: '7⁰', steps: ['Regola d’oro: ogni numero diverso da zero elevato a 0 vale 1.'], a: '1' },
      { q: '(-2)³', steps: ['(-2) × (-2) × (-2)', 'Segno: (-) × (-) = (+), e (+) × (-) = (-)'], a: '-8' }
    ],
    shortcuts: [
      'Esponente 0 → dà sempre 1 (purché la base ≠ 0).',
      'Base negativa con esponente pari → positivo; dispari → negativo.',
      'Esponente negativo → capovolgi la frazione e rendi l’esponente positivo.'
    ],
    quizzes: [
      { q: 'Quanto fa 5²?', a: '25 (5 × 5)' },
      { q: 'Quanto fa (-3)²?', a: '9 (pari dà positivo)' },
      { q: 'Quanto fa 10⁰?', a: '1' }
    ],
    simType: 'power'
  },
  {
    id: 'radiciacao',
    track: 'base',
    level: 'fácil',
    badge: '√16 = 4',
    title: 'Radici: come risolverle',
    desc: 'L’operazione inversa della potenza spiegata in modo semplice.',
    keywords: 'radice quadrata cubica indice radicando scomporre',
    summary5s: 'Trova quale numero, moltiplicato per se stesso, dà il <span class="text-indigo-600 font-bold">radicando</span> sotto la radice.',
    formulaHtml: `<sup class="text-emerald-600 text-2xl">2</sup>√<span class="text-indigo-600">16</span> = <span class="text-blue-600">4</span> <span class="text-base text-slate-500 ml-2">(perché 4² = 16)</span>`,
    legend: 'Verde: Indice • Viola: Radicando (numero dentro) • Blu: Radice (risultato)',
    examples: [
      { q: '√49', steps: ['Quale numero × se stesso dà 49?', '7 × 7 = 49'], a: '7' },
      { q: '∛27', steps: ['Quale numero moltiplicato 3 volte dà 27?', '3 × 3 × 3 = 27'], a: '3' },
      { q: '√(9 × 16)', steps: ['Puoi separare: √9 × √16', '3 × 4 = 12'], a: '12' }
    ],
    shortcuts: [
      'Quando non compare l’indice, è 2 (radice quadrata).',
      'Memorizza i quadrati da 1 a 12 (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144).',
      'La radice di un prodotto può diventare prodotto di radici.'
    ],
    quizzes: [
      { q: 'Quanto fa √81?', a: '9' },
      { q: 'Quanto fa ∛8?', a: '2 (2 × 2 × 2 = 8)' },
      { q: 'Quanto fa √100?', a: '10' }
    ],
    simType: 'root'
  },
  {
    id: 'equacao1',
    track: 'base',
    level: 'médio',
    badge: '2x + 4 = 10',
    title: 'Equazioni di 1° grado: come risolverle',
    desc: 'Passo dopo passo visivo per isolare la x senza sbagliare i segni.',
    keywords: 'equazione primo grado x isolare segno bilancia risolvere',
    summary5s: 'Pensa a una <strong>bilancia</strong>: la <span class="text-blue-600 font-bold">x</span> vuole restare sola. Chi cambia lato dell’<span class="text-coral font-bold">=</span> cambia segno.',
    formulaHtml: `<span class="text-blue-600">2x</span> + <span class="text-emerald-600">4</span> = <span class="text-indigo-600">10</span> → <span class="text-blue-600">x</span> = <span class="text-indigo-600">3</span>`,
    legend: '1° togli +4 (diventa −4) • 2° togli ×2 (diventa ÷2)',
    diagramHtml: `
      <div class="grid grid-cols-3 gap-2 text-center text-sm font-mono">
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-[11px] font-sans font-bold text-slate-400 mb-1">PASSO 1</div>
          <div>2x + 4 = 10</div>
          <div class="text-xs text-coral font-sans mt-1">−4 da entrambi i lati</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-[11px] font-sans font-bold text-slate-400 mb-1">PASSO 2</div>
          <div>2x = 6</div>
          <div class="text-xs text-blue-600 font-sans mt-1">÷2 da entrambi i lati</div>
        </div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
          <div class="text-[11px] font-sans font-bold text-emeraldBrand mb-1">RISULTATO</div>
          <div class="font-bold text-navy text-base">x = 3</div>
          <div class="text-xs text-slate-600 font-sans mt-1">2·3 + 4 = 10 ✓</div>
        </div>
      </div>`,
    examples: [
      { q: 'x + 7 = 15', steps: ['Togli 7 da entrambi i lati: x = 15 − 7'], a: 'x = 8' },
      { q: '2x + 4 = 10', steps: ['2x = 10 − 4 → 2x = 6', 'x = 6 ÷ 2'], a: 'x = 3' },
      { q: '5x − 3 = 2x + 9', steps: ['Unisci x: 5x − 2x = 9 + 3', '3x = 12 → x = 4'], a: 'x = 4' }
    ],
    shortcuts: [
      'Somma (+) diventa sottrazione (−) attraversando l’=.',
      'Moltiplicazione (×) diventa divisione (÷) attraversando l’=.',
      'Controlla sempre sostituendo la x all’inizio.'
    ],
    quizzes: [
      { q: 'x − 5 = 9', a: 'x = 14' },
      { q: '3x = 21', a: 'x = 7' },
      { q: '2x − 1 = 5', a: 'x = 3' }
    ],
    simType: 'none'
  },
  {
    id: 'sistemas',
    track: 'base',
    level: 'médio',
    badge: 'x + y = 7',
    title: 'Sistemi di equazioni: come risolverli',
    desc: 'Elimina una lettera sommando le righe come in una normale operazione.',
    keywords: 'sistema equazioni addizione sostituzione x y due incognite',
    summary5s: 'Allinea <span class="text-blue-600 font-bold">x</span> sotto <span class="text-blue-600 font-bold">x</span> e <span class="text-emerald-600 font-bold">y</span> sotto <span class="text-emerald-600 font-bold">y</span>. Se hanno segni opposti, somma per eliminare.',
    formulaHtml: `x + y = 7 &nbsp;+&nbsp; x − y = 3 &nbsp;→&nbsp; 2x = 10`,
    legend: '+y e −y si annullano (diventano 0)',
    diagramHtml: `
      <div class="max-w-sm mx-auto font-mono text-sm bg-white p-4 rounded-xl border border-slate-200 space-y-1">
        <div class="flex justify-between"><span>x</span><span class="text-emerald-600 font-bold">+ y</span><span>= 7</span></div>
        <div class="flex justify-between border-b-2 border-navy pb-2"><span>x</span><span class="text-coral font-bold">− y</span><span>= 3</span></div>
        <div class="flex justify-between pt-2 font-bold text-navy"><span>2x</span><span class="text-slate-400">0</span><span>= 10 → x = 5</span></div>
      </div>`,
    examples: [
      { q: 'x + y = 7 e x − y = 3', steps: ['Somma verticale: 2x = 10 → x = 5', 'Torna indietro: 5 + y = 7 → y = 2'], a: 'x = 5, y = 2' },
      { q: 'y = 2x e x + y = 12', steps: ['Sostituisci y: x + 2x = 12 → x = 4', 'y = 2 × 4'], a: 'x = 4, y = 8' },
      { q: '2x + y = 10 e x + y = 6', steps: ['Sottrai dall’alto al basso: x = 4', '4 + y = 6 → y = 2'], a: 'x = 4, y = 2' }
    ],
    shortcuts: [
      '+y con −y → somma le equazioni.',
      'Incognita già isolata → sostituisci direttamente.',
      'Trovata una lettera, inseriscila nell’equazione più semplice per trovare l’altra.'
    ],
    quizzes: [
      { q: 'x + y = 10 e x − y = 4 → x =', a: '7' },
      { q: 'Nello stesso sistema → y =', a: '3' },
      { q: 'y = 3x e x = 2 → y =', a: '6' }
    ],
    simType: 'none'
  },
  {
    id: 'porcentagem',
    track: 'base',
    level: 'fácil',
    badge: '20% = 0,2',
    title: 'Percentuali: come calcolarle',
    desc: 'Trucco del 10%, proporzione, aumento e sconto rapido.',
    keywords: 'percentuale sconto aumento 10% calcolo mentale',
    summary5s: '<strong>"Per cento"</strong> significa <strong>diviso 100</strong>. Trova il <span class="text-emerald-600 font-bold">10%</span> spostando la virgola di un posto a sinistra.',
    formulaHtml: `<span class="text-blue-600">20%</span> di <span class="text-indigo-600">150</span> = 0,20 × 150 = <span class="text-emerald-600">30</span>`,
    legend: 'Blu: Tasso (%) • Viola: Totale • Verde: Parte trovata',
    examples: [
      { q: '15% di 200 (Trucco del 10%)', steps: ['10% di 200 = 20 (sposta la virgola)', '5% è metà di 10% → 10', 'Somma: 20 + 10'], a: '30' },
      { q: 'Sconto del 20% su 80 €', steps: ['10% di 80 = 8 → 20% = 16', '80 - 16 = 64 (oppure 80 × 0,8)'], a: '64 €' },
      { q: 'Aumento del 10% su 50 €', steps: ['10% di 50 = 5', '50 + 5 = 55 (oppure 50 × 1,1)'], a: '55 €' }
    ],
    shortcuts: [
      '10% → sposta di 1 cifra a sinistra; 1% → sposta di 2 cifre.',
      'Sconto di X% → moltiplica per (1 - X/100). Es: -20% = × 0,80.',
      'Aumento di X% → moltiplica per (1 + X/100). Es: +10% = × 1,10.'
    ],
    quizzes: [
      { q: 'Quanto fa il 10% di 350?', a: '35' },
      { q: 'Quanto fa il 25% di 80?', a: '20 (è un quarto di 80)' },
      { q: '100 € con il 15% di sconto quanto diventano?', a: '85 €' }
    ],
    simType: 'percent'
  },
  {
    id: 'fracoes',
    track: 'base',
    level: 'fácil',
    badge: '½ + ¼',
    title: 'Operazioni con le frazioni',
    desc: 'Somma, moltiplicazione e divisione con frazioni nel modo giusto.',
    keywords: 'frazione frazioni somma sottrazione moltiplicazione divisione mcm denominatore numeratore',
    summary5s: 'Sopra è la <strong>parte</strong>, sotto è il <strong>tutto</strong>. Per sommare basi diverse, trova il denominatore comune; per moltiplicare, vai dritto.',
    formulaHtml: `<span class="frac text-blue-600"><span>1</span><span>2</span></span> + <span class="frac text-emerald-600"><span>1</span><span>4</span></span> = <span class="frac text-indigo-600"><span>3</span><span>4</span></span>`,
    legend: 'Numeratore sopra • Denominatore sotto',
    diagramHtml: `
      <div class="grid grid-cols-3 gap-3 text-center text-xs">
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-1">Somma (stessa base)</div>
          <div class="h-4 rounded bg-slate-100 overflow-hidden flex mb-1">
            <div class="w-1/4 bg-emeraldBrand"></div>
            <div class="w-2/4 bg-blue-500"></div>
          </div>
          <span class="frac"><span>1</span><span>4</span></span> + <span class="frac"><span>2</span><span>4</span></span> = <span class="frac"><span>3</span><span>4</span></span>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-1">Moltiplicazione (dritto)</div>
          <div class="py-1 font-mono"><span class="frac"><span>2</span><span>3</span></span> × <span class="frac"><span>4</span><span>5</span></span> = <span class="frac"><span>8</span><span>15</span></span></div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-1">Divisione (capovolgi 2ª)</div>
          <div class="py-1 font-mono"><span class="frac"><span>3</span><span>4</span></span> ÷ <span class="frac"><span>1</span><span>2</span></span> = <span class="frac"><span>3</span><span>4</span></span> × <span class="frac"><span>2</span><span>1</span></span></div>
        </div>
      </div>`,
    examples: [
      { q: '<span class="frac"><span>1</span><span>2</span></span> + <span class="frac"><span>1</span><span>3</span></span>', steps: ['Base comune 6: <span class="frac"><span>3</span><span>6</span></span> + <span class="frac"><span>2</span><span>6</span></span>'], a: '<span class="frac"><span>5</span><span>6</span></span>' },
      { q: '<span class="frac"><span>2</span><span>3</span></span> × <span class="frac"><span>4</span><span>5</span></span>', steps: ['Sopra 2×4 = 8', 'Sotto 3×5 = 15'], a: '<span class="frac"><span>8</span><span>15</span></span>' },
      { q: '<span class="frac"><span>3</span><span>4</span></span> ÷ <span class="frac"><span>1</span><span>2</span></span>', steps: ['Moltiplica per l’inversa: <span class="frac"><span>3</span><span>4</span></span> × <span class="frac"><span>2</span><span>1</span></span> = <span class="frac"><span>6</span><span>4</span></span>'], a: '<span class="frac"><span>3</span><span>2</span></span>' }
    ],
    shortcuts: [
      'Denominatori uguali → somma solo sopra.',
      'Denominatori diversi → trova mcm o base comune.',
      'Divisione → copia la 1ª e capovolgi la 2ª.'
    ],
    quizzes: [
      { q: '<span class="frac"><span>1</span><span>4</span></span> + <span class="frac"><span>2</span><span>4</span></span>', a: '3/4' },
      { q: '<span class="frac"><span>1</span><span>2</span></span> × <span class="frac"><span>3</span><span>5</span></span>', a: '3/10' },
      { q: '<span class="frac"><span>1</span><span>2</span></span> ÷ <span class="frac"><span>1</span><span>4</span></span>', a: '2' }
    ],
    simType: 'fraction'
  },
  {
    id: 'regra-de-tres',
    track: 'base',
    level: 'médio',
    badge: '2 → 10 | 5 → x',
    title: 'Regola del tre semplice',
    desc: 'Confronta due grandezze in colonne e trova la x senza ricordare formule.',
    keywords: 'regola del tre semplice proporzione diretta inversa croce grandezza',
    summary5s: 'Stessa unità nella stessa colonna. Se <strong>cresce insieme</strong> (diretta), <span class="text-emerald-600 font-bold">moltiplica in croce</span>.',
    formulaHtml: `<span class="frac text-blue-600"><span>2</span><span>5</span></span> = <span class="frac text-emerald-600"><span>10</span><span>x</span></span> → 2x = 50`,
    legend: 'Colonna 1: quantità • Colonna 2: prezzo/tempo',
    diagramHtml: `
      <div class="max-w-md mx-auto grid grid-cols-3 items-center text-center font-mono text-sm bg-white p-4 rounded-xl border border-slate-200">
        <div class="space-y-2">
          <div class="text-[11px] font-sans text-slate-400">QUADERNI</div>
          <div class="font-bold text-blue-600">2</div>
          <div class="font-bold text-blue-600">5</div>
        </div>
        <div class="text-coral font-bold text-lg">✕</div>
        <div class="space-y-2">
          <div class="text-[11px] font-sans text-slate-400">PREZZO (€)</div>
          <div class="font-bold text-emeraldBrand">10</div>
          <div class="font-bold text-indigo-600">x</div>
        </div>
      </div>`,
    examples: [
      { q: '2 quaderni = 10 € → 5 quaderni = x', steps: ['Diretta: 2·x = 5·10', '2x = 50 → x = 25'], a: '25 €' },
      { q: '60 km/h (4h) → 120 km/h (x)', steps: ['Inversa: 120·x = 60·4', 'x = 240 ÷ 120'], a: '2 ore' },
      { q: '3 fogli/s → 5s', steps: ['Diretta: x = 3·5'], a: '15 fogli' }
    ],
    shortcuts: [
      'Più = più o meno = meno → in croce (X).',
      'Più = meno → in riga dritta.',
      'Controlla se la risposta ha senso nella realtà.'
    ],
    quizzes: [
      { q: '4 pani = 6 € → 8 pani =', a: '12 €' },
      { q: '2 muratori = 10 giorni → 4 =', a: '5 giorni' },
      { q: '5 L = 2 secchi → 6 secchi =', a: '15 L' }
    ],
    simType: 'rule3'
  },
  {
    id: 'produtos-notaveis',
    track: 'base',
    level: 'médio',
    badge: '(a + b)²',
    title: 'Prodotti notevoli: quadrato del binomio',
    desc: 'Perché (a + b)² non è mai a² + b² — spiegato in modo indimenticabile.',
    keywords: 'prodotti notevoli quadrato binomio differenza scomposizione',
    summary5s: 'Non dimenticare il termine centrale! È il <strong>doppio prodotto del primo per il secondo</strong> (<span class="text-emerald-600 font-bold">2ab</span>).',
    formulaHtml: `(<span class="text-blue-600">a</span> + <span class="text-indigo-600">b</span>)² = <span class="text-blue-600">a²</span> + <span class="text-emerald-600">2ab</span> + <span class="text-indigo-600">b²</span>`,
    legend: 'Blu: 1° termine • Viola: 2° termine • Verde: Doppio prodotto',
    examples: [
      { q: '(x + 3)²', steps: ['1° al quadrato: x²', '+ 2 × x × 3 = 6x', '+ 2° al quadrato: 3² = 9'], a: 'x² + 6x + 9' },
      { q: '(x - 5)²', steps: ['1° al quadrato: x²', '- 2 × x × 5 = -10x', '+ 2° al quadrato: (-5)² = +25'], a: 'x² - 10x + 25' },
      { q: '(x + 4)(x - 4)', steps: ['Differenza di quadrati: niente termine centrale!', 'x² - 4²'], a: 'x² - 16' }
    ],
    shortcuts: [
      '(a + b)² → tutti i segni sono (+): a² + 2ab + b².',
      '(a - b)² → solo il segno centrale è (-): a² - 2ab + b².',
      '(a + b)(a - b) → il termine centrale sparisce: resta a² - b².'
    ],
    quizzes: [
      { q: 'Sviluppa: (x + 2)²', a: 'x² + 4x + 4' },
      { q: 'Sviluppa: (x - 1)²', a: 'x² - 2x + 1' },
      { q: 'Sviluppa: (x + 3)(x - 3)', a: 'x² - 9' }
    ],
    simType: 'none'
  },
  {
    id: 'pitagoras',
    track: 'base',
    level: 'médio',
    badge: 'a² = b² + c²',
    title: 'Teorema di Pitagora',
    desc: 'La relazione tra i lati di un triangolo rettangolo (con angolo di 90°).',
    keywords: 'pitagora triangolo rettangolo ipotenusa cateto geometria',
    summary5s: 'In ogni <strong>triangolo rettangolo</strong> (90°), il quadrato dell’<span class="text-coral font-bold">ipotenusa (a)</span> è uguale alla somma dei quadrati dei <span class="text-blue-600 font-bold">cateti (b e c)</span>.',
    formulaHtml: `<span class="text-coral">a²</span> = <span class="text-blue-600">b²</span> + <span class="text-emerald-600">c²</span>`,
    legend: 'a = ipotenusa (lato maggiore, opposto a 90°) • b e c = cateti',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 160" fill="none" aria-label="Triangolo rettangolo">
          <polygon points="30,130 175,130 30,30" fill="#009E7A" fill-opacity="0.12" stroke="#211D47" stroke-width="3"/>
          <rect x="30" y="114" width="16" height="16" stroke="#211D47" stroke-width="2" fill="none"/>
          <text x="98" y="150" fill="#211D47" font-size="14" font-weight="bold">b (cateto)</text>
          <text x="4" y="84" fill="#211D47" font-size="14" font-weight="bold">c</text>
          <text x="118" y="72" fill="#FF6B6B" font-size="14" font-weight="bold">a (ip.)</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p>Il <strong>triangolo rettangolo</strong> ha un angolo di <strong>90°</strong> (il quadratino).</p>
          <p>Es.: 3² + 4² = 9 + 16 = 25 → <strong>a = 5</strong>.</p>
        </div>
      </div>`,
    examples: [
      { q: 'Triangolo con cateti 3 e 4', steps: ['a² = 3² + 4² = 25', 'a = √25'], a: '5' },
      { q: 'Triangolo con cateti 6 e 8', steps: ['a² = 36 + 64 = 100', 'a = √100'], a: '10' },
      { q: 'Ipotenusa 13, cateto 5', steps: ['c² = 13² − 5² = 144', 'c = √144'], a: '12' }
    ],
    shortcuts: [
      'Funziona solo nei triangoli con 90°.',
      'Terne classiche: (3, 4, 5) e (5, 12, 13).',
      'Cerchi l’ipotenusa? Somma. Cerchi un cateto? Sottrai.'
    ],
    quizzes: [
      { q: 'Cateti 3 e 4 → ipotenusa =', a: '5' },
      { q: 'Ipotenusa 10, cateto 6 → altro =', a: '8' },
      { q: 'Cateti 9 e 12 → ipotenusa =', a: '15' }
    ],
    simType: 'pythagoras'
  },
  {
    id: 'logaritmo',
    track: 'adv',
    level: 'difícil',
    badge: 'log₂ 8 = 3',
    title: 'Logaritmi: come si fanno',
    desc: 'Scopri l’esponente nascosto in 5 secondi.',
    keywords: 'log logaritmo base argomento esponente',
    summary5s: 'Il logaritmo risponde a una sola domanda: <strong>la <span class="text-blue-600">base</span> elevata a QUANTO dà l’<span class="text-indigo-600">argomento</span>?</strong>',
    formulaHtml: `log<sub class="text-blue-600">2</sub> <span class="text-indigo-600">8</span> = <span class="text-emerald-600">3</span> <span class="text-base text-slate-500 ml-2">(perché 2³ = 8)</span>`,
    legend: 'Blu: Base • Viola: Argomento (obiettivo) • Verde: Risultato (esponente)',
    examples: [
      { q: 'log₂ 16', steps: ['2 elevato a quanto dà 16?', '2 × 2 × 2 × 2 = 16 (4 volte)'], a: '4' },
      { q: 'log₁₀ 1000', steps: ['10 elevato a quanto dà 1000?', 'Conta gli zeri: 3 zeri'], a: '3' },
      { q: 'log₅ 1', steps: ['5 elevato a quanto dà 1?', 'Ogni base ≠ 0 elevata a 0 dà 1'], a: '0' }
    ],
    shortcuts: [
      'log di 1 in qualsiasi base = 0.',
      'log quando base = argomento (es: log₇ 7) = 1.',
      'Senza base scritta? La base è 10.'
    ],
    quizzes: [
      { q: 'Quanto fa log₂ 8?', a: '3' },
      { q: 'Quanto fa log₃ 9?', a: '2' },
      { q: 'Quanto fa log₁₀ 100?', a: '2' }
    ],
    simType: 'log'
  },
  {
    id: 'log-prop',
    track: 'adv',
    level: 'difícil',
    badge: 'log(a·b)',
    title: 'Proprietà dei logaritmi',
    desc: 'Il prodotto diventa somma, la divisione diventa differenza e l’esponente scende davanti.',
    keywords: 'proprieta logaritmi somma differenza cambio base',
    summary5s: 'I logaritmi semplificano i conti: <strong>× diventa +</strong>, <strong>÷ diventa −</strong> e <strong>l’esponente scende davanti</strong>.',
    formulaHtml: `log(<span class="text-blue-600">a</span>·<span class="text-indigo-600">b</span>) = log <span class="text-blue-600">a</span> + log <span class="text-indigo-600">b</span>`,
    legend: 'Blu e Viola: Fattori • Verde: Esponente',
    examples: [
      { q: 'log₂ (4 × 8)', steps: ['Separa in somma: log₂ 4 + log₂ 8', '2 + 3 = 5'], a: '5' },
      { q: 'log₃ (27 ÷ 3)', steps: ['Separa in sottrazione: log₃ 27 - log₃ 3', '3 - 1 = 2'], a: '2' },
      { q: 'log₂ (8⁵)', steps: ['Esponente davanti: 5 × log₂ 8', '5 × 3 = 15'], a: '15' }
    ],
    shortcuts: [
      'Moltiplicazione dentro il log → somma fuori.',
      'Divisione dentro il log → sottrazione fuori.',
      'Esponente dentro il log → scende moltiplicando davanti.'
    ],
    quizzes: [
      { q: 'log(a · b) è uguale a...', a: 'log a + log b' },
      { q: 'log(10²) con l’esponente davanti:', a: '2 · log 10 = 2' },
      { q: 'log(a ÷ b) è uguale a...', a: 'log a - log b' }
    ],
    simType: 'none'
  },
  {
    id: 'funcao-afim',
    track: 'adv',
    level: 'médio',
    badge: 'f(x) = mx + q',
    title: 'Funzione lineare: retta, m e q',
    desc: 'Forma generale, pendenza (m), intercetta su y (q) e zero della funzione.',
    keywords: 'funzione lineare retta coefficiente angolare grafico zero',
    summary5s: 'È una <strong>funzione di 1° grado</strong> il cui grafico è sempre una <strong>retta</strong>: <span class="text-blue-600 font-bold">m</span> inclina e <span class="text-emerald-600 font-bold">q</span> indica dove taglia l’asse y.',
    formulaHtml: `f(x) = <span class="text-blue-600">m</span>x + <span class="text-emerald-600">q</span>`,
    legend: 'm > 0: cresce • m < 0: decresce • f(0) = q',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 150" fill="none" aria-label="Grafico di funzione lineare">
          <line x1="20" y1="125" x2="205" y2="125" stroke="#94a3b8" stroke-width="2"/>
          <line x1="45" y1="15" x2="45" y2="140" stroke="#94a3b8" stroke-width="2"/>
          <line x1="30" y1="120" x2="185" y2="25" stroke="#009E7A" stroke-width="3.5"/>
          <circle cx="45" cy="95" r="5" fill="#FF6B6B"/>
          <text x="56" y="99" fill="#FF6B6B" font-size="13" font-weight="bold">q = f(0)</text>
          <text x="132" y="24" fill="#211D47" font-size="13" font-weight="bold">m &gt; 0 (cresce)</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Zero / radice:</strong> risolvi <code>mx + q = 0</code> → <code>x = −q/m</code>.</p>
          <p><strong>Coefficiente m:</strong> <code>Δy / Δx</code>.</p>
        </div>
      </div>`,
    examples: [
      { q: 'f(x) = 2x + 3 → f(4)', steps: ['2·4 + 3 = 8 + 3'], a: '11' },
      { q: 'Zero di f(x) = 3x − 6', steps: ['3x − 6 = 0 → 3x = 6'], a: 'x = 2' },
      { q: 'f(x) = −x + 5', steps: ['m = −1 (< 0) e taglia y in 5'], a: 'Decrescente; y = 5' }
    ],
    shortcuts: [
      'm > 0 sale; m < 0 scende; m = 0 è costante.',
      'Per trovare dove taglia l’asse y, poni x = 0.',
      'Per trovare dove taglia l’asse x, poni f(x) = 0.'
    ],
    quizzes: [
      { q: 'In f(x) = 5x − 2, dove taglia l’asse y?', a: '−2 (f(0) = −2)' },
      { q: 'In f(x) = −4x + 1, cresce o decresce?', a: 'Decresce (m = −4)' },
      { q: 'Qual è lo zero di f(x) = 2x − 10?', a: '5 (2x = 10)' }
    ],
    simType: 'none'
  },
  {
    id: 'funcao-quadratica',
    track: 'adv',
    level: 'difícil',
    badge: 'ax² + bx + c',
    title: 'Funzione quadratica e formula risolutiva',
    desc: 'Coefficienti, parabola, delta, radice doppia e somma e prodotto.',
    keywords: 'funzione secondo grado quadratica parabola delta vertice radici somma prodotto',
    summary5s: 'Forma generale <strong>f(x) = ax² + bx + c</strong> (a ≠ 0). Il <span class="text-coral font-bold">Δ</span> indica quante radici reali esistono; <span class="text-blue-600 font-bold">a</span> definisce la concavità.',
    formulaHtml: `x = <span class="frac text-navy"><span>−b ± √Δ</span><span>2a</span></span> &nbsp;|&nbsp; <span class="text-coral">Δ = b² − 4ac</span>`,
    legend: 'Δ > 0: 2 radici • Δ = 0: radice doppia • Δ < 0: nessuna reale',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 150" fill="none" aria-label="Parabola con radici e vertice">
          <line x1="15" y1="95" x2="205" y2="95" stroke="#94a3b8" stroke-width="2"/>
          <path d="M 35 20 Q 110 175 185 20" stroke="#211D47" stroke-width="3.5" fill="none"/>
          <circle cx="65" cy="95" r="4.5" fill="#009E7A"/>
          <circle cx="155" cy="95" r="4.5" fill="#009E7A"/>
          <circle cx="110" cy="128" r="4.5" fill="#FF6B6B"/>
          <text x="56" y="114" fill="#009E7A" font-size="11" font-weight="bold">x₁</text>
          <text x="148" y="114" fill="#009E7A" font-size="11" font-weight="bold">x₂</text>
          <text x="122" y="134" fill="#FF6B6B" font-size="11" font-weight="bold">Vertice</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Coefficienti:</strong> a (x²), b (x), c (termine noto).</p>
          <p><strong>Somma e prodotto:</strong> S = −b/a • P = c/a.</p>
        </div>
      </div>`,
    examples: [
      { q: 'x² − 5x + 6 = 0 (a=1, b=−5, c=6)', steps: ['Δ = 25 − 24 = 1', 'x = (5 ± 1)/2'], a: 'x = 3 e x = 2' },
      { q: 'x² + 2x + 1 = 0 (radice doppia)', steps: ['Δ = 2² − 4·1·1 = 0', 'x = (−2 ± 0)/2'], a: 'x = −1 (doppia)' },
      { q: 'Somma e prodotto di x² − 7x + 10 = 0', steps: ['S = −(−7)/1 = 7', 'P = 10/1 = 10'], a: 'Radici 2 e 5' }
    ],
    shortcuts: [
      'Δ = 0 significa che la parabola tocca l’asse x in un solo punto.',
      'Usa somma e prodotto per controllare radici intere in pochi secondi.',
      'xᵥ = −b / (2a) trova l’asse di simmetria del vertice.'
    ],
    quizzes: [
      { q: 'Quando Δ = 0, cosa succede alle radici?', a: 'C’è una radice doppia (la parabola è tangente all’asse x)' },
      { q: 'In 3x² − 2x + 5 = 0, chi è b?', a: '−2 (con il segno)' },
      { q: 'Se a < 0, il vertice è massimo o minimo?', a: 'Massimo (parabola rivolta verso il basso)' }
    ],
    simType: 'none'
  },
  {
    id: 'trigonometria',
    track: 'adv',
    level: 'difícil',
    badge: 'sen • cos • tg',
    title: 'Rapporti trigonometrici (triangolo rettangolo)',
    desc: 'Seno, coseno e tangente con trucco chiaro per non scambiare i cateti.',
    keywords: 'trigonometria seno coseno tangente cateto opposto adiacente ipotenusa',
    summary5s: 'Rispetto all’angolo θ: <strong>sen</strong> = CO/IP, <strong>cos</strong> = CA/IP e <strong>tg</strong> = <span class="text-coral font-bold">CO/CA</span>.',
    formulaHtml: `sen = <span class="frac text-emerald-600"><span>CO</span><span>IP</span></span> &nbsp; cos = <span class="frac text-blue-600"><span>CA</span><span>IP</span></span> &nbsp; tg = <span class="frac text-coral"><span>CO</span><span>CA</span></span>`,
    legend: 'CO = cateto opposto • CA = cateto adiacente • IP = ipotenusa',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 155" fill="none" aria-label="Triangolo rettangolo con angolo theta">
          <polygon points="30,128 180,128 30,28" fill="#211D47" fill-opacity="0.06" stroke="#211D47" stroke-width="3"/>
          <rect x="30" y="112" width="16" height="16" stroke="#211D47" stroke-width="2" fill="none"/>
          <path d="M 152 128 A 28 28 0 0 0 144 106" stroke="#FF6B6B" stroke-width="2.5" fill="none"/>
          <text x="148" y="118" fill="#FF6B6B" font-size="13" font-weight="bold">θ</text>
          <text x="84" y="148" fill="#211D47" font-size="12" font-weight="bold">CA</text>
          <text x="10" y="82" fill="#009E7A" font-size="12" font-weight="bold">CO</text>
          <text x="122" y="68" fill="#211D47" font-size="12" font-weight="bold">IP</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>CO = opposto</strong> all’angolo; <strong>CA = adiacente</strong> (non ipotenusa).</p>
          <p><strong>tg θ = CO / CA</strong> (non dipende dall’ipotenusa).</p>
        </div>
      </div>`,
    examples: [
      { q: 'CO = 3, IP = 5 → sen θ', steps: ['3 / 5'], a: '<span class="frac"><span>3</span><span>5</span></span> (0,6)' },
      { q: 'CA = 4, IP = 5 → cos θ', steps: ['4 / 5'], a: '<span class="frac"><span>4</span><span>5</span></span> (0,8)' },
      { q: 'CO = 6, CA = 8 → tg θ', steps: ['6 / 8 semplifica per 2'], a: '<span class="frac"><span>3</span><span>4</span></span>' }
    ],
    shortcuts: [
      'tg = CO su CA (senza ipotenusa).',
      'sen(30°) = cos(60°) = 1/2.',
      'tg(θ) = sen(θ) / cos(θ).'
    ],
    quizzes: [
      { q: 'Quale rapporto usa CO e CA?', a: 'Tangente (tg)' },
      { q: 'Qual è il valore di sen(30°)?', a: '1/2 (0,5)' },
      { q: 'Quali rapporti hanno l’ipotenusa al denominatore?', a: 'Seno e coseno (CO/IP e CA/IP)' }
    ],
    simType: 'none'
  },
  {
    id: 'pa',
    track: 'adv',
    level: 'médio',
    badge: 'aₙ = a₁ + (n−1)d',
    title: 'Progressione aritmetica (PA)',
    desc: 'Termine generale, ragione e somma dei termini passo dopo passo.',
    keywords: 'pa progressione aritmetica ragione termine generale somma successione',
    summary5s: 'Ogni termine nasce sommando <span class="text-emerald-600 font-bold">d</span> al precedente. Per trovare qualsiasi termine, conta quanti salti di <strong>d</strong> mancano (<strong>n − 1</strong>).',
    formulaHtml: `aₙ = <span class="text-blue-600">a₁</span> + (n − 1)·<span class="text-emerald-600">d</span>`,
    legend: 'a₁ = 1° termine • d = ragione (a₂ − a₁) • n = posizione',
    diagramHtml: `
      <div class="max-w-lg mx-auto font-mono text-sm bg-white p-4 rounded-xl border border-slate-200">
        <div class="flex flex-wrap items-center justify-center gap-2">
          <span class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold">2</span>
          <span class="text-xs text-emeraldBrand font-bold">+3 →</span>
          <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-navy font-bold">5</span>
          <span class="text-xs text-emeraldBrand font-bold">+3 →</span>
          <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-navy font-bold">8</span>
          <span class="text-xs text-emeraldBrand font-bold">+3 →</span>
          <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-navy font-bold">11</span>
        </div>
        <div class="text-center text-xs text-slate-500 font-sans mt-2">
          Somma degli n termini: Sₙ = <span class="frac text-navy"><span>(a₁ + aₙ) · n</span><span>2</span></span>
        </div>
      </div>`,
    examples: [
      { q: 'PA (2, 5, 8, ...): 10° termine', steps: ['d = 3; a₁₀ = 2 + (10 − 1)·3 = 2 + 27'], a: '29' },
      { q: 'Ragione di (20, 15, 10, ...)', steps: ['a₂ − a₁ = 15 − 20'], a: 'd = −5' },
      { q: 'Somma dei primi 5 di (1, 3, 5, 7, 9)', steps: ['a₁ = 1, a₅ = 9, n = 5', 'S₅ = (1 + 9) · 5 / 2 = 10 · 5 / 2 = 50 / 2'], a: '25' }
    ],
    shortcuts: [
      'Per trovare d, fai sempre il termine successivo meno il precedente.',
      'd > 0 = crescente; d < 0 = decrescente; d = 0 = costante.',
      'Nella somma, accoppia gli estremi (1° con ultimo).'
    ],
    quizzes: [
      { q: 'In (4, 8, 12, ...), qual è la ragione?', a: '4 (8 − 4 = 4)' },
      { q: 'Qual è il 3° termine se a₁ = 10 e d = −2?', a: '6 (10, 8, 6)' },
      { q: 'Somma di (2, 4, 6)?', a: '12 ((2 + 6) · 3 / 2 = 24 / 2)' }
    ],
    simType: 'none'
  },
  {
    id: 'mmc-mdc',
    track: 'base',
    level: 'fácil',
    badge: 'mcm • MCD',
    title: 'mcm e MCD: cosa significano e quando usarli',
    desc: 'Minimo comune multiplo e massimo comun divisore spiegati senza imparare a memoria.',
    keywords: 'mcm mcd minimo comune multiplo massimo comun divisore scomposizione primi',
    summary5s: '<strong>mcm</strong> = multiplo più piccolo in comune (per sincronizzare). <strong>MCD</strong> = divisore più grande in comune (per dividere in parti uguali).',
    formulaHtml: `<span class="text-emerald-600">mcm</span> (multiplo comune) &nbsp;|&nbsp; <span class="text-blue-600">MCD</span> (divisore comune)`,
    legend: 'Multiplo = verso l’alto (tabellina) • Divisore = verso il basso (dividere)',
    diagramHtml: `
      <div class="max-w-lg mx-auto grid sm:grid-cols-2 gap-3 text-xs bg-white p-4 rounded-xl border border-slate-200">
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
          <div class="font-bold text-emeraldBrand text-sm mb-1">mcm — Minimo Comune Multiplo</div>
          <p class="text-slate-700 mb-1">Il più piccolo risultato in comune nelle tabelline.</p>
          <p class="font-mono text-navy">12: 12, 24, <strong>36</strong>…<br>18: 18, <strong>36</strong>…</p>
        </div>
        <div class="p-3 rounded-xl bg-blue-50 border border-blue-200">
          <div class="font-bold text-blue-600 text-sm mb-1">MCD — Massimo Comun Divisore</div>
          <p class="text-slate-700 mb-1">Il più grande numero che divide tutti senza resto.</p>
          <p class="font-mono text-navy">12: 1, 2, 3, 4, <strong>6</strong>, 12<br>18: 1, 2, 3, <strong>6</strong>, 9, 18</p>
        </div>
      </div>`,
    examples: [
      { q: 'mcm(6, 8)', steps: ['Multipli di 6: 6, 12, 18, 24...', 'Multipli di 8: 8, 16, 24...'], a: '24' },
      { q: 'MCD(12, 18)', steps: ['Divisori comuni: 1, 2, 3, 6 → il maggiore è 6'], a: '6' },
      { q: 'Frazioni 1/6 + 1/4', steps: ['mcm(6, 4) = 12 per eguagliare i denominatori'], a: '5/12' }
    ],
    shortcuts: [
      'Incontri, cicli o frazioni → mcm.',
      'Dimensione massima uguale senza resti → MCD.',
      'Nella scomposizione simultanea: il MCD usa solo i primi che dividono tutti.'
    ],
    quizzes: [
      { q: 'mcm di 4 e 6?', a: '12 (minimo comune multiplo)' },
      { q: 'MCD di 15 e 20?', a: '5 (massimo comun divisore)' },
      { q: 'Quale si usa per sommare frazioni con basi diverse?', a: 'mcm' }
    ],
    simType: 'none'
  },
  {
    id: 'decimais-dizimas',
    track: 'base',
    level: 'fácil',
    badge: '0,333... = ⅓',
    title: 'Numeri decimali e periodici',
    desc: 'Virgola allineata, moltiplicazione per 10/100 e ritorno alla frazione.',
    keywords: 'decimale decimali virgola periodico frazione generatrice',
    summary5s: 'Sono numeri con la virgola che rappresentano parti di 1. In somma/sottrazione, <strong>allinea la virgola</strong>; nei periodici un blocco si ripete all’infinito.',
    formulaHtml: `0,<span class="text-emerald-600 font-bold">3</span>33... = <span class="frac text-blue-600"><span>1</span><span>3</span></span> &nbsp;|&nbsp; 0,25 = <span class="frac text-indigo-600"><span>1</span><span>4</span></span>`,
    legend: 'Periodo = blocco che si ripete all’infinito',
    diagramHtml: `
      <div class="max-w-md mx-auto font-mono text-sm bg-white p-4 rounded-xl border border-slate-200 text-center space-y-1">
        <div class="text-xs font-sans text-slate-400">SCORCIATOIA PERIODICO SEMPLICE</div>
        <div>0,777... → <span class="frac text-emeraldBrand"><span>7</span><span>9</span></span></div>
        <div>0,1212... → <span class="frac text-blue-600"><span>12</span><span>99</span></span> = <span class="frac text-navy"><span>4</span><span>33</span></span></div>
      </div>`,
    examples: [
      { q: '1,25 + 0,8', steps: ['Allinea virgola: 1,25 + 0,80'], a: '2,05' },
      { q: '0,4 × 0,3', steps: ['4 × 3 = 12', 'Somma 1 + 1 = 2 cifre decimali'], a: '0,12' },
      { q: 'Frazione generatrice di 0,555...', steps: ['Una cifra che si ripete → 5/9'], a: '5/9' }
    ],
    shortcuts: [
      'Aggiungi zeri a destra per non sbagliare i calcoli con la virgola.',
      'Moltiplicare per 100 sposta di 2 cifre a destra.',
      'Periodico semplice con 1 cifra che si ripete: mettila su 9.'
    ],
    quizzes: [
      { q: 'Quanto fa 2,5 − 0,75?', a: '1,75' },
      { q: '0,5 in frazione ridotta ai minimi termini?', a: '1/2' },
      { q: 'Quanto fa 0,2 × 0,5?', a: '0,1 (0,10)' }
    ],
    simType: 'none'
  },
  {
    id: 'razao-proporcao',
    track: 'base',
    level: 'fácil',
    badge: 'a/b = c/d',
    title: 'Rapporto e proporzione',
    desc: 'Differenza tra rapporto e proporzione, medi ed estremi e scale.',
    keywords: 'rapporto proporzione scala densita velocita media medi estremi',
    summary5s: 'Il <strong>rapporto</strong> è una divisione tra due grandezze. La <strong>proporzione</strong> è l’uguaglianza tra due rapporti (prodotto degli estremi = prodotto dei medi).',
    formulaHtml: `<span class="frac text-coral"><span>a</span><span>b</span></span> = <span class="frac text-blue-600"><span>c</span><span>d</span></span> → <span class="text-coral">a·d</span> = <span class="text-blue-600">b·c</span>`,
    legend: 'Estremi: a e d (punte) • Medi: b e c (centro)',
    diagramHtml: `
      <div class="max-w-lg mx-auto bg-white p-4 rounded-xl border border-slate-200 text-center space-y-2">
        <div class="font-mono text-base font-bold">
          <span class="text-coral">2</span> : <span class="text-blue-600">4</span> = <span class="text-blue-600">3</span> : <span class="text-coral">6</span>
        </div>
        <div class="flex justify-center gap-6 text-xs">
          <span class="px-2.5 py-1 rounded bg-red-50 text-coral font-bold">Estremi: 2 e 6 (2×6 = 12)</span>
          <span class="px-2.5 py-1 rounded bg-blue-50 text-blue-600 font-bold">Medi: 4 e 3 (4×3 = 12)</span>
        </div>
      </div>`,
    examples: [
      { q: '[RAPPORTO] Velocità di 180 km in 3 h', steps: ['Una sola divisione: 180 ÷ 3'], a: '60 km/h' },
      { q: '[PROPORZIONE] Scala 1 : 1000 → 2 cm sulla mappa', steps: ['1/1000 = 2/x → 1·x = 1000·2'], a: '2000 cm (20 m)' },
      { q: '[PROPORZIONE] x/6 = 2/3', steps: ['Estremi = medi: 3x = 12 → x = 4'], a: '4' }
    ],
    shortcuts: [
      'Un solo confronto tra due grandezze = rapporto. Due rapporti uguali = proporzione.',
      'Converti tutto nella stessa unità prima di scrivere il rapporto.',
      'In una proporzione, moltiplica estremi e medi per trovare il termine mancante.'
    ],
    quizzes: [
      { q: 'Rapporto tra 12 e 4?', a: '3 (12 ÷ 4)' },
      { q: 'Se x/5 = 4/10, quanto vale x?', a: '2 (10x = 20)' },
      { q: 'In 2/4 = 3/6, quali sono i medi?', a: '4 e 3' }
    ],
    simType: 'none'
  },
  {
    id: 'areas-planas',
    track: 'base',
    level: 'fácil',
    badge: 'Layout Visivo',
    title: 'Aree di figure piane',
    desc: 'Ogni figura con il proprio disegno e gli elementi identificati.',
    keywords: 'area aree geometria piana triangolo trapezio cerchio pi raggio rettangolo',
    summary5s: 'L’area misura lo <strong>spazio interno</strong>. Ogni figura ha la sua formula legata agli elementi del disegno (base, altezza, raggio).',
    formulaHtml: `A = <span class="text-navy">spazio interno</span>`,
    legend: 'L’altezza (h) forma sempre 90° con la base',
    diagramHtml: `
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="p-4 rounded-2xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-2">Rettangolo / Quadrato — A = b · h</div>
          <svg class="w-full h-28" viewBox="0 0 220 110" fill="none">
            <rect x="35" y="20" width="145" height="65" fill="#009E7A" fill-opacity="0.16" stroke="#211D47" stroke-width="2.5"/>
            <text x="102" y="102" fill="#211D47" font-size="13" font-weight="bold">base (b)</text>
            <text x="186" y="57" fill="#FF6B6B" font-size="13" font-weight="bold">h</text>
          </svg>
        </div>
        <div class="p-4 rounded-2xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-2">Triangolo — A = (b · h) / 2</div>
          <svg class="w-full h-28" viewBox="0 0 220 110" fill="none">
            <polygon points="30,88 185,88 95,18" fill="#3B82F6" fill-opacity="0.16" stroke="#211D47" stroke-width="2.5"/>
            <line x1="95" y1="18" x2="95" y2="88" stroke="#FF6B6B" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="100" y="58" fill="#FF6B6B" font-size="13" font-weight="bold">h</text>
            <text x="100" y="104" fill="#211D47" font-size="13" font-weight="bold">base (b)</text>
          </svg>
        </div>
        <div class="p-4 rounded-2xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-2">Trapezio — A = ((B + b) · h) / 2</div>
          <svg class="w-full h-28" viewBox="0 0 220 110" fill="none">
            <polygon points="25,88 195,88 155,22 65,22" fill="#F59E0B" fill-opacity="0.18" stroke="#211D47" stroke-width="2.5"/>
            <line x1="110" y1="22" x2="110" y2="88" stroke="#FF6B6B" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="98" y="16" fill="#211D47" font-size="12" font-weight="bold">b</text>
            <text x="105" y="104" fill="#211D47" font-size="12" font-weight="bold">B</text>
            <text x="116" y="58" fill="#FF6B6B" font-size="12" font-weight="bold">h</text>
          </svg>
        </div>
        <div class="p-4 rounded-2xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-2">Cerchio — A = π · r²</div>
          <svg class="w-full h-28" viewBox="0 0 220 110" fill="none">
            <circle cx="110" cy="55" r="38" fill="#009E7A" fill-opacity="0.14" stroke="#211D47" stroke-width="2.5"/>
            <line x1="110" y1="55" x2="148" y2="55" stroke="#FF6B6B" stroke-width="2.5"/>
            <circle cx="110" cy="55" r="3" fill="#211D47"/>
            <text x="122" y="48" fill="#FF6B6B" font-size="13" font-weight="bold">r</text>
          </svg>
        </div>
      </div>`,
    examples: [
      { q: 'Triangolo: b = 10, h = 6', steps: ['(10 × 6) ÷ 2 = 30'], a: '30' },
      { q: 'Cerchio: r = 3', steps: ['π × 3²'], a: '9π' },
      { q: 'Trapezio: B = 10, b = 6, h = 4', steps: ['(10 + 6) × 4 ÷ 2 = 16 × 2'], a: '32' }
    ],
    shortcuts: [
      'Un lato inclinato non è mai l’altezza.',
      'Diametro = 2 × raggio.',
      'L’area ha sempre l’unità al quadrato (cm², m²).'
    ],
    quizzes: [
      { q: 'Area di un rettangolo 8 × 5?', a: '40 (b · h)' },
      { q: 'Area di un triangolo b = 6, h = 4?', a: '12 ((6·4)/2)' },
      { q: 'Se il diametro = 10, qual è il raggio?', a: '5 (10 ÷ 2)' }
    ],
    simType: 'none'
  },
  {
    id: 'angulos-paralelas',
    track: 'base',
    level: 'fácil',
    badge: 'Mappa Visiva',
    title: 'Angoli e rette parallele',
    desc: 'Layout visivo per opposti al vertice, supplementari, corrispondenti e alterni.',
    keywords: 'angoli parallele trasversale opposti vertice supplementari alterni corrispondenti',
    summary5s: 'In due parallele tagliate da una trasversale esistono solo <strong>due valori</strong> di angolo: quelli uguali tra loro e i supplementari (sommano 180°).',
    formulaHtml: `α + β = <span class="text-emerald-600">180°</span> &nbsp;|&nbsp; Opposti al vertice = uguali`,
    legend: 'Rosso: angoli uguali • Blu: supplementari al rosso',
    diagramHtml: `
      <div class="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
        <svg class="w-full h-40" viewBox="0 0 360 150" fill="none" aria-label="Parallele r e s tagliate da trasversale t">
          <line x1="25" y1="42" x2="335" y2="42" stroke="#211D47" stroke-width="3"/>
          <line x1="25" y1="108" x2="335" y2="108" stroke="#211D47" stroke-width="3"/>
          <line x1="95" y1="12" x2="255" y2="138" stroke="#009E7A" stroke-width="3"/>
          <text x="155" y="34" fill="#FF6B6B" font-size="14" font-weight="bold">α</text>
          <text x="122" y="60" fill="#2563EB" font-size="14" font-weight="bold">β</text>
          <text x="208" y="100" fill="#FF6B6B" font-size="14" font-weight="bold">α (alterno)</text>
          <text x="175" y="128" fill="#2563EB" font-size="14" font-weight="bold">β</text>
        </svg>
        <div class="grid sm:grid-cols-3 gap-2 text-xs text-center">
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Opposti al vertice:</strong> incrociano a X e sono uguali</div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Alterni interni:</strong> formano una "Z" (uguali)</div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Supplementari:</strong> α + β = 180°</div>
        </div>
      </div>`,
    examples: [
      { q: 'Complementare di 35°', steps: ['90° − 35°'], a: '55°' },
      { q: 'Supplementare di 120°', steps: ['180° − 120°'], a: '60°' },
      { q: 'Triangolo con 50° e 70°', steps: ['180° − (50° + 70°)'], a: '60°' }
    ],
    shortcuts: [
      'Complementare = 90°; Supplementare = 180°.',
      'Somma degli angoli interni di un triangolo = 180°.',
      'Con parallele + trasversale, ogni coppia è uguale o somma 180°.'
    ],
    quizzes: [
      { q: 'Supplementare di 100°?', a: '80° (180 − 100)' },
      { q: 'Complementare di 60°?', a: '30° (90 − 60)' },
      { q: '3° angolo di un triangolo (40° e 90°)?', a: '50° (180 − 130)' }
    ],
    simType: 'none'
  },
  {
    id: 'pg',
    track: 'adv',
    level: 'médio',
    badge: 'aₙ = a₁ · qⁿ⁻¹',
    title: 'Progressione geometrica (PG)',
    desc: 'Moltiplicazione successiva, ragione negativa e somma finita.',
    keywords: 'pg progressione geometrica ragione termine generale somma finita negativa',
    summary5s: 'Ogni termine nasce <strong>moltiplicando il precedente</strong> per q. Se <span class="text-coral font-bold">q &lt; 0</span>, i segni si alternano (+, −, +, −).',
    formulaHtml: `aₙ = <span class="text-emerald-600">a₁</span> · <span class="text-blue-600">q</span><sup class="text-navy">n−1</sup> &nbsp;|&nbsp; Sₙ = <span class="frac text-navy"><span>a₁(qⁿ − 1)</span><span>q − 1</span></span>`,
    legend: 'q = a₂ / a₁ • La somma finita vale per q ≠ 1',
    diagramHtml: `
      <div class="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-center">
        <div class="flex flex-wrap items-center justify-center gap-2 font-mono text-sm">
          <span class="px-3 py-1 rounded bg-blue-50 text-blue-700 font-bold">2</span>
          <span class="text-xs text-emeraldBrand font-bold">×(−2)→</span>
          <span class="px-3 py-1 rounded bg-red-50 text-coral font-bold">−4</span>
          <span class="text-xs text-emeraldBrand font-bold">×(−2)→</span>
          <span class="px-3 py-1 rounded bg-blue-50 text-blue-700 font-bold">8</span>
          <span class="text-xs text-emeraldBrand font-bold">×(−2)→</span>
          <span class="px-3 py-1 rounded bg-red-50 text-coral font-bold">−16</span>
        </div>
        <p class="text-xs text-slate-600">Una ragione negativa alterna il segno a ogni passo.</p>
      </div>`,
    examples: [
      { q: 'PG (2, 6, 18, ...): 4° termine', steps: ['q = 3; a₄ = 2 · 3³ = 2 · 27'], a: '54' },
      { q: 'PG con a₁ = 3 e q = −2 (primi 3)', steps: ['3, −6, 12 (alterna segno)'], a: '3, −6, 12' },
      { q: 'Somma dei primi 4 di (2, 4, 8, 16)', steps: ['S₄ = 2·(2⁴ − 1) / (2 − 1) = 2·15 / 1'], a: '30' }
    ],
    shortcuts: [
      'q negativo alterna i segni; se |q| > 1, il valore assoluto cresce.',
      'Nella somma finita, controlla di aver usato n (numero di termini) all’esponente.',
      'Per trovare q, dividi un termine per il precedente.'
    ],
    quizzes: [
      { q: 'Ragione di (5, 15, 45)?', a: '3 (15 ÷ 5)' },
      { q: 'Segno del 2° termine se a₁ = 4 e q = −3?', a: 'Negativo (−12)' },
      { q: 'Somma di (1, 2, 4)?', a: '7 (1 + 2 + 4)' }
    ],
    simType: 'none'
  },
  {
    id: 'funcao-exponencial',
    track: 'adv',
    level: 'difícil',
    badge: 'f(x) = aˣ',
    title: 'Funzione esponenziale',
    desc: 'Condizioni della base, grafici crescente/decrescente ed esponente zero.',
    keywords: 'funzione esponenziale crescita decadimento base equazione esponenziale zero',
    summary5s: 'La variabile sta all’<strong>esponente</strong>. Richiede <span class="text-blue-600 font-bold">a &gt; 0</span> e <span class="text-coral font-bold">a ≠ 1</span>; ogni curva passa per (0, 1).',
    formulaHtml: `f(x) = <span class="text-blue-600">a</span><sup class="text-emerald-600">x</sup> &nbsp;<span class="text-sm text-slate-500">(a &gt; 0 e a ≠ 1)</span>`,
    legend: 'a > 1: cresce • 0 < a < 1: decresce',
    diagramHtml: `
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-xs font-bold text-emeraldBrand mb-1">Crescente (a &gt; 1)</div>
          <svg class="w-full h-28" viewBox="0 0 200 110" fill="none">
            <line x1="15" y1="90" x2="185" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="45" y1="12" x2="45" y2="100" stroke="#94a3b8" stroke-width="1.5"/>
            <path d="M 20 88 Q 100 84 175 18" stroke="#009E7A" stroke-width="3" fill="none"/>
            <circle cx="45" cy="70" r="4" fill="#FF6B6B"/>
            <text x="53" y="68" fill="#FF6B6B" font-size="11" font-weight="bold">(0,1)</text>
          </svg>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-xs font-bold text-coral mb-1">Decrescente (0 &lt; a &lt; 1)</div>
          <svg class="w-full h-28" viewBox="0 0 200 110" fill="none">
            <line x1="15" y1="90" x2="185" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="45" y1="12" x2="45" y2="100" stroke="#94a3b8" stroke-width="1.5"/>
            <path d="M 25 18 Q 95 82 180 88" stroke="#FF6B6B" stroke-width="3" fill="none"/>
            <circle cx="45" cy="70" r="4" fill="#211D47"/>
            <text x="53" y="68" fill="#211D47" font-size="11" font-weight="bold">(0,1)</text>
          </svg>
        </div>
      </div>`,
    examples: [
      { q: '2ˣ = 32', steps: ['32 = 2⁵ → x = 5'], a: 'x = 5' },
      { q: 'f(x) = 3ˣ → f(0)', steps: ['3⁰ = 1 perché 3¹ ÷ 3¹ = 3¹⁻¹ = 3⁰ = 1'], a: '1' },
      { q: 'f(x) = (1/2)ˣ', steps: ['0 < 1/2 < 1'], a: 'Decrescente' }
    ],
    shortcuts: [
      'La base non può essere 1 (1ˣ è costante) né negativa/zero.',
      'Ogni numero ≠ 0 elevato a 0 dà 1.',
      'Stesse basi? Tagliale e risolvi gli esponenti.'
    ],
    quizzes: [
      { q: 'Perché a ≠ 1?', a: 'Perché 1ˣ sarebbe costante, non esponenziale' },
      { q: 'Quanto fa 3⁰?', a: '1' },
      { q: 'In 5ˣ = 25, quanto vale x?', a: '2 (5² = 25)' }
    ],
    simType: 'none'
  },
  {
    id: 'combinatoria',
    track: 'adv',
    level: 'difícil',
    badge: 'PFC • P • C',
    title: 'Calcolo combinatorio: principio moltiplicativo, permutazioni e combinazioni',
    desc: 'Quando l’ordine conta, quando non conta e come gestire le ripetizioni.',
    keywords: 'combinatorio principio moltiplicativo permutazione disposizione combinazione ripetizione',
    summary5s: 'Il <strong>principio moltiplicativo</strong> moltiplica le scelte. La <strong>permutazione</strong> cambia l’ordine (conta). La <strong>combinazione</strong> sceglie gruppi (l’ordine non conta).',
    formulaHtml: `C<sub>n,k</sub> = <span class="frac text-navy"><span>n!</span><span>k!(n−k)!</span></span> &nbsp;|&nbsp; P<sub>n</sub> = n!`,
    legend: 'L’ordine conta → Permutazione/Disposizione • Non conta → Combinazione',
    diagramHtml: `
      <div class="grid sm:grid-cols-3 gap-2 text-xs bg-white p-4 rounded-xl border border-slate-200">
        <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <div class="font-bold text-navy mb-1">Principio moltiplicativo</div>
          <p>3 magliette × 2 pantaloni = <strong>6</strong> look.</p>
        </div>
        <div class="p-3 rounded-lg bg-blue-50 border border-blue-200">
          <div class="font-bold text-blue-700 mb-1">Permutazione (l’ordine conta)</div>
          <p>Password 12 ≠ 21. P₃ = 3! = <strong>6</strong>.</p>
        </div>
        <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
          <div class="font-bold text-emeraldBrand mb-1">Combinazione (l’ordine non conta)</div>
          <p>Coppia {Ana, Bia} = {Bia, Ana}. C₃,₂ = <strong>3</strong>.</p>
        </div>
      </div>`,
    examples: [
      { q: '3 magliette e 4 pantaloni', steps: ['3 × 4'], a: '12' },
      { q: 'Anagrammi di "CASA" (A ripetuta)', steps: ['4! ÷ 2! = 24 ÷ 2'], a: '12' },
      { q: 'Scegliere 2 su 4 studenti (senza ordine)', steps: ['4! ÷ (2! · 2!) = 24 ÷ 4'], a: '6' }
    ],
    shortcuts: [
      'Dividi per k! solo quando ci sono elementi ripetuti o gruppi senza ordine.',
      'Disegna dei trattini per ogni posto disponibile.',
      '0! = 1.'
    ],
    quizzes: [
      { q: 'Fila di 3 persone (l’ordine conta)?', a: '6 (3!)' },
      { q: 'Coppia di 3 persone (l’ordine non conta)?', a: '3 (C₃,₂)' },
      { q: 'Quanto fa 0!?', a: '1' }
    ],
    simType: 'none'
  },
  {
    id: 'probabilidade',
    track: 'adv',
    level: 'médio',
    badge: 'P = fav / poss',
    title: 'Probabilità di base',
    desc: 'Spazio campionario, eventi incompatibili (somma) e indipendenti (prodotto).',
    keywords: 'probabilita evento spazio campionario incompatibili indipendenti dado moneta',
    summary5s: 'P(A) = <strong>favorevoli / possibili</strong>. Eventi <strong>incompatibili</strong> (non accadono insieme) si sommano; eventi <strong>indipendenti</strong> si moltiplicano.',
    formulaHtml: `P(A) = <span class="frac text-emerald-600"><span>favorevoli</span><span>possibili</span></span>`,
    legend: 'Incompatibili → somma • Indipendenti → moltiplica',
    diagramHtml: `
      <div class="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-center">
        <div class="text-xs font-bold text-navy">Spazio campionario del dado: {1, 2, 3, 4, 5, 6}</div>
        <div class="flex flex-wrap justify-center gap-2 font-mono text-sm">
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">2</span>
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">4</span>
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">6</span>
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">1</span>
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">3</span>
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">5</span>
        </div>
        <p class="text-xs text-slate-600">Verde = favorevoli (pari: 3) • Totale = 6 → P = 3/6 = 1/2.</p>
      </div>`,
    examples: [
      { q: '[INCOMPATIBILI] Uscire 2 o 5 su 1 dado', steps: ['1/6 + 1/6'], a: '2/6 = 1/3' },
      { q: '[INDIPENDENTI] Testa sulla moneta e 6 sul dado', steps: ['1/2 × 1/6'], a: '1/12' },
      { q: 'Non uscire 6 su un dado', steps: ['1 − 1/6'], a: '5/6' }
    ],
    shortcuts: [
      'Non possono accadere insieme → somma le probabilità.',
      'Uno non influenza l’altro → moltiplica.',
      'Evento complementare: 1 − P(A).'
    ],
    quizzes: [
      { q: 'Probabilità di fare 7 con un dado normale?', a: '0 (impossibile)' },
      { q: 'Uscire 3 su un dado a 6 facce?', a: '1/6' },
      { q: 'Testa e testa su 2 monete?', a: '1/4 (1/2 × 1/2)' }
    ],
    simType: 'none'
  },
  {
    id: 'estatistica',
    track: 'adv',
    level: 'fácil',
    badge: 'Media • Moda • Mediana',
    title: 'Statistica: media, moda e mediana',
    desc: 'Sintesi dei dati e calcolo della mediana con numero pari di elementi.',
    keywords: 'statistica media aritmetica moda mediana ordine pari',
    summary5s: 'La <strong>media</strong> somma e divide. La <strong>moda</strong> è il valore più frequente. La <strong>mediana</strong> è il centro dopo aver ordinato i dati.',
    formulaHtml: `x̄ = <span class="frac text-blue-600"><span>somma</span><span>n</span></span> &nbsp;|&nbsp; Mo = più frequente`,
    legend: 'Ordina sempre prima di trovare la mediana',
    diagramHtml: `
      <div class="bg-white p-4 rounded-xl border border-slate-200 text-center space-y-2">
        <div class="text-xs font-bold text-navy">Mediana con numero PARI: [4, 10, 2, 8] → ordina: [2, 4, 8, 10]</div>
        <div class="flex justify-center gap-2 font-mono text-sm">
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">2</span>
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">4</span>
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">8</span>
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">10</span>
        </div>
        <p class="text-xs text-slate-700 font-mono">Mediana = (4 + 8) ÷ 2 = <strong>6</strong></p>
      </div>`,
    examples: [
      { q: 'Voti 6, 8, 10 → media', steps: ['(6 + 8 + 10) ÷ 3 = 24 ÷ 3'], a: '8' },
      { q: 'Lista [7, 2, 5, 9, 5] → moda', steps: ['5 compare due volte'], a: '5' },
      { q: 'Lista [9, 1, 5, 3] → mediana', steps: ['Ordina: [1, 3, 5, 9] → (3 + 5) ÷ 2'], a: '4' }
    ],
    shortcuts: [
      'Senza ordinare la lista, si sbaglia quasi sempre la mediana.',
      'Può esserci più di una moda o nessuna.',
      'Un valore estremo sposta la media verso di sé.'
    ],
    quizzes: [
      { q: 'Media di 4 e 10?', a: '7 ((4+10)/2)' },
      { q: 'Moda di [2, 2, 3, 4, 4, 4]?', a: '4' },
      { q: 'Mediana di [10, 2, 6, 8]?', a: '7 (ordinata: 2,6,8,10 → (6+8)/2)' }
    ],
    simType: 'none'
  }
];
