/* Service KoalaTV : télécharge les listes Xtream côté TV (aucune restriction CORS). ES5 pour Node 0.12+. */
var Service = require('webos-service');
var http = require('http');
var https = require('https');
var urlLib = require('url');

var service = new Service('com.koala.tv.service');
var CHUNK = 256 * 1024;
var UA = 'Mozilla/5.0 (Web0S; Linux/SmartTV) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/79.0 Safari/537.36';

function get(url, redirects, cb) {
  var done = false;
  function finish(err, body) {
    if (done) return;
    done = true;
    cb(err, body);
  }
  var o = urlLib.parse(url);
  var lib = o.protocol === 'https:' ? https : http;
  var req = lib.request({
    hostname: o.hostname,
    port: o.port,
    path: o.path,
    method: 'GET',
    headers: { 'User-Agent': UA, 'Accept': '*/*' },
    rejectUnauthorized: false
  }, function (res) {
    var code = res.statusCode;
    if (code >= 300 && code < 400 && res.headers.location && redirects < 5) {
      res.resume();
      done = true;
      get(urlLib.resolve(url, res.headers.location), redirects + 1, cb);
      return;
    }
    if (code < 200 || code >= 300) {
      res.resume();
      finish(new Error('Erreur du serveur (' + code + ')'));
      return;
    }
    var parts = [];
    res.on('data', function (d) { parts.push(d); });
    res.on('end', function () { finish(null, Buffer.concat(parts).toString('utf8')); });
    res.on('error', function (e) { finish(e); });
  });
  req.on('error', function () { finish(new Error('Serveur injoignable')); });
  req.setTimeout(60000, function () {
    req.abort();
    finish(new Error('Le serveur ne répond pas'));
  });
  req.end();
}

service.register('fetch', function (message) {
  var url = message.payload && message.payload.url;
  if (!url || !/^https?:\/\//i.test(url)) {
    message.respond({ returnValue: false, errorText: 'Adresse invalide' });
    return;
  }
  get(url, 0, function (err, body) {
    if (err) {
      message.respond({ returnValue: false, errorText: err.message });
      return;
    }
    var total = Math.max(1, Math.ceil(body.length / CHUNK));
    for (var i = 0; i < total; i++) {
      message.respond({
        returnValue: true,
        index: i,
        total: total,
        chunk: body.substr(i * CHUNK, CHUNK),
        done: i === total - 1
      });
    }
  });
});

/*
 * Mesure de débit : télécharge l'adresse pendant `seconds` secondes au plus (ou `maxBytes` octets)
 * et renvoie le temps jusqu'au premier octet, les octets reçus et la durée de réception.
 */
service.register('speed', function (message) {
  var p = message.payload || {}, url = p.url, seconds = Math.min(15, p.seconds || 6), maxBytes = p.maxBytes || 60000000;
  if (!url || !/^https?:\/\//i.test(url)) {
    message.respond({ returnValue: false, errorText: 'Adresse invalide' });
    return;
  }
  var t0 = Date.now(), tFirst = 0, bytes = 0, done = false, req = null, timer = null;
  function finish(err) {
    if (done) return;
    done = true;
    clearTimeout(timer);
    try { if (req) req.abort(); } catch (e) { /* déjà fermé */ }
    if (err && !bytes) { message.respond({ returnValue: false, errorText: err.message }); return; }
    message.respond({ returnValue: true, ttfb: tFirst ? tFirst - t0 : -1, bytes: bytes, ms: tFirst ? Date.now() - tFirst : 0 });
  }
  function open(u, redirects) {
    var o = urlLib.parse(u), lib = o.protocol === 'https:' ? https : http;
    req = lib.request({
      hostname: o.hostname, port: o.port, path: o.path, method: 'GET',
      headers: { 'User-Agent': UA, 'Accept': '*/*' }, rejectUnauthorized: false
    }, function (res) {
      var code = res.statusCode;
      if (code >= 300 && code < 400 && res.headers.location && redirects < 5) {
        res.resume();
        open(urlLib.resolve(u, res.headers.location), redirects + 1);
        return;
      }
      if (code < 200 || code >= 300) { res.resume(); finish(new Error('Erreur du serveur (' + code + ')')); return; }
      res.on('data', function (d) {
        if (!tFirst) tFirst = Date.now();
        bytes += d.length;
        if (bytes >= maxBytes) finish(null);
      });
      res.on('end', function () { finish(null); });
      res.on('error', function (e) { finish(e); });
    });
    req.on('error', function () { finish(new Error('Serveur injoignable')); });
    req.end();
  }
  timer = setTimeout(function () { finish(tFirst ? null : new Error('Le serveur ne répond pas')); }, (seconds + 8) * 1000);
  open(url, 0);
  // fin de la mesure : `seconds` secondes après le premier octet
  var watch = setInterval(function () {
    if (done) { clearInterval(watch); return; }
    if (tFirst && Date.now() - tFirst >= seconds * 1000) { clearInterval(watch); finish(null); }
  }, 100);
});

