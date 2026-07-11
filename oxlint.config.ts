import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import svelte from "ultracite/oxlint/svelte";

export default defineConfig({
  extends: [core, svelte],
  ignorePatterns: core.ignorePatterns,
  // oxlint's static analysis can't see reassignments made from inside Svelte
  // template markup (onclick handlers, bind:value, bind:this), so it flags
  // every $state variable mutated only from a template as "never reassigned".
  overrides: [
    {
      files: ["**/*.svelte"],
      rules: { "prefer-const": "off" },
    },
  ],
});
