// Ejercicios de 03MIAR y 05MIAR: cuentas hechas a mano, y las respuestas de los generadores comparadas
// con otra forma de calcularlas (fuerza bruta o la definición). Los pasos y los errores típicos se
// comprueban con todos los tipos guiados en guided.test.ts.
import { describe, expect, it } from "vitest";
import { cmp, equals, toNumber } from "../rational.ts";
import { ALG_GREEDY_DP, ALG_KNAPSACK, ALG_MST, ALG_PARETO, ALG_RECURRENCE, ALG_SORT, ALGORITHM_EXERCISES, greedyStamps, knapsackBest, knapsackFractional, knapsackGreedy, kruskal, paretoFront, prim, recurrenceCase, recurrenceGuided, recurrenceOrder, sortPasses, stampsTable, weighted, type MstInstance } from "./algorithms.ts";
import { q } from "./guided-kit.ts";
import { exercisesOfTopic } from "./registry.ts";
import { classMetrics, fences, knnOrder, knnVote, percentile, regressionMetrics, scaleApply, scaleFit, SUP_CONFUSION, SUP_FIT, SUP_IMPUTE, SUP_KNN, SUP_OUTLIERS, SUP_REGRESSION, SUP_SCALE, SUPERVISED_EXERCISES, validationGuided } from "./supervised.ts";
import { EXERCISE_LEVELS } from "./types.ts";

const SEEDS = Array.from({ length: 80 }, (_, i) => (i * 2654435761 + 31) >>> 0);
const sumOf = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

it("los dos temas tienen sus tipos, con el prefijo de su tema", () => {
  expect(exercisesOfTopic("algoritmos")).toEqual([...ALGORITHM_EXERCISES]);
  expect(exercisesOfTopic("supervisado")).toEqual([...SUPERVISED_EXERCISES]);
  for (const t of ALGORITHM_EXERCISES) expect(t.id).toMatch(/^alg-/);
  for (const t of SUPERVISED_EXERCISES) expect(t.id).toMatch(/^sup-/);
});

