const fs = require("node:fs");

let loaderPath;
try {
  loaderPath = require.resolve(
    "next/dist/compiled/@next/font/dist/google/loader.js"
  );
} catch {
  process.exit(0);
}

const source = fs.readFileSync(loaderPath, "utf8");
const buggy =
  "const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];";
const fixed =
  "const ext = (/\\.(woff|woff2|eot|ttf|otf)(?:[?#]|$)/i.exec(googleFontFileUrl) || [null, fontFileBuffer.subarray(0, 4).toString('ascii') === 'wOFF' ? 'woff' : fontFileBuffer.subarray(0, 4).toString('ascii') === 'OTTO' ? 'otf' : 'woff2'])[1];";

if (source.includes(buggy)) {
  fs.writeFileSync(loaderPath, source.replace(buggy, fixed), "utf8");
  console.log("[patch-next-font] patched next/font/google loader ext fallback");
}
