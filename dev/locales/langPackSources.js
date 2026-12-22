// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const fs = require('fs');
const path = require('path');

/**
 * The YAML files of one language pack: `<dir>/<lang>.yaml` and the `<lang>.yaml` of each folder in `dir`, which keep
 * the texts of code some trees leave out, such as an addon's
 */
function getLangPackSources(dir, lang) {
  const parts = fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(dir, entry.name, `${lang}.yaml`))
    .filter((file) => fs.existsSync(file))
    .sort();

  return [path.join(dir, `${lang}.yaml`), ...parts];
}

/** The YAML of one language pack, its parts joined; a key two parts define fails the YAML parser */
function readLangPackYaml(dir, lang) {
  return getLangPackSources(dir, lang).map((file) => fs.readFileSync(file, 'utf8').replace(/\n*$/, '\n')).join('');
}

module.exports = { getLangPackSources, readLangPackYaml };
