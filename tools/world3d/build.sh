#!/bin/bash
# ประกอบโลก 3 มิติ: bash tools/world3d/build.sh <โฟลเดอร์ที่มี node_modules/three + esbuild> <โฟลเดอร์ lucide icons>
set -e; D="$(cd "$(dirname "$0")" && pwd)"; N="$1"; python3 "$D/icons.py" "$2" "$D/game.js"
NODE_PATH="$N/node_modules" "$N/node_modules/.bin/esbuild" "$D/game.js" --bundle --minify --format=esm --target=es2020 --charset=utf8 --legal-comments=none --outfile="$D/../../world/game.js"
sed -i '1s#^#/* RealWorld แดนพเนจร • three.js r170 (MIT, threejs.org) • Lucide (ISC) • ต้นฉบับอยู่ที่ tools/world3d */\n#' "$D/../../world/game.js"; ls -la "$D/../../world"
