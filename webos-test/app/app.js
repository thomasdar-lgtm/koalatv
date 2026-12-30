(function () {
  'use strict';
  var VERSION = '1.7.0', DB = 'https://koalatv-dae7b-default-rtdb.europe-west1.firebasedatabase.app';
  // Numéros des boutons libretro
  var B = 0, Y = 1, SEL = 2, START = 3, HAUT = 4, BAS = 5, GAU = 6, DRO = 7, A = 8, X = 9, L = 10, R = 11, L2 = 12, R2 = 13;
  function m(n) { return 1 << n; }
  // Appuis automatiques pendant les mesures, pour atteindre une vraie scène de jeu
  function alterne(i) { return i > 300 && i % 60 < 6 ? (i % 120 < 60 ? m(START) : m(A) | m(B)) : (i > 900 && i % 200 < 120 ? m(DRO) : 0); }
  function course(i) { return i > 1500 ? (i % 400 < 340 ? m(A) : 0) | (i % 200 < 30 ? m(DRO) : 0) : (i % 50 < 6 ? m(A) : 0); }
  var JEUX = [
    { id: 'gb', nom: 'Game Boy', jeu: 'Tobu Tobu Girl', coeur: 'gambatte', chauffe: 900, auto: alterne },
    { id: 'gbc', nom: 'Game Boy Color', jeu: 'µCity', coeur: 'gambatte', chauffe: 600, auto: alterne },
    { id: 'nes', nom: 'NES', jeu: 'Nova the Squirrel', coeur: 'fceumm', chauffe: 900, auto: alterne },
    { id: 'md', nom: 'Mega Drive', jeu: 'Dragon\'s Castle', coeur: 'gpgx', chauffe: 900, auto: alterne },
    { id: 'sfc', nom: 'Super Nintendo', jeu: 'Dizworld', coeur: 'snes9x', chauffe: 600, auto: alterne },
    { id: 'gba', nom: 'Game Boy Advance', jeu: 'Varooom 3D', coeur: 'mgba', chauffe: 1800, auto: course }
  ];
  var $ = function (i) { return document.getElementById(i); };
  var ecran = 'menu', pos = 0, res = {}, journal = [], idTv = 'arc' + Date.now().toString(36), occupe = false, partie = null, stop = false;
  try { res = JSON.parse(localStorage.getItem('res') || '{}') || {}; } catch (e) { res = {}; }

  function noter(t) {
    journal.push(new Date().toTimeString().substr(0, 8) + ' ' + t); if (journal.length > 150) journal.shift();
    clearTimeout(noter.t); noter.t = setTimeout(envoyer, 1500);
  }
  function envoyer() {
    try {
      var x = new XMLHttpRequest();
      x.open('POST', DB + '/h/dbgkoalatv/' + idTv + '.json?x-http-method-override=PUT', true);
      x.setRequestHeader('Content-Type', 'text/plain');
      x.send(JSON.stringify({ v: 'test-retro ' + VERSION, ua: navigator.userAgent, at: Date.now(), l: journal }));
    } catch (e) { /* hors ligne */ }
  }
  window.onerror = function (msg, f, l) { noter('ERREUR ' + msg + ' ' + String(f).split('/').pop() + ':' + l); };
  window.addEventListener('unhandledrejection', function (e) { noter('REJET ' + (e.reason && e.reason.message || e.reason)); });
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms || 0); }); }

  /* ---------- Chargement ---------- */
  var scripts = {};
  window.JEU = {};
  function script(u) {
    if (!scripts[u]) scripts[u] = new Promise(function (ok, ko) {
      var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = function () { ko(new Error('fichier absent : ' + u)); }; document.head.appendChild(s);
    });
    return scripts[u];
  }
  function charger(j) {
    var t0 = performance.now();
    return Promise.all([script('coeurs/' + j.coeur + '.js'), script('jeux/' + j.id + '.js')]).then(function () {
      return window['coeur_' + j.coeur]({ print: function () {}, printErr: function () {} });
    }).then(function (M) {
      var s = atob(window.JEU[j.id]), n = s.length, p = M._malloc(n), i, nom = '/jeu.' + j.id;
      for (i = 0; i < n; i++) M.HEAPU8[p + i] = s.charCodeAt(i);
      var q = M._malloc(nom.length + 1); for (i = 0; i < nom.length; i++) M.HEAPU8[q + i] = nom.charCodeAt(i); M.HEAPU8[q + nom.length] = 0;
      if (!M._fe_charger(p, n, q)) throw new Error('jeu refusé');
      return { j: j, M: M, ips: M._fe_ips(), hz: M._fe_hz(), n: 0, chargement: Math.round(performance.now() - t0) };
    });
  }

  /* ---------- Vitesse maximale ---------- */
  function vitesse(P) {
    var j = P.j, TR = 30, tranches = [], total = 1200;
    function avance() {
      if (stop) return null;
      var t = performance.now(), i;
      for (i = 0; i < TR; i++) P.M._fe_image(j.auto(P.n++), 0);
      if (P.n > j.chauffe) tranches.push((performance.now() - t) / TR);
      if (P.n >= j.chauffe + total) {
        var moy = tranches.reduce(function (a, b) { return a + b; }, 0) / tranches.length, pire = Math.max.apply(null, tranches), img = 1000 / P.ips;
        return { moy: +(img / moy).toFixed(2), pire: +(img / pire).toFixed(2), ms: +moy.toFixed(2) };
      }
      return attendre(0).then(avance);
    }
    return Promise.resolve(avance());
  }

  /* ---------- Son ---------- */
  var ctx = null;
  function Son(hz) {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { noter('son indisponible ' + e.message); } }
    var T = 65536, buf = new Float32Array(T * 2), ecrit = 0, lu = 0, plein = false, self = this;
    this.coupures = 0; this.ferme = function () {};
    this.mettre = function (h, p, n) { for (var i = 0; i < n; i++) { var k = (ecrit % T) * 2; buf[k] = h[p + 2 * i] / 32768; buf[k + 1] = h[p + 2 * i + 1] / 32768; ecrit++; } };
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    var nd = ctx.createScriptProcessor(1024, 0, 2), pas = hz / ctx.sampleRate, but = hz * 0.07;
    nd.onaudioprocess = function (e) {
      var g = e.outputBuffer.getChannelData(0), d = e.outputBuffer.getChannelData(1), dispo = ecrit - lu, i;
      if (!plein && dispo > but) plein = true;
      if (dispo > hz * 0.25) { lu = ecrit - but; dispo = but; }
      // Léger ajustement (0,5 % au plus) pour suivre l'horloge de l'écran
      var r = pas * (1 + Math.max(-0.005, Math.min(0.005, (dispo - but) / but * 0.005)));
      if (plein && dispo < 1024 * r + 2) { plein = false; self.coupures++; }
      if (!plein) { for (i = 0; i < 1024; i++) g[i] = d[i] = 0; return; }
      for (i = 0; i < 1024; i++) {
        var a = Math.floor(lu), f = lu - a, k = (a % T) * 2, q = ((a + 1) % T) * 2;
        g[i] = buf[k] * (1 - f) + buf[q] * f; d[i] = buf[k + 1] * (1 - f) + buf[q + 1] * f; lu += r;
      }
    };
    nd.connect(ctx.destination);
    this.ferme = function () { nd.onaudioprocess = null; nd.disconnect(); };
  }

  /* ---------- Partie en temps réel ---------- */
  // duree = 0 : partie libre ; sinon mesure de « duree » ms avec appuis automatiques
  function jouer(P, duree) {
    return new Promise(function (fini) {
      var M = P.M, cv = $('cv'), g = cv.getContext('2d', { alpha: false }), im = null, w = 0, h = 0, son = new Son(P.hz);
      var der = 0, acc = 0, debut = 0, st = { images: 0, ecran: 0, retards: 0, calc: 0, pire: 0 }, seg = null, segT = 0, per = 1000 / 60, dts = [], clos = false, sorti = false;
      $('infos').textContent = ''; montrer('jeu');
      partie = { quitter: function () { sorti = true; } };
      function finir() {
        if (clos) return; clos = true; partie = null; son.ferme();
        var s = Math.max(1, performance.now() - debut) / 1000;
        fini({ ips: +(st.images / s).toFixed(1), voulu: +P.ips.toFixed(1), retards: st.retards, coupures: son.coupures, calc: +(st.calc / Math.max(1, st.images)).toFixed(2), pire: +st.pire.toFixed(1), ecran: +(1000 / per).toFixed(1), s: Math.round(s) });
      }
      function tour(t) {
        if (clos) return;
        if (sorti || stop) return finir();
        requestAnimationFrame(tour);
        if (!der) { der = t; debut = performance.now(); segT = t; seg = { i: 0, c: 0 }; return; }
        var dt = t - der; der = t;
        if (dts.length < 60) { dts.push(dt); if (dts.length === 60) per = dts.slice().sort(function (a, b) { return a - b; })[30]; }
        if (dts.length === 60 && dt > per * 1.5) st.retards += Math.round(dt / per) - 1;
        // Écran et console presque à la même cadence : une image pour une image, sinon à l'horloge
        var nb, rap = per * P.ips / 1000;
        if (Math.abs(rap - 1) < 0.02) nb = Math.max(1, Math.round(dt / per)); else { acc += dt * P.ips / 1000; nb = Math.floor(acc); acc -= nb; }
        if (nb > 4) nb = 4;
        for (var i = 0; i < nb; i++) {
          var c = performance.now(), btn = lireBoutons();
          if (duree) btn = P.j.auto(P.n);
          P.n++; M._fe_image(btn, i < nb - 1 ? 1 : 0);
          son.mettre(M.HEAP16, M._fe_son() >> 1, M._fe_nson());
          c = performance.now() - c; st.calc += c; st.images++; seg.i++; seg.c += c; if (c > st.pire) st.pire = c;
        }
        if (nb) {
          var W = M._fe_l(), H = M._fe_h();
          if (W && H) {
            if (W !== w || H !== h) {
              w = W; h = H; cv.width = w; cv.height = h; im = g.createImageData(w, h);
              var ra = M._fe_ratio(); if (!(ra > 0)) ra = w / h;
              var hh = 1080, ww = Math.round(hh * ra); if (ww > 1920) { ww = 1920; hh = Math.round(ww / ra); }
              cv.style.width = ww + 'px'; cv.style.height = hh + 'px'; cv.style.left = (1920 - ww) / 2 + 'px'; cv.style.top = (1080 - hh) / 2 + 'px';
            }
            var p = M._fe_pixels(); im.data.set(M.HEAPU8.subarray(p, p + w * h * 4)); g.putImageData(im, 0, 0); st.ecran++;
          }
        }
        if (t - segT > 1000) {
          $('infos').textContent = P.j.nom + '\n' + (seg.i * 1000 / (t - segT)).toFixed(1) + ' images/s (il en faut ' + P.ips.toFixed(1) + ')\nCalcul ' + (seg.c / Math.max(1, seg.i)).toFixed(1) + ' ms sur 16,7\nImages en retard ' + st.retards + '\nCoupures de son ' + son.coupures;
          segT = t; seg = { i: 0, c: 0 };
        }
        if (duree && performance.now() - debut > duree) finir();
      }
      requestAnimationFrame(tour);
    });
  }

  /* ---------- Commandes ---------- */
  var touches = 0, dernier = {}, padAvant = { r: -1 }, padVu = '', padActif = 0;
  var CLAV = { 37: GAU, 38: HAUT, 39: DRO, 40: BAS, 13: A, 403: B, 404: START, 405: SEL, 406: Y };
  function pads() { try { return Array.prototype.filter.call(navigator.getGamepads ? navigator.getGamepads() : [], function (p) { return p && p.connected; }); } catch (e) { return []; } }
  var STD = [B, A, Y, X, L, R, L2, R2, SEL, START, -1, -1, HAUT, BAS, GAU, DRO];
  function etatPad() {
    var r = 0;
    pads().forEach(function (p) {
      p.buttons.forEach(function (b, i) { if (b.pressed && STD[i] >= 0) r |= m(STD[i]); });
      var ax = p.axes; if (ax[0] < -0.5) r |= m(GAU); if (ax[0] > 0.5) r |= m(DRO); if (ax[1] < -0.5) r |= m(HAUT); if (ax[1] > 0.5) r |= m(BAS);
    });
    if (r) padActif = performance.now();
    return r;
  }
  function lireBoutons() {
    var r = etatPad();
    if ((r & m(SEL)) && (r & m(START)) && partie) partie.quitter();
    return r | touches;
  }
  // La TV peut transmettre le même appui deux fois (manette et touche) : on n'en garde qu'un
  function action(a, src) {
    var t = performance.now(), d = dernier[a];
    if (d && d.src !== src && t - d.t < 250) return;
    dernier[a] = { t: t, src: src };
    if (ecran === 'jeu') return;
    if (a === 'retour') {
      if (occupe) { stop = true; return; }
      if (ecran !== 'menu') return montrer('menu');
      noter('fermeture'); envoyer(); if (window.webOS && window.webOS.platformBack) window.webOS.platformBack(); else window.close(); return;
    }
    if (ecran !== 'menu' || occupe) return;
    var n = LIGNES.length;
    if (a === 'haut') pos = (pos + n - 1) % n; else if (a === 'bas') pos = (pos + 1) % n; else if (a === 'ok') return LIGNES[pos].fait();
    dessiner();
  }
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode;
    if (k === 461 || k === 27 || k === 8) {
      e.preventDefault();
      // Rond de la manette transmis comme « Retour » : ce n'est pas une sortie
      etatPad(); if (performance.now() - padActif < 300) { if (!keyVu.r) { keyVu.r = 1; noter('le bouton manette arrive aussi comme Retour'); } return; }
      if (partie && !occupe) partie.quitter(); else { if (occupe) stop = true; else action('retour', 'cle'); }
      return;
    }
    if (CLAV[k] !== undefined) { e.preventDefault(); touches |= m(CLAV[k]); }
    if (ecran === 'manette') { keyVu.d = k; }
    if (k === 38) action('haut', 'cle'); else if (k === 40) action('bas', 'cle'); else if (k === 13 && !e.repeat) action('ok', 'cle');
  });
  document.addEventListener('keyup', function (e) { if (CLAV[e.keyCode] !== undefined) touches &= ~m(CLAV[e.keyCode]); });
  var keyVu = {};
  function scruter() {
    var r = etatPad(), n = pads().map(function (p) { return p.id + ' | ' + (p.mapping || 'sans correspondance') + ' | ' + p.buttons.length + ' boutons ' + p.axes.length + ' axes'; }).join(' + ');
    if (n !== padVu) { padVu = n; noter('manette : ' + (n || 'aucune')); if (ecran === 'menu') dessiner(); }
    if (ecran !== 'jeu') {
      [[HAUT, 'haut'], [BAS, 'bas'], [B, 'ok'], [A, 'retour']].forEach(function (c) { if ((r & m(c[0])) && !(padAvant.r & m(c[0])) && !(ecran === 'manette')) action(c[1], 'pad'); });
      if (ecran === 'manette') { if ((r & m(SEL)) && (r & m(START))) montrer('menu'); ecranManette(); }
    }
    padAvant.r = r;
  }
  setInterval(scruter, 30);
  var NOMS = ['Croix', 'Rond', 'Carré', 'Triangle', 'L1', 'R1', 'L2', 'R2', 'Create', 'Options', 'L3', 'R3', 'Haut', 'Bas', 'Gauche', 'Droite', 'PS', 'Pavé'], vus = {};
  function ecranManette() {
    var p = pads()[0];
    if (!p) { $('mNom').textContent = 'Aucune manette vue. Associe-la dans les réglages Bluetooth de la TV, puis appuie sur un bouton.'; $('mBoutons').innerHTML = ''; $('mTxt').textContent = keyVu.d ? 'Touche reçue : ' + keyVu.d : ''; return; }
    $('mNom').textContent = p.id;
    $('mBoutons').innerHTML = p.buttons.map(function (b, i) {
      if (b.pressed && !vus[i]) { vus[i] = 1; noter('bouton ' + i + ' vu'); }
      return '<div class="b' + (b.pressed ? ' on' : '') + '">' + (p.mapping === 'standard' && NOMS[i] || 'n° ' + i) + '</div>';
    }).join('');
    $('mTxt').textContent = 'Sticks : ' + Array.prototype.map.call(p.axes, function (a) { return a.toFixed(1); }).join('   ') + '\nChaque bouton appuyé doit s\'allumer avec son bon nom.' + (keyVu.d ? '\nTouche reçue aussi : ' + keyVu.d : '') + '\n\nPour sortir : Retour sur la télécommande, ou Create + Options ensemble.';
  }

  /* ---------- Menu ---------- */
  function montrer(n) { ecran = n; ['menu', 'jeu', 'manette', 'cred'].forEach(function (i) { $(i).classList.toggle('vu', i === n); }); if (n === 'menu') dessiner(); }
  function verdict(r) {
    if (!r) return ['', 'pas encore mesuré'];
    if (r.err) return ['non', 'échec : ' + r.err];
    var t = 'vitesse ×' + r.v.moy.toFixed(1) + ' (au pire ×' + r.v.pire.toFixed(1) + ')', c = r.v.pire >= 1.5 ? 'bon' : r.v.pire >= 1.1 ? 'moyen' : 'non';
    if (r.t) { t += ' · ' + r.t.ips + ' img/s · ' + r.t.retards + ' retard' + (r.t.retards > 1 ? 's' : '') + ' · ' + r.t.coupures + ' coupure' + (r.t.coupures > 1 ? 's' : ''); if (c === 'bon' && (r.t.retards > 30 || r.t.coupures > 2)) c = 'moyen'; }
    return [c, t.replace(/\./g, ',')];
  }
  var LIGNES = [{ nom: 'Écran d’accueil', jeu: 'aperçu en 3D, avec le lancement et les sons', fait: function () { if (libre.on) return; noter('aperçu accueil'); envoyer(); location.href = 'accueil/index.html'; } }, { nom: 'Tout mesurer', jeu: 'environ 3 minutes, sans rien toucher', fait: toutMesurer }].concat(JEUX.map(function (j) { return { j: j, nom: j.nom, jeu: j.jeu, fait: function () { libre(j); } }; }), [{ nom: 'Manette', jeu: 'vérifier les boutons', fait: function () { montrer('manette'); } }, { nom: 'Crédits', jeu: 'jeux et moteurs', fait: function () { montrer('cred'); } }]);
  var msg = '';
  function dessiner() {
    $('sous').textContent = msg || (padVu ? 'Manette reconnue : ' + padVu.split(' | ')[0] : 'Aucune manette vue pour le moment (appuie sur un bouton)');
    var h = document.createDocumentFragment();
    LIGNES.forEach(function (l, i) {
      var d = document.createElement('div'), v = l.j ? verdict(res[l.j.id]) : ['', '']; d.className = 'l' + (i === pos ? ' f' : '');
      [['n', l.nom], ['j', l.jeu], ['r ' + v[0], v[1]]].forEach(function (c) { var s = document.createElement('span'); s.className = c[0]; s.textContent = c[1]; if (!l.j && c[0] === 'j') s.style.width = '900px'; d.appendChild(s); });
      d.onmousemove = function () { if (pos !== i && !occupe) { pos = i; dessiner(); } };
      d.onclick = function () { if (!occupe) { pos = i; l.fait(); } };
      h.appendChild(d);
    });
    $('liste').innerHTML = ''; $('liste').appendChild(h);
    $('aide').textContent = occupe ? 'Retour : arrêter la mesure' : 'En jeu — manette : croix, rond, carré, triangle, Options = Start, Create = Select. Télécommande : flèches, OK = A, rouge = B, vert = Start. Pour sortir : Retour, ou Create + Options.';
  }
  function garder(id, r) { res[id] = r; try { localStorage.setItem('res', JSON.stringify(res)); } catch (e) { /* pas de stockage */ } }

  function toutMesurer() {
    if (occupe) return; occupe = true; stop = false; noter('--- tout mesurer');
    var suite = Promise.resolve();
    JEUX.forEach(function (j, i) {
      suite = suite.then(function () {
        if (stop) return;
        pos = i + 2; msg = 'Mesure ' + (i + 1) + ' sur ' + JEUX.length + ' : ' + j.nom + '…'; montrer('menu');
        var v, P;
        return attendre(100).then(function () { return charger(j); }).then(function (p) { P = p; return vitesse(P); }).then(function (x) { v = x; return v && jouer(P, 10000); }).then(function (t) {
          if (!v || stop) return;
          garder(j.id, { v: v, t: t }); noter(j.id + ' ' + JSON.stringify({ charge: P.chargement, v: v, t: t }));
        }).catch(function (e) { garder(j.id, { err: String(e && e.message || e).substr(0, 60) }); noter(j.id + ' ÉCHEC ' + (e && e.stack || e)); });
      });
    });
    suite.then(function () { occupe = false; msg = stop ? 'Mesure arrêtée.' : 'Mesure terminée. Tu peux maintenant jouer à chaque jeu.'; stop = false; pos = 0; montrer('menu'); noter('--- fin'); });
  }
  var depuis = '';
  function libre(j) {
    if (occupe || libre.on) return; libre.on = true; msg = 'Chargement de ' + j.jeu + '…'; dessiner();
    attendre(50).then(function () { return charger(j); }).then(function (P) { touches = 0; return jouer(P, 0); }).then(function (t) { msg = ''; noter('partie ' + j.id + ' ' + JSON.stringify(t)); }).catch(function (e) { msg = 'Échec : ' + (e && e.message || e); noter('partie ' + j.id + ' ÉCHEC ' + (e && e.stack || e)); }).then(function () { libre.on = false; if (depuis) { envoyer(); location.replace('accueil/index.html#retour=' + depuis); return; } montrer('menu'); });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (occupe) stop = true; if (partie) partie.quitter(); if (ctx) ctx.suspend(); envoyer(); } else if (ctx) ctx.resume(); });

  $('credits').textContent = [
    'Tobu Tobu Girl — Tangram Games, licence MIT', 'µCity — Antonio Niño Díaz, GPL-3 (github.com/AntonioND/ucity)',
    'Nova the Squirrel — NovaSquirrel, GPL-3, images CC BY-NC-SA (github.com/NovaSquirrel/NovaTheSquirrel)', 'Dragon\'s Castle — © 2016 Javier Degirolmo, licence zlib',
    'Dizworld — Brad Smith, CC BY 4.0 (images : Sharm, KnoblePersona, bluecarrot16)', 'Varooom 3D — GValiente, tempest, Kaappis (images CC BY-NC-SA 4.0, moteur Butano zlib ; github.com/GValiente/butano)', '',
    'Moteurs libretro : Gambatte (GPL-2), FCEUmm (GPL-2), Genesis Plus GX et Snes9x (usage non commercial), mGBA (MPL-2)',
    'Bruits de la boîte et de la cartouche : Kenney (CC0). Affichage 3D : three.js (MIT). Sources : github.com/libretro et github.com/thomasdar-lgtm/koalatv (webos-test)', '', 'Version ' + VERSION + ' — Retour pour revenir'].join('\n');
  // Arrivée depuis l'écran d'accueil : on joue tout de suite, puis on y retourne
  var direct = /jouer=(\w+)/.exec(location.hash), jd = direct && JEUX.filter(function (j) { return j.id === direct[1]; })[0];
  document.addEventListener('keydown', function () { if (ctx && ctx.state === 'suspended') ctx.resume(); });
  noter('ouverture ' + screen.width + 'x' + screen.height + ' cœurs ' + navigator.hardwareConcurrency + ' mémoire ' + navigator.deviceMemory + ' manettes ' + !!navigator.getGamepads + ' wasm ' + (typeof WebAssembly));
  if (jd) { depuis = jd.id; ecran = 'jeu'; montrer('jeu'); $('infos').style.display = 'none'; libre(jd); } else dessiner();
})();
