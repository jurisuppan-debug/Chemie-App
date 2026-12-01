/* Kapitel 1–5: Grundlagen, Alkane, Nomenklatur, Reaktionen der Alkane, Alkene & Alkine */
(function () {
  'use strict';
  const F = U.F, L = Mol.lib;
  const CH = window.CHAPTERS = window.CHAPTERS || [];

  CH.push({
    id: 'grundlagen', title: 'Grundlagen der Organik', short: 'Grundlagen', glyph: 'C', color: ['#7c5cff', '#4f8bff'],
    intro: 'Warum ist Kohlenstoff so besonders – und wie schreibt man organische Moleküle auf?',
    sections: [
      { t: 'Was ist organische Chemie?', h: `
        <p>Die <b>organische Chemie</b> ist die Chemie der <b>Kohlenstoffverbindungen</b>. Früher glaubte man, solche Stoffe könnten nur Lebewesen herstellen (<i>„Lebenskraft-Theorie“</i>).</p>
        <div class="box info"><b>1828 – Friedrich Wöhler</b> stellte aus dem anorganischen Salz Ammoniumcyanat den organischen Stoff <b>Harnstoff</b> her. Damit war die Lebenskraft-Theorie widerlegt.</div>
        <figure>${L('harnstoff')}<figcaption>Harnstoff ${F('CO(NH2)2')}</figcaption></figure>
        <p>Heute kennt man über 100 Millionen organische Verbindungen – von Benzin über Medikamente bis zur DNA.</p>
        <div class="box warn"><b>Ausnahmen:</b> ${F('CO')}, ${F('CO2')}, Kohlensäure, Carbonate und Cyanide zählt man zur <b>anorganischen</b> Chemie.</div>` },
      { t: 'Das Kohlenstoff-Atom', h: `
        <p>Kohlenstoff steht in der <b>4. Hauptgruppe</b>: Er hat <b>4 Valenzelektronen</b> und bildet daher <b>4 Atombindungen</b> aus (<b>Vierbindigkeit</b>).</p>
        <figure>${L('methan')}<figcaption>Methan ${F('CH4')} – tetraedrisch, Bindungswinkel 109,5°</figcaption></figure>
        <ul>
          <li>C-Atome können sich zu <b>langen Ketten</b>, <b>Verzweigungen</b> und <b>Ringen</b> verbinden.</li>
          <li>Es gibt <b>Einfach-</b>, <b>Doppel-</b> und <b>Dreifachbindungen</b>.</li>
          <li>C–C- und C–H-Bindungen sind stabil und nahezu <b>unpolar</b> (ΔEN(C,H) = 0,35).</li>
        </ul>
        <div class="box tip"><b>Merke:</b> H ist einbindig, O zweibindig, N dreibindig, C vierbindig – „HONC 1-2-3-4“.</div>` },
      { t: 'Formelschreibweisen', h: `
        <p>Ein Molekül kann man auf verschiedene Arten darstellen – am Beispiel <b>Butan</b>:</p>
        <table class="tbl">
          <tr><th>Schreibweise</th><th>Butan</th></tr>
          <tr><td>Summenformel</td><td>${F('C4H10')}</td></tr>
          <tr><td>Halbstrukturformel</td><td>${F('CH3-CH2-CH2-CH3')}</td></tr>
          <tr><td>Verkürzt</td><td>${F('CH3(CH2)2CH3')}</td></tr>
          <tr><td>Skelettformel</td><td>${Mol.M({ a: 'C 0 0; C .866 -.5; C 1.73 0; C 2.6 -.5', b: '0-1 1-2 2-3', u: 26 })}</td></tr>
        </table>
        <p>In der <b>Skelettformel</b> (Zickzack) ist jede Ecke und jedes Linienende ein C-Atom. Die H-Atome am C werden weggelassen – jedes C wird gedanklich auf 4 Bindungen mit H ergänzt.</p>
        <div class="box tip">Die Summenformel sagt nur, <i>welche</i> Atome <i>wie oft</i> vorkommen. Erst die Strukturformel zeigt, <i>wie</i> sie verknüpft sind.</div>` },
      { t: 'Funktionelle Gruppen', h: `
        <p>Atomgruppen, die die Eigenschaften und Reaktionen eines Moleküls bestimmen, heißen <b>funktionelle Gruppen</b>. Sie geben der Stoffklasse ihren Namen:</p>
        <table class="tbl">
          <tr><th>Gruppe</th><th>Stoffklasse</th><th>Endung</th></tr>
          <tr><td>C=C</td><td>Alkene</td><td>-en</td></tr>
          <tr><td>C≡C</td><td>Alkine</td><td>-in</td></tr>
          <tr><td>–X (Halogen)</td><td>Halogenalkane</td><td>Fluor-, Chlor- …</td></tr>
          <tr><td>${F('-OH')} Hydroxygruppe</td><td>Alkohole</td><td>-ol</td></tr>
          <tr><td>${F('-CHO')} Aldehydgruppe</td><td>Aldehyde</td><td>-al</td></tr>
          <tr><td>C=O (Keto)</td><td>Ketone</td><td>-on</td></tr>
          <tr><td>${F('-COOH')} Carboxygruppe</td><td>Carbonsäuren</td><td>-säure</td></tr>
          <tr><td>${F('-COO-')} Estergruppe</td><td>Ester</td><td>-ester / -oat</td></tr>
          <tr><td>${F('-NH2')} Aminogruppe</td><td>Amine</td><td>-amin</td></tr>
        </table>` },
      { t: 'Homologe Reihen', h: `
        <p>Eine <b>homologe Reihe</b> ist eine Folge von Verbindungen, bei der sich jedes Glied vom nächsten um eine ${F('CH2')}-Gruppe unterscheidet.</p>
        <ul><li>Gleiche allgemeine Summenformel (z. B. ${F('C_nH_{2n+2}')} bei Alkanen)</li>
        <li>Ähnliche chemische Eigenschaften</li>
        <li>Physikalische Eigenschaften (Siedetemperatur, Viskosität …) ändern sich <b>schrittweise</b>.</li></ul>
        <div class="box info">Beispiele: Alkane, Alkene, Alkanole, Alkansäuren.</div>` }
    ],
    summary: ['Organische Chemie = Chemie der Kohlenstoffverbindungen', 'C ist vierbindig und bildet Ketten, Verzweigungen, Ringe', 'Wöhler 1828: Harnstoffsynthese widerlegt die Lebenskraft-Theorie', 'Funktionelle Gruppen bestimmen die Stoffklasse', 'Homologe Reihe: Glieder unterscheiden sich um je eine CH₂-Gruppe'],
    quiz: [
      { q: 'Wie viele Atombindungen bildet ein Kohlenstoffatom normalerweise aus?', o: ['4', '2', '3', '6'], a: 0, e: 'C hat 4 Valenzelektronen und ist daher vierbindig.' },
      { q: 'Wer widerlegte 1828 die Lebenskraft-Theorie?', o: ['Friedrich Wöhler', 'August Kekulé', 'Justus von Liebig', 'Robert Bunsen'], a: 0, e: 'Wöhler synthetisierte Harnstoff aus Ammoniumcyanat.' },
      { q: 'Welcher Stoff zählt NICHT zur organischen Chemie?', o: [F('CO2'), F('CH4'), F('C2H5OH'), F('CH3COOH')], a: 0, e: 'Kohlenstoffdioxid wird wie CO, Carbonate und Cyanide der anorganischen Chemie zugeordnet.' },
      { q: 'Welchen Bindungswinkel hat Methan?', o: ['109,5°', '90°', '120°', '180°'], a: 0, e: 'Die vier Bindungen zeigen in die Ecken eines Tetraeders.' },
      { q: 'Wofür steht eine Ecke in der Skelettformel?', o: ['Ein C-Atom mit passenden H-Atomen', 'Ein H-Atom', 'Ein O-Atom', 'Eine Doppelbindung'], a: 0, e: 'Jede Ecke und jedes Linienende ist ein C-Atom; die H-Atome denkt man sich dazu.' },
      { q: 'Welche funktionelle Gruppe besitzen Alkohole?', o: ['Hydroxygruppe –OH', 'Carboxygruppe –COOH', 'Aminogruppe –NH₂', 'Aldehydgruppe –CHO'], a: 0, e: 'Die Hydroxygruppe kennzeichnet Alkohole (Endung -ol).' },
      { q: 'Um welche Gruppe unterscheiden sich benachbarte Glieder einer homologen Reihe?', o: [F('CH2'), F('CH3'), F('C2H4'), 'Ein H-Atom'], a: 0, e: 'Jedes Glied ist um eine CH₂-Einheit länger.' },
      { q: 'Welche Endung kennzeichnet Ketone?', o: ['-on', '-al', '-ol', '-en'], a: 0, e: 'Propanon (Aceton) ist das einfachste Keton.' },
      { q: 'Welche Formel ist eine Halbstrukturformel?', o: [F('CH3-CH2-OH'), F('C2H6O'), 'C₂H₅–', '2 C, 6 H, 1 O'], a: 0, e: 'Die Halbstrukturformel zeigt die Atomgruppen in ihrer Reihenfolge.' },
      { q: 'Wie viele Bindungen bildet ein Sauerstoffatom in organischen Molekülen?', o: ['2', '1', '3', '4'], a: 0, e: 'HONC: H 1, O 2, N 3, C 4.' }
    ],
    tf: [
      { s: 'Kohlenstoffatome können Ringe bilden.', t: true, e: 'Z. B. Cyclohexan oder Benzol.' },
      { s: 'Organische Stoffe können nur von Lebewesen hergestellt werden.', t: false, e: 'Das ist die widerlegte Lebenskraft-Theorie (Wöhler 1828).' },
      { s: 'Die C–H-Bindung ist nahezu unpolar.', t: true, e: 'ΔEN ≈ 0,35 – praktisch unpolar.' },
      { s: 'Stickstoff ist in organischen Molekülen meist zweibindig.', t: false, e: 'N ist dreibindig (z. B. in Aminen).' },
      { s: 'Die Summenformel verrät, wie die Atome verknüpft sind.', t: false, e: 'Dafür braucht man eine Strukturformel.' },
      { s: 'Carbonsäuren tragen die Carboxygruppe –COOH.', t: true, e: 'Z. B. Ethansäure CH₃COOH.' },
      { s: 'In einer homologen Reihe ändern sich die Siedetemperaturen schrittweise.', t: true, e: 'Mit jeder CH₂-Gruppe steigen sie an.' },
      { s: 'Ein Alken hat mindestens eine C≡C-Dreifachbindung.', t: false, e: 'Alkene haben eine C=C-Doppelbindung, Alkine eine Dreifachbindung.' }
    ],
    cards: [
      { f: 'Organische Chemie', b: 'Chemie der Kohlenstoffverbindungen (außer CO, CO₂, Carbonate, Cyanide …)' },
      { f: 'Vierbindigkeit', b: 'C hat 4 Valenzelektronen → bildet 4 Atombindungen' },
      { f: 'Wöhler 1828', b: 'Harnstoffsynthese aus Ammoniumcyanat → Ende der Lebenskraft-Theorie' },
      { f: 'Funktionelle Gruppe', b: 'Atomgruppe, die Eigenschaften und Reaktionen einer Stoffklasse bestimmt' },
      { f: 'Homologe Reihe', b: 'Glieder unterscheiden sich um je eine CH₂-Gruppe, gleiche allgemeine Formel' },
      { f: 'Skelettformel', b: 'Zickzack-Darstellung: Ecken/Enden = C-Atome, H am C wird weggelassen' },
      { f: 'Bindigkeiten H, O, N, C', b: '1, 2, 3, 4 („HONC“)' },
      { f: 'Tetraeder-Winkel', b: '109,5° (z. B. Methan)' }
    ],
    pairs: [['–OH', 'Alkohol'], ['–COOH', 'Carbonsäure'], ['–CHO', 'Aldehyd'], ['C=C', 'Alken'], ['–NH₂', 'Amin'], ['C≡C', 'Alkin']],
    sort: { title: 'Organisch oder anorganisch?', bins: ['organisch', 'anorganisch'], items: [[F('CH4'), 0], [F('CO2'), 1], [F('C2H5OH'), 0], [F('CaCO3'), 1], ['Harnstoff', 0], [F('NaCl'), 1], ['Glucose', 0], [F('CO'), 1], ['Essigsäure', 0], [F('H2O'), 1]] }
  });

  CH.push({
    id: 'alkane', title: 'Alkane', short: 'Alkane', glyph: 'C–C', color: ['#22c3ee', '#2563eb'],
    intro: 'Die gesättigten Kohlenwasserstoffe: Aufbau, homologe Reihe und Eigenschaften.',
    sections: [
      { t: 'Was sind Alkane?', h: `
        <p><b>Alkane</b> sind <b>gesättigte Kohlenwasserstoffe</b>: Sie bestehen nur aus C und H und enthalten ausschließlich <b>Einfachbindungen</b>.</p>
        <div class="formula-big">${F('C_nH_{2n+2}')}</div>
        <p>Beispiel: n = 5 → ${F('C5H12')} (Pentan). Der Name endet immer auf <b>-an</b>.</p>
        <div class="box info"><b>Cycloalkane</b> bilden einen Ring und haben die Formel ${F('C_nH_{2n}')} – z. B. Cyclohexan ${F('C6H12')}.</div>
        <figure>${L('cyclohexan', { u: 34 })}<figcaption>Cyclohexan</figcaption></figure>` },
      { t: 'Die homologe Reihe', h: `
        <table class="tbl">
          <tr><th>n</th><th>Name</th><th>Formel</th><th>Sdp.</th></tr>
          <tr><td>1</td><td>Methan</td><td>${F('CH4')}</td><td>−162 °C</td></tr>
          <tr><td>2</td><td>Ethan</td><td>${F('C2H6')}</td><td>−89 °C</td></tr>
          <tr><td>3</td><td>Propan</td><td>${F('C3H8')}</td><td>−42 °C</td></tr>
          <tr><td>4</td><td>Butan</td><td>${F('C4H10')}</td><td>−1 °C</td></tr>
          <tr><td>5</td><td>Pentan</td><td>${F('C5H12')}</td><td>36 °C</td></tr>
          <tr><td>6</td><td>Hexan</td><td>${F('C6H14')}</td><td>69 °C</td></tr>
          <tr><td>7</td><td>Heptan</td><td>${F('C7H16')}</td><td>98 °C</td></tr>
          <tr><td>8</td><td>Octan</td><td>${F('C8H18')}</td><td>126 °C</td></tr>
          <tr><td>9</td><td>Nonan</td><td>${F('C9H20')}</td><td>151 °C</td></tr>
          <tr><td>10</td><td>Decan</td><td>${F('C10H22')}</td><td>174 °C</td></tr>
        </table>
        <div class="box tip"><b>Eselsbrücke:</b> „<b>M</b>eine <b>E</b>ltern <b>P</b>flegen <b>B</b>ananen“ – Meth, Eth, Prop, But. Ab C5 griechische Zahlwörter: Pent(a), Hex(a), Hept(a), Oct(a) …</div>
        <p>Bei Raumtemperatur sind C1–C4 <b>gasförmig</b>, C5–C16 <b>flüssig</b>, ab etwa C17 <b>fest</b> (Paraffin).</p>` },
      { t: 'Van-der-Waals-Kräfte & Siedetemperatur', h: `
        <p>Alkanmoleküle sind <b>unpolar</b>. Zwischen ihnen wirken nur schwache <b>Van-der-Waals-Kräfte</b> (London-Kräfte): kurzzeitige, spontane Dipole induzieren Dipole im Nachbarmolekül.</p>
        <ul><li>Je <b>länger</b> die Kette, desto größer die Kontaktfläche → stärkere Van-der-Waals-Kräfte → <b>höhere Siedetemperatur</b> und höhere Viskosität.</li>
        <li>Je <b>verzweigter</b> ein Molekül, desto kugeliger und kleiner die Oberfläche → <b>niedrigere Siedetemperatur</b>.</li></ul>
        <table class="tbl"><tr><th>Isomer von C₅H₁₂</th><th>Sdp.</th></tr>
          <tr><td>Pentan (unverzweigt)</td><td>36 °C</td></tr>
          <tr><td>2-Methylbutan</td><td>28 °C</td></tr>
          <tr><td>2,2-Dimethylpropan (kugelig)</td><td>9,5 °C</td></tr></table>` },
      { t: 'Löslichkeit', h: `
        <p>„<b>Ähnliches löst sich in Ähnlichem</b>“: Alkane sind unpolar und daher</p>
        <ul><li><b>hydrophob</b> (wasserabweisend) – unlöslich in Wasser,</li>
        <li><b>lipophil</b> (fettliebend) – gut löslich in Fetten, Ölen und anderen unpolaren Lösungsmitteln.</li></ul>
        <p>Da Alkane eine geringere Dichte als Wasser haben, <b>schwimmen</b> sie oben (z. B. Ölteppich).</p>` },
      { t: 'Vorkommen & Verwendung', h: `
        <p>Alkane stammen vor allem aus <b>Erdgas</b> (hauptsächlich Methan) und <b>Erdöl</b>. Erdöl wird durch <b>fraktionierte Destillation</b> nach Siedebereichen getrennt:</p>
        <ol class="steps"><li>Raffineriegas (C1–C4) – oben, niedrigste Siedetemperatur</li><li>Benzin (C5–C11)</li><li>Kerosin / Petroleum (C11–C15)</li><li>Diesel / leichtes Heizöl (C15–C20)</li><li>Rückstand (Schmieröle, Bitumen) – unten</li></ol>
        <div class="box info"><b>Cracken:</b> Langkettige Alkane werden in kürzere, begehrtere Moleküle (Benzin) und Alkene zerlegt.</div>` }
    ],
    summary: ['Alkane: nur Einfachbindungen, CₙH₂ₙ₊₂, Endung -an', 'Unpolar → nur Van-der-Waals-Kräfte', 'Längere Kette → höhere Siedetemperatur; Verzweigung senkt sie', 'Hydrophob und lipophil', 'Gewinnung aus Erdöl (fraktionierte Destillation) und Erdgas'],
    quiz: [
      { q: 'Welche allgemeine Summenformel haben Alkane?', o: [F('C_nH_{2n+2}'), F('C_nH_{2n}'), F('C_nH_{2n-2}'), F('C_nH_n')], a: 0, e: 'Kettenförmige Alkane: CₙH₂ₙ₊₂.' },
      { q: 'Wie lautet die Summenformel von Heptan?', o: [F('C7H16'), F('C7H14'), F('C6H14'), F('C7H12')], a: 0, e: 'n = 7 → 2·7+2 = 16 H-Atome.' },
      { q: 'Welches Alkan hat die höchste Siedetemperatur?', o: ['Decan', 'Hexan', 'Butan', 'Methan'], a: 0, e: 'Längste Kette → stärkste Van-der-Waals-Kräfte.' },
      { q: 'Warum hat 2,2-Dimethylpropan eine niedrigere Siedetemperatur als Pentan?', o: ['Kugelige Form, kleinere Kontaktfläche', 'Es ist polar', 'Es bildet Wasserstoffbrücken', 'Es hat weniger C-Atome'], a: 0, e: 'Beide sind C₅H₁₂ – aber die Verzweigung verringert die Oberfläche.' },
      { q: 'Welche Kräfte wirken zwischen Alkanmolekülen?', o: ['Van-der-Waals-Kräfte', 'Wasserstoffbrücken', 'Ionenbindungen', 'Dipol-Dipol-Kräfte'], a: 0, e: 'Alkane sind unpolar – nur London-/Van-der-Waals-Kräfte.' },
      { q: 'Wie verhalten sich Alkane gegenüber Wasser?', o: ['hydrophob, unlöslich', 'hydrophil, gut löslich', 'reagieren heftig', 'lösen sich nur warm'], a: 0, e: 'Unpolar und Wasser polar – sie mischen sich nicht.' },
      { q: 'Welches Alkan ist bei Raumtemperatur flüssig?', o: ['Hexan', 'Propan', 'Butan', 'Ethan'], a: 0, e: 'C5–C16 sind flüssig.' },
      { q: 'Welche Formel hat Cyclopentan?', o: [F('C5H10'), F('C5H12'), F('C5H8'), F('C6H12')], a: 0, e: 'Cycloalkane: CₙH₂ₙ.' },
      { q: 'Was passiert beim Cracken?', o: ['Lange Alkane werden in kürzere zerlegt', 'Alkane werden verbrannt', 'Alkane werden polymerisiert', 'Erdöl wird gefiltert'], a: 0, e: 'Aus Schweröl wird so z. B. mehr Benzin gewonnen.' },
      { q: 'Welche Fraktion steigt bei der Erdöldestillation am höchsten?', o: ['Raffineriegas', 'Diesel', 'Bitumen', 'Kerosin'], a: 0, e: 'Kleinste Moleküle → niedrigste Siedetemperatur → ganz oben.' }
    ],
    tf: [
      { s: 'Alkane enthalten Doppelbindungen.', t: false, e: 'Alkane sind gesättigt – nur Einfachbindungen.' },
      { s: 'Butan ist bei 20 °C gasförmig.', t: true, e: 'Sdp. ≈ −1 °C (Feuerzeuggas).' },
      { s: 'Verzweigte Alkane sieden höher als unverzweigte Isomere.', t: false, e: 'Verzweigung verkleinert die Oberfläche → niedrigere Siedetemperatur.' },
      { s: 'Alkane sind lipophil.', t: true, e: 'Sie lösen sich gut in Fetten und Ölen.' },
      { s: 'Octan hat die Formel C₈H₁₈.', t: true, e: '2·8+2 = 18.' },
      { s: 'Alkane haben eine größere Dichte als Wasser.', t: false, e: 'Sie schwimmen auf Wasser.' },
      { s: 'Erdgas besteht überwiegend aus Methan.', t: true, e: 'Etwa 75–99 % je nach Lagerstätte.' },
      { s: 'Die Viskosität sinkt mit zunehmender Kettenlänge.', t: false, e: 'Längere Ketten → zähflüssiger.' }
    ],
    cards: [
      { f: 'Alkane – allgemeine Formel', b: 'CₙH₂ₙ₊₂ (Cycloalkane: CₙH₂ₙ)' },
      { f: 'gesättigt', b: 'nur C–C-Einfachbindungen, keine Mehrfachbindungen' },
      { f: 'Van-der-Waals-Kräfte', b: 'schwache Anziehung durch spontane/induzierte Dipole; wachsen mit der Moleküloberfläche' },
      { f: 'hydrophob / lipophil', b: 'wasserabweisend / fettliebend' },
      { f: 'Einfluss der Verzweigung', b: 'kugeligere Moleküle, kleinere Kontaktfläche → niedrigere Siedetemperatur' },
      { f: 'Fraktionierte Destillation', b: 'Trennung von Erdöl nach Siedebereichen (Gas, Benzin, Kerosin, Diesel, Rückstand)' },
      { f: 'Cracken', b: 'Spalten langkettiger Alkane in kürzere Alkane und Alkene' },
      { f: 'Aggregatzustände (RT)', b: 'C1–C4 gasförmig, C5–C16 flüssig, ab ~C17 fest' }
    ],
    pairs: [['Methan', F('CH4')], ['Ethan', F('C2H6')], ['Propan', F('C3H8')], ['Butan', F('C4H10')], ['Pentan', F('C5H12')], ['Hexan', F('C6H14')]],
    order: [
      { t: 'Ordne nach steigender Siedetemperatur', steps: ['Methan', 'Propan', 'Pentan', 'Heptan', 'Decan'] },
      { t: 'Fraktionen der Erdöldestillation (von oben nach unten)', steps: ['Raffineriegas', 'Benzin', 'Kerosin', 'Diesel', 'Bitumen-Rückstand'] },
      { t: 'C₅H₁₂-Isomere nach steigender Siedetemperatur', steps: ['2,2-Dimethylpropan', '2-Methylbutan', 'Pentan'] }
    ],
    sort: { title: 'Aggregatzustand bei 20 °C', bins: ['gasförmig', 'flüssig', 'fest'], items: [['Methan', 0], ['Butan', 0], ['Propan', 0], ['Hexan', 1], ['Octan', 1], ['Decan', 1], ['Eicosan C₂₀', 2], ['Paraffin C₂₅', 2]] }
  });

  CH.push({
    id: 'nomenklatur', title: 'Nomenklatur & Isomerie der Alkane', short: 'Nomenklatur', glyph: 'IUPAC', color: ['#f472b6', '#a855f7'],
    intro: 'Verzweigte Alkane nach IUPAC benennen – Schritt für Schritt, wie im Arbeitsblatt.',
    sections: [
      { t: 'Isomerie', h: `
        <p><b>Isomere</b> sind Verbindungen mit <b>gleicher Summenformel</b>, aber <b>unterschiedlicher Struktur</b> – und damit unterschiedlichen Eigenschaften.</p>
        <p>Unterscheiden sie sich in der Verknüpfung der Atome, spricht man von <b>Konstitutionsisomerie</b> (Strukturisomerie).</p>
        <div class="dual">
          <figure>${Alkane.render({ n: 4, subs: [] }, { mode: 'skeletal' })}<figcaption>Butan</figcaption></figure>
          <figure>${Alkane.render({ n: 3, subs: [{ pos: 2, len: 1 }] }, { mode: 'skeletal' })}<figcaption>2-Methylpropan</figcaption></figure>
        </div>
        <table class="tbl"><tr><th>Summenformel</th><th>Anzahl Isomere</th></tr>
          <tr><td>${F('C4H10')}</td><td>2</td></tr><tr><td>${F('C5H12')}</td><td>3</td></tr><tr><td>${F('C6H14')}</td><td>5</td></tr>
          <tr><td>${F('C7H16')}</td><td>9</td></tr><tr><td>${F('C8H18')}</td><td>18</td></tr><tr><td>${F('C10H22')}</td><td>75</td></tr></table>` },
      { t: 'Alkylreste', h: `
        <p>Entfernt man von einem Alkan ein H-Atom, entsteht ein <b>Alkylrest</b> (Seitenkette). Die Endung <b>-an</b> wird zu <b>-yl</b>:</p>
        <table class="tbl"><tr><th>Rest</th><th>Formel</th></tr>
          <tr><td>Methyl</td><td>${F('-CH3')}</td></tr>
          <tr><td>Ethyl</td><td>${F('-CH2-CH3')} = ${F('-C2H5')}</td></tr>
          <tr><td>Propyl</td><td>${F('-CH2-CH2-CH3')} = ${F('-C3H7')}</td></tr>
          <tr><td>Butyl</td><td>${F('-C4H9')}</td></tr></table>
        <div class="box tip">Im Arbeitsblatt sind <span class="mark pink">Methylgruppen pink</span>, <span class="mark green">Ethylgruppen grün</span> und die <span class="mark yellow">Hauptkette gelb</span> markiert – genauso zeigt es auch der Trainer in dieser App.</div>` },
      { t: 'Die IUPAC-Regeln', h: `
        <ol class="steps big">
          <li><b>Hauptkette suchen:</b> die <b>längste</b> durchgehende Kette von C-Atomen. Achtung: Sie muss nicht gerade gezeichnet sein! Bei gleicher Länge: die Kette mit den <b>meisten Seitenketten</b>.</li>
          <li><b>Hauptkette benennen:</b> Name des Alkans mit dieser Kettenlänge (z. B. 7 C → Heptan).</li>
          <li><b>Nummerieren:</b> von dem Ende her, das den Seitenketten die <b>kleinstmöglichen Nummern</b> (Lokanten) gibt. Entscheidend ist der <b>erste Unterschied</b>.</li>
          <li><b>Seitenketten benennen:</b> Methyl, Ethyl, Propyl … mit der Nummer davor: 3-Methyl.</li>
          <li><b>Gleiche Reste zusammenfassen:</b> mit <b>di</b> (2), <b>tri</b> (3), <b>tetra</b> (4), <b>penta</b> (5): 2,3-Dimethyl.</li>
          <li><b>Alphabetisch ordnen:</b> Ethyl vor Methyl vor Propyl. Die Vorsilben di-, tri- … zählen dabei <b>nicht</b>!</li>
          <li><b>Zusammensetzen:</b> Zahlen untereinander mit Komma, Zahl und Wort mit Bindestrich, der Name der Hauptkette wird angehängt.</li>
        </ol>
        <div class="formula-big">4-Ethyl-2,8-dimethylnonan</div>
        <button class="btn primary block" data-go="nomen">Jetzt im Nomenklatur-Trainer üben →</button>` },
      { t: 'Beispiel aus dem Arbeitsblatt', h: `
        <p>Aufgabe 10 des Arbeitsblatts:</p>
        <figure class="wide">${(function () { const sp = Alkane.parseName('4-Ethyl-2,8-dimethylnonan'); return Alkane.render(sp, { mode: 'skeletal', solution: Alkane.nameSpec(sp), numbers: true }); })()}</figure>
        <ol class="steps"><li>Längste Kette: <b>9 C</b> → Nonan</li><li>Seitenketten: Ethyl und zwei Methyl</li><li>Nummerierung von links: 2, 4, 8 – von rechts wäre es 2, 6, 8. Erster Unterschied: 4 &lt; 6 → von links!</li><li>Alphabetisch: <b>E</b>thyl vor <b>M</b>ethyl</li><li>Ergebnis: <b>4-Ethyl-2,8-dimethylnonan</b></li></ol>
        <p>Dieselbe Struktur als Halbstrukturformel:</p>
        <figure class="wide">${(function () { const sp = Alkane.parseName('4-Ethyl-2,8-dimethylnonan'); return Alkane.render(sp, { mode: 'condensed', solution: Alkane.nameSpec(sp), numbers: true }); })()}</figure>` },
      { t: 'Typische Fehler', h: `
        <div class="box warn"><b>Fehler 1 – nicht die längste Kette:</b> „2-Ethylpentan“ gibt es nicht! Die Ethylgruppe verlängert die Kette: richtig ist <b>3-Methylhexan</b>.</div>
        <div class="dual"><figure>${(function () { const sp = { n: 5, subs: [{ pos: 2, len: 2 }] }; return Alkane.render(sp, { mode: 'skeletal', solution: Alkane.nameSpec(sp), numbers: true }); })()}<figcaption>3-Methylhexan</figcaption></figure></div>
        <div class="box warn"><b>Fehler 2 – falsch nummeriert:</b> „4-Methylpentan“ → richtig <b>2-Methylpentan</b> (kleinste Nummern).</div>
        <div class="box warn"><b>Fehler 3 – di/tri vergessen:</b> „2,3-Methylpentan“ → richtig <b>2,3-Dimethylpentan</b>.</div>
        <div class="box warn"><b>Fehler 4 – alphabetische Reihenfolge:</b> „2,8-Dimethyl-4-ethylnonan“ → richtig <b>4-Ethyl-2,8-dimethylnonan</b>.</div>
        <div class="box warn"><b>Fehler 5 – Methyl am Kettenende:</b> Eine „1-Methyl“-Gruppe verlängert einfach die Hauptkette.</div>` },
      { t: 'Vom Namen zur Struktur', h: `
        <p>Umgekehrt (Arbeitsauftrag 2) geht man so vor:</p>
        <ol class="steps"><li>Hauptkette aus dem Namensende zeichnen (…<b>nonan</b> → 9 C).</li><li>C-Atome durchnummerieren.</li><li>Seitenketten an die genannten Positionen setzen.</li><li>Jedes C mit H-Atomen auf 4 Bindungen auffüllen: CH₃, CH₂, CH oder C.</li></ol>
        <p>Beispiel <b>2,4-Dimethylpentan</b>:</p>
        <figure class="wide">${Alkane.render({ n: 5, subs: [{ pos: 2, len: 1 }, { pos: 4, len: 1 }] }, { mode: 'condensed' })}</figure>
        <button class="btn primary block" data-go="build">Im Molekül-Baukasten üben →</button>` }
    ],
    summary: ['Isomere: gleiche Summenformel, andere Struktur', 'Längste Kette = Hauptkette (gleich lang: die mit mehr Seitenketten)', 'Nummerieren: kleinste Lokanten, erster Unterschied entscheidet', 'Gleiche Reste mit di-, tri-, tetra- zusammenfassen', 'Alphabetisch ordnen – Vorsilben zählen nicht'],
    quiz: [
      { q: 'Wie heißt ' + F('CH3-CH(CH3)-CH2-CH2-CH3') + '?', o: ['2-Methylpentan', '4-Methylpentan', '2-Methylbutan', 'Hexan'], a: 0, e: 'Kette 5 C, Methyl an C2 (kleinste Nummer).' },
      { q: 'Welcher Name ist korrekt?', o: ['3-Methylhexan', '2-Ethylpentan', '4-Methylhexan', '2-Propylbutan'], a: 0, e: '2-Ethylpentan und 2-Propylbutan nutzen nicht die längste Kette.' },
      { q: 'Wie viele Konstitutionsisomere hat Pentan (C₅H₁₂)?', o: ['3', '2', '4', '5'], a: 0, e: 'Pentan, 2-Methylbutan, 2,2-Dimethylpropan.' },
      { q: 'Wie viele Konstitutionsisomere gibt es zu C₆H₁₄?', o: ['5', '3', '4', '9'], a: 0, e: 'Hexan, 2-/3-Methylpentan, 2,2-/2,3-Dimethylbutan.' },
      { q: 'Welche Reihenfolge ist richtig?', o: ['4-Ethyl-2,8-dimethylnonan', '2,8-Dimethyl-4-ethylnonan', '4-Ethyl-2,8-methylnonan', '6-Ethyl-2,8-dimethylnonan'], a: 0, e: 'Alphabetisch (E vor M), mit „di“ und kleinsten Lokanten.' },
      { q: 'Was bedeutet die Vorsilbe „tetra“?', o: ['vier', 'drei', 'fünf', 'zwei'], a: 0, e: 'di 2, tri 3, tetra 4, penta 5.' },
      { q: 'Welche Formel hat der Ethylrest?', o: [F('-C2H5'), F('-CH3'), F('-C2H6'), F('-C3H7')], a: 0, e: 'Ethan C₂H₆ minus ein H.' },
      { q: 'Wonach wird die Hauptkette gewählt?', o: ['Längste durchgehende Kette', 'Gerade gezeichnete Kette', 'Kette mit den meisten H-Atomen', 'Kette mit den wenigsten Seitenketten'], a: 0, e: 'Immer die längste – egal wie sie gezeichnet ist.' },
      { q: 'Lokanten 2,3,6 oder 3,6,7 – was ist richtig?', o: ['2,3,6', '3,6,7', 'beides', 'keins'], a: 0, e: 'Erster Unterschied: 2 < 3.' },
      { q: 'Wie lautet die Summenformel von 2,2,4-Trimethylpentan („Isooctan“)?', o: [F('C8H18'), F('C5H12'), F('C7H16'), F('C8H16')], a: 0, e: '5 + 3 = 8 C-Atome → C₈H₁₈.' },
      { q: 'Welcher Name verstößt gegen die Regeln?', o: ['2,3-Methylpentan', '2,3-Dimethylpentan', '3-Ethylpentan', '2,2-Dimethylbutan'], a: 0, e: 'Es fehlt das „di“.' },
      { q: 'Wie heißt das Alkan mit 9 C-Atomen?', o: ['Nonan', 'Octan', 'Decan', 'Heptan'], a: 0, e: 'Non = 9.' }
    ],
    tf: [
      { s: 'Isomere haben die gleiche Summenformel.', t: true, e: 'Aber eine unterschiedliche Struktur.' },
      { s: 'Die Hauptkette ist immer die waagerecht gezeichnete Kette.', t: false, e: 'Sie kann „um die Ecke“ in eine Seitenkette führen.' },
      { s: 'Bei der alphabetischen Ordnung zählt „di“ mit.', t: false, e: 'Dimethyl wird unter „m“ einsortiert.' },
      { s: '2-Ethylpentan ist ein korrekter IUPAC-Name.', t: false, e: 'Richtig: 3-Methylhexan.' },
      { s: 'Isomere haben gleiche Siedetemperaturen.', t: false, e: 'Die Struktur beeinflusst die Van-der-Waals-Kräfte.' },
      { s: '2,2-Dimethylpropan ist ein Isomer von Pentan.', t: true, e: 'Beide C₅H₁₂.' },
      { s: 'Zahlen werden durch Kommas, Zahl und Wort durch Bindestrich getrennt.', t: true, e: 'z. B. 2,3-Dimethylpentan.' },
      { s: 'Ein Methylrest an C1 ist erlaubt und heißt „1-Methyl“.', t: false, e: 'Er verlängert die Hauptkette.' }
    ],
    cards: [
      { f: 'Isomere', b: 'Gleiche Summenformel, verschiedene Struktur(formel)' },
      { f: 'Regel 1', b: 'Längste C-Kette = Hauptkette (bei Gleichstand: mehr Seitenketten)' },
      { f: 'Regel Nummerierung', b: 'Kleinstmögliche Lokanten, am ersten Unterschied entscheiden' },
      { f: 'di / tri / tetra / penta', b: '2 / 3 / 4 / 5 gleiche Reste' },
      { f: 'Alphabetische Ordnung', b: 'Nach dem Restnamen (Ethyl < Methyl < Propyl); Vorsilben zählen nicht' },
      { f: 'Isomere von C₅H₁₂', b: 'Pentan, 2-Methylbutan, 2,2-Dimethylpropan' },
      { f: '„2-Ethylpentan“ korrekt?', b: 'Nein – längste Kette hat 6 C → 3-Methylhexan' },
      { f: 'Alkylrest', b: 'Alkan minus ein H, Endung -yl (Methyl, Ethyl …)' }
    ],
    pairs: [['Methyl', F('-CH3')], ['Ethyl', F('-C2H5')], ['Propyl', F('-C3H7')], ['di', '2'], ['tri', '3'], ['tetra', '4']],
    order: [
      { t: 'Schritte der IUPAC-Benennung', steps: ['Längste Kette suchen', 'Hauptkette benennen', 'Kette nummerieren (kleinste Lokanten)', 'Seitenketten benennen und zählen', 'Alphabetisch ordnen und zusammensetzen'] }
    ],
    sort: { title: 'Korrekter IUPAC-Name?', bins: ['korrekt', 'fehlerhaft'], items: [['2-Methylpentan', 0], ['4-Methylpentan', 1], ['3-Ethylpentan', 0], ['2-Ethylbutan', 1], ['2,2-Dimethylbutan', 0], ['2,3-Methylhexan', 1], ['3-Ethyl-2-methylhexan', 0], ['2-Methyl-3-ethylhexan', 1]] }
  });

  CH.push({
    id: 'alkanreaktionen', title: 'Reaktionen der Alkane', short: 'Alkan-Reaktionen', glyph: 'R·', color: ['#fb923c', '#ef4444'],
    intro: 'Verbrennung und radikalische Substitution – wie reaktionsträge Alkane doch reagieren.',
    sections: [
      { t: 'Reaktionsträgheit', h: `
        <p>Alkane heißen auch <b>Paraffine</b> (lat. <i>parum affinis</i> = wenig reaktionsfreudig). Ihre C–C- und C–H-Bindungen sind stabil und unpolar – Säuren, Laugen oder Oxidationsmittel greifen sie bei Raumtemperatur kaum an.</p>
        <p>Zwei wichtige Reaktionen gibt es trotzdem: die <b>Verbrennung</b> und die <b>radikalische Substitution</b> mit Halogenen.</p>` },
      { t: 'Verbrennung', h: `
        <p><b>Vollständige Verbrennung</b> (genug Sauerstoff): Es entstehen Kohlenstoffdioxid und Wasser – stark exotherm.</p>
        <div class="eq">${F('CH4 + 2 O2')} → ${F('CO2 + 2 H2O')}</div>
        <div class="eq">${F('2 C8H18 + 25 O2')} → ${F('16 CO2 + 18 H2O')}</div>
        <p><b>Unvollständige Verbrennung</b> (Sauerstoffmangel): Es entstehen zusätzlich giftiges <b>Kohlenstoffmonooxid</b> ${F('CO')} und <b>Ruß</b> (C).</p>
        <div class="box tip"><b>Ausgleichen:</b> erst C, dann H, zuletzt O. Bei ungerader O-Zahl alles verdoppeln.</div>` },
      { t: 'Radikalische Substitution', h: `
        <p>Unter <b>Lichteinwirkung</b> (hν) reagieren Alkane mit Halogenen wie Brom oder Chlor. Ein H-Atom wird durch ein Halogenatom <b>ersetzt</b> (Substitution):</p>
        <div class="eq">${F('CH4 + Cl2')} —hν→ ${F('CH3Cl + HCl')}</div>
        <p><b>Radikale</b> sind Teilchen mit einem <b>ungepaarten Elektron</b> (Punkt: Cl·). Sie sind sehr reaktiv.</p>
        <ol class="steps big">
          <li><b>Startreaktion:</b> Licht spaltet das Halogenmolekül <b>homolytisch</b>: ${F('Cl2')} → 2 Cl·</li>
          <li><b>Kettenfortpflanzung:</b><br>Cl· + ${F('CH4')} → ${F('HCl')} + ·${F('CH3')}<br>·${F('CH3')} + ${F('Cl2')} → ${F('CH3Cl')} + Cl·<br>Das Cl· startet die Kette erneut (<b>Kettenreaktion</b>).</li>
          <li><b>Kettenabbruch:</b> zwei Radikale treffen aufeinander:<br>Cl· + Cl· → ${F('Cl2')}<br>·${F('CH3')} + Cl· → ${F('CH3Cl')}<br>·${F('CH3')} + ·${F('CH3')} → ${F('C2H6')}</li>
        </ol>` },
      { t: 'Nachweis & Folgeprodukte', h: `
        <p>Versuch: Heptan + Bromwasser im Licht → die <b>braune Farbe verschwindet langsam</b>, es entsteht ${F('HBr')}.</p>
        <ul><li>${F('HBr')}/${F('HCl')} färbt feuchtes <b>Indikatorpapier rot</b> (saure Lösung).</li>
        <li>Mit Silbernitratlösung bildet ${F('Br^-')} einen gelblichen Niederschlag (AgBr).</li></ul>
        <div class="box info">Bei Überschuss an Halogen entstehen Mehrfachsubstitutionsprodukte: ${F('CH2Cl2')}, ${F('CHCl3')} (Chloroform), ${F('CCl4')}.</div>
        <div class="box warn">Im Dunkeln läuft die Reaktion <b>nicht</b> ab – das Licht wird für die Startreaktion gebraucht.</div>` }
    ],
    summary: ['Alkane sind reaktionsträge (Paraffine)', 'Vollständige Verbrennung → CO₂ + H₂O', 'Unvollständige Verbrennung → CO und Ruß', 'Radikalische Substitution: Start, Kettenfortpflanzung, Abbruch', 'Licht spaltet Halogenmoleküle homolytisch in Radikale'],
    quiz: [
      { q: 'Was entsteht bei der vollständigen Verbrennung von Alkanen?', o: ['CO₂ und H₂O', 'CO und H₂', 'C und H₂O', 'CH₄ und O₂'], a: 0, e: 'Bei ausreichend O₂ entstehen Kohlenstoffdioxid und Wasser.' },
      { q: 'Was ist ein Radikal?', o: ['Teilchen mit ungepaartem Elektron', 'Positiv geladenes Ion', 'Negativ geladenes Ion', 'Ein Edelgasatom'], a: 0, e: 'Das ungepaarte Elektron macht Radikale sehr reaktiv.' },
      { q: 'Wodurch wird die radikalische Substitution gestartet?', o: ['Licht (hν)', 'Katalysator Eisen', 'Wasser', 'Kälte'], a: 0, e: 'Licht spaltet z. B. Br₂ homolytisch in zwei Br·.' },
      { q: 'Welcher Schritt ist eine Kettenabbruchreaktion?', o: ['Cl· + Cl· → Cl₂', 'Cl₂ → 2 Cl·', 'Cl· + CH₄ → HCl + ·CH₃', '·CH₃ + Cl₂ → CH₃Cl + Cl·'], a: 0, e: 'Zwei Radikale verbinden sich – keine neuen Radikale.' },
      { q: 'Wie heißt die Spaltung eines Moleküls in zwei Radikale?', o: ['homolytisch', 'heterolytisch', 'elektrolytisch', 'katalytisch'], a: 0, e: 'Jedes Atom erhält ein Elektron des Bindungspaares.' },
      { q: 'Welches giftige Gas entsteht bei O₂-Mangel?', o: ['Kohlenstoffmonooxid', 'Kohlenstoffdioxid', 'Methan', 'Ozon'], a: 0, e: 'CO blockiert das Hämoglobin.' },
      { q: 'Wie viele O₂ braucht man für 1 Propan (C₃H₈)?', o: ['5', '3', '4', '7'], a: 0, e: 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.' },
      { q: 'Welches Nebenprodukt entsteht bei der Bromierung von Heptan?', o: ['Bromwasserstoff', 'Wasser', 'Wasserstoff', 'Brommethan'], a: 0, e: 'Das ersetzte H bildet mit Br das Gas HBr.' },
      { q: 'Wie heißt CHCl₃ trivial?', o: ['Chloroform', 'Tetrachlorkohlenstoff', 'Methylchlorid', 'Freon'], a: 0, e: 'Trichlormethan = Chloroform.' },
      { q: 'Warum heißen Alkane auch Paraffine?', o: ['Sie sind wenig reaktionsfreudig', 'Sie riechen nach Paraffin', 'Sie sind fest', 'Sie sind polar'], a: 0, e: 'parum affinis = wenig verwandt/reaktiv.' }
    ],
    tf: [
      { s: 'Die radikalische Substitution läuft auch im Dunkeln ab.', t: false, e: 'Licht ist für die Startreaktion nötig.' },
      { s: 'Bei der Substitution wird ein Atom durch ein anderes ersetzt.', t: true, e: 'Hier ein H durch ein Halogen.' },
      { s: 'Die Kettenfortpflanzung erzeugt immer wieder neue Radikale.', t: true, e: 'Deshalb ist es eine Kettenreaktion.' },
      { s: 'Bei der unvollständigen Verbrennung entsteht Ruß.', t: true, e: 'Und Kohlenstoffmonooxid.' },
      { s: 'HBr färbt feuchtes Indikatorpapier blau.', t: false, e: 'HBr bildet eine saure Lösung → rot.' },
      { s: 'Die Verbrennung von Alkanen ist endotherm.', t: false, e: 'Sie ist stark exotherm (Heizen, Motoren).' },
      { s: 'Aus zwei Methylradikalen kann Ethan entstehen.', t: true, e: 'Das ist ein Kettenabbruch.' },
      { s: 'Alkane reagieren heftig mit Säuren.', t: false, e: 'Alkane sind reaktionsträge.' }
    ],
    cards: [
      { f: 'Radikal', b: 'Atom/Molekül mit ungepaartem Elektron, z. B. Cl·' },
      { f: 'Homolyse', b: 'Bindungsspaltung, bei der jedes Atom ein Elektron behält → 2 Radikale' },
      { f: 'Startreaktion', b: 'X₂ —hν→ 2 X·' },
      { f: 'Kettenfortpflanzung', b: 'X· + R–H → HX + R· ;  R· + X₂ → R–X + X·' },
      { f: 'Kettenabbruch', b: 'Zwei Radikale vereinigen sich (X–X, R–X, R–R)' },
      { f: 'Vollständige Verbrennung', b: 'Alkan + O₂ → CO₂ + H₂O (exotherm)' },
      { f: 'Unvollständige Verbrennung', b: 'O₂-Mangel → CO, Ruß (C), H₂O' },
      { f: 'Nachweis von HBr', b: 'Rotfärbung von feuchtem Indikatorpapier; AgNO₃ → gelblicher Niederschlag' }
    ],
    pairs: [['Start', 'Cl₂ → 2 Cl·'], ['Fortpflanzung', 'Cl· + CH₄ → HCl + ·CH₃'], ['Abbruch', '·CH₃ + ·CH₃ → C₂H₆'], ['Radikal', 'ungepaartes Elektron'], ['hν', 'Lichtenergie'], ['CO', 'unvollständige Verbrennung']],
    order: [
      { t: 'Radikalische Substitution von Methan mit Chlor', steps: ['Licht spaltet Cl₂ in zwei Cl-Radikale', 'Cl· entreißt Methan ein H-Atom → HCl + ·CH₃', '·CH₃ reagiert mit Cl₂ → CH₃Cl + Cl·', 'Neues Cl· setzt die Kette fort', 'Zwei Radikale treffen sich → Kettenabbruch'] }
    ],
    sort: { title: 'Welcher Reaktionsschritt?', bins: ['Start', 'Fortpflanzung', 'Abbruch'], items: [['Br₂ → 2 Br·', 0], ['Cl₂ → 2 Cl·', 0], ['Br· + C₇H₁₆ → HBr + ·C₇H₁₅', 1], ['·CH₃ + Cl₂ → CH₃Cl + Cl·', 1], ['Cl· + Cl· → Cl₂', 2], ['·CH₃ + ·CH₃ → C₂H₆', 2], ['·CH₃ + Cl· → CH₃Cl', 2]] }
  });

  CH.push({
    id: 'alkene', title: 'Alkene & Alkine', short: 'Alkene', glyph: 'C=C', color: ['#34d399', '#059669'],
    intro: 'Ungesättigte Kohlenwasserstoffe, cis/trans-Isomerie und die elektrophile Addition.',
    sections: [
      { t: 'Alkene und Alkine', h: `
        <p><b>Alkene</b> enthalten mindestens eine <b>C=C-Doppelbindung</b>, <b>Alkine</b> eine <b>C≡C-Dreifachbindung</b>. Beide sind <b>ungesättigt</b>.</p>
        <table class="tbl"><tr><th></th><th>Formel</th><th>Endung</th><th>Beispiel</th></tr>
          <tr><td>Alkane</td><td>${F('C_nH_{2n+2}')}</td><td>-an</td><td>Ethan</td></tr>
          <tr><td>Alkene</td><td>${F('C_nH_{2n}')}</td><td>-en</td><td>Ethen</td></tr>
          <tr><td>Alkine</td><td>${F('C_nH_{2n-2}')}</td><td>-in</td><td>Ethin</td></tr></table>
        <div class="dual"><figure>${L('ethen', { u: 34 })}<figcaption>Ethen – planar, 120°</figcaption></figure><figure>${L('ethin', { u: 34 })}<figcaption>Ethin – linear, 180°</figcaption></figure></div>
        <p>Die Doppelbindung besteht aus einer <b>σ-Bindung</b> und einer <b>π-Bindung</b>. Die π-Elektronen sind leicht angreifbar – darum sind Alkene viel <b>reaktiver</b> als Alkane.</p>` },
      { t: 'Benennung', h: `
        <ol class="steps"><li>Hauptkette = längste Kette <b>mit</b> der Mehrfachbindung.</li><li>So nummerieren, dass die Doppelbindung die <b>kleinste Nummer</b> erhält.</li><li>Die Nummer des ersten C der Doppelbindung vor die Endung setzen: <b>But-2-en</b>, <b>Pent-1-en</b>.</li><li>Mehrere Doppelbindungen: -dien, -trien → <b>Buta-1,3-dien</b>.</li></ol>
        <div class="box tip">${F('CH2=CH-CH2-CH3')} ist <b>But-1-en</b>, ${F('CH3-CH=CH-CH3')} ist <b>But-2-en</b>.</div>` },
      { t: 'cis-trans-Isomerie', h: `
        <p>Um die Doppelbindung ist <b>keine freie Drehung</b> möglich. Tragen beide C-Atome der Doppelbindung zwei verschiedene Reste, gibt es zwei Isomere:</p>
        <div class="dual"><figure>${L('cisbuten', { u: 40 })}<figcaption><b>cis</b>-But-2-en (Z)<br>Reste auf derselben Seite</figcaption></figure><figure>${L('transbuten', { u: 40 })}<figcaption><b>trans</b>-But-2-en (E)<br>Reste auf entgegengesetzten Seiten</figcaption></figure></div>
        <div class="box info">cis-trans-Isomere sind <b>Stereoisomere</b>: gleiche Verknüpfung, aber andere räumliche Anordnung. Sie haben z. B. unterschiedliche Siedetemperaturen.</div>` },
      { t: 'Elektrophile Addition', h: `
        <p>Typische Reaktion der Alkene ist die <b>Addition</b>: Die Doppelbindung wird aufgebrochen und zwei Atome lagern sich an.</p>
        <div class="eq">${F('CH2=CH2 + Br2')} → ${F('CH2Br-CH2Br')} (1,2-Dibromethan)</div>
        <p><b>Mechanismus (Bromierung):</b></p>
        <ol class="steps big"><li><b>Polarisierung:</b> Das ${F('Br2')}-Molekül nähert sich der elektronenreichen Doppelbindung und wird polarisiert (Br<sup>δ+</sup>–Br<sup>δ−</sup>).</li>
        <li><b>π-Komplex:</b> Lockere Anlagerung an die π-Elektronen.</li>
        <li><b>Bromonium-Ion:</b> Die Br–Br-Bindung wird <b>heterolytisch</b> gespalten; es entsteht ein cyclisches Bromonium-Ion und ein ${F('Br^-')}.</li>
        <li><b>Rückseitenangriff:</b> Das ${F('Br^-')} greift von der Rückseite an → <b>anti</b>-Addition zum Dibromalkan.</li></ol>
        <div class="box tip"><b>Elektrophil</b> = „elektronenliebend“: Teilchen mit Elektronenmangel (hier Br<sup>δ+</sup>), das ein elektronenreiches Zentrum angreift.</div>` },
      { t: 'Nachweis & weitere Additionen', h: `
        <div class="box info"><b>Bromwasser-Probe:</b> Gibt man braunes Bromwasser zu einem Alken, <b>entfärbt</b> es sich sofort – auch im Dunkeln. Alkane entfärben es nur langsam und nur im Licht.</div>
        <ul><li><b>Hydrierung:</b> + ${F('H2')} (Katalysator Pt/Ni) → Alkan</li>
        <li><b>Hydratisierung:</b> + ${F('H2O')} (Säurekatalyse) → Alkohol, z. B. Ethen → Ethanol</li>
        <li><b>Hydrohalogenierung:</b> + HBr → Bromalkan</li></ul>
        <div class="box warn"><b>Regel von Markownikow:</b> Bei der Addition von HX an unsymmetrische Alkene geht das H an das C-Atom, das bereits <b>mehr H-Atome</b> trägt. Propen + HBr → <b>2-Brompropan</b> (Hauptprodukt).</div>` }
    ],
    summary: ['Alkene: C=C, CₙH₂ₙ, -en; Alkine: C≡C, CₙH₂ₙ₋₂, -in', 'Doppelbindung = σ + π, keine freie Drehbarkeit', 'cis/trans-Isomerie an der Doppelbindung', 'Elektrophile Addition über π-Komplex und Bromonium-Ion', 'Nachweis: schnelle Entfärbung von Bromwasser'],
    quiz: [
      { q: 'Welche allgemeine Formel haben Alkene (mit einer Doppelbindung)?', o: [F('C_nH_{2n}'), F('C_nH_{2n+2}'), F('C_nH_{2n-2}'), F('C_nH_{n}')], a: 0, e: 'Eine Doppelbindung → zwei H weniger als beim Alkan.' },
      { q: 'Wie heißt ' + F('CH3-CH=CH-CH2-CH3') + '?', o: ['Pent-2-en', 'Pent-3-en', 'But-2-en', 'Pentan'], a: 0, e: 'Nummerierung so, dass die Doppelbindung die kleinste Nummer bekommt.' },
      { q: 'Wie lässt sich eine C=C-Doppelbindung nachweisen?', o: ['Schnelle Entfärbung von Bromwasser', 'Fehling-Probe', 'Glimmspanprobe', 'Kalkwasser trübt sich'], a: 0, e: 'Br₂ addiert sofort an die Doppelbindung.' },
      { q: 'Welches Zwischenprodukt entsteht bei der Bromierung von Ethen?', o: ['Bromonium-Ion', 'Carbanion', 'Methylradikal', 'Carboxylat-Ion'], a: 0, e: 'Ein cyclisches, positiv geladenes Bromonium-Ion.' },
      { q: 'Was ist ein Elektrophil?', o: ['Teilchen mit Elektronenmangel', 'Teilchen mit freiem Elektronenpaar und negativer Ladung', 'Ein Radikal', 'Ein Lösungsmittel'], a: 0, e: '„elektronenliebend“ – greift elektronenreiche Stellen an.' },
      { q: 'Welches Produkt entsteht hauptsächlich aus Propen und HBr?', o: ['2-Brompropan', '1-Brompropan', '1,2-Dibrompropan', 'Brompropen'], a: 0, e: 'Markownikow: H an das C mit mehr H.' },
      { q: 'Welche Geometrie hat Ethin?', o: ['linear, 180°', 'planar, 120°', 'tetraedrisch, 109,5°', 'gewinkelt, 104,5°'], a: 0, e: 'Dreifachbindung → lineares Molekül.' },
      { q: 'Wann gibt es cis/trans-Isomere?', o: ['Wenn jedes C der Doppelbindung zwei verschiedene Reste trägt', 'Bei allen Alkenen', 'Nur bei Alkanen', 'Nur bei Ringen mit Dreifachbindung'], a: 0, e: 'But-1-en hat z. B. keine cis/trans-Isomere.' },
      { q: 'Was entsteht bei der Hydrierung von Propen?', o: ['Propan', 'Propanol', 'Propin', 'Propanal'], a: 0, e: 'H₂ wird addiert → gesättigtes Alkan.' },
      { q: 'Aus welchen Bindungen besteht eine Doppelbindung?', o: ['1 σ + 1 π', '2 σ', '2 π', '1 σ + 2 π'], a: 0, e: 'Doppelbindung = 1 σ-Bindung + 1 π-Bindung. Zum Vergleich: Die Dreifachbindung besteht aus 1 σ + 2 π.' }
    ],
    tf: [
      { s: 'Alkene sind reaktiver als Alkane.', t: true, e: 'Die π-Elektronen sind leicht angreifbar.' },
      { s: 'Um eine Doppelbindung ist freie Drehung möglich.', t: false, e: 'Die π-Bindung verhindert die Drehung.' },
      { s: 'Ethin hat die Formel C₂H₂.', t: true, e: 'CₙH₂ₙ₋₂ mit n = 2.' },
      { s: 'Bei der Addition an Ethen entsteht ein Nebenprodukt HBr.', t: false, e: 'Das ist bei der Substitution so – bei der Addition entsteht nur ein Produkt.' },
      { s: 'But-1-en bildet cis/trans-Isomere.', t: false, e: 'C1 trägt zwei gleiche Reste (H, H).' },
      { s: 'Bromwasser wird von Alkenen auch im Dunkeln entfärbt.', t: true, e: 'Für die Addition wird kein Licht gebraucht.' },
      { s: 'Die Br–Br-Bindung wird bei der Addition heterolytisch gespalten.', t: true, e: 'Es entstehen Bromonium-Ion und Bromid.' },
      { s: 'Trans-Isomere haben die Reste auf derselben Seite.', t: false, e: 'Das sind die cis-Isomere.' }
    ],
    cards: [
      { f: 'Alken', b: 'Kohlenwasserstoff mit C=C, CₙH₂ₙ, Endung -en' },
      { f: 'Alkin', b: 'Kohlenwasserstoff mit C≡C, CₙH₂ₙ₋₂, Endung -in' },
      { f: 'Elektrophile Addition', b: 'π-Komplex → Bromonium-Ion → Rückseitenangriff Br⁻ → Dibromalkan' },
      { f: 'Bromwasser-Probe', b: 'Schnelle Entfärbung → Mehrfachbindung vorhanden' },
      { f: 'cis / trans', b: 'gleiche Seite (Z) / gegenüberliegende Seiten (E) der Doppelbindung' },
      { f: 'Markownikow-Regel', b: 'H geht an das C-Atom der Doppelbindung, das schon mehr H trägt' },
      { f: 'Hydratisierung', b: 'Alken + H₂O (H⁺) → Alkohol' },
      { f: 'Heterolyse', b: 'Bindungsspaltung, bei der ein Atom beide Elektronen erhält → Ionen' }
    ],
    pairs: [['Ethen', F('C2H4')], ['Ethin', F('C2H2')], ['Propen', F('C3H6')], ['Ethen + H₂', 'Ethan'], ['Ethen + H₂O', 'Ethanol'], ['Ethen + Br₂', '1,2-Dibromethan']],
    order: [
      { t: 'Elektrophile Addition von Brom an Ethen', steps: ['Br₂ nähert sich und wird polarisiert', 'π-Komplex bildet sich', 'Heterolytische Spaltung → Bromonium-Ion + Br⁻', 'Br⁻ greift von der Rückseite an', '1,2-Dibromethan entsteht'] }
    ],
    sort: { title: 'Alkan, Alken oder Alkin? (kettenförmig, höchstens eine Mehrfachbindung)', bins: ['Alkan', 'Alken', 'Alkin'], items: [[F('C3H8'), 0], [F('C5H12'), 0], [F('C3H6'), 1], [F('C4H8'), 1], [F('C2H4'), 1], [F('C2H2'), 2], [F('C4H6'), 2], [F('C6H14'), 0]] }
  });
})();
