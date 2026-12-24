import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Files copied from shadcn trip this newer React rule. Keep it visible as
    // a warning here, and an error everywhere else.
    files: ["src/components/ui/**", "src/hooks/use-mobile.ts"],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  {
    // Same for the other libraries copied in for the Extras page.
    files: ["src/components/map.tsx", "src/components/evilcharts/**"],
    rules: { "react-hooks/refs": "off", "react-hooks/set-state-in-effect": "off", "@typescript-eslint/no-unused-vars": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Claude's skills are not part of the site.
    ".claude/**",
  ]),
]);

export default eslintConfig;
