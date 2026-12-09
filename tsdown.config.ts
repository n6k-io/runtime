import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/**/*.{ts,tsx}", "!src/**/*.test.{ts,tsx}", "!src/**/*.d.ts"],
  outDir: "dist",
  format: "esm",
  platform: "neutral",
  dts: true,
  unbundle: true,
  deps: { neverBundle: true },
});
