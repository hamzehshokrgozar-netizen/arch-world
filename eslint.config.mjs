import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// ARCH_WORLD_SCOPE_V2
// Keep lint focused on active application source.
// Backups and generated artifacts are preserved, not deleted.

export default defineConfig([
  ...nextVitals,
  globalIgnores([
    "**/node_modules/**",
    "**/.next/**",
    "**/.next*/**",
    "**/out/**",
    "**/build/**",
    "**/dist/**",
    "**/coverage/**",
    "**/.vercel/**",
    "**/_aw-backups/**",
    "**/backups/**",
    "**/backup/**",
    "**/archive/**",

    "**/*backup*",
    "**/*before-*",
    "**/*after-*-backup*",
    "**/*.bak",
    "**/*.old",
    "**/*.original",
    "**/*.encoding-backup",
    "**/*.backup.*",
  ]),
]);