/*
 * Pistes d'un fichier MKV : la TV ne donne pas la liste des sous-titres intégrés,
 * on lit donc l'en-tête du fichier (les premiers Mo) pour trouver la section « Tracks ».
 * Pour reconnaître des sous-titres « forcés » mal nommés, on compte aussi les sous-titres de chaque piste
 * (statistiques « NUMBER_OF_FRAMES » ou index « Cues », situés en fin de fichier).
 */
var MKV = { SEGMENT: 0x18538067, SEEKHEAD: 0x114D9B74, SEEK: 0x4DBB, SEEKID: 0x53AB, SEEKPOS: 0x53AC,
  INFO: 0x1549A966, SCALE: 0x2AD7B1, DURATION: 0x4489, TRACKS: 0x1654AE6B, ENTRY: 0xAE, CLUSTER: 0x1F43B675,
  NUM: 0xD7, UID: 0x73C5, TYPE: 0x83, LANG: 0x22B59C, BCP47: 0x22B59D, NAME: 0x536E, CODEC: 0x86, VIDEO: 0xE0, PW: 0xB0, PH: 0xBA, AUDIO: 0xE1, CH: 0x9F, FORCED: 0x55AA, DEFAULT: 0x88,
  TAGS: 0x1254C367, TAG: 0x7373, TARGETS: 0x63C0, TAGTRACK: 0x63C5, SIMPLE: 0x67C8, TAGNAME: 0x45A3, TAGSTR: 0x4487,
  CUES: 0x1C53BB6B, CUEPOINT: 0xBB, CUEPOS: 0xB7, CUETRACK: 0xF7, CUETIME: 0xB3, CUECLUSTER: 0xF1, CUEREL: 0xF0, CUEDUR: 0xB2,
  BLOCKGROUP: 0xA0, BLOCK: 0xA1, SIMPLEBLOCK: 0xA3, BLOCKDUR: 0x9B,
  CHAPTERS: 0x1043A770, EDITION: 0x45B9, ATOM: 0xB6, CHAPSTART: 0x91, CHAPDISPLAY: 0x80, CHAPSTRING: 0x85, CHAPHIDDEN: 0x98 };

/* Chapitres (souvent « Générique », « Credits »…) : [{ t: début en secondes, n: nom }] */
function parseChapters(buf, a, b) {
  var out = [];
  function atom(s, e) {
    var c = { t: -1, n: '', hidden: false };
    each(buf, s, e, function (id, cs, ce) {
      if (id === MKV.CHAPSTART) c.t = uint(buf, cs, ce) / 1e9;
      else if (id === MKV.CHAPHIDDEN) c.hidden = uint(buf, cs, ce) === 1;
      else if (id === MKV.CHAPDISPLAY && !c.n) each(buf, cs, ce, function (k, ks, ke) { if (k === MKV.CHAPSTRING) c.n = txt(buf, ks, ke); });
      else if (id === MKV.ATOM) atom(cs, ce);
    });
    if (c.t >= 0 && !c.hidden) out.push({ t: Math.round(c.t * 10) / 10, n: c.n.substr(0, 60) });
  }
  each(buf, a, b, function (id, s, e) {
    if (id !== MKV.EDITION) return;
    each(buf, s, e, function (k, ks, ke) { if (k === MKV.ATOM) atom(ks, ke); });
    return out.length > 0; // première édition seulement
  });
  out.sort(function (x, y) { return x.t - y.t; });
  return out;
}

/* Sous-titres affichés par l'appli : pistes courtes seulement (forcés), lues réplique par réplique avant la lecture */
var SMALL_TRACK = 80;

function vint(buf, pos, keepMarker) {
  if (pos >= buf.length) return null;
  var b = buf[pos], len = 1, mask = 0x80;
  while (len <= 8 && !(b & mask)) { len++; mask >>= 1; }
  if (len > 8 || pos + len > buf.length) return null;
  var val = keepMarker ? b : (b & (mask - 1)), allOnes = (b & (mask - 1)) === mask - 1;
  for (var i = 1; i < len; i++) { val = val * 256 + buf[pos + i]; if (buf[pos + i] !== 0xFF) allOnes = false; }
  return { val: val, len: len, unknown: !keepMarker && allOnes };
}
function uint(buf, a, b) { var v = 0; for (var i = a; i < b; i++) v = v * 256 + buf[i]; return v; }
function txt(buf, a, b) { return buf.toString('utf8', a, b).replace(/\0+$/, ''); }
function flt(buf, a, b) { return b - a === 4 ? buf.readFloatBE(a) : b - a === 8 ? buf.readDoubleBE(a) : 0; }

