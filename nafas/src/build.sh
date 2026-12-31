#!/bin/bash
# يبني اللعبة بمجلد dist (بحاجة three و esbuild بـ /tmp/three/node_modules)
set -e; cd "$(dirname "$0")"; export NODE_PATH=/tmp/three/node_modules; mkdir -p dist
/tmp/three/node_modules/.bin/esbuild src/main.js --bundle ${DEV:---minify} --format=iife --target=es2020 --charset=utf8 --legal-comments=none --outfile=dist/game.js --log-level=warning
cp src/CREDITS.txt dist/; cp /mnt/project-files/couple-site/web/public/supabase.js dist/; [ -e dist/assets ] || ln -s ../assets dist/assets
V=$(cat dist/game.js assets/*.* assets/ch/* | sha1sum | cut -c1-8); sed "s/src=\"game.js\"/src=\"game.js?v=$V\"/; s#window.__diag=#window.__v='$V';window.__diag=#" src/index.html > dist/index.html; ls -la dist/game.js
