const fs = require("fs");
const p = "src/app/shop/page.tsx";
let s = fs.readFileSync(p, "utf8");
const before = s;
s = s.replace(
  'import React, { useEffect, useMemo, useState } from "react";',
  'import React, { Suspense, useEffect, useMemo, useState } from "react";'
);
const marker = "export default function ShopPage() {";
const wrapper = marker +
  "\n  return (\n" +
  "    <Suspense fallback={<div className=\"min-h-screen\" style={{ background: \"var(--brand-surface)\" }}>Loading shop…</div>}>\n" +
  "      <ShopContent />\n" +
  "    </Suspense>\n" +
  "  );\n" +
  "}\n\n" +
  "function ShopContent() {";
if (!s.includes(marker)) {
  console.error("marker not found");
  process.exit(1);
}
s = s.replace(marker, wrapper);
fs.writeFileSync(p, s);
console.log("patched", s !== before);