describe("03MIAR", () => {
  it("ordenación: las pasadas a mano y la última siempre ordenada", () => {
    expect(sortPasses("burbuja", [5, 2, 9, 1])[0]).toEqual([2, 5, 1, 9]);
    expect(sortPasses("seleccion", [5, 2, 9, 1])[0]).toEqual([1, 2, 9, 5]);
    expect(sortPasses("insercion", [5, 2, 9, 1])).toEqual([[2, 5, 9, 1], [2, 5, 9, 1], [1, 2, 5, 9]]);
    for (const l of EXERCISE_LEVELS) for (const s of SEEDS) {
      const i = ALG_SORT.generate(s, l);
      expect(sortPasses(i.method, i.list).at(-1)).toEqual([...i.list].sort((a, b) => a - b));
    }
  });

  it("recurrencias: mezcla, búsqueda binaria y los otros casos; opciones sin repetir", () => {
    expect(recurrenceOrder({ a: 2, b: 2, k: 1 })).toBe("O(n · log n)");
    expect(recurrenceOrder({ a: 1, b: 2, k: 0 })).toBe("O(log n)");
    expect(recurrenceOrder({ a: 4, b: 2, k: 1 })).toBe("O(n²)");
    expect(recurrenceOrder({ a: 8, b: 2, k: 2 })).toBe("O(n³)");
    expect(recurrenceOrder({ a: 2, b: 2, k: 2 })).toBe("O(n²)");
    expect(recurrenceOrder({ a: 3, b: 2, k: 1 })).toBe("O(n^(log₂ 3))");
    for (const l of EXERCISE_LEVELS) {
      const cases = new Set(SEEDS.map((s) => {
        const i = ALG_RECURRENCE.generate(s, l);
        const last = recurrenceGuided(i).steps.at(-1)!;
        if (last.kind !== "choice") throw new Error("paso");
        expect(last.options.map((o) => o.text)).toHaveLength(4);
        expect(new Set(last.options.map((o) => o.text)).size).toBe(4);
        return recurrenceCase(i);
      }));
      expect(cases.size).toBe(3);
    }
  });

  it("sellos: la tabla da el mínimo de verdad (fuerza bruta) y el voraz a veces falla", () => {
    expect(greedyStamps([7, 5, 1], 10)).toEqual([7, 1, 1, 1]);
    expect(stampsTable([7, 5, 1], 10)[10]).toBe(2);
    const brute = (st: readonly number[], c: number): number => (c === 0 ? 0 : 1 + Math.min(...st.filter((s) => s <= c).map((s) => brute(st, c - s))));
    let fails = 0;
    for (const s of SEEDS) {
      const i = ALG_GREEDY_DP.generate(s, "básico");
      const best = brute(i.stamps, i.amount);
      expect(stampsTable(i.stamps, i.amount)[i.amount]).toBe(best);
      if (greedyStamps(i.stamps, i.amount).length > best) fails++;
    }
    expect(fails).toBeGreaterThan(30);
    expect(fails).toBeLessThan(75);
  });

  it("árbol mínimo: Kruskal y Prim dan el mínimo de todos los árboles posibles", () => {
    const connected = (n: number, es: MstInstance["edges"]) => prim({ n, edges: es }).length === n - 1;
    for (const l of EXERCISE_LEVELS) for (const s of SEEDS.slice(0, 40)) {
      const g = ALG_MST.generate(s, l);
      let best = Infinity;
      for (let mask = 0; mask < 1 << g.edges.length; mask++) {
        const es = g.edges.filter((_, k) => mask & (1 << k));
        if (es.length === g.n - 1 && connected(g.n, es)) best = Math.min(best, sumOf(es.map((e) => e[2])));
      }
      expect(sumOf(kruskal(g).filter((x) => x.taken).map((x) => x.edge[2]))).toBe(best);
      expect(sumOf(prim(g).map((e) => e[2]))).toBe(best);
    }
  });

  it("mochila: voraz ≤ óptimo entero ≤ óptimo con trozos", () => {
    const i = { capacity: 10, items: [[6, 30], [5, 20], [5, 20]] as const, fractional: true };
    const inst = { ...i, items: [...i.items] };
    expect(knapsackGreedy(inst)).toEqual([0]);
    expect(knapsackBest(inst).value).toBe(40);
    expect(equals(knapsackFractional(inst), q(46))).toBe(true);
    for (const l of EXERCISE_LEVELS) for (const s of SEEDS) {
      const k = ALG_KNAPSACK.generate(s, l);
      const best = knapsackBest(k).value;
      expect(sumOf(knapsackGreedy(k).map((x) => k.items[x]![1]))).toBeLessThanOrEqual(best);
      expect(cmp(q(best), knapsackFractional(k))).toBeLessThanOrEqual(0);
    }
  });

  it("Pareto: la mejor con pesos positivos siempre está en el frente", () => {
    expect(paretoFront({ points: [[1, 5], [2, 2], [3, 3]], second: "tiempo", weights: [1, 1] })).toEqual([true, true, false]);
    expect(paretoFront({ points: [[1, 5], [2, 2], [3, 6]], second: "calidad", weights: [1, 1] })).toEqual([true, false, true]);
    for (const l of EXERCISE_LEVELS) for (const s of SEEDS) {
      const i = ALG_PARETO.generate(s, l);
      const w = weighted(i);
      expect(paretoFront(i)[w.indexOf(Math.min(...w))]).toBe(true);
    }
  });
});