/* Parcourt les éléments enfants de [a, b) : fn(id, début, fin) ; s'arrête si fn renvoie true */
function each(buf, a, b, fn) {
  var pos = a;
  while (pos < b) {
    var id = vint(buf, pos, true); if (!id) return;
    var sz = vint(buf, pos + id.len, false); if (!sz) return;
    var s = pos + id.len + sz.len, e = sz.unknown ? b : Math.min(b, s + sz.val);
    if (fn(id.val, s, e, sz)) return;
    pos = e;
  }
}

/*
 * Débit d'une piste Dolby Digital (AC-3 / E-AC-3) lu dans ses premières trames : bloc de la piste (n° + 0x80, temps, drapeaux) puis 0B 77.
 */
var AC3_KBPS = [32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, 448, 512, 576, 640];
function dolbyRate(buf, num) {
  for (var i = 4; i < buf.length - 8; i++) {
    if (buf[i] !== 0x0B || buf[i + 1] !== 0x77) continue;
    // trame seule dans son bloc, ou plusieurs regroupées (drapeau de regroupement, puis leurs tailles)
    var ok = buf[i - 4] === (0x80 | num);
    for (var b = 5; !ok && b <= 24 && b <= i; b++) ok = buf[i - b] === (0x80 | num) && (buf[i - b + 3] & 6) !== 0 && (buf[i - b + 3] & 0x70) === 0;
    if (!ok) continue;
    var id = buf[i + 5] >> 3, fs = [48000, 44100, 32000][buf[i + 4] >> 6];
    if (id <= 10) { var k = AC3_KBPS[(buf[i + 4] & 0x3F) >> 1]; if (k && fs) return k * 1000; }
    else if (id <= 16 && fs) return Math.round(((((buf[i + 2] & 7) << 8) | buf[i + 3]) + 1) * 16 * fs / ([1, 2, 3, 6][(buf[i + 4] >> 4) & 3] * 256));
  }
  return 0;
}

function parseTracks(buf, a, b) {
  var out = [];
  each(buf, a, b, function (id, s, e) {
    if (id !== MKV.ENTRY) return;
    var t = { type: 0, num: 0, uid: '', lang: 'eng', name: '', codec: '', forced: false, def: true };
    each(buf, s, e, function (cid, cs, ce) {
      if (cid === MKV.TYPE) t.type = uint(buf, cs, ce);
      else if (cid === MKV.NUM) t.num = uint(buf, cs, ce);
      else if (cid === MKV.UID) t.uid = buf.toString('hex', cs, ce);
      else if (cid === MKV.LANG) t.lang = txt(buf, cs, ce);
      else if (cid === MKV.BCP47) t.bcp = txt(buf, cs, ce);
      else if (cid === MKV.NAME) t.name = txt(buf, cs, ce);
      else if (cid === MKV.CODEC) t.codec = txt(buf, cs, ce);
      else if (cid === MKV.VIDEO) each(buf, cs, ce, function (x, xs, xe) { if (x === MKV.PW) t.w = uint(buf, xs, xe); else if (x === MKV.PH) t.h = uint(buf, xs, xe); });
      else if (cid === MKV.AUDIO) each(buf, cs, ce, function (x, xs, xe) { if (x === MKV.CH) t.ch = uint(buf, xs, xe); });
      else if (cid === MKV.FORCED) t.forced = uint(buf, cs, ce) === 1;
      else if (cid === MKV.DEFAULT) t.def = uint(buf, cs, ce) === 1;
    });
    if (t.bcp) t.lang = t.bcp;
    out.push(t);
  });
  return out;
}

/*
 * En-tête : renvoie { tracks, seg (début des données du segment), seek: {id: position}, dur (s) },
 * null s'il faut plus de données, { tracks: [] } si ce n'est pas un MKV exploitable.
 */
