/* Kapitel 6–10: Halogenalkane, Alkohole, Aldehyde & Ketone, Carbonsäuren, Ester & Fette */
(function () {
  'use strict';
  const F = U.F, L = Mol.lib;
  const CH = window.CHAPTERS = window.CHAPTERS || [];

  CH.push({
    id: 'halogenalkane', title: 'Halogenalkane & nukleophile Substitution', short: 'Halogenalkane', glyph: 'C–X', color: ['#a3e635', '#16a34a'],
    intro: 'Polare C–X-Bindungen, SN1 und SN2 – und warum FCKW die Ozonschicht zerstören.',
    sections: [
      { t: 'Aufbau & Benennung', h: `
        <p>In <b>Halogenalkanen</b> ist mindestens ein H-Atom durch ein Halogenatom (F, Cl, Br, I) ersetzt. Benennung mit Vorsilben: <b>Fluor-, Chlor-, Brom-, Iod-</b>.</p>
        <div class="dual"><figure>${L('chlorethan')}<figcaption>Chlorethan</figcaption></figure><figure>${L('brommethan', { u: 34 })}<figcaption>Brommethan</figcaption></figure></div>
        <p>Beispiel: ${F('CH3-CHBr-CH3')} = <b>2-Brompropan</b>; ${F('CHCl3')} = <b>Trichlormethan</b>.</p>
        <p>Die C–X-Bindung ist <b>polar</b> (C<sup>δ+</sup>–X<sup>δ−</sup>). Halogenalkane haben daher höhere Siedetemperaturen als Alkane mit ähnlicher Molekülmasse.</p>` },
      { t: 'Nukleophile Substitution', h: `
        <p>Am positiv polarisierten C-Atom kann ein <b>Nukleophil</b> („kernliebend“, Teilchen mit freiem Elektronenpaar wie ${F('OH^-')}, ${F('H2O')}, ${F('NH3')}) angreifen und das Halogenid verdrängen:</p>
        <div class="eq">${F('CH3-Br + OH^-')} → ${F('CH3-OH + Br^-')}</div>
        <p>Das Halogenid-Ion ist die <b>Abgangsgruppe</b>. Es gibt zwei Mechanismen:</p>` },
      { t: 'SN2 – einstufig', h: `
        <ul><li>Das Nukleophil greift <b>von der Rückseite</b> an, während die Abgangsgruppe gleichzeitig geht.</li>
        <li><b>Übergangszustand</b> mit fünf Bindungspartnern („Regenschirm klappt um“).</li>
        <li><b>Konfigurationsumkehr</b> (Walden-Umkehr).</li>
        <li>Geschwindigkeit hängt von Substrat <b>und</b> Nukleophil ab (2. Ordnung → „2“).</li>
        <li>Typisch für <b>primäre</b> Halogenalkane und Methylhalogenide.</li></ul>` },
      { t: 'SN1 – zweistufig', h: `
        <ol class="steps"><li>Die Abgangsgruppe löst sich: Es entsteht ein planares <b>Carbenium-Ion</b> (Carbokation) – langsamer, geschwindigkeitsbestimmender Schritt.</li>
        <li>Das Nukleophil greift von <b>beiden Seiten</b> an → bei chiralen Molekülen entsteht ein <b>Racemat</b>.</li></ol>
        <ul><li>Geschwindigkeit hängt nur vom Substrat ab (1. Ordnung → „1“).</li><li>Typisch für <b>tertiäre</b> Halogenalkane: Alkylgruppen stabilisieren das Carbenium-Ion (+I-Effekt).</li><li>Begünstigt durch polare, protische Lösungsmittel (Wasser).</li></ul>
        <div class="box info"><b>Konkurrenz: Eliminierung.</b> Mit starken Basen und bei Hitze wird HX abgespalten und es entsteht ein <b>Alken</b>.</div>` },
      { t: 'FCKW & Ozonschicht', h: `
        <p><b>Fluorchlorkohlenwasserstoffe</b> (FCKW) wurden als Kühl- und Treibmittel verwendet. In der Stratosphäre spaltet UV-Licht Chlorradikale ab, die in einer Kettenreaktion <b>Ozon abbauen</b>:</p>
        <div class="eq">Cl· + ${F('O3')} → ClO· + ${F('O2')}</div>
        <div class="eq">ClO· + O → Cl· + ${F('O2')}</div>
        <p>Ein einziges Cl-Radikal kann tausende Ozonmoleküle zerstören. Seit dem <b>Montreal-Protokoll (1987)</b> sind FCKW weitgehend verboten.</p>` }
    ],
    summary: ['Halogenalkane: C–X polar (Cδ+)', 'Nukleophile greifen das Cδ+ an, X⁻ ist Abgangsgruppe', 'SN2: einstufig, Rückseitenangriff, Inversion, primäre Substrate', 'SN1: zweistufig über Carbenium-Ion, Racemat, tertiäre Substrate', 'FCKW zerstören über Cl-Radikale die Ozonschicht'],
    quiz: [
      { q: 'Was ist ein Nukleophil?', o: ['Teilchen mit freiem Elektronenpaar', 'Teilchen mit Elektronenmangel', 'Ein Radikal', 'Ein Katalysator'], a: 0, e: 'Z. B. OH⁻, H₂O, NH₃ – sie greifen positiv polarisierte Zentren an.' },
      { q: 'Welcher Mechanismus verläuft über ein Carbenium-Ion?', o: ['SN1', 'SN2', 'Radikalische Substitution', 'Elektrophile Addition'], a: 0, e: 'SN1 ist zweistufig: erst Carbenium-Ion, dann Angriff.' },
      { q: 'Welche Halogenalkane reagieren bevorzugt nach SN2?', o: ['primäre', 'tertiäre', 'alle gleich', 'nur aromatische'], a: 0, e: 'Wenig sterische Hinderung für den Rückseitenangriff.' },
      { q: 'Was entsteht bei SN1 an einem chiralen C-Atom?', o: ['Racemat', 'reines Enantiomer mit Inversion', 'Alken', 'gar nichts'], a: 0, e: 'Das planare Kation wird von beiden Seiten angegriffen.' },
      { q: 'Wie heißt CH₃–CHBr–CH₃?', o: ['2-Brompropan', '1-Brompropan', 'Brompropen', '2-Bromethan'], a: 0, e: 'Propan mit Br an C2.' },
      { q: 'Was bedeutet die „2“ in SN2?', o: ['bimolekular – zwei Teilchen im geschwindigkeitsbestimmenden Schritt', 'zwei Stufen', 'zwei Produkte', 'zweites Halogen'], a: 0, e: 'Substrat und Nukleophil bestimmen die Geschwindigkeit.' },
      { q: 'Welche Reaktion konkurriert mit der nukleophilen Substitution?', o: ['Eliminierung', 'Polymerisation', 'Veresterung', 'Verbrennung'], a: 0, e: 'Starke Base + Hitze → HX-Abspaltung, Alken entsteht.' },
      { q: 'Welches Teilchen zerstört in der Stratosphäre Ozon?', o: ['Cl-Radikal', 'F⁻-Ion', 'CO₂', 'H₂O'], a: 0, e: 'Cl· aus FCKW wirkt als Katalysator des Ozonabbaus.' },
      { q: 'Was passiert beim SN2 mit der Konfiguration?', o: ['Sie wird umgekehrt (Inversion)', 'Sie bleibt gleich', 'Es entsteht ein Racemat', 'Das Molekül wird planar und bleibt so'], a: 0, e: 'Walden-Umkehr durch Rückseitenangriff.' }
    ],
    tf: [
      { s: 'Die C–Cl-Bindung ist polar.', t: true, e: 'Cl ist elektronegativer als C.' },
      { s: 'SN1 verläuft einstufig.', t: false, e: 'SN1 ist zweistufig über ein Carbenium-Ion.' },
      { s: 'Tertiäre Carbenium-Ionen sind besonders stabil.', t: true, e: 'Drei Alkylgruppen schieben Elektronendichte zu (+I).' },
      { s: 'OH⁻ ist ein Elektrophil.', t: false, e: 'OH⁻ ist ein Nukleophil.' },
      { s: 'FCKW sind seit dem Montreal-Protokoll weitgehend verboten.', t: true, e: 'Seit 1987.' },
      { s: 'Bei der Eliminierung entsteht ein Alken.', t: true, e: 'HX wird abgespalten.' },
      { s: 'Beim SN2 greift das Nukleophil von der Seite der Abgangsgruppe an.', t: false, e: 'Von der Rückseite.' }
    ],
    cards: [
      { f: 'Nukleophil', b: 'Teilchen mit freiem Elektronenpaar, greift Cδ+ an (OH⁻, H₂O, NH₃)' },
      { f: 'Abgangsgruppe', b: 'Teilchen, das das Molekül verlässt (z. B. Br⁻)' },
      { f: 'SN2', b: 'einstufig, Rückseitenangriff, Inversion, primäre Halogenalkane' },
      { f: 'SN1', b: 'zweistufig, Carbenium-Ion, Racemat, tertiäre Halogenalkane' },
      { f: 'Carbenium-Ion', b: 'positiv geladenes, planares C-Atom mit nur drei Bindungen' },
      { f: 'Eliminierung', b: 'Abspaltung eines kleinen Moleküls (HX, H₂O) → Doppelbindung' },
      { f: 'FCKW', b: 'Fluorchlorkohlenwasserstoffe, zerstören über Cl· die Ozonschicht' }
    ],
    pairs: [['SN1', 'Carbenium-Ion'], ['SN2', 'Rückseitenangriff'], ['Nukleophil', 'OH⁻'], ['Elektrophil', 'Br⁺ / H⁺'], ['FCKW', 'Ozonabbau'], ['Eliminierung', 'Alken entsteht']],
    order: [
      { t: 'SN1-Mechanismus', steps: ['Abgangsgruppe löst sich vom C-Atom', 'Planares Carbenium-Ion entsteht', 'Nukleophil greift von einer der beiden Seiten an', 'Racemisches Produkt entsteht'] }
    ],
    sort: { title: 'SN1 oder SN2?', bins: ['SN1', 'SN2'], items: [['tertiäres Halogenalkan', 0], ['primäres Halogenalkan', 1], ['Carbenium-Ion', 0], ['Rückseitenangriff', 1], ['Racemat', 0], ['Inversion', 1], ['zweistufig', 0], ['einstufig', 1]] }
  });

  CH.push({
    id: 'alkohole', title: 'Alkohole', short: 'Alkohole', glyph: '–OH', color: ['#38bdf8', '#6366f1'],
    intro: 'Die Hydroxygruppe: Wasserstoffbrücken, Löslichkeit und Oxidation.',
    sections: [
      { t: 'Die Hydroxygruppe', h: `
        <p><b>Alkohole</b> (Alkanole) tragen die <b>Hydroxygruppe –OH</b>. Allgemeine Formel der Alkanole: ${F('C_nH_{2n+1}OH')}. Endung: <b>-ol</b>.</p>
        <figure>${L('ethanol')}<figcaption>Ethanol ${F('C2H5OH')}</figcaption></figure>
        <table class="tbl"><tr><th>Name</th><th>Formel</th><th>Sdp.</th></tr>
          <tr><td>Methanol</td><td>${F('CH3OH')}</td><td>65 °C</td></tr>
          <tr><td>Ethanol</td><td>${F('C2H5OH')}</td><td>78 °C</td></tr>
          <tr><td>Propan-1-ol</td><td>${F('C3H7OH')}</td><td>97 °C</td></tr>
          <tr><td>Butan-1-ol</td><td>${F('C4H9OH')}</td><td>117 °C</td></tr></table>
        <div class="box warn">Die Hydroxygruppe ist <b>kein Hydroxid-Ion</b>! Alkohole reagieren in Wasser neutral.</div>` },
      { t: 'Einteilung', h: `
        <p><b>Nach der Stellung</b> der OH-Gruppe – wie viele C-Atome sind an das C-Atom mit der OH-Gruppe gebunden?</p>
        <div class="tri">
          <figure>${L('propan1ol', { u: 30 })}<figcaption><b>primär</b><br>Propan-1-ol</figcaption></figure>
          <figure>${L('propan2ol', { u: 30 })}<figcaption><b>sekundär</b><br>Propan-2-ol</figcaption></figure>
          <figure>${L('methylpropan2ol', { u: 30 })}<figcaption><b>tertiär</b><br>2-Methylpropan-2-ol</figcaption></figure>
        </div>
        <p><b>Nach der Anzahl</b> der OH-Gruppen (Wertigkeit): einwertig (Ethanol), zweiwertig (<b>Ethan-1,2-diol</b>, Glykol), dreiwertig (<b>Propan-1,2,3-triol</b>, Glycerin).</p>
        <figure>${L('glycerin', { u: 34 })}<figcaption>Glycerin (Propan-1,2,3-triol)</figcaption></figure>` },
      { t: 'Wasserstoffbrücken', h: `
        <p>Die O–H-Bindung ist stark polar (O<sup>δ−</sup>–H<sup>δ+</sup>). Zwischen Alkoholmolekülen bilden sich <b>Wasserstoffbrücken</b>: Das H<sup>δ+</sup> eines Moleküls zieht ein freies Elektronenpaar am O eines Nachbarmoleküls an.</p>
        <div class="box info">Darum sieden Alkohole viel höher als Alkane ähnlicher Masse: <b>Ethanol 78 °C</b>, aber Propan (ähnliche Masse) −42 °C.</div>` },
      { t: 'Löslichkeit', h: `
        <p>Alkohole haben zwei Molekülteile:</p>
        <ul><li>die <b>hydrophile</b> (polare) OH-Gruppe → Wasserstoffbrücken mit Wasser,</li><li>den <b>hydrophoben</b> (unpolaren) Alkylrest → Van-der-Waals-Kräfte.</li></ul>
        <p>Kurzkettige Alkohole (Methanol, Ethanol, Propanol) mischen sich <b>beliebig mit Wasser</b>. Mit zunehmender Kettenlänge überwiegt der hydrophobe Teil – ab etwa Pentanol sind sie kaum noch wasserlöslich, dafür gut in Benzin/Fetten.</p>
        <p>Mehr OH-Gruppen → bessere Wasserlöslichkeit und höhere Viskosität (Glycerin ist zähflüssig).</p>` },
      { t: 'Herstellung & Oxidation', h: `
        <p><b>Alkoholische Gärung:</b> Hefen wandeln Glucose unter Luftabschluss um:</p>
        <div class="eq">${F('C6H12O6')} → ${F('2 C2H5OH + 2 CO2')}</div>
        <p>Technisch: <b>Hydratisierung</b> von Ethen (${F('C2H4 + H2O')} → ${F('C2H5OH')}).</p>
        <p><b>Oxidation</b> (z. B. mit heißem Kupferoxid CuO oder Kaliumdichromat):</p>
        <ul><li><b>primär</b> → Aldehyd → (weiter) Carbonsäure</li><li><b>sekundär</b> → Keton</li><li><b>tertiär</b> → keine Oxidation (ohne Zerstörung des C-Gerüsts)</li></ul>
        <div class="eq">${F('CH3CH2OH + CuO')} → ${F('CH3CHO + Cu + H2O')}</div>
        <div class="box tip">Das schwarze CuO wird dabei zu rotbraunem, glänzendem Kupfer reduziert.</div>` }
    ],
    summary: ['Alkohole: –OH, Endung -ol, CₙH₂ₙ₊₁OH', 'Primär / sekundär / tertiär je nach Stellung der OH-Gruppe', 'Wasserstoffbrücken → hohe Siedetemperaturen', 'Kurze Alkohole wasserlöslich, lange kaum', 'Oxidation: primär → Aldehyd → Säure, sekundär → Keton, tertiär → nichts'],
    quiz: [
      { q: 'Welche funktionelle Gruppe kennzeichnet Alkohole?', o: ['Hydroxygruppe', 'Carbonylgruppe', 'Carboxygruppe', 'Aminogruppe'], a: 0, e: '–OH – aber kein Hydroxid-Ion!' },
      { q: 'Warum siedet Ethanol (78 °C) viel höher als Propan (−42 °C)?', o: ['Wasserstoffbrücken', 'Ethanol ist schwerer', 'Ionenbindungen', 'Ethanol ist unpolar'], a: 0, e: 'Die O–H-Gruppen bilden starke zwischenmolekulare Wasserstoffbrücken.' },
      { q: 'Welcher Alkohol ist tertiär?', o: ['2-Methylpropan-2-ol', 'Propan-2-ol', 'Butan-1-ol', 'Ethanol'], a: 0, e: 'Das C mit der OH-Gruppe ist an drei C-Atome gebunden.' },
      { q: 'Was entsteht bei der Oxidation eines sekundären Alkohols?', o: ['Keton', 'Aldehyd', 'Carbonsäure', 'Ester'], a: 0, e: 'Propan-2-ol → Propanon (Aceton).' },
      { q: 'Welcher Alkohol ist am schlechtesten wasserlöslich?', o: ['Hexan-1-ol', 'Methanol', 'Ethanol', 'Propan-1-ol'], a: 0, e: 'Langer hydrophober Rest überwiegt.' },
      { q: 'Wie heißt Glycerin systematisch?', o: ['Propan-1,2,3-triol', 'Ethan-1,2-diol', 'Propan-2-ol', 'Butan-1,4-diol'], a: 0, e: 'Dreiwertiger Alkohol.' },
      { q: 'Welche Produkte entstehen bei der alkoholischen Gärung?', o: ['Ethanol und CO₂', 'Methanol und O₂', 'Essigsäure und H₂O', 'Ethen und H₂O'], a: 0, e: 'C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂.' },
      { q: 'Wie reagiert eine Ethanol-Lösung?', o: ['neutral', 'stark basisch', 'stark sauer', 'schwach basisch wegen OH'], a: 0, e: 'Die OH-Gruppe ist kovalent gebunden und spaltet kein OH⁻ ab.' },
      { q: 'Wozu wird ein primärer Alkohol zuerst oxidiert?', o: ['Aldehyd', 'Keton', 'Ether', 'Alken'], a: 0, e: 'Bei weiterer Oxidation entsteht die Carbonsäure.' },
      { q: 'Was beobachtet man, wenn heißes CuO mit Ethanol reagiert?', o: ['Schwarz wird rotbraun-glänzend', 'Blau wird farblos', 'Es bildet sich ein Silberspiegel', 'Gelber Niederschlag'], a: 0, e: 'Cu²⁺ wird zu elementarem Kupfer reduziert.' }
    ],
    tf: [
      { s: 'Alkohole reagieren in Wasser basisch.', t: false, e: 'Neutral – keine Hydroxid-Ionen.' },
      { s: 'Methanol ist beliebig mit Wasser mischbar.', t: true, e: 'Kurzer Rest, polare OH-Gruppe.' },
      { s: 'Tertiäre Alkohole lassen sich leicht zu Ketonen oxidieren.', t: false, e: 'Tertiäre Alkohole werden nicht oxidiert.' },
      { s: 'Glycerin ist ein dreiwertiger Alkohol.', t: true, e: 'Drei OH-Gruppen.' },
      { s: 'Mit wachsender Kettenlänge steigt die Wasserlöslichkeit der Alkohole.', t: false, e: 'Sie sinkt – der hydrophobe Teil wächst.' },
      { s: 'Ethanol kann durch Hydratisierung von Ethen hergestellt werden.', t: true, e: 'Addition von Wasser an die Doppelbindung.' },
      { s: 'Propan-2-ol ist ein sekundärer Alkohol.', t: true, e: 'Das C mit OH hat zwei C-Nachbarn.' }
    ],
    cards: [
      { f: 'Hydroxygruppe', b: '–OH, kovalent gebunden, polar, kein OH⁻-Ion' },
      { f: 'primärer Alkohol', b: 'C mit OH hat höchstens einen C-Nachbarn (z. B. Ethanol)' },
      { f: 'sekundärer Alkohol', b: 'C mit OH hat zwei C-Nachbarn (Propan-2-ol)' },
      { f: 'tertiärer Alkohol', b: 'C mit OH hat drei C-Nachbarn (2-Methylpropan-2-ol)' },
      { f: 'Wasserstoffbrücke', b: 'Anziehung zwischen H (an O/N/F) und freiem Elektronenpaar eines O/N/F' },
      { f: 'hydrophil', b: 'wasserliebend (polar), z. B. die OH-Gruppe' },
      { f: 'Alkoholische Gärung', b: 'C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ (Hefe, anaerob)' },
      { f: 'Oxidationsreihe', b: 'prim. Alkohol → Aldehyd → Carbonsäure; sek. → Keton; tert. → –' }
    ],
    pairs: [['Methanol', F('CH3OH')], ['Ethanol', F('C2H5OH')], ['Glykol', 'Ethan-1,2-diol'], ['Glycerin', 'Propan-1,2,3-triol'], ['sek. Alkohol + [O]', 'Keton'], ['prim. Alkohol + [O]', 'Aldehyd']],
    order: [
      { t: 'Oxidation eines primären Alkohols', steps: ['Ethanol', 'Ethanal', 'Ethansäure'] },
      { t: 'Siedetemperaturen aufsteigend', steps: ['Methanol', 'Ethanol', 'Propan-1-ol', 'Butan-1-ol'] }
    ],
    sort: { title: 'primär, sekundär oder tertiär?', bins: ['primär', 'sekundär', 'tertiär'], items: [['Ethanol', 0], ['Propan-1-ol', 0], ['Butan-1-ol', 0], ['Propan-2-ol', 1], ['Butan-2-ol', 1], ['Pentan-3-ol', 1], ['2-Methylpropan-2-ol', 2], ['2-Methylbutan-2-ol', 2]] }
  });

  CH.push({
    id: 'carbonyle', title: 'Aldehyde & Ketone', short: 'Aldehyde/Ketone', glyph: 'C=O', color: ['#fbbf24', '#f97316'],
    intro: 'Die Carbonylgruppe, ihre Nachweise und der Unterschied zwischen -al und -on.',
    sections: [
      { t: 'Die Carbonylgruppe', h: `
        <p>Aldehyde und Ketone enthalten die <b>Carbonylgruppe C=O</b>.</p>
        <div class="dual"><figure>${L('ethanal')}<figcaption><b>Aldehyd</b>: C=O am Kettenende<br>Ethanal ${F('CH3CHO')}</figcaption></figure><figure>${L('propanon')}<figcaption><b>Keton</b>: C=O in der Kette<br>Propanon (Aceton)</figcaption></figure></div>
        <ul><li><b>Aldehyde</b> (Alkanale): Endung <b>-al</b> – Methanal, Ethanal, Propanal</li><li><b>Ketone</b> (Alkanone): Endung <b>-on</b> – Propanon, Butanon</li></ul>
        <div class="box info">Der Name „Aldehyd“ kommt von <b>al</b>cohol <b>dehyd</b>rogenatus – ein Alkohol, dem Wasserstoff entzogen wurde.</div>` },
      { t: 'Eigenschaften', h: `
        <p>Die C=O-Bindung ist <b>polar</b> (C<sup>δ+</sup>=O<sup>δ−</sup>) → Dipol-Dipol-Kräfte. Aldehyde und Ketone bilden <b>untereinander keine Wasserstoffbrücken</b> (kein H am O).</p>
        <table class="tbl"><tr><th>Stoff (≈ gleiche Masse)</th><th>Sdp.</th></tr><tr><td>Butan</td><td>−1 °C</td></tr><tr><td>Propanal</td><td>48 °C</td></tr><tr><td>Propanon</td><td>56 °C</td></tr><tr><td>Propan-1-ol</td><td>97 °C</td></tr></table>
        <p>Mit Wasser können sie aber Wasserstoffbrücken bilden – kurzkettige Vertreter sind gut wasserlöslich. <b>Aceton</b> ist ein wichtiges Lösungsmittel (Nagellackentferner).</p>
        <p><b>Methanal</b> (Formaldehyd) ist ein giftiges, stechend riechendes Gas; seine wässrige Lösung heißt Formalin.</p>` },
      { t: 'Nachweisreaktionen', h: `
        <p>Aldehyde wirken <b>reduzierend</b> – sie werden selbst zur Carbonsäure oxidiert. Ketone nicht. Darauf beruhen die Nachweise:</p>
        <div class="box info"><b>Fehling-Probe:</b> Fehling I (${F('CuSO4')}) + Fehling II (Tartrat, NaOH) → tiefblau. Erwärmen mit Aldehyd → <b>ziegelroter Niederschlag</b> von ${F('Cu2O')}. Cu(II) wird zu Cu(I) reduziert.</div>
        <div class="box info"><b>Tollens-Probe (Silberspiegel):</b> ammoniakalische Silbernitratlösung ${F('[Ag(NH3)2]^+')} → Aldehyd reduziert ${F('Ag^+')} zu Ag → <b>Silberspiegel</b> an der Glaswand.</div>
        <div class="box info"><b>Schiff-Probe:</b> Schiff-Reagenz färbt sich mit Aldehyden <b>violett</b> (rosa-violett).</div>
        <div class="box warn">Ketone fallen bei Fehling und Tollens <b>negativ</b> aus – so unterscheidet man Aldehyde von Ketonen.</div>` },
      { t: 'Nukleophile Addition', h: `
        <p>Das positiv polarisierte Carbonyl-C wird von <b>Nukleophilen</b> angegriffen. Mit Alkoholen entstehen so <b>Halbacetale</b> – diese Reaktion erklärt die Ringbildung von Zuckern wie Glucose.</p>
        <div class="eq">R–CHO + R'–OH ⇌ R–CH(OH)–OR'</div>` }
    ],
    summary: ['Carbonylgruppe C=O', 'Aldehyd: C=O am Kettenende (-al), Keton: in der Kette (-on)', 'Polar, aber keine H-Brücken untereinander', 'Fehling (rot), Tollens (Silberspiegel), Schiff (violett) → Aldehyde', 'Aldehyde wirken reduzierend, Ketone nicht'],
    quiz: [
      { q: 'Woran erkennt man einen Aldehyd?', o: ['C=O-Gruppe am Kettenende', 'C=O in der Kette', '–OH-Gruppe', '–COOH-Gruppe'], a: 0, e: 'Aldehydgruppe –CHO.' },
      { q: 'Welche Beobachtung zeigt die positive Fehling-Probe?', o: ['Ziegelroter Niederschlag', 'Silberspiegel', 'Violettfärbung', 'Entfärbung'], a: 0, e: 'Cu₂O fällt aus.' },
      { q: 'Wie heißt das einfachste Keton?', o: ['Propanon', 'Methanon', 'Ethanon', 'Butanon'], a: 0, e: 'Ein Keton braucht mindestens 3 C-Atome.' },
      { q: 'Welche Stoffklasse gibt bei der Tollens-Probe einen Silberspiegel?', o: ['Aldehyde', 'Ketone', 'Alkane', 'Ester'], a: 0, e: 'Aldehyde reduzieren Ag⁺ zu Ag.' },
      { q: 'Warum sieden Aldehyde niedriger als vergleichbare Alkohole?', o: ['Keine H-Brücken untereinander', 'Sie sind unpolar', 'Sie sind leichter', 'Sie bilden Ionen'], a: 0, e: 'Am O hängt kein H.' },
      { q: 'Welcher Stoff entsteht bei der Oxidation von Ethanol mit CuO?', o: ['Ethanal', 'Propanon', 'Ethen', 'Methanal'], a: 0, e: 'Primärer Alkohol → Aldehyd.' },
      { q: 'Was wird bei der Fehling-Probe reduziert?', o: ['Cu²⁺ zu Cu⁺', 'Ag⁺ zu Ag', 'Der Aldehyd', 'Fe³⁺'], a: 0, e: 'Der Aldehyd ist das Reduktionsmittel und wird oxidiert.' },
      { q: 'Welcher Name passt zu CH₃–CO–CH₂–CH₃?', o: ['Butanon', 'Butanal', 'Propanon', 'Butan-2-ol'], a: 0, e: 'Keto-Gruppe in einer Kette mit 4 C.' },
      { q: 'Welcher Stoff ist Formaldehyd?', o: ['Methanal', 'Ethanal', 'Propanon', 'Methanol'], a: 0, e: 'HCHO, einfachster Aldehyd.' }
    ],
    tf: [
      { s: 'Ketone fallen bei der Fehling-Probe positiv aus.', t: false, e: 'Nur Aldehyde (reduzierende Stoffe).' },
      { s: 'Aceton ist ein Keton.', t: true, e: 'Propanon.' },
      { s: 'Die Carbonylgruppe ist unpolar.', t: false, e: 'C=O ist stark polar.' },
      { s: 'Aldehyde lassen sich zu Carbonsäuren oxidieren.', t: true, e: 'Deshalb wirken sie reduzierend.' },
      { s: 'Aldehyde bilden untereinander Wasserstoffbrücken.', t: false, e: 'Kein H am O.' },
      { s: 'Schiff-Reagenz färbt sich mit Aldehyden violett.', t: true, e: 'Typischer Aldehydnachweis.' }
    ],
    cards: [
      { f: 'Carbonylgruppe', b: 'C=O' },
      { f: 'Aldehyd', b: 'Carbonylgruppe am Kettenende (–CHO), Endung -al' },
      { f: 'Keton', b: 'Carbonylgruppe innerhalb der Kette, Endung -on' },
      { f: 'Fehling-Probe', b: 'Cu²⁺ (blau) → Cu₂O (ziegelrot) mit Aldehyden' },
      { f: 'Tollens-Probe', b: '[Ag(NH₃)₂]⁺ → Silberspiegel mit Aldehyden' },
      { f: 'Schiff-Probe', b: 'Violettfärbung mit Aldehyden' },
      { f: 'Aceton', b: 'Propanon, CH₃–CO–CH₃, Lösungsmittel' }
    ],
    pairs: [['Methanal', 'Formaldehyd'], ['Propanon', 'Aceton'], ['Fehling', 'ziegelrot'], ['Tollens', 'Silberspiegel'], ['Schiff', 'violett'], ['-al', 'Aldehyd']],
    sort: { title: 'Aldehyd oder Keton?', bins: ['Aldehyd', 'Keton'], items: [['Methanal', 0], ['Ethanal', 0], ['Propanal', 0], ['Propanon', 1], ['Butanon', 1], ['Pentan-3-on', 1], ['Fehling positiv', 0], ['Fehling negativ', 1]] }
  });

  CH.push({
    id: 'carbonsaeuren', title: 'Carbonsäuren', short: 'Carbonsäuren', glyph: 'COOH', color: ['#f87171', '#db2777'],
    intro: 'Die Carboxygruppe, Säurestärke und Fettsäuren.',
    sections: [
      { t: 'Die Carboxygruppe', h: `
        <p><b>Carbonsäuren</b> tragen die <b>Carboxygruppe –COOH</b> (aus Carbonyl- und Hydroxygruppe). Endung: <b>-säure</b>, Salze: <b>-oat</b> (oder Trivialnamen wie Acetat).</p>
        <figure>${L('ethansaeure')}<figcaption>Ethansäure (Essigsäure) ${F('CH3COOH')}</figcaption></figure>
        <table class="tbl"><tr><th>Name</th><th>Trivialname</th><th>Formel</th></tr>
          <tr><td>Methansäure</td><td>Ameisensäure</td><td>${F('HCOOH')}</td></tr>
          <tr><td>Ethansäure</td><td>Essigsäure</td><td>${F('CH3COOH')}</td></tr>
          <tr><td>Propansäure</td><td>Propionsäure</td><td>${F('C2H5COOH')}</td></tr>
          <tr><td>Butansäure</td><td>Buttersäure</td><td>${F('C3H7COOH')}</td></tr></table>` },
      { t: 'Saure Reaktion', h: `
        <p>In Wasser geben Carbonsäuren ein Proton ab (<b>Protolyse</b>) – sie sind <b>Brønsted-Säuren</b>:</p>
        <div class="eq">${F('CH3COOH + H2O')} ⇌ ${F('CH3COO^- + H3O^+')}</div>
        <p>Es entsteht das <b>Acetat-Ion</b>. Seine negative Ladung ist über beide O-Atome verteilt (<b>Mesomerie</b>) – das stabilisiert das Anion. Deshalb sind Carbonsäuren deutlich saurer als Alkohole.</p>
        <figure>${L('carboxylat')}<figcaption>Carboxylat-Ion (eine Grenzformel)</figcaption></figure>
        <p>Mit unedlen Metallen entsteht Wasserstoff, mit Laugen ein Salz und Wasser (<b>Neutralisation</b>): ${F('CH3COOH + NaOH')} → ${F('CH3COONa + H2O')}.</p>` },
      { t: 'Säurestärke', h: `
        <p>Je <b>kleiner der pK<sub>S</sub>-Wert</b>, desto stärker die Säure.</p>
        <table class="tbl"><tr><th>Säure</th><th>pK<sub>S</sub></th></tr>
          <tr><td>Trichlorethansäure</td><td>0,7</td></tr><tr><td>Chlorethansäure</td><td>2,9</td></tr><tr><td>Methansäure</td><td>3,8</td></tr><tr><td>Ethansäure</td><td>4,8</td></tr><tr><td>Propansäure</td><td>4,9</td></tr></table>
        <ul><li><b>−I-Effekt:</b> Elektronenziehende Atome (Cl) ziehen Elektronendichte ab, schwächen die O–H-Bindung und stabilisieren das Anion → <b>stärkere</b> Säure.</li>
        <li><b>+I-Effekt:</b> Alkylgruppen schieben Elektronendichte zu → <b>schwächere</b> Säure.</li></ul>` },
      { t: 'Eigenschaften & Fettsäuren', h: `
        <p>Carbonsäuren bilden <b>Dimere</b> über zwei Wasserstoffbrücken → sehr hohe Siedetemperaturen (Essigsäure 118 °C).</p>
        <p><b>Fettsäuren</b> sind langkettige, meist unverzweigte Carbonsäuren mit gerader C-Zahl:</p>
        <table class="tbl"><tr><th>Fettsäure</th><th>Formel</th><th>C=C</th></tr>
          <tr><td>Palmitinsäure</td><td>${F('C15H31COOH')}</td><td>0 (gesättigt)</td></tr>
          <tr><td>Stearinsäure</td><td>${F('C17H35COOH')}</td><td>0 (gesättigt)</td></tr>
          <tr><td>Ölsäure</td><td>${F('C17H33COOH')}</td><td>1</td></tr>
          <tr><td>Linolsäure</td><td>${F('C17H31COOH')}</td><td>2 (essentiell)</td></tr>
          <tr><td>Linolensäure</td><td>${F('C17H29COOH')}</td><td>3 (essentiell, Omega-3)</td></tr></table>
        <div class="box info">Weitere wichtige Säuren: <b>Milchsäure</b> (2-Hydroxypropansäure), <b>Citronensäure</b>, <b>Oxalsäure</b> (Ethandisäure).</div>` }
    ],
    summary: ['Carboxygruppe –COOH, Endung -säure, Salze -oat', 'Protolyse: R–COOH + H₂O ⇌ R–COO⁻ + H₃O⁺', 'Carboxylat-Ion ist mesomeriestabilisiert', 'Kleiner pKs = starke Säure; −I-Effekt erhöht die Säurestärke', 'Fettsäuren: gesättigt (Palmitin-, Stearinsäure) und ungesättigt (Öl-, Linolsäure)'],
    quiz: [
      { q: 'Welche Gruppe kennzeichnet Carbonsäuren?', o: ['–COOH', '–CHO', '–OH', '–CO–'], a: 0, e: 'Carboxygruppe.' },
      { q: 'Wie heißt Essigsäure systematisch?', o: ['Ethansäure', 'Methansäure', 'Propansäure', 'Ethanol'], a: 0, e: 'CH₃COOH – zwei C-Atome.' },
      { q: 'Welche Säure ist am stärksten?', o: ['Trichlorethansäure', 'Ethansäure', 'Propansäure', 'Chlorethansäure'], a: 0, e: 'Drei Cl-Atome → starker −I-Effekt.' },
      { q: 'Wie heißen die Salze der Ethansäure?', o: ['Acetate (Ethanoate)', 'Formiate', 'Ethylate', 'Carbonate'], a: 0, e: 'z. B. Natriumacetat CH₃COONa.' },
      { q: 'Warum ist Essigsäure saurer als Ethanol?', o: ['Das Anion ist mesomeriestabilisiert', 'Sie hat mehr H-Atome', 'Sie ist unpolar', 'Sie ist ein Gas'], a: 0, e: 'Die negative Ladung verteilt sich auf zwei O-Atome.' },
      { q: 'Welche Fettsäure ist einfach ungesättigt?', o: ['Ölsäure', 'Stearinsäure', 'Palmitinsäure', 'Linolsäure'], a: 0, e: 'C₁₇H₃₃COOH – eine C=C-Bindung.' },
      { q: 'Was bedeutet ein kleiner pKs-Wert?', o: ['Starke Säure', 'Schwache Säure', 'Starke Base', 'Neutral'], a: 0, e: 'pKs = −lg Ks.' },
      { q: 'Wie viele C-Atome hat Buttersäure?', o: ['4', '3', '5', '2'], a: 0, e: 'Butansäure C₃H₇COOH.' },
      { q: 'Warum hat Essigsäure eine so hohe Siedetemperatur?', o: ['Dimerbildung über H-Brücken', 'Ionenbindungen', 'Sie ist sehr schwer', 'Van-der-Waals-Kräfte allein'], a: 0, e: 'Zwei H-Brücken verbinden je zwei Moleküle.' }
    ],
    tf: [
      { s: 'Ameisensäure ist Methansäure.', t: true, e: 'HCOOH.' },
      { s: 'Alkylgruppen erhöhen die Säurestärke.', t: false, e: '+I-Effekt → schwächere Säure.' },
      { s: 'Carbonsäuren reagieren mit Magnesium unter Wasserstoffentwicklung.', t: true, e: 'Wie andere Säuren auch.' },
      { s: 'Stearinsäure enthält Doppelbindungen.', t: false, e: 'Sie ist gesättigt.' },
      { s: 'Linolsäure ist essentiell.', t: true, e: 'Der Mensch kann sie nicht selbst bilden.' },
      { s: 'Ein Chloratom in der Nähe der COOH-Gruppe schwächt die Säure.', t: false, e: '−I-Effekt → stärkere Säure.' }
    ],
    cards: [
      { f: 'Carboxygruppe', b: '–COOH' },
      { f: 'Protolyse Essigsäure', b: 'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺' },
      { f: '−I-Effekt', b: 'elektronenziehende Gruppen (Cl, F) → stärkere Säure' },
      { f: '+I-Effekt', b: 'elektronenschiebende Alkylgruppen → schwächere Säure' },
      { f: 'pKs', b: 'Maß für die Säurestärke – je kleiner, desto stärker' },
      { f: 'Fettsäuren', b: 'langkettige Carbonsäuren, z. B. Palmitin-, Stearin-, Ölsäure' },
      { f: 'Mesomerie im Carboxylat', b: 'negative Ladung über beide O-Atome verteilt → stabil' }
    ],
    pairs: [['Ameisensäure', F('HCOOH')], ['Essigsäure', F('CH3COOH')], ['Buttersäure', F('C3H7COOH')], ['Stearinsäure', F('C17H35COOH')], ['Ölsäure', F('C17H33COOH')], ['Acetat', F('CH3COO^-')]],
    order: [
      { t: 'Säurestärke aufsteigend (schwach → stark)', steps: ['Propansäure', 'Ethansäure', 'Methansäure', 'Chlorethansäure', 'Trichlorethansäure'] }
    ],
    sort: { title: 'Gesättigt oder ungesättigt?', bins: ['gesättigt', 'ungesättigt'], items: [['Palmitinsäure', 0], ['Stearinsäure', 0], ['Buttersäure', 0], ['Ölsäure', 1], ['Linolsäure', 1], ['Linolensäure', 1]] }
  });

  CH.push({
    id: 'ester', title: 'Ester, Fette & Seifen', short: 'Ester & Fette', glyph: 'COO', color: ['#c084fc', '#7c3aed'],
    intro: 'Veresterung als Gleichgewichtsreaktion, Fette als Triester und wie Seife wirkt.',
    sections: [
      { t: 'Veresterung', h: `
        <p>Eine Carbonsäure und ein Alkohol reagieren unter Abspaltung von Wasser zu einem <b>Ester</b> (<b>Kondensationsreaktion</b>):</p>
        <div class="eq">${F('CH3COOH + C2H5OH')} ⇌ ${F('CH3COOC2H5 + H2O')}</div>
        <figure>${L('ethylethanoat', { u: 34 })}<figcaption>Ethansäureethylester (Ethylethanoat, „Essigester“)</figcaption></figure>
        <ul><li>Katalysator: konzentrierte <b>Schwefelsäure</b> (H⁺)</li><li>Die Reaktion ist ein <b>chemisches Gleichgewicht</b> (Rückreaktion = Esterhydrolyse).</li></ul>
        <div class="box tip"><b>Benennung:</b> Säure + Alkylrest des Alkohols + „ester“ → Ethansäure<b>ethyl</b>ester, oder Alkyl + Säure-Anion → <b>Ethyl</b>ethanoat.</div>` },
      { t: 'Gleichgewicht verschieben', h: `
        <p>Nach dem <b>Prinzip von Le Chatelier</b> lässt sich die Ausbeute erhöhen:</p>
        <ul><li>Überschuss eines Edukts (z. B. Alkohol) einsetzen</li><li>Ein Produkt entfernen (Wasser binden mit konz. H₂SO₄ oder Ester abdestillieren)</li></ul>
        <p>Der Katalysator beschleunigt die Einstellung des Gleichgewichts, verschiebt es aber <b>nicht</b>.</p>
        <div class="box info">Ester kurzkettiger Säuren und Alkohole riechen <b>fruchtig</b> (Aromastoffe): Pentylethanoat → Banane, Ethylbutanoat → Ananas.</div>` },
      { t: 'Fette', h: `
        <p><b>Fette</b> sind <b>Triester</b> (Triglyceride) aus <b>Glycerin</b> (Propan-1,2,3-triol) und <b>drei Fettsäuren</b>.</p>
        <ul><li>Viele <b>gesättigte</b> Fettsäuren → Moleküle lagern sich dicht → <b>feste</b> Fette (Butter, Schmalz).</li><li>Viele <b>ungesättigte</b> Fettsäuren (cis-Doppelbindungen = Knicke) → lockere Packung → <b>flüssige</b> Öle.</li></ul>
        <p>Die <b>Iodzahl</b> gibt an, wie viel Iod 100 g Fett addieren – je höher, desto mehr Doppelbindungen.</p>
        <div class="box info"><b>Fetthärtung:</b> Durch Hydrierung der Doppelbindungen werden Öle fest (Margarine).</div>` },
      { t: 'Verseifung & Seifen', h: `
        <p>Kocht man ein Fett mit Natronlauge, wird es gespalten (<b>Verseifung</b>, nicht umkehrbar):</p>
        <div class="eq">Fett + 3 NaOH → Glycerin + 3 Natriumsalze der Fettsäuren (Seife)</div>
        <p>Seifen sind <b>Tenside</b>:</p>
        <ul><li><b>hydrophiler Kopf</b>: Carboxylat-Gruppe –COO⁻</li><li><b>hydrophober Schwanz</b>: lange Alkylkette</li></ul>
        <p>Tenside setzen die <b>Oberflächenspannung</b> des Wassers herab und schließen Fett in <b>Micellen</b> ein: Die Schwänze ragen ins Fett, die Köpfe ins Wasser – so wird Schmutz emulgiert.</p>
        <div class="box warn">Seifenlösungen reagieren <b>basisch</b>, und in hartem Wasser bildet sich Kalkseife.</div>` }
    ],
    summary: ['Carbonsäure + Alkohol ⇌ Ester + Wasser (Kondensation, H₂SO₄)', 'Gleichgewicht: Le Chatelier (Überschuss, Produkt entfernen)', 'Fette = Glycerin + 3 Fettsäuren (Triglyceride)', 'Ungesättigte Fettsäuren → Öle, gesättigte → feste Fette', 'Verseifung → Glycerin + Seife; Seifen bilden Micellen'],
    quiz: [
      { q: 'Was entsteht bei der Veresterung neben dem Ester?', o: ['Wasser', 'Wasserstoff', 'CO₂', 'Alkohol'], a: 0, e: 'Es ist eine Kondensationsreaktion.' },
      { q: 'Wie heißt der Ester aus Ethansäure und Ethanol?', o: ['Ethansäureethylester', 'Ethylethanol', 'Ethansäuremethylester', 'Diethylether'], a: 0, e: 'Auch Ethylethanoat oder Essigester.' },
      { q: 'Welche Rolle spielt die Schwefelsäure bei der Veresterung?', o: ['Katalysator und wasserbindend', 'Edukt', 'Produkt', 'Lösungsmittel ohne Wirkung'], a: 0, e: 'H⁺ katalysiert; konz. H₂SO₄ bindet zudem Wasser.' },
      { q: 'Woraus besteht ein Fettmolekül?', o: ['Glycerin + 3 Fettsäuren', 'Glucose + Fettsäure', 'Ethanol + 3 Fettsäuren', 'Aminosäuren'], a: 0, e: 'Triglycerid.' },
      { q: 'Warum sind Öle bei Raumtemperatur flüssig?', o: ['Viele ungesättigte Fettsäuren', 'Viele gesättigte Fettsäuren', 'Sie enthalten Wasser', 'Sie haben kein Glycerin'], a: 0, e: 'cis-Doppelbindungen verhindern dichte Packung.' },
      { q: 'Was entsteht bei der Verseifung eines Fetts mit NaOH?', o: ['Glycerin und Seife', 'Ester und Wasser', 'Fettsäuren und Ethanol', 'Margarine'], a: 0, e: 'Natriumsalze der Fettsäuren = Seife.' },
      { q: 'Wie heißt das Gebilde, in dem Tenside Fett einschließen?', o: ['Micelle', 'Polymer', 'Dimer', 'Kristall'], a: 0, e: 'Hydrophobe Schwänze innen, hydrophile Köpfe außen.' },
      { q: 'Was gibt die Iodzahl an?', o: ['Anteil an Doppelbindungen', 'Anzahl der Fettsäuren', 'Schmelztemperatur', 'Säurestärke'], a: 0, e: 'Je mehr C=C, desto mehr Iod wird addiert.' },
      { q: 'Wie lässt sich die Esterausbeute erhöhen?', o: ['Wasser entfernen', 'Mehr Katalysator', 'Wasser zugeben', 'Ester zugeben'], a: 0, e: 'Produkt entfernen verschiebt das Gleichgewicht nach rechts.' }
    ],
    tf: [
      { s: 'Die Veresterung ist eine Gleichgewichtsreaktion.', t: true, e: 'Hin: Veresterung, Rück: Hydrolyse.' },
      { s: 'Ein Katalysator verschiebt das Gleichgewicht.', t: false, e: 'Er beschleunigt nur die Einstellung.' },
      { s: 'Viele Ester riechen fruchtig.', t: true, e: 'Sie sind Aromastoffe.' },
      { s: 'Seifenmoleküle haben einen hydrophoben Kopf.', t: false, e: 'Der Kopf (COO⁻) ist hydrophil.' },
      { s: 'Die Verseifung ist umkehrbar.', t: false, e: 'Die alkalische Esterspaltung ist praktisch irreversibel.' },
      { s: 'Butter enthält viele gesättigte Fettsäuren.', t: true, e: 'Deshalb ist sie fest.' }
    ],
    cards: [
      { f: 'Veresterung', b: 'Carbonsäure + Alkohol ⇌ Ester + Wasser (H₂SO₄-Katalyse)' },
      { f: 'Kondensation', b: 'Verknüpfung zweier Moleküle unter Abspaltung eines kleinen Moleküls (H₂O)' },
      { f: 'Esterhydrolyse', b: 'Rückreaktion: Ester + Wasser → Säure + Alkohol' },
      { f: 'Le Chatelier', b: 'Ein Gleichgewicht weicht einem äußeren Zwang aus' },
      { f: 'Triglycerid', b: 'Fett: Ester aus Glycerin und drei Fettsäuren' },
      { f: 'Verseifung', b: 'Fett + Lauge → Glycerin + Seife' },
      { f: 'Tensid', b: 'Molekül mit hydrophilem Kopf und hydrophobem Schwanz' },
      { f: 'Micelle', b: 'Kugel aus Tensiden, die Fett im Inneren einschließt' }
    ],
    pairs: [['Essigester', 'Ethylethanoat'], ['Banane', 'Pentylethanoat'], ['Fett', 'Triglycerid'], ['Seife', 'Fettsäure-Natriumsalz'], ['Kopf', 'hydrophil'], ['Schwanz', 'hydrophob']],
    order: [
      { t: 'Wie Seife Fett entfernt', steps: ['Tenside lagern sich an der Wasseroberfläche an', 'Hydrophobe Schwänze dringen in das Fett ein', 'Fett wird in kleine Tröpfchen zerteilt', 'Micellen umhüllen die Fetttröpfchen', 'Micellen werden mit dem Wasser weggespült'] }
    ],
    sort: { title: 'Was erhöht die Esterausbeute?', bins: ['erhöht', 'kein Einfluss / senkt'], items: [['Alkohol im Überschuss', 0], ['Wasser abtrennen', 0], ['Ester abdestillieren', 0], ['mehr Katalysator', 1], ['Wasser zugeben', 1], ['Ester zugeben', 1]] }
  });
})();
