import { readFileSync, writeFileSync } from "node:fs";

const auth = "src/app/auth/page.tsx";
let a = readFileSync(auth, "utf8");
a = a.replace(
  'import Link from "next/link";\nimport Navbar',
  'import Link from "next/link";\nimport { useRouter } from "next/navigation";\nimport Navbar'
);
a = a.replace(
  "export default function AuthPage() {\n  const { login, signup, user, logout } = useAuth();",
  "export default function AuthPage() {\n  const router = useRouter();\n  const { login, signup, user, logout } = useAuth();"
);
writeFileSync(auth, a);

const detail = "src/app/shop/[id]/page.tsx";
let d = readFileSync(detail, "utf8");
d = d.replace(
  "const related = getRelatedProducts(product.id).slice(0, 4);",
  "const related = getRelatedProducts(product).slice(0, 4);"
);
writeFileSync(detail, d);

console.log("patched");
