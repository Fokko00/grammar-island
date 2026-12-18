/* Zuordnung zu Red Line (Ernst Klett Verlag, Ausgabe ab 2022).
   Quelle: Klett-Planungsübersichten Red Line 1–5 (Grammatik-Zeilen je Unit) und
   „Abgleich KC Niedersachsen 2026“. Red Line 6 (Klasse 10) ist laut Klett noch in Arbeit.
   Jeder Eintrag: [Grammatik laut Planungsübersicht, [Themen-IDs im Spiel], Wiederholung?] */
window.RL = [
 {b:1, kl:5, units:[
  {u:1, t:'School life', gr:[['Imperativ', ['g5-can']], ['Plural', ['g5-plural']], ['Artikel a, an, the', ['g5-art']], ['to be: bejahte Aussagen, Lang- und Kurzformen', ['g5-be']], ['Personalpronomen', ['g5-pron']]]},
  {u:2, t:'Family and home', gr:[['to be: Verneinung', ['g5-be']], ['Fragen mit und ohne Fragewörter', ['g5-be', 'g4-qwords']], ['Is / Are there …?', ['g5-there']]]},
  {u:3, t:'Daily life', gr:[['Simple present: Aussagen und Verneinungen', ['g5-sp', 'g5-spq']], ['Adverbien der Häufigkeit', ['g5-freq']], ['Gerundium', ['g5-ger']], ['Simple present: Fragen', ['g5-spq']]]},
  {u:4, t:'Where I live', gr:[['Adverbien des Ortes und der Zeit', ['g5-word']]]},
  {u:5, t:'Around the year', gr:[['Simple past: Aussagen', ['g6-past']], ['Simple past: Verneinung', ['g6-pastq']]]},
  {u:6, t:'Out and about', gr:[['Simple past: Fragen', ['g6-pastq']], ['Pronomen und Possessivbegleiter', ['g5-pron', 'g5-poss']]]}]},
 {b:2, kl:6, units:[
  {u:1, t:'Looking back', gr:[['Simple past: Aussagen und Verneinungen, was / were', ['g6-past', 'g6-pastq'], 1]]},
  {u:2, t:'In the spotlight', gr:[['Adjektive und Adverbien', ['g6-adv']], ['Steigerung und Superlativ der Adjektive', ['g6-comp']], ['Possessivpronomen', ['g6-posspr']]]},
  {u:3, t:'Nature and me', gr:[['Simple present: Aussagen, Verneinungen, Fragen', ['g5-sp', 'g5-spq'], 1], ['Indirekte Rede ohne Zeitverschiebung', ['g6-repnow']]]},
  {u:4, t:'Visiting London', gr:[['Present progressive: Aussagen, Verneinungen, Fragen', ['g5-pp']]]},
  {u:5, t:'Healthy living', gr:[['Present perfect: Aussagen, Verneinungen, Fragen', ['g6-pperf']], ['Zukunft mit going to', ['g6-goingto']]]},
  {u:6, t:'A changing world', gr:[['will-future', ['g6-will']], ['Bedingungssätze Typ I', ['g7-if1']], ['Mengenangaben', ['g6-some']]]}]},
 {b:3, kl:7, units:[
  {u:1, t:'People in England', gr:[['Wiederholung: simple present und present progressive', ['g5-sp', 'g5-pp'], 1], ['Simple present und present progressive unterscheiden', ['g5-spvpp']]]},
  {u:2, t:'Trips in Scotland', gr:[['Wiederholung: simple past', ['g6-past', 'g6-pastq'], 1], ['Past progressive und simple past', ['g6-pastprog']]]},
  {u:3, t:'Exciting Wales', gr:[['Relativsätze (relative clauses)', ['g7-rel']], ['Wiederholung: present perfect', ['g6-pperf'], 1]]},
  {u:4, t:'Around Northern Ireland', gr:[['Wiederholung: will-future', ['g6-will'], 1], ['Wiederholung: Bedingungssätze Typ I', ['g7-if1'], 1], ['Bedingungssätze Typ II', ['g7-if2']]]},
  {u:5, t:'Hello from Ireland', gr:[['Wiederholung: Adjektive und Adverbien', ['g6-adv'], 1], ['Wiederholung: going to', ['g6-goingto'], 1]]}]},
 {b:4, kl:8, units:[
  {u:1, t:'Arriving in the Northeast', gr:[['Simple past: Aussagen, Verneinungen, Fragen', ['g6-past', 'g6-pastq'], 1], ['Steigerung der Adjektive', ['g6-comp'], 1]]},
  {u:2, t:'Off to the Midwest', gr:[['Simple present und present progressive', ['g5-sp', 'g5-spq', 'g5-pp', 'g5-spvpp'], 1]]},
  {u:3, t:'Going to the West', gr:[['Aktiv und Passiv (active / passive voice)', ['g7-passive']], ['Gerundium (gerund)', ['g8-gerund']]]},
  {u:4, t:'Around the Southwest', gr:[['Wiederholung: present perfect', ['g6-pperf'], 1], ['Present perfect progressive', ['g8-ppprog']]]},
  {u:5, t:'Settling in the South', gr:[['Modalverben und ihre Ersatzformen', ['g6-must', 'g7-modsub']], ['Defining relative clauses', ['g7-rel'], 1]]}]},
 {b:5, kl:9, units:[
  {u:1, t:'Canada', gr:[['Defining relative clauses, Relativpronomen weglassen', ['g7-rel'], 1]]},
  {u:2, t:'Australia', gr:[['Simple past und past perfect', ['g6-past', 'g7-pastperf']]]},
  {u:3, t:'South Africa', gr:[['Indirekte Rede (reported speech)', ['g8-repst', 'g8-repq']]]},
  {u:4, t:'India', gr:[['Passiv (passive voice)', ['g7-passive', 'g8-passive2']]]}]}
];
/* Insel (Klasse) eines Themas = Band, in dem es bei Red Line neu eingeführt wird.
   Themen, die in den Red-Line-Grammatikzeilen nicht vorkommen, bleiben in ihrer bisherigen Klasse. */
(function () {
  const T = window.TOPICS || [], TM = {};
  T.forEach(t => { TM[t.id] = t; t.g0 = t.g; t.rl = []; });
  for (const B of window.RL) for (const U of B.units) for (const [lab, ids, rep] of U.gr) for (const id of ids) {
    const t = TM[id]; if (!t) { console.warn('RL: unbekanntes Thema', id); continue; }
    t.rl.push({b:B.b, u:U.u, rep:!!rep});
  }
  for (const t of T) {
    if (t.g0 < 5 || t.g0 > 9) continue;
    const intro = t.rl.filter(r => !r.rep);
    if (intro.length) t.g = Math.min(...intro.map(r => r.b)) + 4;
  }
})();