function readHeader(buf) {
  var pos = 0, h = { tracks: null, seg: -1, seek: {}, dur: 0 }, scale = 1000000, rawDur = 0, more = false;
  while (pos < buf.length) {
    var id = vint(buf, pos, true); if (!id) return null;
    var sz = vint(buf, pos + id.len, false); if (!sz) return null;
    var s = pos + id.len + sz.len;
    if (id.val === MKV.SEGMENT) { h.seg = s; pos = s; continue; }          // on entre dans le segment
    if (id.val === MKV.CLUSTER) break;                                      // les images commencent
    if (!sz.unknown && s + sz.val > buf.length) { more = true; break; }
    if (id.val === MKV.SEEKHEAD) {
      each(buf, s, s + sz.val, function (sid, ss, se) {
        if (sid !== MKV.SEEK) return;
        var target = 0, at = -1;
        each(buf, ss, se, function (k, ks, ke) { if (k === MKV.SEEKID) target = uint(buf, ks, ke); else if (k === MKV.SEEKPOS) at = uint(buf, ks, ke); });
        if (target && at >= 0 && h.seek[target] === undefined) h.seek[target] = at;
      });
    } else if (id.val === MKV.INFO) {
      each(buf, s, s + sz.val, function (k, ks, ke) { if (k === MKV.SCALE) scale = uint(buf, ks, ke); else if (k === MKV.DURATION) rawDur = flt(buf, ks, ke); });
    } else if (id.val === MKV.TRACKS) {
      h.tracks = parseTracks(buf, s, s + sz.val);
    } else if (id.val === MKV.CHAPTERS) {
      h.chap = parseChapters(buf, s, s + sz.val);
    }
    if (sz.unknown) break;
    pos = s + sz.val;
  }
  h.dur = rawDur * scale / 1e9;
  h.scale = scale;
  if (!h.tracks) return more ? null : { tracks: [], seg: -1, seek: {}, dur: 0 };
  return h;
}

/* Statistiques : nombre de sous-titres par piste (identifiant unique → nombre) */
function readTags(buf) {
  var out = { bps: {} }, found = false;
  each(buf, 0, buf.length, function (id, s, e) {
    if (id !== MKV.TAGS) return;
    each(buf, s, e, function (tid, ts, te) {
      if (tid !== MKV.TAG) return;
      var uid = '', frames = -1, bps = 0;
      each(buf, ts, te, function (k, ks, ke) {
        if (k === MKV.TARGETS) each(buf, ks, ke, function (x, xs, xe) { if (x === MKV.TAGTRACK) uid = buf.toString('hex', xs, xe); });
        else if (k === MKV.SIMPLE) {
          var name = '', val = '';
          each(buf, ks, ke, function (x, xs, xe) { if (x === MKV.TAGNAME) name = txt(buf, xs, xe); else if (x === MKV.TAGSTR) val = txt(buf, xs, xe); });
          if (name === 'NUMBER_OF_FRAMES') frames = parseInt(val, 10);
          else if (/^BPS(-|$)/.test(name)) bps = parseInt(val, 10) || bps;
        }
      });
      if (uid && bps > 0) out.bps[uid] = bps;
      if (uid && frames >= 0) { out[uid] = frames; found = true; }
    });
    return true;
  });
  return found ? out : null;
}

/* Index : nombre d'entrées par numéro de piste, et emplacement de chacune (out.pos[piste] = [{t, c, r, d}]) */
function readCues(buf) {
  var out = { pos: {} }, found = false, cut = false;
  each(buf, 0, buf.length, function (id, s, e, sz) {
    if (id !== MKV.CUES) return;
    // index pas encore lu en entier : on attend la suite (sinon les dernières répliques manqueraient)
    if (!sz.unknown && s + sz.val > buf.length) { cut = true; return true; }
    each(buf, s, e, function (cid, cs, ce) {
      if (cid !== MKV.CUEPOINT) return;
      var time = 0;
      each(buf, cs, ce, function (k, ks, ke) {
        if (k === MKV.CUETIME) { time = uint(buf, ks, ke); return; }
        if (k !== MKV.CUEPOS) return;
        var n = -1, c = -1, rel = -1, dur = 0;
        each(buf, ks, ke, function (x, xs, xe) {
          if (x === MKV.CUETRACK) n = uint(buf, xs, xe);
          else if (x === MKV.CUECLUSTER) c = uint(buf, xs, xe);
          else if (x === MKV.CUEREL) rel = uint(buf, xs, xe);
          else if (x === MKV.CUEDUR) dur = uint(buf, xs, xe);
        });
        if (n < 0) return;
        out[n] = (out[n] || 0) + 1; found = true;
        (out.pos[n] = out.pos[n] || []).push({ t: time, c: c, r: rel, d: dur });
      });
    });
    return true;
  });
  return found && !cut ? out : null;
}

/*
 * Une réplique : bloc trouvé à l'emplacement donné par l'index. L'en-tête de la grappe (5 à 12 octets) est inconnu,
 * on cherche donc le bloc de la bonne piste dans les premiers octets lus.
 */
function readEvent(buf, track, codec) {
  for (var off = 0; off <= 8 && off < buf.length; off++) {
    var id = vint(buf, off, true); if (!id || (id.val !== MKV.BLOCKGROUP && id.val !== MKV.SIMPLEBLOCK)) continue;
    var sz = vint(buf, off + id.len, false); if (!sz || sz.unknown) continue;
    var s = off + id.len + sz.len, e = s + sz.val;
    if (e > buf.length || sz.val > 65536) continue;
    var block = null, dur = -1;
    if (id.val === MKV.SIMPLEBLOCK) block = { s: s, e: e };
    else each(buf, s, e, function (k, ks, ke) {
      if (k === MKV.BLOCK) block = { s: ks, e: ke };
      else if (k === MKV.BLOCKDUR) dur = uint(buf, ks, ke);
    });
    if (!block) continue;
    var tn = vint(buf, block.s, false);
    if (!tn || tn.val !== track) continue;
    var text = buf.toString('utf8', block.s + tn.len + 3, block.e).replace(/\0+$/, '');
    // ASS : « ordre,couche,style,nom,marges…,effet,texte »
    if (/ASS|SSA/i.test(codec)) { var parts = text.split(','); if (parts.length >= 9) text = parts.slice(8).join(','); }
    return { text: text, dur: dur };
  }
  return null;
}

