import { describe, expect, it } from "vitest";
import { MODULES } from "../config.ts";
import { LABS, PYTHON_LAB } from "../features/labs/labs.tsx";
import { routeImports } from "./early-route.ts";

const names = (path: string, base = "/") => routeImports(path, base).map((load) => /import(?:__)?\(\s*"([^"]+)"|\/([A-Za-z]+)\.tsx/.exec(String(load))?.slice(1).find(Boolean) ?? String(load));

describe("descarga temprana de la página pedida", () => {
  it("cada módulo del menú tiene la suya, salvo Inicio y Ajustes", () => {
    for (const m of MODULES) {
      const path = m.path.replace(/\/?\*$/, "") || "/";
      expect(routeImports(path, "/").length, path).toBe(path === "/" || m.id === "ajustes" ? 0 : m.id === "laboratorios" ? 2 : 1);
    }
  });

  it("cada laboratorio baja el área y su página", () => {
    for (const lab of [...LABS, PYTHON_LAB]) expect(routeImports(`/laboratorios/${lab.path}`, "/"), lab.path).toHaveLength(2);
    expect(names("/laboratorios")).toEqual(names("/laboratorios/simbolos"));
    expect(names("/laboratorios/")).toEqual(names("/laboratorios/simbolos"));
  });

  it("respeta la base del sitio", () => {
    expect(names("/labs/calendario", "/labs/")).toEqual(names("/calendario"));
    expect(names("/labs", "/labs/")).toEqual([]);
    expect(names("/labs/", "/labs/")).toEqual([]);
  });

  it("una dirección que no existe no baja nada de más", () => {
    expect(routeImports("/no-existe", "/")).toEqual([]);
    expect(routeImports("/constructor", "/")).toEqual([]);
    expect(routeImports("/laboratorios/toString", "/")).toHaveLength(1);
  });
});