describe("05MIAR", () => {
  it("escalar: a mano, y las propiedades de cada método", () => {
    expect(scaleFit({ method: "estandar", train: [1, 1, 7, 7] })).toEqual([q(4), q(3)]);
    expect(scaleApply("minmax", [q(30), q(90)], [30, 45, 90])).toEqual([q(0), q(1, 4), q(1)]);
    for (const l of EXERCISE_LEVELS) for (const s of SEEDS) {
      const i = SUP_SCALE.generate(s, l);
      const z = scaleApply(i.method, scaleFit(i)!, i.train).map(toNumber);
      if (i.method === "minmax") expect([Math.min(...z), Math.max(...z)]).toEqual([0, 1]);
      else {
        expect(sumOf(z)).toBeCloseTo(0, 10);
        expect(sumOf(z.map((x) => x * x)) / z.length).toBeCloseTo(1, 10);
      }
    }
  });

  it("cuartiles como np.percentile, y los anómalos", () => {
    const f = fences([10, 12, 12, 13, 14, 15, 40]);
    expect([f.q1, f.med, f.q3, f.low, f.high]).toEqual([q(12), q(13), q(29, 2), q(33, 4), q(73, 4)]);
    expect(f.out).toEqual([40]);
    expect(percentile([1, 2, 3, 4], q(1, 4))).toEqual(q(7, 4));
    for (const l of EXERCISE_LEVELS) {
      const withOut = SEEDS.filter((s) => fences(SUP_OUTLIERS.generate(s, l).data).out.length > 0).length;
      expect(withOut).toBeGreaterThan(20);
      expect(withOut).toBeLessThan(78);
    }
  });

  it("huecos: con valor extremo y sin él salen los dos casos", () => {
    for (const l of EXERCISE_LEVELS) expect(new Set(SEEDS.map((s) => SUP_IMPUTE.generate(s, l).extreme)).size).toBe(2);
  });

  it("validación: hold-out, bolsas y modelos de la anidada", () => {
    const answers = (i: Parameters<typeof validationGuided>[0]) => validationGuided(i).steps.map((s) => (s.kind === "integer" ? Number(s.expected) : NaN));
    expect(answers({ kind: "holdout", rows: 1000, testPct: 20, valPct: 25 })).toEqual([200, 200, 600]);
    expect(answers({ kind: "kfold", rows: 150, k: 5, positives: 30, candidates: 3 })).toEqual([120, 6, 15]);
    expect(answers({ kind: "nested", grid: [1, 5], inner: 4, outer: 3 })).toEqual([5, 21, 63]);
  });

  it("ajuste: el equilibrado es siempre el mejor en validación", () => {
    for (const l of EXERCISE_LEVELS) for (const s of SEEDS) {
      const { models } = SUP_FIT.generate(s, l);
      expect(models.reduce((b, m) => (m.val < b.val ? m : b)).kind).toBe("bien");
    }
  });

  it("clasificación: métricas a mano y F1 como media armónica", () => {
    expect(classMetrics({ tp: 12, fp: 8, fn: 28, tn: 112 })).toEqual({ accuracy: q(31, 40), precision: q(3, 5), recall: q(3, 10), f1: q(2, 5) });
    for (const s of SEEDS) {
      const m = classMetrics(SUP_CONFUSION.generate(s, "avanzado"));
      const [p, r] = [toNumber(m.precision), toNumber(m.recall)];
      expect(toNumber(m.f1)).toBeCloseTo((2 * p * r) / (p + r), 10);
    }
  });

  it("regresión: a mano, y RMSE ≥ MAE", () => {
    const m = regressionMetrics({ y: [2, 4, 6, 8], pred: [3, 3, 6, 10] });
    expect([m.mae, m.mse, m.r2]).toEqual([q(1), q(3, 2), q(7, 10)]);
    for (const s of SEEDS) {
      const r = regressionMetrics(SUP_REGRESSION.generate(s, "medio"));
      expect(Math.sqrt(toNumber(r.mse))).toBeGreaterThanOrEqual(toNumber(r.mae));
    }
  });

  it("vecinos: orden, voto y K = 3 frente a K = 5", () => {
    const i = { points: [{ x: 0, y: 0, tag: "azul" }, { x: 1, y: 1, tag: "rojo" }, { x: 3, y: 0, tag: "rojo" }], at: [0, 1] as const, ks: [1] } as const;
    const inst = { ...i, points: [...i.points], ks: [1] };
    expect(knnVote({ ...inst, at: [0, -1] }, 1)).toBe("azul");
    expect(knnOrder({ ...inst, at: [3, 1] })).toEqual([2, 1, 0]);
    expect(knnVote({ ...inst, at: [3, 1] }, 3)).toBe("rojo");
    for (const s of SEEDS) {
      const k = SUP_KNN.generate(s, "avanzado");
      expect(knnVote(k, 3)).not.toBe(knnVote(k, 5));
    }
  });
});