/* Compat. tests : liste des pistes d'un tampon d'en-tête */
function findTracks(buf) { var h = readHeader(buf); return h ? h.tracks : null; }

service.register('probe', function (message) {
  var p = message.payload || {}, url = p.url, max = p.maxBytes || 4 * 1024 * 1024, done = false, req = null;
  if (!url || !/^https?:\/\//i.test(url)) { message.respond({ returnValue: false, errorText: 'Adresse invalide' }); return; }
  var timer = setTimeout(function () { finish(new Error('Délai dépassé')); }, (p.seconds || 6) * 1000);
  var head = null, finalUrl = url, redir = null, total = 0;
  /* Redirection du serveur (dépannage) : hôte changé, noms des paramètres, dates d'expiration éventuelles (secondes restantes) */
  function describe(from, to) {
    var a = urlLib.parse(from), b = urlLib.parse(to, true), names = Object.keys(b.query || {}), exp = {}, now = Date.now() / 1000;
    names.forEach(function (k) { var v = String(b.query[k]); if (/^1[6-9]\d{8}$/.test(v)) exp[k] = Math.round(+v - now); });
    (b.pathname || '').split('/').forEach(function (seg) { if (/^1[6-9]\d{8}$/.test(seg)) exp['chemin'] = Math.round(+seg - now); });
    return { autreHote: a.hostname !== b.hostname, port: b.port || '', params: names, expire: exp, longueur: to.length };
  }
  function finish(err, tracks) {
    if (done) return;
    done = true;
    clearTimeout(timer);
    try { if (req) req.abort(); } catch (e) { /* déjà fermé */ }
    if (err && !head) message.respond({ returnValue: false, errorText: err.message });
    else message.respond({ returnValue: true, tracks: tracks || (head ? head.tracks : []), dur: head ? head.dur : 0, chap: head && head.chap || [], scale: head ? head.scale : 1e6, size: total, redir: redir });
  }
  /* Téléchargement d'une plage d'octets ; onData(tampon, fini) renvoie true pour arrêter */
  function range(u, from, len, redirects, handler) {
    // une seule réponse finale par lecture : une erreur signalée après coup (connexion refermée) est ignorée
    var over = false;
    function onData(buf, end) { if (over) return true; var r = handler(buf, end); if (r || end) over = true; return r; }
    var o = urlLib.parse(u), lib = o.protocol === 'https:' ? https : http, mine;
    mine = req = lib.request({
      hostname: o.hostname, port: o.port, path: o.path, method: 'GET',
      headers: { 'User-Agent': UA, 'Accept': '*/*', 'Range': 'bytes=' + from + '-' + (from + len - 1) }, rejectUnauthorized: false
    }, function (res) {
      var code = res.statusCode;
      if (code >= 300 && code < 400 && res.headers.location && redirects < 5) {
        res.resume();
        finalUrl = urlLib.resolve(u, res.headers.location);
        if (!redir) redir = describe(u, finalUrl);
        over = true;
        range(finalUrl, from, len, redirects + 1, handler);
        return;
      }
      // une plage hors début doit être honorée (206), sinon on ne lit pas tout le fichier
      if (code < 200 || code >= 300 || (from > 0 && code !== 206)) { res.resume(); onData(null, true); return; }
      var parts = [], got = 0, lastTry = 0, stop = false, cr = /\/(\d+)\s*$/.exec(res.headers['content-range'] || '');
      if (cr) total = +cr[1];
      res.on('data', function (d) {
        if (stop) return;
        parts.push(d); got += d.length;
        if (got - lastTry < 65536 && got < len) return;
        lastTry = got;
        if (onData(Buffer.concat(parts), got >= len)) { stop = true; try { mine.abort(); } catch (e) { /* fermé */ } }
      });
      res.on('end', function () { if (!stop) { stop = true; onData(Buffer.concat(parts), true); } });
      function cut() { if (!stop) { stop = true; onData(got ? Buffer.concat(parts) : null, true); } }
      res.on('aborted', cut);
      res.on('error', cut);
    });
    var failed = false;
    mine.on('error', function () { if (!failed) { failed = true; onData(null, true); } });
    mine.end();
  }
  /* Nombre de sous-titres par piste : statistiques, sinon index */
  function count(kind) {
    var id = kind === 'tags' ? MKV.TAGS : MKV.CUES, rel = head.seek[id];
    if (rel === undefined || head.seg < 0) return kind === 'tags' ? count('cues') : finish(null);
    range(finalUrl, head.seg + rel, kind === 'tags' ? 512 * 1024 : 4 * 1024 * 1024, 0, function (buf, end) {
      var r = buf && (kind === 'tags' ? readTags(buf) : readCues(buf));
      if (!r && !end) return false;
      var i, t, n = 0;
      if (r) for (i = 0; i < head.tracks.length; i++) {
        t = head.tracks[i];
        if (kind === 'tags' && r.bps[t.uid]) t.bps = r.bps[t.uid];
        if (t.type !== 17) continue;
        var v = kind === 'tags' ? r[t.uid] : r[t.num];
        if (v === undefined) continue;
        if (kind === 'tags' || !(t.frames >= 0)) t.frames = v;
        if (kind === 'cues') t.cues = v;
        n++;
      }
      // l'index sert toujours : il donne l'emplacement de chaque réplique (pistes complètes lues pendant la lecture)
      if (kind === 'tags') count('cues');
      else events(r);
      return true;
    });
  }
  /* Lecture des répliques des pistes courtes, l'une après l'autre (une seule connexion à la fois) */
  function events(cues) {
    var jobs = [], i, j, t, list, ms = head.scale / 1e6, k = 0, tries = 0;
    if (!cues || head.seg < 0) return finish(null);
    for (i = 0; i < head.tracks.length; i++) {
      t = head.tracks[i];
      list = cues.pos[t.num];
      // sous-titres en texte seulement (les PGS sont des images : la TV s'en charge)
      if (t.type !== 17 || !/^S_TEXT/i.test(t.codec) || !list || !list.length) continue;
      // emplacements [début ms, octet, durée ms], si l'index couvre presque toutes les répliques
      if (!(t.frames > 0) || list.length >= t.frames * 0.9) {
        t.pos = [];
        for (j = 0; j < list.length; j++) if (list[j].c >= 0 && list[j].r >= 0) t.pos.push([Math.round(list[j].t * ms), head.seg + list[j].c + list[j].r + 4, Math.round(list[j].d * ms)]);
        t.pos.sort(function (x, y) { return x[0] - y[0]; });
      }
      if (list.length > SMALL_TRACK || !t.pos) continue;
      t.events = [];
      for (j = 0; j < t.pos.length; j++) jobs.push({ t: t, it: t.pos[j] });
    }
    (function nextJob() {
      if (done) return;
      if (k >= jobs.length) {
        for (var a = 0; a < head.tracks.length; a++) {
          var tr = head.tracks[a];
          // complète : affichée telle quelle ; sinon l'appli relit les répliques manquantes pendant la lecture
          if (tr.events) tr.complete = !tr.missed && tr.events.length > 0;
        }
        return finish(null);
      }
      var job = jobs[k];
      rangeGet(finalUrl, job.it[1], 4096, 0, function (buf, code) {
        var ev = buf && lineOf(buf, job.t.num, job.t.codec, job.it, head.scale);
        if (!ev && tries < 1) { tries++; setTimeout(nextJob, 250); return; }
        tries = 0; k++;
        if (ev) job.t.events.push(ev); else { job.t.missed = (job.t.missed || 0) + 1; job.t.code = code; }
        setTimeout(nextJob, 0);
      });
    })();
  }
  range(url, 0, max, 0, function (buf, end) {
    if (!buf) { finish(new Error('Serveur injoignable')); return true; }
    if (buf.length >= 4 && buf.readUInt32BE(0) !== 0x1A45DFA3) { finish(null, []); return true; }
    var h = readHeader(buf);
    if (!h && !end) return false;
    head = h || { tracks: [], seg: -1, seek: {}, dur: 0 };
    // débit du son Dolby : ses premières trames arrivent juste après l'en-tête (on lit 1,5 Mo au plus)
    var miss = false;
    head.tracks.forEach(function (t) { if (/^A_E?AC3/.test(t.codec) && !(t.bps = dolbyRate(buf, t.num))) miss = true; });
    if (miss && !end && buf.length < 1500000) return false;
    var subs = 0;
    for (var i = 0; i < head.tracks.length; i++) if (head.tracks[i].type === 17) subs++;
    if (subs) setTimeout(function () { count('tags'); }, 0); else finish(null);
    return true;
  });
});

/*
 * Répliques d'une piste longue, lues à la demande pendant la lecture (un petit morceau du fichier par réplique,
 * l'une après l'autre). items : [[début ms, octet, durée ms], …]
 */
function lineOf(buf, num, codec, it, scale) {
  var ev = readEvent(buf, num, codec);
  if (!ev) return null;
  var d = ev.dur >= 0 ? ev.dur * (scale || 1e6) / 1e6 : it[2];
  return { s: it[0], e: it[0] + (d > 0 ? Math.round(d) : 3000), x: ev.text };
}
function rangeGet(u, from, len, redirects, cb) {
  var o = urlLib.parse(u), isS = o.protocol === 'https:', done = false, parts = [], got = 0, r;
  function end(buf, code) { if (!done) { done = true; cb(buf, code, u); } }
  // le serveur coupe souvent la connexion après l'envoi, sans fin propre : ce qui est arrivé est gardé
  function cut(e) { end(got ? Buffer.concat(parts) : null, (e && (e.code || e.message) || 'coupure') + '/' + got); }
  r = (isS ? https : http).request({
    hostname: o.hostname, port: o.port, path: o.path, method: 'GET',
    headers: { 'User-Agent': UA, 'Accept': '*/*', 'Range': 'bytes=' + from + '-' + (from + len - 1) }, rejectUnauthorized: false
  }, function (res) {
    var code = res.statusCode;
    if (code >= 300 && code < 400 && res.headers.location && redirects < 5) { done = true; res.resume(); rangeGet(urlLib.resolve(u, res.headers.location), from, len, redirects + 1, cb); return; }
    if (code !== 206) { res.resume(); end(null, code); return; }
    res.on('data', function (d) {
      if (done) return;
      parts.push(d); got += d.length;
      if (got >= len) { end(Buffer.concat(parts), code); try { r.abort(); } catch (e) { /* fermé */ } }
    });
    res.on('end', function () { end(Buffer.concat(parts), code); });
    res.on('aborted', cut);
    res.on('error', cut);
  });
  r.setTimeout(8000, function () { r.abort(); cut({ code: 'delai' }); });
  r.on('error', cut);
  r.end();
}
service.register('events', function (message) {
  var p = message.payload || {}, items = p.items || [], out = [], lost = [], k = 0, tries = 0, codes = {}, t0 = Date.now(), addr = p.url;
  if (!p.url || !/^https?:\/\//i.test(p.url) || !(p.num > 0)) { message.respond({ returnValue: false, errorText: 'Paramètres invalides' }); return; }
  (function next() {
    // au plus 15 s par appel, et on arrête après 3 échecs sans aucune réussite (serveur qui refuse)
    if (k >= items.length || Date.now() - t0 > 15000 || (lost.length >= 3 && !out.length)) {
      for (; k < items.length; k++) lost.push(items[k]);
      message.respond({ returnValue: true, events: out, lost: lost, codes: codes, ms: Date.now() - t0 });
      return;
    }
    var it = items[k];
    rangeGet(addr, it[1], 4096, 0, function (buf, code, final) {
      var ev = buf && lineOf(buf, p.num, p.codec || '', it, p.scale);
      if (!ev) {
        codes[code] = (codes[code] || 0) + 1;
        addr = p.url; // adresse finale peut-être périmée : on repasse par la redirection
        if (tries < 1) { tries++; setTimeout(next, 250); return; }
        lost.push(it);
      } else { addr = final || addr; out.push(ev); }
      tries = 0; k++;
      setTimeout(next, 0);
    });
  })();
});

module.exports = { findTracks: findTracks, readHeader: readHeader, parseChapters: parseChapters, readTags: readTags, readCues: readCues, readEvent: readEvent };

/*
 * Test de faisabilité du téléchargement sur la TV : où l'appli peut écrire, combien de place,
 * clés USB visibles, et serveur local capable de servir une vidéo au lecteur de la TV.
 * Rien n'est conservé : les fichiers de test sont effacés.
 */
var fs = require('fs');
var pathLib = require('path');
var probeServer = null;

function freeSpace(dir, cb) {
  try {
    require('child_process').exec('df -k "' + dir.replace(/"/g, '') + '"', { timeout: 4000 }, function (err, out) {
      if (err) return cb('df : ' + (err.code || err.message));
      var lines = String(out).trim().split('\n'), f = lines[lines.length - 1].split(/\s+/);
      cb(null, { total: Math.round(+f[1] / 1024), free: Math.round(+f[3] / 1024), fs: f[0], mount: f[5] });
    });
  } catch (e) { cb('df indisponible : ' + e.message); }
}

function tryWrite(dir, cb) {
  var f = pathLib.join(dir, 'koalatv-test-' + Date.now() + '.bin'), buf = new Buffer(1024 * 1024);
  buf.fill(7);
  fs.writeFile(f, buf, function (err) {
    if (err) return cb(err.code || err.message);
    fs.readFile(f, function (err2, back) {
      fs.unlink(f, function () {});
      cb(err2 ? 'relecture : ' + (err2.code || err2.message) : (back.length === buf.length ? null : 'taille relue ' + back.length));
    });
  });
}

function listDir(dir) {
  try { return fs.readdirSync(dir); } catch (e) { return null; }
}

service.register('storage', function (message) {
  var cands = [__dirname, '/media/developer/temp', '/media/internal', '/tmp', '/var/tmp', '/media/cryptofs/apps/usr/palm/services'];
  var usbRoots = ['/tmp/usb', '/mnt/usb', '/media/usb', '/run/media', '/media', '/mnt', '/media/multimedia'];
  var usb = {};
  usbRoots.forEach(function (r) {
    var l = listDir(r);
    if (!l) return;
    usb[r] = l.slice(0, 12);
    l.forEach(function (d) {
      var sub = listDir(pathLib.join(r, d));
      if (sub && /usb|sd[a-z]/i.test(r + d)) sub.slice(0, 6).forEach(function (p) { cands.push(pathLib.join(r, d, p)); });
      if (/^sd[a-z]\d*$/.test(d)) cands.push(pathLib.join(r, d));
    });
  });
  // supports montés (clés USB, disques) : /proc/mounts
  var mounts = [];
  try {
    String(fs.readFileSync('/proc/mounts')).split('\n').forEach(function (l) {
      var f = l.split(' ');
      if (/^\/dev\/sd|usb|fuse|exfat|ntfs|vfat/i.test(l)) { mounts.push(f[0] + ' ' + f[1] + ' ' + f[2]); if (f[1] && f[1].charAt(0) === '/') cands.push(f[1].replace(/\\040/g, ' ')); }
    });
  } catch (e) { mounts.push('lecture impossible : ' + (e.code || e.message)); }
  var out = { dirs: {}, usb: usb, mounts: mounts, node: process.version, uid: process.getuid ? process.getuid() : '?' }, k = 0;
  (function next() {
    if (k >= cands.length) return message.respond({ returnValue: true, result: out });
    var d = cands[k++];
    var st;
    try { st = fs.statSync(d); } catch (e) { out.dirs[d] = 'absent'; return next(); }
    if (!st.isDirectory()) { out.dirs[d] = 'pas un dossier'; return next(); }
    tryWrite(d, function (werr) {
      freeSpace(d, function (ferr, sp) {
        out.dirs[d] = { écriture: werr ? 'non (' + werr + ')' : 'oui', place: ferr || sp };
        next();
      });
    });
  })();
});

/* Serveur local : copie la vidéo de test dans un dossier inscriptible et la sert au lecteur de la TV */
service.register('localServe', function (message) {
  var p = message.payload || {}, dir = p.dir;
  var dst = pathLib.join(dir, 'koalatv-probe.mp4');
  // la vidéo de test est dans l'appli ; le service ne voit pas forcément le même chemin que la page
  var srcs = [pathLib.join(__dirname, 'probe.mp4'), p.src], data = null, tried = [];
  for (var i = 0; i < srcs.length && !data; i++) {
    try { data = fs.readFileSync(srcs[i]); } catch (e) { tried.push(srcs[i] + ' : ' + (e.code || e.message)); }
  }
  if (!data) return message.respond({ returnValue: false, errorText: 'vidéo de test introuvable (' + tried.join(' | ') + ')' });
  try { fs.writeFileSync(dst, data); } catch (e) { return message.respond({ returnValue: false, errorText: 'copie vers ' + dir + ' : ' + (e.code || e.message) }); }
  try { if (probeServer) probeServer.close(); } catch (e) { /* déjà fermé */ }
  probeServer = http.createServer(function (req, res) {
    var size = fs.statSync(dst).size, m = /bytes=(\d+)-(\d*)/.exec(req.headers.range || ''), a = 0, b = size - 1;
    if (m) { a = +m[1]; if (m[2]) b = Math.min(+m[2], size - 1); }
    res.writeHead(m ? 206 : 200, { 'Content-Type': 'video/mp4', 'Content-Length': b - a + 1, 'Accept-Ranges': 'bytes',
      'Content-Range': 'bytes ' + a + '-' + b + '/' + size, 'Access-Control-Allow-Origin': '*' });
    fs.createReadStream(dst, { start: a, end: b }).pipe(res);
  });
  probeServer.on('error', function (e) { message.respond({ returnValue: false, errorText: 'serveur : ' + (e.code || e.message) }); });
  probeServer.listen(0, '127.0.0.1', function () {
    var port = probeServer.address().port;
    // le serveur s'arrête seul après une minute, le fichier est effacé
    setTimeout(function () { try { probeServer.close(); fs.unlinkSync(dst); } catch (e) { /* ignoré */ } }, 60000);
    message.respond({ returnValue: true, url: 'http://127.0.0.1:' + port + '/koalatv-probe.mp4', file: 'file://' + dst });
  });
});
