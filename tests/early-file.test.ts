import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("src/early.ts", () => {
  it("está en sideEffects y es lo primero de main.tsx: si no, el build lo descarta sin avisar", () => {
    const { sideEffects } = JSON.parse(readFileSync("package.json", "utf8")) as { sideEffects: string[] };
    expect(sideEffects).toContain("./src/early.ts");
    expect(readFileSync("src/main.tsx", "utf8").split("\n")[0]).toBe('import "./early.ts";');
  });
});
