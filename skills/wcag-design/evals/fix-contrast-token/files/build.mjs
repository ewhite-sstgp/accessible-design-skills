import fs from 'node:fs';
const css = ['src/tokens.css', 'src/styles.css'].map((file) => fs.readFileSync(file, 'utf8')).join('');
fs.writeFileSync('dist/styles.css', '/* Built by build.mjs. Do not edit. */\n' + css);
