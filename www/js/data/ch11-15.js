/* Kapitel 11–15: Aromaten, Stereochemie, Biomoleküle, Kunststoffe, Reaktionstypen */
(function () {
  'use strict';
  const F = U.F, L = Mol.lib;
  const CH = window.CHAPTERS = window.CHAPTERS || [];

  CH.push({
    id: 'aromaten', title: 'Aromaten & Benzol', short: 'Aromaten', glyph: '⌬', color: ['#2dd4bf', '#0d9488'],
    intro: 'Benzol, Mesomerie, Hückel-Regel und die elektrophile aromatische Substitution.',
    sections: [
      { t: 'Das Benzol-Rätsel', h: `
        <p><b>Benzol</b> hat die Summenformel ${F('C6H6')} – sehr ungesättigt, und trotzdem <b>entfärbt es Bromwasser nicht</b> und geht kaum Additionen ein.</p>
        <p><b>August Kekulé</b> schlug 1865 einen Sechsring mit abwechselnden Doppel- und Einfachbindungen vor:</p>
        <div class="dual"><figure>${L('benzolKekule', { u: 34 })}<figcaption>Kekulé-Formel I</figcaption></figure><figure>${L('benzolKekule2', { u: 34 })}<figcaption>Kekulé-Formel II</figcaption></figure></div>
        <p>Aber: Alle C–C-Bindungen sind <b>gleich lang (139 pm)</b> – zwischen Einfach- (154 pm) und Doppelbindung (134 pm).</p>` },
      { t: 'Mesomerie', h: `
        <p>Die 6 π-Elektronen sind nicht an bestimmten Bindungen lokalisiert, sondern über den ganzen Ring <b>delokalisiert</b>. Die Kekulé-Formeln sind nur <b>Grenzformeln</b>; der wahre Zustand liegt dazwischen. Man zeichnet ihn mit einem Kreis:</p>
        <figure>${L('benzol', { u: 40 })}<figcaption>Benzol mit delokalisiertem π-Elektronensystem</figcaption></figure>
        <div class="box info"><b>Mesomerieenergie:</b> Die Hydrierung von Benzol setzt ca. <b>152 kJ/mol weniger</b> Energie frei als für drei isolierte Doppelbindungen erwartet (3 × −120 = −360 kJ/mol, gemessen ≈ −208 kJ/mol). Benzol ist also besonders stabil.</div>
        <div class="box tip">Der Mesomeriepfeil ↔ verbindet Grenzformeln – er ist <b>kein</b> Gleichgewichtspfeil ⇌!</div>` },
      { t: 'Aromatizität (Hückel)', h: `
        <p>Ein Molekül ist <b>aromatisch</b>, wenn es</p>
        <ol class="steps"><li><b>cyclisch</b> und <b>planar</b> ist,</li><li>ein <b>durchgehend konjugiertes</b> π-System besitzt (jedes Ringatom ist sp²-hybridisiert),</li><li><b>(4n + 2) π-Elektronen</b> enthält (n = 0, 1, 2 … → 2, 6, 10 …).</li></ol>
        <p>Benzol: 6 π-Elektronen → n = 1, also aromatisch.</p>
        <div class="tri"><figure>${L('phenol', { u: 28 })}<figcaption>Phenol</figcaption></figure><figure>${L('toluol', { u: 28 })}<figcaption>Toluol (Methylbenzol)</figcaption></figure><figure>${L('ethylbenzol', { u: 28 })}<figcaption>Ethylbenzol</figcaption></figure></div>
        <p>Zweifach substituierte Benzole: <b>ortho</b> (1,2), <b>meta</b> (1,3), <b>para</b> (1,4).</p>` },
      { t: 'Elektrophile aromatische Substitution', h: `
        <p>Statt einer Addition (die das stabile π-System zerstören würde) findet eine <b>Substitution</b> statt. Beispiel: Bromierung mit dem Katalysator ${F('FeBr3')}:</p>
        <div class="eq">${F('C6H6 + Br2')} —FeBr₃→ ${F('C6H5Br + HBr')}</div>
        <ol class="steps big"><li><b>Bildung des Elektrophils:</b> ${F('Br2 + FeBr3')} → ${F('Br^+')} + ${F('FeBr4^-')}</li><li><b>π-Komplex:</b> Br⁺ lagert sich locker an das π-System an.</li><li><b>σ-Komplex</b> (Arenium-Ion): Br bindet an ein C-Atom; das Kation ist mesomeriestabilisiert, die Aromatizität ist vorübergehend aufgehoben.</li><li><b>Rearomatisierung:</b> Ein ${F('H^+')} wird abgespalten (bildet mit ${F('FeBr4^-')} HBr und ${F('FeBr3')}) → Brombenzol.</li></ol>` }
    ],
    summary: ['Benzol C₆H₆: alle Bindungen gleich lang (139 pm)', 'Delokalisierte π-Elektronen, Grenzformeln (Mesomerie)', 'Mesomerieenergie ≈ 152 kJ/mol → besondere Stabilität', 'Hückel: cyclisch, planar, konjugiert, 4n+2 π-Elektronen', 'Typisch: elektrophile Substitution (π-Komplex → σ-Komplex → H⁺-Abspaltung)'],
    quiz: [
      { q: 'Welche Summenformel hat Benzol?', o: [F('C6H6'), F('C6H12'), F('C6H14'), F('C6H10')], a: 0, e: 'Sechs C, sechs H.' },
      { q: 'Wie viele π-Elektronen hat Benzol?', o: ['6', '4', '8', '12'], a: 0, e: '4n+2 mit n = 1.' },
      { q: 'Welche Reaktion ist typisch für Benzol?', o: ['Elektrophile Substitution', 'Elektrophile Addition', 'Radikalische Polymerisation', 'Nukleophile Addition'], a: 0, e: 'Das aromatische System bleibt erhalten.' },
      { q: 'Welcher Katalysator wird bei der Bromierung von Benzol eingesetzt?', o: ['FeBr₃', 'Pt', 'H₂SO₄ verdünnt', 'Licht'], a: 0, e: 'Eine Lewis-Säure erzeugt das Elektrophil Br⁺.' },
      { q: 'Wie heißt das Zwischenprodukt nach Bindung des Elektrophils?', o: ['σ-Komplex (Arenium-Ion)', 'Bromonium-Ion', 'Carbanion', 'Radikal'], a: 0, e: 'Positiv geladen, mesomeriestabilisiert.' },
      { q: 'Wie lang sind die C–C-Bindungen in Benzol?', o: ['Alle gleich (139 pm)', 'Abwechselnd 134 und 154 pm', 'Alle 154 pm', 'Alle 120 pm'], a: 0, e: 'Beweis für die Delokalisierung.' },
      { q: 'Welche Stellung beschreibt „para“?', o: ['1,4', '1,2', '1,3', '1,5'], a: 0, e: 'ortho 1,2 – meta 1,3 – para 1,4.' },
      { q: 'Wer schlug die Ringstruktur des Benzols vor?', o: ['Kekulé', 'Wöhler', 'Hückel', 'Markownikow'], a: 0, e: 'August Kekulé, 1865.' },
      { q: 'Welches Teilchen wird bei der Rearomatisierung abgespalten?', o: ['H⁺', 'Br⁻', 'Br⁺', 'H₂'], a: 0, e: 'Dadurch entsteht das aromatische System neu.' }
    ],
    tf: [
      { s: 'Benzol entfärbt Bromwasser sofort.', t: false, e: 'Es geht keine Addition ein.' },
      { s: 'Die Kekulé-Formeln sind Grenzformeln.', t: true, e: 'Der wahre Zustand liegt dazwischen.' },
      { s: 'Der Mesomeriepfeil beschreibt ein Gleichgewicht.', t: false, e: '↔ verbindet Grenzformeln, keine echten Moleküle.' },
      { s: 'Cyclohexan ist aromatisch.', t: false, e: 'Kein π-System.' },
      { s: 'Toluol ist Methylbenzol.', t: true, e: 'C₆H₅–CH₃.' },
      { s: 'Ein aromatisches Molekül ist planar.', t: true, e: 'Erste Hückel-Bedingung.' }
    ],
    cards: [
      { f: 'Benzol', b: 'C₆H₆, planarer Sechsring, delokalisierte 6 π-Elektronen' },
      { f: 'Mesomerie', b: 'Elektronenverteilung wird durch mehrere Grenzformeln beschrieben (↔)' },
      { f: 'Hückel-Regel', b: 'cyclisch, planar, konjugiert, (4n+2) π-Elektronen → aromatisch' },
      { f: 'Mesomerieenergie Benzol', b: '≈ 152 kJ/mol' },
      { f: 'SE-Ar Schritte', b: 'Elektrophil bilden → π-Komplex → σ-Komplex → H⁺-Abspaltung' },
      { f: 'ortho / meta / para', b: '1,2 / 1,3 / 1,4' },
      { f: 'Phenol', b: 'C₆H₅OH, Hydroxybenzol, schwach sauer (pKs ≈ 10)' }
    ],
    pairs: [['ortho', '1,2'], ['meta', '1,3'], ['para', '1,4'], ['Toluol', 'Methylbenzol'], ['Phenol', 'Hydroxybenzol'], ['Kekulé', '1865']],
    order: [
      { t: 'Bromierung von Benzol', steps: ['FeBr₃ polarisiert Br₂ und erzeugt Br⁺', 'Br⁺ bildet mit dem Ring einen π-Komplex', 'σ-Komplex (Arenium-Ion) entsteht', 'H⁺ wird abgespalten, Ring wird wieder aromatisch', 'Brombenzol und HBr entstehen'] }
    ],
    sort: { title: 'Aromatisch oder nicht?', bins: ['aromatisch', 'nicht aromatisch'], items: [['Benzol', 0], ['Toluol', 0], ['Phenol', 0], ['Cyclohexan', 1], ['Cyclohexen', 1], ['Hexan', 1]] }
  });

  CH.push({
    id: 'stereo', title: 'Isomerie & Stereochemie', short: 'Stereochemie', glyph: 'R/S', color: ['#e879f9', '#c026d3'],
    intro: 'Konstitutions- und Stereoisomere, Chiralität und Enantiomere.',
    sections: [
      { t: 'Arten der Isomerie', h: `
        <p><b>Isomere</b> = gleiche Summenformel, verschiedene Moleküle.</p>
        <p><b>1. Konstitutionsisomere</b> – andere Verknüpfung der Atome:</p>
        <ul><li><b>Kettenisomerie:</b> Butan / 2-Methylpropan</li><li><b>Stellungsisomerie:</b> Propan-1-ol / Propan-2-ol</li><li><b>Funktionsisomerie:</b> Ethanol / Dimethylether (beide ${F('C2H6O')})</li></ul>
        <p><b>2. Stereoisomere</b> – gleiche Verknüpfung, andere räumliche Anordnung:</p>
        <ul><li><b>cis/trans</b>-Isomerie (E/Z) an Doppelbindungen und Ringen</li><li><b>Spiegelbildisomerie</b> (Enantiomere)</li></ul>` },
      { t: 'Chiralität', h: `
        <p>Ein Molekül ist <b>chiral</b> („händig“), wenn es mit seinem Spiegelbild <b>nicht zur Deckung</b> gebracht werden kann – wie linke und rechte Hand.</p>
        <p>Häufigste Ursache: ein <b>asymmetrisches C-Atom</b> (Stereozentrum, mit * markiert) mit <b>vier verschiedenen</b> Substituenten.</p>
        <figure>${L('milchsaeure', { u: 40 })}<figcaption>Milchsäure: C2 trägt H, OH, CH₃ und COOH → chiral</figcaption></figure>
        <p>Keil = zeigt nach vorne, gestrichelter Keil = nach hinten.</p>` },
      { t: 'Enantiomere', h: `
        <p>Die beiden Spiegelbildisomere heißen <b>Enantiomere</b>. Sie haben</p>
        <ul><li><b>gleiche</b> Schmelz- und Siedetemperatur, Dichte, Löslichkeit,</li><li>aber drehen die Ebene <b>linear polarisierten Lichts</b> um den gleichen Betrag in <b>entgegengesetzte</b> Richtung (<b>optische Aktivität</b>: (+) rechts, (−) links).</li></ul>
        <p>Ein 1:1-Gemisch beider Enantiomere heißt <b>Racemat</b> – es ist optisch inaktiv.</p>
        <div class="box warn">In der Biologie zählt die Händigkeit sehr: Enzyme erkennen oft nur ein Enantiomer. Beispiel Contergan (Thalidomid): Ein Enantiomer wirkte beruhigend, das andere fruchtschädigend.</div>` },
      { t: 'Fischer-Projektion & CIP', h: `
        <p><b>Fischer-Projektion:</b> Hauptkette senkrecht, das höchstoxidierte C oben. Waagerechte Bindungen zeigen nach vorne, senkrechte nach hinten. Steht die OH-Gruppe am untersten Stereozentrum rechts → <b>D</b>, links → <b>L</b>.</p>
        <p><b>CIP-System (R/S):</b></p>
        <ol class="steps"><li>Prioritäten nach <b>Ordnungszahl</b> der direkt gebundenen Atome vergeben (höher = wichtiger).</li><li>Molekül so drehen, dass der Substituent mit der <b>niedrigsten</b> Priorität nach hinten zeigt.</li><li>1 → 2 → 3 im <b>Uhrzeigersinn</b> = <b>R</b> (rectus), gegen den Uhrzeigersinn = <b>S</b> (sinister).</li></ol>` }
    ],
    summary: ['Konstitutionsisomere: Ketten-, Stellungs-, Funktionsisomerie', 'Stereoisomere: cis/trans und Enantiomere', 'Chiral: nicht deckungsgleich mit dem Spiegelbild', 'Asymmetrisches C-Atom: vier verschiedene Substituenten', 'Enantiomere drehen polarisiertes Licht entgegengesetzt; Racemat inaktiv'],
    quiz: [
      { q: 'Welches Paar sind Funktionsisomere?', o: ['Ethanol / Dimethylether', 'Butan / 2-Methylpropan', 'Propan-1-ol / Propan-2-ol', 'cis-/trans-But-2-en'], a: 0, e: 'Gleiche Formel C₂H₆O, verschiedene funktionelle Gruppen.' },
      { q: 'Wann ist ein C-Atom asymmetrisch?', o: ['Vier verschiedene Substituenten', 'Eine Doppelbindung', 'Zwei gleiche Substituenten', 'Es ist im Ring'], a: 0, e: 'Dann gibt es zwei nicht deckungsgleiche Spiegelbilder.' },
      { q: 'Was ist ein Racemat?', o: ['1:1-Gemisch zweier Enantiomere', 'Reines Enantiomer', 'Gemisch aus cis/trans', 'Ein Polymer'], a: 0, e: 'Optisch inaktiv, da sich die Drehungen aufheben.' },
      { q: 'Worin unterscheiden sich Enantiomere?', o: ['Drehrichtung von polarisiertem Licht', 'Siedetemperatur', 'Summenformel', 'Dichte'], a: 0, e: 'Physikalische Eigenschaften sind sonst gleich.' },
      { q: 'Welches Molekül ist chiral?', o: ['Butan-2-ol', 'Propan-2-ol', 'Ethanol', 'Methan'], a: 0, e: 'C2 trägt H, OH, CH₃ und C₂H₅.' },
      { q: 'Uhrzeigersinn bei CIP bedeutet …', o: ['R', 'S', 'D', 'L'], a: 0, e: 'rectus = rechts.' },
      { q: 'Welche Isomerie zeigen Propan-1-ol und Propan-2-ol?', o: ['Stellungsisomerie', 'Kettenisomerie', 'Enantiomerie', 'cis/trans'], a: 0, e: 'Die OH-Gruppe sitzt an verschiedenen Positionen.' },
      { q: 'Was zeigen waagerechte Bindungen in der Fischer-Projektion?', o: ['Nach vorne zum Betrachter', 'Nach hinten', 'Doppelbindungen', 'Wasserstoffbrücken'], a: 0, e: 'Senkrechte zeigen nach hinten.' }
    ],
    tf: [
      { s: 'Enantiomere haben unterschiedliche Siedetemperaturen.', t: false, e: 'Gleiche physikalische Eigenschaften außer der optischen Aktivität.' },
      { s: 'Milchsäure ist chiral.', t: true, e: 'C2 ist ein Stereozentrum.' },
      { s: 'cis/trans-Isomere sind Stereoisomere.', t: true, e: 'Gleiche Verknüpfung, andere räumliche Anordnung.' },
      { s: 'Ein Racemat dreht polarisiertes Licht stark nach rechts.', t: false, e: 'Es ist optisch inaktiv.' },
      { s: 'Propan-2-ol hat ein asymmetrisches C-Atom.', t: false, e: 'C2 trägt zwei gleiche CH₃-Gruppen.' },
      { s: 'Butan und 2-Methylpropan sind Kettenisomere.', t: true, e: 'Unterschiedliches Kohlenstoffgerüst.' }
    ],
    cards: [
      { f: 'Konstitutionsisomere', b: 'gleiche Summenformel, andere Atomverknüpfung' },
      { f: 'Stereoisomere', b: 'gleiche Verknüpfung, andere räumliche Anordnung' },
      { f: 'chiral', b: 'nicht deckungsgleich mit dem Spiegelbild' },
      { f: 'Enantiomere', b: 'Spiegelbildisomere; drehen polarisiertes Licht entgegengesetzt' },
      { f: 'Racemat', b: '1:1-Gemisch beider Enantiomere, optisch inaktiv' },
      { f: 'CIP: R / S', b: 'niedrigste Priorität nach hinten; 1→2→3 im Uhrzeigersinn = R, sonst S' },
      { f: 'Fischer-Projektion', b: 'Kette senkrecht, waagerecht = vorne, senkrecht = hinten; OH rechts = D' }
    ],
    pairs: [['R', 'Uhrzeigersinn'], ['S', 'gegen Uhrzeigersinn'], ['Racemat', 'optisch inaktiv'], ['chiral', 'händig'], ['Ethanol / Dimethylether', 'Funktionsisomere'], ['Butan / Isobutan', 'Kettenisomere']],
    sort: { title: 'Chiral oder achiral?', bins: ['chiral', 'achiral'], items: [['Milchsäure', 0], ['Butan-2-ol', 0], ['2-Brombutan', 0], ['Propan-2-ol', 1], ['Ethanol', 1], ['Glycin', 1], ['Dichlormethan', 1], ['Alanin', 0]] }
  });

  CH.push({
    id: 'biomolekuele', title: 'Biomoleküle', short: 'Biomoleküle', glyph: 'NH₂', color: ['#4ade80', '#0ea5e9'],
    intro: 'Amine, Aminosäuren, Proteine und Kohlenhydrate.',
    sections: [
      { t: 'Amine & Aminosäuren', h: `
        <p><b>Amine</b> sind Abkömmlinge von Ammoniak mit der <b>Aminogruppe ${F('-NH2')}</b>; sie reagieren <b>basisch</b> (freies Elektronenpaar am N nimmt H⁺ auf).</p>
        <p><b>α-Aminosäuren</b> tragen eine Amino- und eine Carboxygruppe am selben C-Atom. Der Mensch nutzt <b>20 proteinogene</b> Aminosäuren.</p>
        <figure>${L('glycin', { u: 36 })}<figcaption>Glycin – die einfachste Aminosäure (achiral)</figcaption></figure>
        <p>Im Festkörper und in neutraler Lösung liegen sie als <b>Zwitterion</b> vor: ${F('H3N^+-CH2-COO^-')}. Der pH-Wert, bei dem die Nettoladung null ist, heißt <b>isoelektrischer Punkt</b>.</p>
        <div class="box info">Alle proteinogenen Aminosäuren außer Glycin sind chiral – in Proteinen kommen nur die <b>L-Formen</b> vor.</div>` },
      { t: 'Peptide & Proteine', h: `
        <p>Aminosäuren verknüpfen sich durch <b>Kondensation</b> über die <b>Peptidbindung</b> –CO–NH–:</p>
        <figure>${L('peptid', { u: 36 })}<figcaption>Peptidbindung (Amidbindung)</figcaption></figure>
        <ul><li><b>Primärstruktur:</b> Reihenfolge der Aminosäuren (Sequenz)</li><li><b>Sekundärstruktur:</b> α-Helix und β-Faltblatt (H-Brücken im Rückgrat)</li><li><b>Tertiärstruktur:</b> räumliche Faltung der ganzen Kette (Disulfidbrücken, Ionenbindungen, H-Brücken, Van-der-Waals)</li><li><b>Quartärstruktur:</b> mehrere Ketten zusammen (Hämoglobin)</li></ul>
        <div class="box warn"><b>Denaturierung:</b> Hitze, Säuren, Schwermetalle zerstören die räumliche Struktur → Protein verliert seine Funktion (Eiweiß gerinnt beim Kochen).</div>
        <p>Nachweis: <b>Biuret-Reaktion</b> (violett), <b>Xanthoprotein-Reaktion</b> (gelb mit konz. HNO₃).</p>` },
      { t: 'Kohlenhydrate', h: `
        <p>Kohlenhydrate haben oft die Formel ${F('C_n(H2O)_m')}.</p>
        <ul><li><b>Monosaccharide:</b> Glucose (Traubenzucker, Aldohexose ${F('C6H12O6')}), Fructose (Fruchtzucker, Ketohexose)</li>
        <li><b>Disaccharide:</b> Saccharose (Haushaltszucker = Glucose + Fructose), Maltose, Lactose</li>
        <li><b>Polysaccharide:</b> Stärke (Amylose, Amylopektin; α-glykosidisch), Cellulose (β-1,4-glykosidisch), Glykogen</li></ul>
        <p>Glucose liegt in Lösung überwiegend als <b>Ring</b> (Halbacetal, α- und β-Form) vor.</p>
        <div class="box info"><b>Nachweise:</b> Glucose → Fehling positiv, GOD-Teststreifen. Stärke → <b>Iod-Kaliumiodid-Lösung färbt blau-violett</b>. Saccharose → Fehling <b>negativ</b> (kein reduzierendes Ende).</div>` },
      { t: 'Fette als Biomoleküle', h: `
        <p>Fette (Triglyceride) dienen als <b>Energiespeicher</b> (≈ 39 kJ/g, mehr als doppelt so viel wie Kohlenhydrate oder Proteine mit ≈ 17 kJ/g), zur <b>Wärmeisolation</b> und als Lösungsmittel für fettlösliche Vitamine (A, D, E, K).</p>
        <p>Siehe Kapitel <b>Ester, Fette & Seifen</b>.</p>` }
    ],
    summary: ['Amine: –NH₂, basisch', 'α-Aminosäuren: Zwitterion, isoelektrischer Punkt, 20 proteinogene', 'Peptidbindung –CO–NH– durch Kondensation', 'Proteinstruktur: Primär- bis Quartärstruktur; Denaturierung', 'Kohlenhydrate: Mono-, Di-, Polysaccharide; Stärke-Nachweis mit Iod'],
    quiz: [
      { q: 'Wie heißt die Bindung zwischen zwei Aminosäuren?', o: ['Peptidbindung', 'Glykosidische Bindung', 'Esterbindung', 'Wasserstoffbrücke'], a: 0, e: '–CO–NH–, entsteht durch Kondensation.' },
      { q: 'Was beschreibt die Primärstruktur eines Proteins?', o: ['Aminosäuresequenz', 'α-Helix', 'Räumliche Faltung', 'Zusammenlagerung mehrerer Ketten'], a: 0, e: 'Die Reihenfolge der Aminosäuren.' },
      { q: 'Womit weist man Stärke nach?', o: ['Iod-Kaliumiodid-Lösung', 'Fehling-Lösung', 'Bromwasser', 'Kalkwasser'], a: 0, e: 'Blau-violette Färbung (Iod in der Amylose-Helix).' },
      { q: 'Aus welchen Monosacchariden besteht Saccharose?', o: ['Glucose und Fructose', 'Glucose und Glucose', 'Glucose und Galactose', 'Fructose und Fructose'], a: 0, e: 'Haushaltszucker.' },
      { q: 'Welche Aminosäure ist nicht chiral?', o: ['Glycin', 'Alanin', 'Serin', 'Valin'], a: 0, e: 'Glycin hat zwei H am α-C.' },
      { q: 'Was ist ein Zwitterion?', o: ['Teilchen mit positiver und negativer Ladung, insgesamt neutral', 'Ein doppelt positives Ion', 'Ein Radikal', 'Ein Enantiomer'], a: 0, e: 'H₃N⁺–CHR–COO⁻.' },
      { q: 'Wodurch unterscheiden sich Stärke und Cellulose?', o: ['α- bzw. β-glykosidische Verknüpfung', 'Unterschiedliche Monomere', 'Cellulose enthält Stickstoff', 'Stärke ist ein Protein'], a: 0, e: 'Beide bestehen aus Glucose.' },
      { q: 'Was passiert bei der Denaturierung?', o: ['Räumliche Struktur wird zerstört', 'Peptidbindungen entstehen', 'Protein wird synthetisiert', 'Aminosäuren werden chiral'], a: 0, e: 'Die Sequenz bleibt meist, die Faltung geht verloren.' },
      { q: 'Welche Gruppe macht Amine basisch?', o: ['Freies Elektronenpaar am N', 'Die OH-Gruppe', 'Die C=O-Gruppe', 'Die Alkylkette'], a: 0, e: 'Es kann ein Proton binden.' }
    ],
    tf: [
      { s: 'Saccharose fällt bei der Fehling-Probe positiv aus.', t: false, e: 'Saccharose ist nicht reduzierend.' },
      { s: 'Proteine bestehen aus Aminosäuren.', t: true, e: 'Verknüpft durch Peptidbindungen.' },
      { s: 'Die α-Helix gehört zur Sekundärstruktur.', t: true, e: 'Stabilisiert durch H-Brücken.' },
      { s: 'Glucose ist eine Ketohexose.', t: false, e: 'Glucose ist eine Aldohexose, Fructose eine Ketohexose.' },
      { s: 'In Proteinen kommen L-Aminosäuren vor.', t: true, e: 'Fast ausschließlich die L-Form.' },
      { s: 'Cellulose kann der Mensch gut verdauen.', t: false, e: 'Uns fehlen Enzyme für die β-glykosidische Bindung.' }
    ],
    cards: [
      { f: 'Peptidbindung', b: '–CO–NH–, Amidbindung zwischen Aminosäuren' },
      { f: 'Zwitterion', b: 'H₃N⁺–CHR–COO⁻, nach außen neutral' },
      { f: 'Isoelektrischer Punkt', b: 'pH-Wert, bei dem die Aminosäure keine Nettoladung trägt' },
      { f: 'Proteinstrukturen', b: 'Primär (Sequenz), Sekundär (Helix/Faltblatt), Tertiär (Faltung), Quartär (mehrere Ketten)' },
      { f: 'Glucose', b: 'C₆H₁₂O₆, Aldohexose, Traubenzucker' },
      { f: 'Stärkenachweis', b: 'Iod-Kaliumiodid → blau-violett' },
      { f: 'Denaturierung', b: 'Zerstörung der räumlichen Proteinstruktur (Hitze, Säure, Schwermetalle)' }
    ],
    pairs: [['Glucose', 'Traubenzucker'], ['Fructose', 'Fruchtzucker'], ['Saccharose', 'Haushaltszucker'], ['Stärke', 'Iod → blau'], ['Protein', 'Biuret → violett'], ['Glycin', 'achiral']],
    order: [
      { t: 'Ebenen der Proteinstruktur (einfach → komplex)', steps: ['Primärstruktur', 'Sekundärstruktur', 'Tertiärstruktur', 'Quartärstruktur'] }
    ],
    sort: { title: 'Mono-, Di- oder Polysaccharid?', bins: ['Mono', 'Di', 'Poly'], items: [['Glucose', 0], ['Fructose', 0], ['Saccharose', 1], ['Maltose', 1], ['Lactose', 1], ['Stärke', 2], ['Cellulose', 2], ['Glykogen', 2]] }
  });

  CH.push({
    id: 'kunststoffe', title: 'Kunststoffe & Polymere', short: 'Kunststoffe', glyph: '[ ]ₙ', color: ['#fb7185', '#f59e0b'],
    intro: 'Polymerisation, Polykondensation, Polyaddition und die Eigenschaften von Kunststoffen.',
    sections: [
      { t: 'Monomere & Polymere', h: `
        <p><b>Kunststoffe</b> bestehen aus <b>Makromolekülen</b> (Polymeren), die aus vielen kleinen Bausteinen (<b>Monomeren</b>) aufgebaut sind.</p>
        <p>Es gibt drei Wege der Verknüpfung:</p>
        <table class="tbl"><tr><th>Reaktion</th><th>Monomer-Bedingung</th><th>Nebenprodukt</th></tr>
          <tr><td>Polymerisation</td><td>C=C-Doppelbindung</td><td>keins</td></tr>
          <tr><td>Polykondensation</td><td>2 funktionelle Gruppen je Monomer</td><td>H₂O (oder HCl)</td></tr>
          <tr><td>Polyaddition</td><td>2 reaktive Gruppen (z. B. Diisocyanat + Diol)</td><td>keins</td></tr></table>` },
      { t: 'Radikalische Polymerisation', h: `
        <div class="eq">n ${F('CH2=CH2')} → [–${F('CH2-CH2')}–]<sub>n</sub></div>
        <ol class="steps big"><li><b>Start:</b> Ein Initiator (z. B. ein Peroxid) zerfällt in Radikale R·, die an eine Doppelbindung addieren.</li><li><b>Kettenwachstum:</b> Das neue Radikal addiert das nächste Monomer – tausende Male.</li><li><b>Kettenabbruch:</b> Zwei Radikale vereinigen sich.</li></ol>
        <table class="tbl"><tr><th>Monomer</th><th>Polymer</th></tr><tr><td>Ethen</td><td>Polyethen (PE) – Tüten, Folien</td></tr><tr><td>Propen</td><td>Polypropen (PP) – Dosen, Fasern</td></tr><tr><td>Chlorethen (Vinylchlorid)</td><td>PVC – Rohre, Kabel</td></tr><tr><td>Styrol (Phenylethen)</td><td>Polystyrol (PS) – Styropor</td></tr><tr><td>Tetrafluorethen</td><td>PTFE (Teflon)</td></tr></table>` },
      { t: 'Polykondensation & Polyaddition', h: `
        <p><b>Polyester</b>: Dicarbonsäure + Diol, z. B. <b>PET</b> aus Terephthalsäure und Ethandiol (Getränkeflaschen).</p>
        <p><b>Polyamide</b>: Dicarbonsäure + Diamin, z. B. <b>Nylon (PA 6.6)</b> aus Hexandisäure und Hexan-1,6-diamin.</p>
        <p>Bei jeder Verknüpfung wird <b>Wasser</b> abgespalten.</p>
        <p><b>Polyurethane (PUR)</b> entstehen durch <b>Polyaddition</b> aus Diisocyanaten und Diolen – ohne Nebenprodukt (Schaumstoffe, Lacke).</p>` },
      { t: 'Thermoplaste, Duroplaste, Elastomere', h: `
        <table class="tbl"><tr><th>Typ</th><th>Struktur</th><th>Verhalten beim Erwärmen</th></tr>
          <tr><td><b>Thermoplaste</b></td><td>lineare oder wenig verzweigte Ketten, nicht vernetzt</td><td>werden weich, schmelzbar, verformbar, recycelbar (PE, PP, PET)</td></tr>
          <tr><td><b>Duroplaste</b></td><td>engmaschig vernetzt</td><td>bleiben hart, zersetzen sich (Bakelit, Epoxidharze)</td></tr>
          <tr><td><b>Elastomere</b></td><td>weitmaschig vernetzt</td><td>gummielastisch, nicht schmelzbar (Gummi, Silikon)</td></tr></table>
        <div class="box info"><b>Recycling:</b> werkstofflich (einschmelzen, nur Thermoplaste), rohstofflich (Spaltung in Monomere/Öl), energetisch (Verbrennung).</div>` }
    ],
    summary: ['Polymere aus vielen Monomeren', 'Polymerisation: Monomere mit C=C, kein Nebenprodukt', 'Polykondensation: Polyester/Polyamide, H₂O wird abgespalten', 'Polyaddition: Polyurethane', 'Thermoplaste schmelzbar, Duroplaste eng vernetzt, Elastomere weitmaschig'],
    quiz: [
      { q: 'Welche Voraussetzung muss ein Monomer für die Polymerisation erfüllen?', o: ['C=C-Doppelbindung', 'Zwei OH-Gruppen', 'Aromatischer Ring', 'Eine Aminogruppe'], a: 0, e: 'Die Doppelbindung wird bei der Addition geöffnet.' },
      { q: 'Aus welchem Monomer entsteht PVC?', o: ['Chlorethen (Vinylchlorid)', 'Ethen', 'Styrol', 'Propen'], a: 0, e: 'Polyvinylchlorid.' },
      { q: 'Was wird bei der Polykondensation abgespalten?', o: ['Wasser (kleines Molekül)', 'nichts', 'Wasserstoff', 'Radikale'], a: 0, e: 'Wie bei der Veresterung.' },
      { q: 'Welcher Kunststoff ist ein Polyester?', o: ['PET', 'PE', 'PVC', 'PS'], a: 0, e: 'Polyethylenterephthalat.' },
      { q: 'Welche Kunststoffe lassen sich einschmelzen und neu formen?', o: ['Thermoplaste', 'Duroplaste', 'Elastomere', 'keine'], a: 0, e: 'Ihre Ketten sind nicht vernetzt.' },
      { q: 'Wie entstehen Polyurethane?', o: ['Polyaddition', 'Polymerisation', 'Polykondensation', 'Verseifung'], a: 0, e: 'Diisocyanat + Diol, kein Nebenprodukt.' },
      { q: 'Was startet die radikalische Polymerisation?', o: ['Initiator (z. B. Peroxid)', 'Wasser', 'Katalysator Eisen', 'Kälte'], a: 0, e: 'Er bildet die ersten Radikale.' },
      { q: 'Nylon ist ein …', o: ['Polyamid', 'Polyester', 'Polyalken', 'Polysaccharid'], a: 0, e: 'Verknüpft über Amidbindungen wie Proteine.' },
      { q: 'Welche Struktur haben Duroplaste?', o: ['engmaschig vernetzt', 'lineare Ketten', 'weitmaschig vernetzt', 'einzelne Moleküle'], a: 0, e: 'Deshalb bleiben sie beim Erhitzen hart.' }
    ],
    tf: [
      { s: 'Bei der Polymerisation entsteht Wasser als Nebenprodukt.', t: false, e: 'Das ist bei der Polykondensation so.' },
      { s: 'Gummi ist ein Elastomer.', t: true, e: 'Weitmaschig vernetzt.' },
      { s: 'Duroplaste lassen sich gut einschmelzen.', t: false, e: 'Sie zersetzen sich.' },
      { s: 'Polystyrol entsteht aus Styrol.', t: true, e: 'Phenylethen.' },
      { s: 'Für eine Polykondensation braucht jedes Monomer zwei funktionelle Gruppen.', t: true, e: 'Sonst bricht die Kette ab.' },
      { s: 'Teflon ist Polytetrafluorethen.', t: true, e: 'PTFE.' }
    ],
    cards: [
      { f: 'Monomer / Polymer', b: 'kleiner Baustein / Makromolekül aus vielen Bausteinen' },
      { f: 'Polymerisation', b: 'Monomere mit C=C verknüpfen sich ohne Nebenprodukt (PE, PP, PVC, PS)' },
      { f: 'Polykondensation', b: 'bifunktionelle Monomere, Abspaltung von H₂O (Polyester, Polyamide)' },
      { f: 'Polyaddition', b: 'Diisocyanat + Diol → Polyurethan, ohne Nebenprodukt' },
      { f: 'Thermoplast', b: 'unvernetzt, schmelzbar, recycelbar' },
      { f: 'Duroplast', b: 'engmaschig vernetzt, hart, nicht schmelzbar' },
      { f: 'Elastomer', b: 'weitmaschig vernetzt, gummielastisch' }
    ],
    pairs: [['PE', 'Ethen'], ['PVC', 'Vinylchlorid'], ['PS', 'Styrol'], ['PET', 'Polyester'], ['Nylon', 'Polyamid'], ['PUR', 'Polyaddition']],
    order: [
      { t: 'Radikalische Polymerisation', steps: ['Initiator zerfällt in Radikale', 'Radikal addiert an ein Monomer', 'Kette wächst durch weitere Monomere', 'Zwei Radikale treffen sich → Kettenabbruch'] }
    ],
    sort: { title: 'Welcher Kunststofftyp?', bins: ['Thermoplast', 'Duroplast', 'Elastomer'], items: [['PE-Tüte', 0], ['PET-Flasche', 0], ['PVC-Rohr', 0], ['Bakelit-Schalter', 1], ['Epoxidharz', 1], ['Autoreifen', 2], ['Silikon-Dichtung', 2], ['Gummiband', 2]] }
  });

  CH.push({
    id: 'reaktionstypen', title: 'Reaktionstypen & Kräfte', short: 'Überblick', glyph: '⇄', color: ['#818cf8', '#ec4899'],
    intro: 'Der große Überblick: Reaktionstypen, Teilchen, Kräfte und Oxidationszahlen.',
    sections: [
      { t: 'Reaktionstypen', h: `
        <table class="tbl"><tr><th>Typ</th><th>Was passiert?</th><th>Beispiel</th></tr>
          <tr><td><b>Substitution</b></td><td>Atom(gruppe) wird ersetzt</td><td>Alkan + Br₂ (Licht); Halogenalkan + OH⁻; Benzol + Br₂</td></tr>
          <tr><td><b>Addition</b></td><td>Anlagerung an Mehrfachbindung</td><td>Ethen + Br₂; Ethen + H₂O</td></tr>
          <tr><td><b>Eliminierung</b></td><td>Abspaltung → Mehrfachbindung</td><td>Ethanol → Ethen + H₂O</td></tr>
          <tr><td><b>Kondensation</b></td><td>Verknüpfung unter Abspaltung von H₂O</td><td>Veresterung, Peptidbindung</td></tr>
          <tr><td><b>Redoxreaktion</b></td><td>Elektronenübertragung</td><td>Alkohol → Aldehyd → Säure</td></tr></table>` },
      { t: 'Angreifende Teilchen', h: `
        <ul><li><b>Radikale</b> (ungepaartes Elektron): radikalische Substitution, Polymerisation</li><li><b>Elektrophile</b> (Elektronenmangel, Br<sup>δ+</sup>, H⁺, Br⁺): Addition an Alkene, Substitution am Aromaten</li><li><b>Nukleophile</b> (freies Elektronenpaar, OH⁻, H₂O, NH₃): SN1/SN2, Addition an C=O</li></ul>
        <div class="box tip">Kurz: <b>Alkane – radikalisch</b>, <b>Alkene – elektrophil addiert</b>, <b>Aromaten – elektrophil substituiert</b>, <b>Halogenalkane – nukleophil substituiert</b>.</div>` },
      { t: 'Zwischenmolekulare Kräfte', h: `
        <table class="tbl"><tr><th>Kraft</th><th>Stärke</th><th>Wo?</th></tr>
          <tr><td>Van-der-Waals (London)</td><td>schwach</td><td>alle Moleküle, v. a. unpolare (Alkane)</td></tr>
          <tr><td>Dipol-Dipol</td><td>mittel</td><td>polare Moleküle (Aldehyde, Ketone, Halogenalkane)</td></tr>
          <tr><td>Wasserstoffbrücken</td><td>stark</td><td>H an O, N, F (Alkohole, Carbonsäuren, Wasser)</td></tr></table>
        <p>Siedetemperatur bei ähnlicher Molekülmasse: <b>Alkan &lt; Aldehyd/Keton &lt; Alkohol &lt; Carbonsäure</b>.</p>` },
      { t: 'Oxidationszahlen am C-Atom', h: `
        <p>Bindungselektronen werden dem elektronegativeren Partner zugeordnet (C–C neutral).</p>
        <table class="tbl"><tr><th>Stoff</th><th>OZ des C</th></tr>
          <tr><td>${F('CH4')}</td><td>−IV</td></tr><tr><td>${F('CH3OH')}</td><td>−II</td></tr><tr><td>${F('HCHO')}</td><td>0</td></tr><tr><td>${F('HCOOH')}</td><td>+II</td></tr><tr><td>${F('CO2')}</td><td>+IV</td></tr></table>
        <p>Die Oxidationsreihe Alkohol → Aldehyd → Carbonsäure → CO₂ ist eine schrittweise <b>Erhöhung der Oxidationszahl</b>.</p>` }
    ],
    summary: ['Substitution, Addition, Eliminierung, Kondensation, Redox', 'Radikale, Elektrophile, Nukleophile als Angreifer', 'Van-der-Waals < Dipol-Dipol < Wasserstoffbrücken', 'Sdp.: Alkan < Aldehyd < Alkohol < Carbonsäure', 'OZ des C steigt von −IV (CH₄) bis +IV (CO₂)'],
    quiz: [
      { q: 'Welcher Reaktionstyp ist die Bromierung von Ethen?', o: ['Elektrophile Addition', 'Radikalische Substitution', 'Nukleophile Substitution', 'Eliminierung'], a: 0, e: 'Br₂ lagert sich an die Doppelbindung an.' },
      { q: 'Welche Oxidationszahl hat C in Methanal?', o: ['0', '−II', '+II', '+IV'], a: 0, e: 'H: 2 × (+I), O: −II → C = 0.' },
      { q: 'Welche Kraft ist am stärksten?', o: ['Wasserstoffbrücken', 'Van-der-Waals', 'Dipol-Dipol', 'alle gleich'], a: 0, e: 'Unter den zwischenmolekularen Kräften die stärkste.' },
      { q: 'Welcher Stoff siedet am höchsten (ähnliche Masse)?', o: ['Propansäure', 'Butanon', 'Pentan', 'Butan-1-ol'], a: 0, e: 'Carbonsäuren bilden Dimere über zwei H-Brücken.' },
      { q: 'Was ist eine Eliminierung?', o: ['Abspaltung eines kleinen Moleküls unter Bildung einer Mehrfachbindung', 'Ersatz eines Atoms', 'Anlagerung an eine Doppelbindung', 'Verbrennung'], a: 0, e: 'Z. B. Ethanol → Ethen + H₂O.' },
      { q: 'Wie reagieren Halogenalkane mit OH⁻?', o: ['Nukleophile Substitution', 'Elektrophile Addition', 'Radikalische Substitution', 'Polymerisation'], a: 0, e: 'OH⁻ ist ein Nukleophil.' },
      { q: 'Welche OZ hat C in Methan?', o: ['−IV', '+IV', '0', '−II'], a: 0, e: 'Vier H mit je +I.' },
      { q: 'Welcher Reaktionstyp ist die Veresterung?', o: ['Kondensation', 'Addition', 'Eliminierung', 'Radikalreaktion'], a: 0, e: 'Wasser wird abgespalten.' }
    ],
    tf: [
      { s: 'Alkane reagieren typischerweise elektrophil.', t: false, e: 'Radikalisch.' },
      { s: 'Benzol reagiert bevorzugt durch elektrophile Substitution.', t: true, e: 'Das aromatische System bleibt erhalten.' },
      { s: 'Die Oxidationszahl des C in CO₂ ist +IV.', t: true, e: '2 × (−II) für O.' },
      { s: 'Ketone bilden untereinander Wasserstoffbrücken.', t: false, e: 'Nur Dipol-Dipol-Kräfte.' },
      { s: 'Bei der Kondensation wird ein kleines Molekül abgespalten.', t: true, e: 'Meist Wasser.' },
      { s: 'Nukleophile haben Elektronenmangel.', t: false, e: 'Das sind Elektrophile.' }
    ],
    cards: [
      { f: 'Substitution', b: 'Austausch eines Atoms/einer Atomgruppe' },
      { f: 'Addition', b: 'Anlagerung an eine Mehrfachbindung' },
      { f: 'Eliminierung', b: 'Abspaltung eines kleinen Moleküls, Mehrfachbindung entsteht' },
      { f: 'Elektrophil', b: 'Elektronenmangel-Teilchen (H⁺, Br⁺, Brδ+)' },
      { f: 'Nukleophil', b: 'Teilchen mit freiem Elektronenpaar (OH⁻, H₂O, NH₃)' },
      { f: 'Reihenfolge Siedetemperaturen', b: 'Alkan < Aldehyd/Keton < Alkohol < Carbonsäure' },
      { f: 'OZ von C: CH₄ → CO₂', b: '−IV, −II (CH₃OH), 0 (HCHO), +II (HCOOH), +IV (CO₂)' }
    ],
    pairs: [['Alkan + Br₂', 'radikalische Substitution'], ['Alken + Br₂', 'elektrophile Addition'], ['Benzol + Br₂', 'elektrophile Substitution'], ['R–Br + OH⁻', 'nukleophile Substitution'], ['Säure + Alkohol', 'Kondensation'], ['Ethanol → Ethen', 'Eliminierung']],
    order: [
      { t: 'Oxidationszahl des C steigt', steps: ['Methan (−IV)', 'Methanol (−II)', 'Methanal (0)', 'Methansäure (+II)', 'Kohlenstoffdioxid (+IV)'] },
      { t: 'Siedetemperatur (ähnliche Masse) aufsteigend', steps: ['Butan', 'Propanal', 'Propan-1-ol', 'Ethansäure'] }
    ],
    sort: { title: 'Welcher Reaktionstyp?', bins: ['Substitution', 'Addition', 'Eliminierung'], items: [['CH₄ + Cl₂ → CH₃Cl + HCl', 0], ['C₂H₄ + Br₂ → C₂H₄Br₂', 1], ['C₂H₅OH → C₂H₄ + H₂O', 2], ['CH₃Br + OH⁻ → CH₃OH + Br⁻', 0], ['C₂H₄ + H₂ → C₂H₆', 1], ['C₆H₆ + Br₂ → C₆H₅Br + HBr', 0], ['C₂H₅Br → C₂H₄ + HBr', 2], ['C₃H₆ + HBr → C₃H₇Br', 1]] }
  });
})();
