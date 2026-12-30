// Appli de test des émulateurs sur la TV : rassemble moteurs et jeux, fabrique l'IPK et sa fiche (docs/test.json),
// puis il faut relancer webos/build.js pour mettre à jour la liste du dépôt.
// Usage : node webos-test/build.js <dossier coeurs (sortie/ et jeux/)> [ares-package]
var fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
var SRC = process.argv[2], ares = process.argv[3] || 'ares-package', APP = path.join(__dirname, 'app'), DOCS = path.join(__dirname, '..', 'docs');
var BASE = 'https://raw.githubusercontent.com/thomasdar-lgtm/koalatv/main/docs/';
var info = JSON.parse(fs.readFileSync(path.join(APP, 'appinfo.json'), 'utf8'));
if (/VERSION = '([^']+)'/.exec(fs.readFileSync(path.join(APP, 'app.js'), 'utf8'))[1] !== info.version) { console.error('Versions différentes'); process.exit(1); }
['coeurs', 'jeux'].forEach(function (d) { fs.rmSync(path.join(APP, d), { recursive: true, force: true }); fs.mkdirSync(path.join(APP, d)); });
['gambatte', 'fceumm', 'gpgx', 'snes9x', 'mgba'].forEach(function (c) { fs.copyFileSync(path.join(SRC, 'sortie', c + '.js'), path.join(APP, 'coeurs', c + '.js')); });
[['gb', 'gb.gb'], ['gbc', 'gbc.gbc'], ['nes', 'nes.nes'], ['md', 'md.md'], ['sfc', 'snes.sfc'], ['gba', 'gba.gba']].forEach(function (j) {
  fs.writeFileSync(path.join(APP, 'jeux', j[0] + '.js'), "window.JEU['" + j[0] + "']='" + fs.readFileSync(path.join(SRC, 'jeux', j[1])).toString('base64') + "';");
});
var tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'kat-'));
cp.execFileSync(ares, ['--no-minify', APP, '-o', tmp], { stdio: 'inherit' });
fs.readdirSync(DOCS).forEach(function (f) { if (/^KoalarcadeTest-.*\.ipk$/.test(f)) fs.unlinkSync(path.join(DOCS, f)); });
var nom = 'KoalarcadeTest-' + info.version + '.ipk', buf = fs.readFileSync(path.join(tmp, info.id + '_' + info.version + '_all.ipk'));
fs.writeFileSync(path.join(DOCS, nom), buf);
fs.copyFileSync(path.join(APP, 'icon.png'), path.join(DOCS, 'icon-test.png'));
var texte = 'Mesure de vitesse des émulateurs sur la TV', manifest = {
  id: info.id, version: info.version, type: info.type, title: info.title, appDescription: texte, iconUri: BASE + 'icon-test.png',
  sourceUrl: 'https://github.com/thomasdar-lgtm/koalatv', rootRequired: false, ipkUrl: BASE + nom, ipkSize: buf.length,
  ipkHash: { sha256: crypto.createHash('sha256').update(buf).digest('hex') }
};
fs.writeFileSync(path.join(DOCS, 'manifest-test.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(path.join(DOCS, 'test.json'), JSON.stringify({ id: info.id, title: info.title, iconUri: manifest.iconUri, manifestUrl: BASE + 'manifest-test.json', manifest: manifest, shortDescription: texte, category: 'games', pool: 'main' }, null, 2) + '\n');
console.log('OK', nom, buf.length);
