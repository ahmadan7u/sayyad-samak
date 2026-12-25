// node build.mjs <مجلد المستودع>: بيبني المنصة (الجذر) والألعاب الصغيرة (mini) وصياد السمك (dodge). ما بيلمس hayat ولا koora ولا ana-hon
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto';
const { transformSync } = createRequire('/tmp/three/node_modules/')('esbuild');
const D = path.dirname(new URL(import.meta.url).pathname), O = process.argv[2]; if (!O) throw 'وين المستودع؟';
const T = c => transformSync(c, { target: 'es2017', loader: 'js', charset: 'utf8' }).code, H = s => createHash('sha1').update(s).digest('hex').slice(0, 8);
const rd = f => fs.readFileSync(`${D}/${f}`, 'utf8'), wr = (f, s) => { fs.mkdirSync(path.dirname(`${O}/${f}`), { recursive: true }); fs.writeFileSync(`${O}/${f}`, s); };
const hub = T(rd('src/hub.js')); wr('hub.js', hub); wr('index.html', rd('src/index.html').replace('hub.js?v=0', 'hub.js?v=' + H(hub))); wr('sw.js', rd('src/sw.js')); wr('manifest.webmanifest', rd('src/manifest.webmanifest')); fs.cpSync(`${D}/src/hub`, `${O}/hub`, { recursive: true });
const shim = T(rd('mini/shim.js')); wr('mini/shim.js', shim); wr('mini/index.html', rd('mini/index.html').replace('src="shim.js"', `src="shim.js?v=${H(shim)}"`).replace(/<script>([\s\S]*?)<\/script>/g, (m, c) => '<script>' + T(c).replace(/<\/script/gi, '<\\/script') + '</script>'));
wr('platform-src/index.html', rd('src/index.html')); wr('platform-src/hub.js', rd('src/hub.js')); wr('platform-src/sw.js', rd('src/sw.js')); wr('platform-src/build.mjs', rd('build.mjs')); for (const f of ['covers.py', 'tiles.py']) wr('platform-src/' + f, rd('tools/' + f)); for (const f of ['index.html', 'shim.js']) wr('platform-src/mini/' + f, rd('mini/' + f));
console.log('ok');
