/* Domus Form Academy · anteprima per la segreteria.
   Si carica solo dentro la finestra «Guarda l’app come…». Le persone qui sotto sono inventate.
   Tutto resta nella memoria della finestra: nessuna di queste funzioni scrive al motore o nel browser. */
(function () {
  'use strict';
  const RUOLO = window.DFA_ANTEPRIMA, P = window.DFA_ANTEPRIMA_DA;
  if (!P || ['allievo', 'genitore', 'docente'].indexOf(RUOLO) < 0) return;
  const copia = x => x == null ? x : JSON.parse(JSON.stringify(x));

  /* ---------- date ---------- */
  const due = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + due(d.getMonth() + 1) + '-' + due(d.getDate());
  const gg = s => { const p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2], 12); };
  const piu = (s, n) => { const d = gg(s); d.setDate(d.getDate() + n); return iso(d); };
  const oggi = () => iso(new Date());
  const lunedi = s => piu(s, -((gg(s).getDay() + 6) % 7));
  const quando = (giorni, ora) => { const d = gg(piu(oggi(), giorni)); d.setHours(ora || 17, 20, 0, 0); return new Date(Math.min(d.getTime(), Date.now() - 600000)).toISOString(); };
  const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const dataIt = s => { const p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; };

  /* ---------- persone, gruppi e orario inventati ---------- */
  const U = {
    allievo: { id: 'ant-allievo', nome: 'Paolo Esempio', utente: 'paolo.esempio', ruolo: 'allievo', gruppi: ['ag1', 'ag2', 'ag3'] },
    genitore: { id: 'ant-genitore', nome: 'Maria Esempio', utente: 'maria.esempio', ruolo: 'allievo', gruppi: ['ag2', 'ag4', 'ag5'] },
    docente: { id: 'ant-docente', nome: 'Marco Esempio', utente: 'marco.esempio', ruolo: 'docente', gruppi: ['ag1', 'ag2', 'ag3', 'ag4', 'ag5'] }
  };
  const IO = U[RUOLO], DOC = IO.ruolo === 'docente', ALUNNI = [U.genitore, U.allievo];
  const NOMI = { direzione: 'Direzione' }; Object.keys(U).forEach(k => { NOMI[U[k].id] = U[k].nome; });
  const G = [
    { id: 'ag1', nome: 'Band di esempio', area: 'Band' },
    { id: 'ag2', nome: 'Solfeggio di esempio', area: 'Teoria e solfeggio' },
    { id: 'ag3', nome: 'Paolo Esempio - Canto', area: 'Corsi individuali' },
    { id: 'ag4', nome: 'Anna Esempio - Pianoforte', area: 'Corsi individuali' },
    { id: 'ag5', nome: 'Sara Esempio - Chitarra', area: 'Corsi individuali' }
  ];
  const ORARIO = [
    { k: 'solf', corso: 'Solfeggio', gruppo: 'Solfeggio di esempio', g: 1, da: '17:00', a: '18:00', aula: 'Aula Gialla', chi: ['paolo', 'anna'] },
    { k: 'band', corso: 'Musica d’insieme', gruppo: 'Band di esempio', g: 2, da: '19:00', a: '20:30', aula: 'Aula Verde', chi: ['paolo'] },
    { k: 'piano', corso: 'Pianoforte', gruppo: '', g: 3, da: '16:00', a: '16:45', aula: 'Aula Blu', chi: ['anna'] },
    { k: 'canto', corso: 'Canto', gruppo: '', g: 4, da: '18:00', a: '18:45', aula: 'Aula Blu', chi: ['paolo'] },
    { k: 'chit', corso: 'Chitarra', gruppo: '', g: 5, da: '17:30', a: '18:15', aula: 'Aula Rossa', chi: ['sara'] }
  ];
  const TUTTO = RUOLO === 'genitore'; // Paolo è un ragazzo di quindici anni: niente rate e niente annullamenti
  const FIGLI = { paolo: 'Esempio Paolo', anna: 'Esempio Anna', sara: 'Esempio Sara' };
  const MIEI = RUOLO === 'genitore' ? ['anna', 'sara'] : ['paolo'];

  /* ---------- stato di partenza, comune alle tre viste ---------- */
  let n = 0;
  const nuovoId = t => t + 'x' + Date.now().toString(36) + (++n);
  function ultima(giorno, primaDi) { let d = piu(oggi(), -(primaDi || 0)); while (gg(d).getDay() !== giorno) d = piu(d, -1); return d; }
  function iniziale() {
    const ear = new URL('ear-training.html', location.href).href + '#es-int-asc-1', d = U.docente.id, a = U.allievo.id, m = U.genitore.id;
    const ass = (id, g, giorni, titolo, voci, link, fatti) => ({ id: id, g: g, data: piu(oggi(), giorni), creato: quando(giorni), agg: quando(giorni), titolo: titolo, voci: voci, link: link || [], dest: [], fatti: fatti || [] });
    const s = {
      ass: [
        ass('aa1', 'ag1', -2, 'Ritornello a tempo', ['Prima parte lentamente', 'Poi con la base']),
        ass('aa2', 'ag2', -3, 'Lettura ritmica', ['Leggi le battute da 1 a 16', 'Batti il tempo con il piede']),
        ass('aa3', 'ag3', -4, 'Vocalizzi e respirazione', ['Dieci minuti al giorno', 'Cura il respiro prima della frase'], [{ t: 'Intervalli ascendenti, livello 1', u: ear }]),
        ass('aa4', 'ag3', -11, 'Prima strofa a memoria', ['Senza guardare il testo'], [], [a]),
        ass('aa5', 'ag4', -5, 'Scala di Do a mani unite', ['Lentamente, con il metronomo a 60']),
        ass('aa6', 'ag5', -3, 'Cambio tra Do e Sol', ['Quattro battute per accordo'], [], [m])
      ],
      note: [
        { id: 'an1', g: 'ag3', testo: 'Ottimo lavoro: cura il respiro prima della seconda frase.', creato: quando(-4), agg: quando(-4), dest: [], letti: [] },
        { id: 'an2', g: 'ag4', testo: 'Anna sta andando molto bene. Per la prossima volta porta il quaderno.', creato: quando(-5), agg: quando(-5), dest: [], letti: [] }
      ],
      msg: [
        { id: 'am1', da: d, a: a, testo: 'Porta la partitura alla prossima lezione.', data: quando(-1, 15), letto: '' },
        { id: 'am2', da: d, a: m, testo: 'Oggi abbiamo iniziato un brano nuovo.', data: quando(-2, 16), letto: '' },
        { id: 'am3', da: m, a: d, testo: 'Grazie, lo ripassiamo in settimana!', data: quando(-1, 18), letto: '' }
      ],
      ann: {}, prog: {}, lez: { ag1: {}, ag2: {} }, stati: {},
      cfg: {
        ag1: { giorno: 2, ora: '19:00', inizio: piu(ultima(2), -42), fine: piu(oggi(), 180), soglia: 5, esclusione: false },
        ag2: { giorno: 1, ora: '17:00', inizio: piu(ultima(1), -42), fine: piu(oggi(), 180), soglia: 5, esclusione: true }
      },
      mat: { cartelle: [], file: [] }
    };
    ['ag1', 'ag2'].forEach(g => {
      const ls = giorniLezione(s.cfg[g], s.cfg[g].inizio, oggi());
      ls.slice(0, -1).forEach((x, i) => {
        s.lez[g][x] = 'S';
        alunni(g).forEach((u, j) => { s.stati[g + '|' + x + '|' + u.id] = i === 1 && j === 0 ? 'A' : i === 3 && u === U.allievo ? 'G' : 'P'; });
      });
    });
    G.forEach(g => {
      s.mat.cartelle.push({ id: g.id + '-spartiti', nome: 'Spartiti', su: g.id });
      s.mat.file.push({ id: g.id + '-f1', nome: 'Programma del corso.txt', mime: 'text/plain', dimensione: 1840, data: quando(-20), su: g.id },
        { id: g.id + '-f2', nome: 'Brano di esempio.txt', mime: 'text/plain', dimensione: 2310, data: quando(-6), su: g.id + '-spartiti' });
    });
    // Un annullamento già registrato con il recupero fissato e uno ancora da fissare.
    s.ann['canto@' + ultima(4, 7)] = { stato: 'eligible', da: 'allievo', nome: '', rec: { data: piu(oggi(), 5), inizio: '15:00', fine: '15:45', aula: 'Aula Blu', effettuato: false } };
    s.ann['piano@' + ultima(3, 7)] = { stato: 'docente', da: 'docente', nome: '', rec: null };
    return s;
  }
  const alunni = g => ALUNNI.filter(u => u.gruppi.indexOf(g) >= 0);
  function giorniLezione(c, da, a) {
    if (!c || c.giorno == null) return [];
    const r = []; let d = c.inizio > da ? c.inizio : da; const f = c.fine && c.fine < a ? c.fine : a;
    while (d <= f) { if (gg(d).getDay() === c.giorno) r.push(d); d = piu(d, 1); }
    return r;
  }
  let S; try { S = P.stato ? JSON.parse(P.stato) : null; } catch (e) { S = null; }
  const salva = () => { P.stato = JSON.stringify(S); };
  if (!S) { S = iniziale(); salva(); }

  /* ---------- memoria della finestra al posto di quella del browser ---------- */
  function memoria(dati) {
    const m = {
      getItem: k => Object.prototype.hasOwnProperty.call(dati, k) ? dati[k] : null,
      setItem: (k, v) => { dati[k] = String(v); }, removeItem: k => { delete dati[k]; },
      clear: () => { Object.keys(dati).forEach(k => { delete dati[k]; }); }, key: i => Object.keys(dati)[i] || null
    };
    return new Proxy(m, {
      get: (t, k) => k === 'length' ? Object.keys(dati).length : t[k] || dati[k], set: (t, k, v) => { dati[k] = String(v); return true; },
      has: (t, k) => k in t || k in dati, deleteProperty: (t, k) => { delete dati[k]; return true; },
      ownKeys: () => Object.keys(dati), getOwnPropertyDescriptor: (t, k) => Object.prototype.hasOwnProperty.call(dati, k) ? { value: dati[k], writable: true, enumerable: true, configurable: true } : undefined
    });
  }
  const pubblico = () => ({ id: IO.id, nome: IO.nome, utente: IO.utente, telefono: '', ruolo: IO.ruolo, sezioni: P.sezioni().map(s => s.id), gruppi: IO.gruppi, stato: 'attivo', cambio: false, creato: quando(-90), accesso: '', accessibile: false });
  if (!P.mem[RUOLO]) P.mem[RUOLO] = { l: { 'dfa-teoria-sessione': 'anteprima', 'dfa-teoria-utente': JSON.stringify(pubblico()) }, s: {} };
  const L = memoria(P.mem[RUOLO].l), T = memoria(P.mem[RUOLO].s);
  try {
    Object.defineProperty(window, 'localStorage', { value: L, configurable: false });
    Object.defineProperty(window, 'sessionStorage', { value: T, configurable: false });
  } catch (e) { return; }
  if (window.localStorage !== L || window.sessionStorage !== T) return; // senza isolamento l'anteprima non parte

  /* ---------- pezzi comuni ---------- */
  const errore = t => { throw new Error(t); };
  const mioGruppo = id => G.filter(g => g.id === String(id) && IO.gruppi.indexOf(g.id) >= 0)[0] || errore('Gruppo non trovato.');
  const vista = x => DOC || !x.dest.length || x.dest.indexOf(IO.id) >= 0;
  const nomi = ids => ids.map(i => NOMI[i]).filter(Boolean);
  const soloDocente = () => { if (!DOC) errore('Operazione non consentita per il tuo profilo.'); };
  const recenti = (a, b) => b.data.localeCompare(a.data) || b.creato.localeCompare(a.creato);
  const noteDi = g => S.note.filter(x => x.g === g && vista(x)).sort((a, b) => b.creato.localeCompare(a.creato));
  const assDi = g => S.ass.filter(x => x.g === g && vista(x)).sort(recenti);
  const autore = U.docente.nome;

  function lezione(c, data) {
    const id = c.k + '@' + data, x = S.ann[id], inizio = gg(data), h = c.da.split(':');
    inizio.setHours(+h[0], +h[1], 0, 0);
    const t = gg(piu(data, -1)); t.setHours(20, 0, 0, 0);
    const passata = Date.now() >= inizio.getTime();
    return { id: id, corso: c.corso, gruppo: c.gruppo, tipo: 'confermata', data: data, inizio: c.da, fine: c.a, aula: c.aula,
      stato: x ? x.stato : passata ? 'trascorsa' : c.gruppo ? 'gruppo' : 'annullabile', diritto: Date.now() <= t.getTime(), termine: t.toISOString(),
      versione: data + '|' + c.da + '|' + c.aula, recupero: x ? x.rec : null, da: x ? x.da : '', nome: x ? x.nome : '' };
  }
  function lezioni(corsi, da, a) {
    const r = [];
    for (let d = da; d <= a; d = piu(d, 1)) corsi.forEach(c => { if (gg(d).getDay() === c.g) r.push({ c: c, l: lezione(c, d) }); });
    corsi.forEach(c => Object.keys(S.ann).forEach(k => {
      const x = S.ann[k].rec;
      if (k.split('@')[0] === c.k && x && x.data >= da && x.data <= a) r.push({ c: c, l: Object.assign(lezione(c, x.data), { id: k + '-rec', tipo: 'recupero', inizio: x.inizio, fine: x.fine, aula: x.aula, stato: 'annullabile', recupero: null, da: '', nome: '', versione: x.data }) });
    }));
    return r.sort((x, y) => (x.l.data + x.l.inizio).localeCompare(y.l.data + y.l.inizio));
  }
  const corsiDi = chi => ORARIO.filter(c => c.chi.indexOf(chi) >= 0);
  const mesePiu = k => { const d = new Date(); return iso(new Date(d.getFullYear(), d.getMonth() + k, 1, 12)).slice(0, 7); };

  function lezioniUtente(allievo, mese) {
    if (DOC) errore('Operazione non consentita per il tuo profilo.');
    const scelto = MIEI.indexOf(allievo) >= 0 ? allievo : MIEI[0], questo = mesePiu(0), dopo = mesePiu(1), m = mese === dopo ? dopo : questo;
    const tutte = lezioni(corsiDi(scelto), piu(oggi(), -45), piu(oggi(), 65)).map(x => x.l);
    const prossima = chi => {
      const x = lezioni(corsiDi(chi), oggi(), piu(oggi(), 40)).map(y => y.l).filter(l => l.stato === 'annullabile' || l.stato === 'gruppo')[0];
      return x ? { corso: x.corso, gruppo: x.gruppo, data: x.data, inizio: x.inizio, fine: x.fine, aula: x.aula } : null;
    };
    const rate = !TUTTO ? [] : { anna: [[-42, 'Saldato'], [-12, 'Da saldare']], sara: [[-24, 'Saldato'], [6, 'Da saldare']] }[scelto];
    return {
      allievi: MIEI.map(k => ({ id: k, nome: FIGLI[k], prossima: prossima(k) })), scelto: scelto, aggiornato: new Date().toISOString(), disponibile: true, puo: { pagamenti: TUTTO, annulla: TUTTO }, mese: m, mesi: [questo, dopo],
      lezioni: tutte.filter(l => l.data.slice(0, 7) === m),
      recuperi: tutte.filter(l => ['eligible', 'docente', 'recuperabile'].indexOf(l.stato) >= 0 && !(l.recupero && l.recupero.effettuato)),
      pagamenti: rate.map(r => ({ scadenza: piu(oggi(), r[0]), stato: r[1] }))
    };
  }
  const breve = c => c.gruppo || FIGLI[c.chi[0]];
  function lezioniDocente(giorno) {
    soloDocente();
    const da = lunedi(/^\d{4}-\d\d-\d\d$/.test(giorno || '') ? giorno : oggi()), a = piu(da, 6);
    return {
      collegato: true, aggiornato: new Date().toISOString(), oggi: oggi(), da: da, a: a, prima: piu(da, -7), dopo: piu(da, 7),
      lezioni: lezioni(ORARIO, da, a).map(x => ({ data: x.l.data, inizio: x.l.inizio, fine: x.l.fine, aula: x.l.aula, allievo: breve(x.c), corso: x.c.gruppo ? '' : x.c.corso,
        tipo: S.ann[x.l.id] && S.ann[x.l.id].stato !== 'pending' ? 'annullata' : x.l.tipo, da: x.l.da })),
      recuperi: Object.keys(S.ann).filter(k => S.ann[k].stato !== 'pending').map(k => {
        const c = ORARIO.filter(o => o.k === k.split('@')[0])[0], x = S.ann[k];
        return { allievo: breve(c), corso: c.corso, persa: k.split('@')[1], da: x.da, verificare: false, recupero: x.rec };
      })
    };
  }

  /* ---------- presenze ---------- */
  const cfg = g => S.cfg[g] || { giorno: null, ora: '', inizio: '', fine: '', soglia: 5, esclusione: false };
  const cfgPub = c => Object.assign({ giornoNome: c.giorno == null ? '' : GIORNI[c.giorno] }, c);
  function conta(g, u) {
    const r = { assenze: 0, giustificate: 0, date: [] };
    Object.keys(S.lez[g] || {}).sort().forEach(d => {
      if (S.lez[g][d] !== 'S') return;
      const s = S.stati[g + '|' + d + '|' + u]; if (s === 'A') { r.assenze++; r.date.push(d); } else if (s === 'G') r.giustificate++;
    });
    return r;
  }
  function appello(gid, data) {
    soloDocente(); const g = mioGruppo(gid), c = cfg(g.id);
    return { gruppo: g, data: data, dataIt: dataIt(data), futura: data > oggi(), cfg: cfgPub(c), segnata: !!S.lez[g.id][data], annullata: S.lez[g.id][data] === 'X',
      allievi: alunni(g.id).map(u => { const k = conta(g.id, u.id); return { id: u.id, nome: u.nome, stato: S.stati[g.id + '|' + data + '|' + u.id] || '', assenze: k.assenze, giustificate: k.giustificate }; }) };
  }
  function presenzeDocente(giorno) {
    soloDocente();
    const da = lunedi(giorno || oggi()), a = piu(da, 6), gruppi = [], ls = [];
    G.filter(g => S.cfg[g.id]).forEach(g => {
      const c = cfg(g.id), fatte = giorniLezione(c, '0000-01-01', oggi()), manca = fatte.filter(d => !S.lez[g.id][d]);
      gruppi.push({ id: g.id, nome: g.nome, area: g.area, cfg: cfgPub(c), allievi: alunni(g.id).length, daSegnare: manca.length, ultimaDaSegnare: manca[manca.length - 1] || '', oggi: fatte[fatte.length - 1] === oggi(), prossima: giorniLezione(c, piu(oggi(), 1), piu(oggi(), 60))[0] || '' });
      giorniLezione(c, da, a).forEach(d => {
        const q = t => alunni(g.id).filter(u => S.stati[g.id + '|' + d + '|' + u.id] === t).length, s = S.lez[g.id][d];
        ls.push({ gid: g.id, nome: g.nome, area: g.area, data: d, ora: c.ora, stato: s === 'X' ? 'annullata' : s === 'S' ? 'fatta' : d > oggi() ? 'futura' : 'da_fare', presenti: q('P'), assenti: q('A'), giustificati: q('G') });
      });
    });
    return { oggi: oggi(), da: da, a: a, gruppi: gruppi, lezioni: ls.sort((x, y) => (x.data + x.ora).localeCompare(y.data + y.ora)) };
  }

  /* ---------- messaggi ---------- */
  const contatti = () => [{ id: 'direzione', nome: 'Direzione', ruolo: 'direzione', gruppi: ['Segreteria Domus Form'], gids: [] }].concat((DOC ? ALUNNI : [U.docente]).map(u => {
    const c = u.gruppi.filter(g => IO.gruppi.indexOf(g) >= 0);
    return { id: u.id, nome: u.nome, ruolo: u.ruolo, gids: c, gruppi: c.map(i => G.filter(g => g.id === i)[0].nome) };
  }));
  const daLeggere = () => S.msg.filter(m => m.a === IO.id && !m.letto);
  function contaMessaggi() {
    const l = daLeggere(), u = l[l.length - 1];
    return { n: l.length, ultimo: u ? { id: u.id, daId: u.da, da: NOMI[u.da], testo: u.testo.slice(0, 140), data: u.data } : null };
  }
  function elencoMessaggi() {
    const conv = {}, invii = {};
    S.msg.filter(m => m.da === IO.id || m.a === IO.id).sort((a, b) => a.data.localeCompare(b.data)).forEach(m => {
      const mio = m.da === IO.id, id = mio ? m.a : m.da, c = conv[id] = conv[id] || { id: id, nome: NOMI[id], msgs: [], nonLetti: 0 }, x = { id: m.id, mio: mio, data: m.data, letto: m.letto };
      if (m.invio) { x.inv = m.invio; if (mio) { const v = invii[m.invio] = invii[m.invio] || { id: m.invio, data: m.data, testo: m.testo, n: 0, letti: 0, autore: '' }; v.n++; if (m.letto) v.letti++; } else x.testo = m.testo; } else x.testo = m.testo;
      c.msgs.push(x); c.ultimo = m.data; if (!mio && !m.letto) c.nonLetti++;
    });
    const l = Object.keys(conv).map(k => conv[k]).sort((a, b) => b.ultimo.localeCompare(a.ultimo));
    return { ruolo: IO.ruolo, contatti: contatti(), gruppi: DOC ? G.slice().sort((a, b) => a.nome.localeCompare(b.nome, 'it')) : [], conv: l, invii: Object.keys(invii).map(k => invii[k]), nonLetti: daLeggere().length };
  }
  const testoOk = t => { t = String(t || '').trim(); return t || errore('Scrivi il testo del messaggio.'); };

  /* ---------- teoria: i contenuti veri, in sola lettura ---------- */
  const corso = id => P.corso(id).then(copia);
  function perAllievo(dati) {
    dati.capitoli.forEach(c => { delete c.docente; delete c.giochi; delete c.schede; ['aula', 'casa'].forEach(t => c[t].forEach(e => { delete e.sol; delete e.ok; delete e.perche; })); });
    return dati;
  }
  const progressi = sez => { const k = IO.id + '|' + sez; return S.prog[k] = S.prog[k] || {}; };
  const segna = (sez, ch, k, v) => { const p = progressi(sez), c = p[ch] = p[ch] || {}; if (v) c[k] = true; else delete c[k]; salva(); };
  function verifica(sez, idc, tab, risposte) {
    return corso(sez).then(r => {
      const ch = r.dati.capitoli.filter(c => c.id === idc)[0] || errore('Capitolo non trovato.'), esiti = [];
      (risposte || []).forEach(x => {
        const i = +x.i, e = ch[tab][i]; if (!e) return;
        if (e.tipo !== 'scelta') { const ok = !!String(x.testo || '').trim(); esiti.push({ i: i, tipo: 'aperta', consegnata: ok }); if (ok && !DOC) segna(sez, idc, tab + '-' + i, true); return; }
        const j = Number(x.j); if (!Number.isInteger(j) || j < 0 || j >= e.opz.length) { esiti.push({ i: i, tipo: 'scelta', vuota: true }); return; }
        const g = j === e.ok; if (g && !DOC) segna(sez, idc, tab + '-' + i, true);
        esiti.push({ i: i, tipo: 'scelta', j: j, giusta: g, spiegazione: g ? String(e.sol || '') : '', perche: !g && Array.isArray(e.perche) ? String(e.perche[j] || '') : '' });
      });
      return { esiti: esiti };
    });
  }
  function riepilogo(sez) {
    soloDocente();
    const s = P.sezioni().filter(x => x.id === sez)[0] || errore('Sezione non trovata.'), dati = copia(P.salvato(sez)), nc = +s.capitoli || 10, dpe = dati && +dati.domandePerEsercizio || 0;
    const caps = dati ? dati.capitoli.map(c => ({ id: c.id, titolo: c.titolo, aula: c.aula.length, casa: c.casa.length })) : Array.from({ length: nc }, (_, i) => ({ id: 'c' + i, titolo: 'Capitolo ' + (i + 1), aula: Math.round((+s.esercizi || nc * 10) / nc), casa: 0 }));
    return ALUNNI.map((u, j) => {
      const tot = { fatti: 0, totale: 0, tentate: 0, primo: 0, tentativi: 0 }, quandoU = quando(j ? -1 : -19);
      const capitoli = caps.map((c, i) => {
        const es = [], quota = i < (j ? 3 : 1) ? 1 : i === (j ? 3 : 1) ? 0.4 : 0, bene = j ? 0.86 : 0.55;
        const blocco = (t, q, dove) => { const f = Math.round(q * quota); return { fatti: f, totale: q, tentate: f, primo: Math.round(f * bene), tentativi: Math.round(f * (2 - bene)), n: es.length + 1, dove: dove }; };
        ['aula', 'casa'].forEach(t => { if (!dpe) { if (c[t]) es.push(blocco(t, c[t], t)); } else for (let k = 0; k < c[t]; k += dpe) es.push(blocco(t, Math.min(dpe, c[t] - k), t)); });
        const r = { fatti: 0, totale: 0, tentate: 0, primo: 0, tentativi: 0 };
        es.forEach(e => Object.keys(r).forEach(k => { r[k] += e[k]; tot[k] += e[k]; }));
        return Object.assign(r, { id: c.id, titolo: c.titolo, quando: r.fatti ? quandoU : '', esercizi: dpe ? es : [] });
      });
      return Object.assign({ id: u.id, nome: u.nome, stato: 'attivo', quando: quandoU, deboli: j ? [] : [caps[0].titolo], capitoli: capitoli }, tot);
    });
  }

  /* ---------- materiali ---------- */
  function percorso(g, id) {
    const p = []; let x = id;
    while (x && x !== g.id) { const c = S.mat.cartelle.filter(y => y.id === x)[0] || errore('Cartella non raggiungibile.'); p.unshift({ id: c.id, nome: c.nome }); x = c.su; }
    return [{ id: g.id, nome: g.nome }].concat(p);
  }

  /* ---------- risposte alla pagina: gli stessi nomi del motore ---------- */
  const F = {
    ping: () => true,
    login: () => ({ token: 'anteprima', utente: pubblico() }),
    ripristina: () => ({ utente: pubblico() }),
    recuperoPassword: () => true,
    cambiaPassword: () => ({ token: 'anteprima', utente: pubblico() }),
    elencoSezioni: () => copia(P.sezioni()),
    elencoGruppi: () => G.filter(g => IO.gruppi.indexOf(g.id) >= 0),
    caricaPortale: () => ({ sezioni: F.elencoSezioni(), gruppi: F.elencoGruppi() }),
    compitiAllievo: () => ({
      gruppi: F.elencoGruppi().map(g => {
        const t = assDi(g.id), f = t.filter(a => a.fatti.indexOf(IO.id) >= 0).slice(0, 5);
        return { id: g.id, nome: g.nome, area: g.area,
          assegni: t.filter(a => a.fatti.indexOf(IO.id) < 0 || f.indexOf(a) >= 0).map(a => ({ id: a.id, data: a.data, creato: a.creato, titolo: a.titolo, voci: a.voci, link: a.link, autore: autore, fatto: a.fatti.indexOf(IO.id) >= 0, perTe: a.dest.length > 0 })),
          note: noteDi(g.id).slice(0, 10).map(x => ({ id: x.id, testo: x.testo, creato: x.creato, autore: autore, perTe: x.dest.length > 0, letta: x.letti.indexOf(IO.id) >= 0 })) };
      }).filter(g => g.assegni.length || g.note.length)
    }),
    elencoAssegni: gid => {
      const g = mioGruppo(gid), al = alunni(g.id), r = { gruppo: g, puoScrivere: DOC };
      r.assegni = assDi(g.id).map(a => {
        const x = { id: a.id, data: a.data, titolo: a.titolo, voci: a.voci, link: a.link, autore: autore, aggiornato: a.agg, mio: DOC };
        return Object.assign(x, DOC ? { fattiNomi: nomi(a.fatti), destinatari: a.dest, destinatariNomi: nomi(a.dest), iscritti: al.length } : { fatto: a.fatti.indexOf(IO.id) >= 0, perTe: a.dest.length > 0 });
      });
      r.note = noteDi(g.id).map(a => Object.assign({ id: a.id, testo: a.testo, creato: a.creato, aggiornato: a.agg, autore: autore, mio: DOC },
        DOC ? { destinatari: a.dest, destinatariNomi: nomi(a.dest), lettiNomi: nomi(a.letti), iscritti: al.length } : { perTe: a.dest.length > 0, letta: a.letti.indexOf(IO.id) >= 0 }));
      if (DOC) r.allievi = al.map(u => ({ id: u.id, nome: u.nome }));
      return r;
    },
    segnaAssegno: (g, id, v) => { const a = S.ass.filter(x => x.id === id)[0] || errore('Assegno non trovato.'); a.fatti = a.fatti.filter(x => x !== IO.id); if (v) a.fatti.push(IO.id); salva(); return true; },
    segnaNota: (g, id, v) => { const a = S.note.filter(x => x.id === id)[0] || errore('Nota non trovata.'); a.letti = a.letti.filter(x => x !== IO.id); if (v) a.letti.push(IO.id); salva(); return true; },
    salvaAssegno: (gid, d) => {
      soloDocente(); const g = mioGruppo(gid), ora = new Date().toISOString(), voci = (d.voci || []).map(v => String(v).trim()).filter(Boolean), titolo = String(d.titolo || '').trim();
      if (!d.data) errore('Scegli la data della lezione.');
      (d.link || []).forEach(l => { if (!/^https?:\/\/[^\s<>"]+$/i.test(l.u)) errore('Link non valido: ' + (l.u || '(vuoto)') + '. Deve iniziare con https://'); });
      if (!titolo && !voci.length && !(d.link || []).length) errore('Scrivi almeno un titolo, un compito o un link.');
      let a = S.ass.filter(x => x.id === d.id)[0]; if (!a) S.ass.push(a = { id: nuovoId('a'), g: g.id, creato: ora, fatti: [] });
      Object.assign(a, { data: d.data, titolo: titolo, voci: voci, link: copia(d.link) || [], agg: ora, dest: copia(d.destinatari) || [] }); salva(); return { ok: true, id: a.id };
    },
    eliminaAssegno: (g, id) => { soloDocente(); S.ass = S.ass.filter(x => x.id !== id); salva(); return true; },
    salvaNota: (gid, d) => {
      soloDocente(); const g = mioGruppo(gid), ora = new Date().toISOString(), testo = String(d.testo || '').trim() || errore('Scrivi il testo della nota.');
      let a = S.note.filter(x => x.id === d.id)[0]; if (!a) S.note.push(a = { id: nuovoId('n'), g: g.id, creato: ora, letti: [] });
      Object.assign(a, { testo: testo, dest: copia(d.destinatari) || [], agg: ora }); salva(); return { ok: true, id: a.id };
    },
    eliminaNota: (g, id) => { soloDocente(); S.note = S.note.filter(x => x.id !== id); salva(); return true; },
    lezioniUtente: lezioniUtente, lezioniDocente: lezioniDocente,
    novita: q => ({ msg: q && q.msg ? contaMessaggi() : null, lez: q && q.lez ? (DOC ? lezioniDocente(q.giorno) : lezioniUtente(q.allievo, q.mese)) : null }),
    annullaLezione: (chi, id) => { if (!TUTTO) errore('Per annullare una lezione chiedi a un genitore o alla segreteria.'); S.ann[id] = { stato: 'pending', da: 'allievo', nome: IO.nome, rec: null }; salva(); return { ok: true }; },
    presenzeAllievo: () => F.elencoGruppi().filter(g => S.cfg[g.id]).map(g => {
      const k = conta(g.id, IO.id);
      return { id: g.id, nome: g.nome, area: g.area, cfg: cfgPub(cfg(g.id)), lezioni: Object.keys(S.lez[g.id]).filter(d => S.lez[g.id][d] === 'S').length, assenze: k.assenze, giustificate: k.giustificate, date: k.date.slice(-10).reverse().map(dataIt) };
    }),
    presenzeDocente: presenzeDocente, appello: appello,
    salvaAppello: (gid, data, f) => {
      soloDocente(); const g = mioGruppo(gid); if (data > oggi()) errore('Puoi segnare le presenze solo dal giorno della lezione.');
      S.lez[g.id][data] = f.annullata ? 'X' : 'S';
      if (!f.annullata) alunni(g.id).forEach(u => { S.stati[g.id + '|' + data + '|' + u.id] = (f.stati || {})[u.id] || ''; });
      salva(); return appello(g.id, data);
    },
    salvaGiornoGruppo: (gid, f) => {
      soloDocente(); const g = mioGruppo(gid); if (f.giorno === '' || f.giorno == null) errore('Scegli il giorno della lezione.');
      Object.assign(S.cfg[g.id], { giorno: +f.giorno, ora: f.ora || '', inizio: f.inizio || lunedi(oggi()), fine: f.fine || piu(oggi(), 180) }); salva(); return cfgPub(S.cfg[g.id]);
    },
    contaMessaggi: contaMessaggi, elencoMessaggi: elencoMessaggi,
    leggiConversazione: id => { const l = daLeggere().filter(m => m.da === id), ora = new Date().toISOString(); l.forEach(m => { m.letto = ora; }); salva(); return { letti: l.length }; },
    inviaMessaggio: (id, testo) => { const m = { id: nuovoId('m'), da: IO.id, a: id, testo: testoOk(testo), data: new Date().toISOString(), letto: '' }; S.msg.push(m); salva(); return { id: m.id, mio: true, testo: m.testo, data: m.data, letto: '', a: id }; },
    inviaMessaggioMultiplo: (ids, testo) => {
      soloDocente(); const t = testoOk(testo), invio = nuovoId('i'), data = new Date().toISOString(); if (!ids.length) errore('Scegli almeno un destinatario.');
      const l = ids.map(i => ({ id: nuovoId('m'), da: IO.id, a: i, testo: t, data: data, letto: '', invio: invio })); S.msg = S.msg.concat(l); salva();
      return { invio: invio, data: data, testo: t, n: l.length, avvisati: 0, messaggi: l.map(m => ({ id: m.id, a: m.a })) };
    },
    listaMateriali: (gid, id) => {
      const g = mioGruppo(gid), c = id || g.id, ord = (a, b) => a.nome.localeCompare(b.nome, 'it');
      return { gruppo: { id: g.id, nome: g.nome }, cartella: { id: c }, percorso: percorso(g, c), cartelle: S.mat.cartelle.filter(x => x.su === c).sort(ord), file: S.mat.file.filter(x => x.su === c).sort(ord), puoCaricare: DOC };
    },
    scaricaMateriale: (g, id) => { const f = S.mat.file.filter(x => x.id === id)[0] || errore('File non trovato.'); return { nome: f.nome.replace(/\.[^.]*$/, '') + '.txt', mime: 'text/plain', b64: btoa('File di esempio della Domus Form Academy.') }; },
    caricaMateriale: (gid, c, nome, mime, b64) => { soloDocente(); const f = { id: nuovoId('f'), nome: nome, mime: mime, dimensione: Math.round(b64.length * 0.75), data: new Date().toISOString(), su: c || gid }; S.mat.file.push(f); salva(); return { id: f.id, nome: nome }; },
    nuovaCartellaMateriali: (gid, su, nome) => { soloDocente(); const c = { id: nuovoId('c'), nome: String(nome).trim(), su: su || gid }; S.mat.cartelle.push(c); salva(); return { id: c.id, nome: c.nome }; },
    notificaMateriali: () => ({ ok: true, count: 0 }),
    infoNotifiche: () => ({ appId: '' }),
    caricaCorso: id => corso(id).then(r => ({ utente: pubblico(), sezione: r.sezione, ver: (DOC ? 'd-' : 'a-') + r.ver, dati: DOC ? r.dati : perAllievo(r.dati), progressi: DOC ? {} : copia(progressi(id)) })),
    leggiMedia: nome => P.media(nome).then(copia),
    verificaTest: verifica, salvaTest: () => true,
    segnaCompletato: (sez, ch, tab, i, v) => { segna(sez, ch, tab + '-' + i, v); return true; },
    riepilogoProgressi: riepilogo,
    earStato: () => ({ on: true, ruolo: IO.ruolo, puo: DOC, n: 0 }),
    earElenco: () => ({ on: true, ruolo: IO.ruolo, puo: DOC, esercizi: [] }),
    earSalvaRisultati: r => { S.ear = (S.ear || []).concat((r || []).map(x => Object.assign({ u: IO.id }, x))).slice(-40); salva(); return true; },
    earRisultatiGruppo: gid => {
      const g = mioGruppo(gid), finti = [{ u: U.allievo.id, t: Date.now() - 86400000, c: 'es-int-asc-1', m: 'Intervalli ascendenti, livello 1', p: 80, n: 10, s: 95, e: ['3ª minore'] }];
      return { allievi: alunni(g.id).map(u => ({ id: u.id, nome: u.nome, on: true, sessioni: finti.concat(S.ear || []).filter(x => x.u === u.id).sort((a, b) => b.t - a.t).map(x => ({ t: x.t, c: x.c, m: x.m, p: x.p, n: x.n, s: x.s, e: x.e })) })) };
    }
  };
  const SENZA_TOKEN = { ping: 1, login: 1, recuperoPassword: 1, reimpostaPassword: 1 };
  /* Tutto ciò che non è previsto si ferma qui: dall'anteprima non parte mai una richiesta al motore. */
  window.DFA_FINTO = (fn, args) => new Promise((ok, ko) => setTimeout(() => {
    try {
      if (!Object.prototype.hasOwnProperty.call(F, fn)) errore('Nell’anteprima questa funzione non è disponibile.');
      Promise.resolve(F[fn].apply(null, copia(SENZA_TOKEN[fn] ? args : args.slice(1)))).then(r => ok(copia(r)), ko);
    } catch (e) { ko(e); }
  }, 60));
  Object.defineProperty(window, 'DFE_MOCK', { get: () => window.DFA_FINTO, set: () => { }, configurable: false });
})();
