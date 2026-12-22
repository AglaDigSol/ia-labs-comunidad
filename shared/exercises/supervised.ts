// Ejercicios de 05MIAR (Aprendizaje Supervisado): preparar los datos (escalar, anómalos, huecos),
// validar (hold-out, validación cruzada y anidada, sobreajuste), medir (clasificación y regresión) y los
// vecinos más cercanos. Datos inventados con la semilla y cuentas exactas; no usa los conjuntos de datos
// ni los enunciados de las actividades de la asignatura. Convenios: desviación típica dividiendo entre n
// (StandardScaler), cuartiles como np.percentile y matriz de confusión como scikit-learn (filas, la
// clase real; columnas, la predicha).
import type { Matrix } from "../linalg/matrix.ts";
import { add, cmp, div, equals, mul, sub, sum, type Frac } from "../rational.ts";
import { cleanMistakes, sameList, sameMatrix, type GuidedExercise, type GuidedStep, type Mistake } from "./guided.ts";
import { ALL_LEVELS, es, fracRow, listText, q, row, tidy, total } from "./guided-kit.ts";
import { generateUntil, rngFor, type Rng } from "./random.ts";
import type { ExerciseType } from "./types.ts";

const TOPIC = "supervisado" as const;
const ints = (right: number, ms: Array<[number, string] | null>): Mistake<bigint>[] =>
  cleanMistakes(BigInt(right), ms.map((m) => (m ? { value: BigInt(m[0]), text: m[1] } : null)), (a, b) => a === b);
const nums = (right: Matrix, ms: Array<[Matrix, string] | null>) =>
  cleanMistakes(right, ms.map((m) => (m ? { value: m[0], text: m[1] } : null)), sameMatrix);
const many = (rng: Rng, n: number, lo: number, hi: number) => Array.from({ length: n }, () => rng.int(lo, hi));
const mean = (xs: readonly number[]) => q(total(xs), xs.length);
/** Raíz exacta de un entero, o null. */
const root = (n: number) => (Number.isInteger(Math.sqrt(n)) ? Math.sqrt(n) : null);

// ---------------------------------------------------------------- Escalar columnas

export type ScaleInstance = { method: "minmax" | "estandar"; train: number[]; fresh: number[] };

/** Lo que aprende `fit`: [mínimo, máximo] o [media, desviación]. */
export function scaleFit({ method, train }: Pick<ScaleInstance, "method" | "train">): [Frac, Frac] | null {
  if (method === "minmax") return [q(Math.min(...train)), q(Math.max(...train))];
  const m = mean(train);
  const variance = div(sum(train.map((x) => mul(sub(q(x), m), sub(q(x), m)))), q(train.length));
  const s = variance.d === 1n ? root(Number(variance.n)) : null;
  return s === null || s === 0 ? null : [m, q(s)];
}
export const scaleApply = (method: ScaleInstance["method"], [a, b]: readonly [Frac, Frac], xs: readonly number[]) =>
  xs.map((x) => div(sub(q(x), a), method === "minmax" ? sub(b, a) : b));

export const SUP_SCALE: ExerciseType<ScaleInstance> = {
  id: "sup-escalar",
  topic: TOPIC,
  title: "Normalizar y estandarizar una columna",
  description: "De 0 a 1 con el mínimo y el máximo, o con media 0 y desviación 1. En avanzado, filas nuevas con lo aprendido del entrenamiento.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    return generateUntil(
      rngFor("sup-escalar", seed),
      (r): ScaleInstance => ({
        method: level === "básico" ? "minmax" : level === "medio" ? "estandar" : r.pick(["minmax", "estandar"] as const),
        train: many(r, level === "básico" ? 4 : 5, 1, 40),
        fresh: level === "avanzado" ? many(r, 2, 1, 55) : [],
      }),
      (i) => {
        // Antes de las fracciones, con enteros: la media y la varianza tienen que salir enteras.
        if (i.method === "estandar") {
          const n = i.train.length;
          const s = total(i.train);
          const v = total(i.train.map((x) => (x - s / n) ** 2)) / n;
          if (s % n !== 0 || !root(v)) return false;
        }
        const fit = scaleFit(i);
        if (!fit || new Set(i.train).size < 4 || equals(fit[0], fit[1])) return false;
        if (i.method === "estandar" && fit[0].d !== 1n) return false;
        if (![...scaleApply(i.method, fit, i.train), ...scaleApply(i.method, fit, i.fresh)].every((x) => tidy(x, 20n))) return false;
        // En avanzado, una fila nueva fuera del rango del entrenamiento.
        return level !== "avanzado" || (Math.max(...i.fresh) > Math.max(...i.train) && i.fresh[0] !== i.fresh[1]);
      },
      40000,
    );
  },
};

export function scaleGuided(inst: ScaleInstance): GuidedExercise {
  const { method, train, fresh } = inst;
  const fit = scaleFit(inst)!;
  const [a, b] = fit;
  const mm = method === "minmax";
  const scaled = scaleApply(method, fit, train);
  const steps: GuidedStep[] = [
    {
      kind: "numbers",
      title: mm ? "El mínimo y el máximo de la columna" : "La media y la desviación típica (dividiendo entre n)",
      name: mm ? "mínimo, máximo" : "media, desviación",
      expected: fracRow(fit),
      mistakes: nums(fracRow(fit), [
        [fracRow([b, a]), "Están al revés: revisa el orden que se pide."],
        mm ? [fracRow([q(train[0]!), q(train.at(-1)!)]), "Esos son el primero y el último de la lista, que no está ordenada."] : [fracRow([a, mul(b, b)]), "Eso es la varianza: falta la raíz cuadrada."],
      ]),
      hints: mm ? ["Busca el número más pequeño y el más grande."] : ["Media: suma y divide entre cuántos hay.", "Desviación: resta la media a cada uno, eleva al cuadrado, haz la media de esos cuadrados y saca la raíz."],
      okText: "Bien: eso es lo que aprende fit.",
    },
    {
      kind: "numbers",
      title: "La columna transformada, en el mismo orden",
      name: "columna nueva",
      expected: fracRow(scaled),
      mistakes: nums(fracRow(scaled), [
        mm ? [fracRow(train.map((x) => div(q(x), b))), "Has dividido entre el máximo sin restar antes el mínimo."] : [fracRow(train.map((x) => sub(q(x), a))), "Has restado la media; falta dividir entre la desviación."],
        mm ? [fracRow(train.map((x) => div(sub(q(x), a), b))), "Abajo va el rango, máximo menos mínimo, no el máximo."] : [fracRow(train.map((x) => div(sub(q(x), a), mul(b, b)))), "Se divide entre la desviación, no entre la varianza."],
      ]),
      hints: [mm ? "Cada valor: (x − mínimo) / (máximo − mínimo)." : "Cada valor: (x − media) / desviación. Los que están por debajo de la media salen negativos."],
      okText: mm ? "Bien: el mínimo queda en 0 y el máximo, en 1." : "Bien: ahora la media es 0 y la desviación, 1.",
    },
  ];
  if (fresh.length > 0) {
    const out = scaleApply(method, fit, fresh);
    const own = scaleFit({ method, train: fresh });
    steps.push(
      {
        kind: "numbers",
        title: `Llegan dos filas nuevas, con ${fresh.join(" y ")}. ¿Cómo quedan?`,
        name: "filas nuevas",
        expected: fracRow(out),
        mistakes: nums(fracRow(out), [own ? [fracRow(scaleApply(method, own, fresh)), "Has vuelto a hacer fit con las filas nuevas. Se usa lo aprendido en el entrenamiento."] : null]),
        hints: ["Con las filas nuevas solo se hace transform: la misma fórmula, con los dos números del primer paso."],
        okText: "Bien: misma regla para todos.",
      },
      {
        kind: "choice",
        title: mm ? "Una de las nuevas pasa de 1. ¿Qué se hace?" : "¿Por qué no se recalculan la media y la desviación con las filas nuevas?",
        options: mm
          ? [{ id: "bien", text: "Nada: es un valor mayor que todos los del entrenamiento, y se deja" }, { id: "refit", text: "Repetir fit con todas las filas, también las de test" }, { id: "borrar", text: "Borrar esa fila" }]
          : [{ id: "refit", text: "Porque son pocas filas; con muchas sí se haría" }, { id: "bien", text: "Porque el modelo se entrenó con esa escala y mirar el test sería hacer trampa" }, { id: "borrar", text: "Porque las filas nuevas nunca se escalan" }],
        expected: "bien",
        why: { refit: "Eso mete información del test en la preparación (fuga de datos), sean pocas o muchas filas.", borrar: mm ? "Salir del rango no la convierte en un error." : "Sí se escalan, con los números del entrenamiento." },
        hints: ["fit solo ve el entrenamiento; transform se aplica a todo."],
        okText: "Bien.",
      },
    );
  }
  return {
    statement: {
      blocks: [{ kind: "p", text: `Columna${fresh.length ? " del entrenamiento" : ""}: ${listText(train)}.` }],
      ask: mm ? "Normalízala entre 0 y 1 (mínimo-máximo)." : "Estandarízala: media 0 y desviación típica 1.",
    },
    steps,
    solution: [
      mm ? `Mínimo ${es(a)} y máximo ${es(b)}: rango ${es(sub(b, a))}.` : `Media ${es(a)}; varianza ${es(mul(b, b))}; desviación ${es(b)}.`,
      ...train.map((x, k) => `${x} → ${mm ? `(${x} − ${es(a)}) / ${es(sub(b, a))}` : `(${x} − ${es(a)}) / ${es(b)}`} = ${es(scaled[k]!)}.`),
      ...(fresh.length ? [`Filas nuevas, con los mismos números: ${listText(scaleApply(method, fit, fresh))}.`] : []),
    ],
  };
}

// ---------------------------------------------------------------- Valores anómalos

export type OutliersInstance = { data: number[] };

/** Percentil p (0 a 1) como np.percentile: puesto (n − 1)·p, interpolando entre los dos vecinos. */
export function percentile(data: readonly number[], p: Frac): Frac {
  const s = [...data].sort((a, b) => a - b);
  const pos = mul(q(s.length - 1), p);
  const i = Number(pos.n / pos.d);
  const rest = sub(pos, q(i));
  const lo = q(s[i]!);
  return i + 1 < s.length ? add(lo, mul(rest, sub(q(s[i + 1]!), lo))) : lo;
}
export function fences(data: readonly number[]) {
  const [q1, med, q3] = [percentile(data, q(1, 4)), percentile(data, q(1, 2)), percentile(data, q(3, 4))] as const;
  const iqr = sub(q3, q1);
  const reach = mul(q(3, 2), iqr);
  const low = sub(q1, reach);
  const high = add(q3, reach);
  return { q1, med, q3, iqr, low, high, out: [...new Set(data.filter((x) => cmp(q(x), low) < 0 || cmp(q(x), high) > 0))] };
}

export const SUP_OUTLIERS: ExerciseType<OutliersInstance> = {
  id: "sup-atipicos",
  topic: TOPIC,
  title: "Valores anómalos con cuartiles",
  description: "Q1, mediana y Q3, el rango intercuartílico, las dos vallas a 1,5 · IQR y qué valores quedan fuera.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    // Con 5 y 9 datos los cuartiles caen en un dato; con 8 hay que interpolar.
    const n = level === "básico" ? 5 : level === "medio" ? 9 : 8;
    return generateUntil(
      rngFor("sup-atipicos", seed),
      (r) => {
        const base = r.int(10, 60);
        const odd = r.chance(0.75) ? r.int(1, level === "avanzado" ? 2 : 1) : 0;
        const data = [...many(r, n - odd, base, base + (level === "básico" ? 6 : 9)), ...Array.from({ length: odd }, () => Math.max(1, base + r.pick([-1, 1]) * r.int(14, 30)))];
        const inst = { data: level === "básico" ? data.sort((a, b) => a - b) : r.shuffle(data) };
        return fences(inst.data).out.length > 0 === odd > 0 ? inst : null;
      },
      (i) => {
        const f = fences(i.data);
        return f.iqr.n > 0n && !i.data.some((x) => equals(q(x), f.low) || equals(q(x), f.high));
      },
    );
  },
};

export function outliersGuided({ data }: OutliersInstance): GuidedExercise {
  const f = fences(data);
  const s = [...data].sort((a, b) => a - b);
  const at = (p: number) => 1 + (s.length - 1) * p;
  const quart = [f.q1, f.med, f.q3];
  const wall = [f.iqr, f.low, f.high];
  const out = f.out.map((x) => q(x));
  return {
    statement: {
      blocks: [{ kind: "p", text: `Medidas de un sensor: ${listText(data)}.` }],
      ask: "Busca los valores anómalos con las vallas de la caja: Q1 − 1,5 · IQR y Q3 + 1,5 · IQR.",
    },
    steps: [
      {
        kind: "numbers",
        title: "Q1, mediana y Q3",
        name: "Q1, mediana, Q3",
        expected: fracRow(quart),
        mistakes: nums(fracRow(quart), [
          [fracRow([0.25, 0.5, 0.75].map((p) => q(data[Math.floor((data.length - 1) * p)]!))), "¿Has ordenado los datos antes de contar puestos?"],
          [fracRow([q(s[0]!), f.med, q(s.at(-1)!)]), "Q1 y Q3 no son el mínimo y el máximo."],
        ]),
        hints: ["Primero ordena los datos de menor a mayor.", `Con ${s.length} datos, los puestos son 1 + ${s.length - 1} · 0,25; 1 + ${s.length - 1} · 0,5 y 1 + ${s.length - 1} · 0,75. Si un puesto cae entre dos datos, avanza esa parte del camino del uno al otro.`],
        okText: "Bien: es la misma regla que np.percentile.",
      },
      {
        kind: "numbers",
        title: "IQR, valla de abajo y valla de arriba",
        name: "IQR, abajo, arriba",
        expected: fracRow(wall),
        mistakes: nums(fracRow(wall), [
          [fracRow([f.iqr, sub(f.q1, f.iqr), add(f.q3, f.iqr)]), "Falta multiplicar el IQR por 1,5."],
          [fracRow([f.iqr, sub(f.med, mul(q(3, 2), f.iqr)), add(f.med, mul(q(3, 2), f.iqr))]), "Has medido desde la mediana. Aquí se piden las vallas de la caja, desde Q1 y Q3."],
        ]),
        hints: ["IQR = Q3 − Q1: la anchura de la caja.", "Abajo se resta 1,5 · IQR a Q1; arriba se suma a Q3."],
        okText: "Bien: entre las dos vallas, todo es normal.",
      },
      {
        kind: "list",
        title: "¿Qué valores quedan fuera?",
        label: "Anómalos",
        expected: out,
        mistakes: cleanMistakes<readonly Frac[]>(out, [{ value: [q(s[0]!), q(s.at(-1)!)], text: "El mínimo y el máximo no son anómalos por serlo: compáralos con las vallas." }], sameList),
        hints: ["Fuera es por debajo de la valla de abajo o por encima de la de arriba. Si no hay ninguno, escribe «ninguno»."],
        okText: out.length ? "Bien. Que sea anómalo no obliga a borrarlo: primero se mira por qué." : "Bien: no hay ninguno.",
      },
    ],
    solution: [
      `Ordenados: ${listText(s)}.`,
      `Puestos ${es(q(at(0.25) * 4, 4))}, ${es(q(at(0.5) * 4, 4))} y ${es(q(at(0.75) * 4, 4))}: Q1 = ${es(f.q1)}, mediana = ${es(f.med)}, Q3 = ${es(f.q3)}.`,
      `IQR = ${es(f.iqr)}; 1,5 · IQR = ${es(mul(q(3, 2), f.iqr))}. Vallas: ${es(f.low)} y ${es(f.high)}.`,
      out.length ? `Fuera: ${listText(f.out)}.` : "Ningún valor queda fuera.",
    ],
  };
}

// ---------------------------------------------------------------- Rellenar huecos

/** null = hueco. `fresh`: columna de las filas nuevas (con un hueco), solo en avanzado. */
export type ImputeInstance = { train: Array<number | null>; fresh: Array<number | null>; extreme: boolean };
const known = (xs: ReadonlyArray<number | null>) => xs.filter((x): x is number => x !== null);
const holes = (xs: ReadonlyArray<number | null>) => xs.map((x) => (x === null ? "(hueco)" : String(x))).join("; ");
export const median = (xs: readonly number[]) => percentile(xs, q(1, 2));

export const SUP_IMPUTE: ExerciseType<ImputeInstance> = {
  id: "sup-imputar",
  topic: TOPIC,
  title: "Rellenar huecos: media o mediana",
  description: "Calcula las dos, decide cuál conviene según haya o no un valor extremo y, en avanzado, rellena filas nuevas sin mirar el test.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const n = level === "básico" ? 4 : level === "medio" ? 5 : 6;
    return generateUntil(
      rngFor("sup-imputar", seed),
      (r): ImputeInstance => {
        const base = r.int(5, 30);
        const extreme = r.chance(0.6);
        const xs = many(r, n, base, base + 6);
        if (extreme) xs[0] = base + r.int(50, 120);
        const place = (list: number[]) => {
          const out: Array<number | null> = r.shuffle(list);
          out.splice(r.int(0, out.length), 0, null);
          return out;
        };
        return { train: place(xs), fresh: level === "avanzado" ? place(many(r, 2, base, base + 12)) : [], extreme };
      },
      (i) => {
        const xs = known(i.train);
        const gap = Math.abs(total(xs) / xs.length - Number(median(xs).n) / Number(median(xs).d));
        return tidy(mean(xs), 20n) && !equals(mean(xs), median(xs)) && (i.extreme ? gap > 8 : gap <= 1);
      },
    );
  },
};

export function imputeGuided({ train, fresh, extreme }: ImputeInstance): GuidedExercise {
  const xs = known(train);
  const m = mean(xs);
  const med = median(xs);
  const use = extreme ? med : m;
  const steps: GuidedStep[] = [
    {
      kind: "numbers",
      title: "Media y mediana de los valores que hay",
      name: "media, mediana",
      expected: fracRow([m, med]),
      mistakes: nums(fracRow([m, med]), [
        [fracRow([q(total(xs), train.length), med]), "El hueco no cuenta: divide solo entre los valores que hay."],
        [fracRow([med, m]), "Están al revés: primero la media."],
        [fracRow([m, q(xs[Math.floor((xs.length - 1) / 2)]!)]), "Para la mediana hay que ordenar antes."],
      ]),
      hints: ["Media: suma y divide entre cuántos valores hay, sin contar el hueco.", "Mediana: ordénalos y toma el del centro; si son pares, la media de los dos del centro."],
      okText: "Bien.",
    },
    {
      kind: "choice",
      title: "¿Con cuál rellenas el hueco?",
      options: [
        { id: "mediana", text: "Con la mediana: hay un valor extremo que arrastra la media" },
        { id: "media", text: "Con la media: no hay valores extremos y resume bien la columna" },
        { id: "cero", text: "Con 0, para no inventar nada" },
      ],
      expected: extreme ? "mediana" : "media",
      why: { [extreme ? "media" : "mediana"]: extreme ? "Mira la columna: ¿se parece la media a la mayoría de los valores?" : "Mira la columna: ¿hay de verdad algún valor muy alejado de los demás?", cero: "Un 0 también es un dato inventado, y muy lejos de los demás." },
      hints: ["Compara la media con la mediana. Si se separan mucho, hay algún valor extremo."],
      okText: "Bien.",
    },
  ];
  if (fresh.length > 0) {
    const own = known(fresh);
    steps.push({
      kind: "numbers",
      title: `La columna de test es ${holes(fresh)}. ¿Qué número pones en su hueco?`,
      name: "relleno en test",
      expected: [[use]],
      mistakes: nums([[use]], [
        [[[extreme ? median(own) : mean(own)]], "Has calculado con el test. El relleno se aprende en el entrenamiento."],
        [[[extreme ? m : med]], "Usa el mismo criterio que has elegido en el paso anterior."],
      ]),
      hints: ["fit con el entrenamiento, transform con todo: el relleno es el mismo número que en el entrenamiento."],
      okText: "Bien: el test no enseña nada, solo se rellena.",
    });
  }
  return {
    statement: { blocks: [{ kind: "p", text: `Columna${fresh.length ? " de entrenamiento" : ""}: ${holes(train)}.` }], ask: "Rellena el hueco con la media o con la mediana, según convenga." },
    steps,
    solution: [
      `Media: ${xs.join(" + ")} = ${total(xs)}; entre ${xs.length}, ${es(m)}.`,
      `Mediana: ordenados, ${listText([...xs].sort((a, b) => a - b))}; el centro es ${es(med)}.`,
      extreme ? `El ${Math.max(...xs)} arrastra la media: mejor la mediana, ${es(med)}.` : `No hay valores extremos: sirve la media, ${es(m)}.`,
      ...(fresh.length ? [`En el hueco del test se pone el mismo número, ${es(use)}.`] : []),
    ],
  };
}

// ---------------------------------------------------------------- Repartir las filas y contar modelos

export type ValidationInstance =
  | { kind: "holdout"; rows: number; testPct: number; valPct: number }
  | { kind: "kfold"; rows: number; k: number; positives: number; candidates: number }
  | { kind: "nested"; grid: readonly [number, number]; inner: number; outer: number };

export const SUP_VALIDATION: ExerciseType<ValidationInstance> = {
  id: "sup-validacion",
  topic: TOPIC,
  title: "Repartir filas y contar modelos",
  description: "Filas de entrenamiento, validación y test; tamaño de cada bolsa en la validación cruzada estratificada, y modelos que entrena una validación anidada.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    return generateUntil(
      rngFor("sup-validacion", seed),
      (r): ValidationInstance => {
        if (level === "básico") return { kind: "holdout", rows: r.int(4, 40) * 50, testPct: r.pick([10, 20, 25, 30, 40]), valPct: r.pick([10, 20, 25]) };
        if (level === "medio") {
          const k = r.pick([4, 5, 8, 10]);
          const pos = r.int(2, 9);
          return { kind: "kfold", rows: k * (pos + r.int(8, 40)), k, positives: k * pos, candidates: r.int(2, 7) };
        }
        return { kind: "nested", grid: [r.int(2, 5), r.int(2, 5)], inner: r.pick([3, 4, 5]), outer: r.pick([3, 4, 5, 10]) };
      },
      (i) => i.kind !== "holdout" || ((i.rows * i.testPct) % 100 === 0 && (i.rows * (100 - i.testPct) * i.valPct) % 10000 === 0),
    );
  },
};

export function validationGuided(i: ValidationInstance): GuidedExercise {
  const step = (title: string, label: string, right: number, ms: Array<[number, string] | null>, hints: string[], okText: string): GuidedStep => ({ kind: "integer", title, label, expected: BigInt(right), mistakes: ints(right, ms), hints, okText });
  if (i.kind === "holdout") {
    const test = (i.rows * i.testPct) / 100;
    const rest = i.rows - test;
    const val = (rest * i.valPct) / 100;
    return {
      statement: {
        blocks: [{ kind: "p", text: `Tienes ${i.rows} filas. Primero apartas un ${i.testPct} % para test. De lo que queda, un ${i.valPct} % es para validación y el resto, para entrenar.` }],
        ask: "¿Cuántas filas tiene cada montón?",
      },
      steps: [
        step("Filas de test", "Test", test, [[rest, "Eso es lo que queda al apartar el test."]], ["Porcentaje: filas por el tanto por ciento, entre 100."], "Bien: esas no se tocan hasta el final."),
        step("Filas de validación", "Validación", val, [[Math.round((i.rows * i.valPct) / 100), "El porcentaje de validación es de lo que queda, no del total."], [rest - val, "Esas son las de entrenar."]], ["Quita antes las de test: el porcentaje se aplica a lo que queda."], "Bien: con esas se elige el modelo."),
        step("Filas de entrenamiento", "Entrenamiento", rest - val, [[rest, "Falta quitar las de validación."], [i.rows - val, "Falta quitar las de test."]], ["Lo que no es test ni validación."], "Bien: los tres montones suman el total."),
      ],
      solution: [`Test: ${i.rows} · ${i.testPct} / 100 = ${test}. Quedan ${rest}.`, `Validación: ${rest} · ${i.valPct} / 100 = ${val}.`, `Entrenamiento: ${rest} − ${val} = ${rest - val}. Comprobación: ${test} + ${val} + ${rest - val} = ${i.rows}.`],
    };
  }
  if (i.kind === "kfold") {
    const fold = i.rows / i.k;
    const pos = i.positives / i.k;
    const fits = i.k * i.candidates;
    return {
      statement: {
        blocks: [{ kind: "p", text: `Tienes ${i.rows} filas, ${i.positives} de ellas de la clase «avería». Comparas ${i.candidates} modelos candidatos con validación cruzada estratificada de K = ${i.k}.` }],
        ask: "¿Cómo queda cada vuelta y cuántas veces se entrena?",
      },
      steps: [
        step("Filas con las que se entrena en cada vuelta", "Entrenamiento", i.rows - fold, [[fold, "Esa es una bolsa: la que se usa para examinar."], [i.rows, "En cada vuelta una bolsa queda fuera."]], ["Cada bolsa tiene las filas entre K.", "Se entrena con todas las bolsas menos una."], "Bien."),
        step("Averías en la bolsa de examen", "Averías por bolsa", pos, [[i.positives, "Esas son todas; se reparten entre las bolsas."], [fold, "Eso es el tamaño de la bolsa, con las dos clases."]], ["Estratificada: cada bolsa lleva la misma proporción de cada clase, así que las averías también se reparten entre K."], "Bien: todas las bolsas se parecen al conjunto entero."),
        step("Entrenamientos para comparar todos los candidatos", "Entrenamientos", fits, [[i.k, "Eso es para un solo candidato."], [i.k + i.candidates, "No se suman: cada candidato pasa por todas las vueltas."]], ["Cada candidato se entrena una vez por vuelta."], "Bien. Después se entrena una vez más el ganador, con todas las filas."),
      ],
      solution: [`Cada bolsa: ${i.rows} / ${i.k} = ${fold} filas. Se entrena con ${i.rows} − ${fold} = ${i.rows - fold}.`, `Averías por bolsa: ${i.positives} / ${i.k} = ${pos}.`, `Entrenamientos: ${i.candidates} · ${i.k} = ${fits}.`],
    };
  }
  const cands = i.grid[0] * i.grid[1];
  const inside = cands * i.inner + 1;
  return {
    statement: {
      blocks: [{ kind: "p", text: `Validación anidada: por dentro se prueban todas las combinaciones de dos parámetros, con ${i.grid[0]} y ${i.grid[1]} valores, usando K = ${i.inner}; el ganador se vuelve a entrenar con todas las filas de esa vuelta. Por fuera, K = ${i.outer}.` }],
      ask: "¿Cuántos modelos se entrenan en total?",
    },
    steps: [
      step("Combinaciones de parámetros", "Candidatos", cands, [[i.grid[0] + i.grid[1], "No se suman: cada valor del primero va con cada valor del segundo."]], ["Cada valor de un parámetro se prueba con cada valor del otro."], "Bien."),
      step("Entrenamientos en una vuelta de fuera", "En una vuelta", inside, [[cands * i.inner, "Falta volver a entrenar el ganador."], [cands + i.inner, "Cada candidato se entrena en cada vuelta de dentro: se multiplica."]], ["Candidatos por vueltas de dentro, y uno más: el ganador con todas las filas de esa vuelta."], "Bien."),
      step("Entrenamientos en total", "Total", inside * i.outer, [[cands * i.inner * i.outer, "Falta el reentrenamiento del ganador en cada vuelta de fuera."], [inside + i.outer, "Todo lo de dentro se repite en cada vuelta de fuera: se multiplica."]], ["Lo de dentro se repite entero en cada vuelta de fuera."], "Bien: por eso la anidada es cara."),
    ],
    solution: [`Candidatos: ${i.grid[0]} · ${i.grid[1]} = ${cands}.`, `Una vuelta de fuera: ${cands} · ${i.inner} + 1 = ${inside}.`, `Total: ${inside} · ${i.outer} = ${inside * i.outer}.`],
  };
}

// ---------------------------------------------------------------- Subajuste y sobreajuste

type Fit = "sub" | "sobre" | "bien";
/** Errores en porcentaje [entrenamiento, validación]. `accuracy`: el enunciado da aciertos, no errores. */
export type FitInstance = { models: Array<{ kind: Fit; train: number; val: number }>; accuracy: boolean };

export const SUP_FIT: ExerciseType<FitInstance> = {
  id: "sup-ajuste",
  topic: TOPIC,
  title: "¿Subajuste, sobreajuste o equilibrado?",
  description: "Lee los resultados de entrenamiento y validación de varios modelos, diagnostica cada uno y elige con cuál te quedas.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const n = level === "básico" ? 3 : level === "medio" ? 4 : 5;
    return generateUntil(
      rngFor("sup-ajuste", seed),
      (r): FitInstance => ({
        accuracy: level !== "básico",
        models: r.shuffle(["sub", "sobre", "bien", "sobre", "sub"].slice(0, n) as Fit[]).map((kind) => {
          const train = kind === "sub" ? r.int(27, 40) : kind === "sobre" ? r.int(0, 3) : r.int(6, 10);
          return { kind, train, val: train + (kind === "sobre" ? r.int(16, 28) : r.int(1, 3)) };
        }),
      }),
      (i) => new Set(i.models.map((m) => m.val)).size === n && new Set(i.models.map((m) => m.train)).size === n,
    );
  },
};

export function fitGuided({ models, accuracy }: FitInstance): GuidedExercise {
  const name = (k: number) => `Modelo ${k + 1}`;
  const show = (x: number) => `${accuracy ? 100 - x : x} %`;
  const by = (key: "train" | "val") => models.reduce((b, m, k) => (m[key] < models[b]![key] ? k : b), 0);
  const best = by("val");
  const tempting = by("train");
  return {
    statement: {
      blocks: [{ kind: "p", text: `${accuracy ? "Exactitud (aciertos)" : "Error"} de cada modelo, en entrenamiento y en validación: ${models.map((m, k) => `${name(k)}, ${show(m.train)} y ${show(m.val)}`).join("; ")}.` }],
      ask: "Diagnostica cada modelo y elige uno.",
    },
    steps: [
      {
        kind: "labels",
        title: "¿Qué le pasa a cada uno?",
        items: models.map((_, k) => name(k)),
        options: [{ id: "sub", text: "Subajuste" }, { id: "sobre", text: "Sobreajuste" }, { id: "bien", text: "Equilibrado" }],
        expected: models.map((m) => m.kind),
        hints: ["Primero mira el entrenamiento: si ya va mal ahí, el modelo se queda corto.", "Si en entrenamiento va muy bien y en validación mucho peor, ha memorizado.", ...(accuracy ? ["Son aciertos, no errores: cuanto más altos, mejor."] : [])],
        okText: "Bien.",
      },
      {
        kind: "choice",
        title: "¿Con cuál te quedas?",
        options: models.map((_, k) => ({ id: String(k), text: name(k) })),
        expected: String(best),
        why: Object.fromEntries(models.flatMap((_, k) => (k === best ? [] : [[String(k), k === tempting ? "Es el mejor en entrenamiento, pero eso no dice cómo irá con datos nuevos." : "Hay otro que va mejor en validación."]]))),
        hints: ["Lo que importa es cómo va con datos que no ha visto."],
        okText: "Bien: manda la validación.",
      },
    ],
    solution: [
      ...models.map((m, k) => `${name(k)}: ${show(m.train)} y ${show(m.val)}. ${m.kind === "sub" ? "Va mal en los dos: subajuste." : m.kind === "sobre" ? "Muy bien al entrenar y mucho peor después: sobreajuste." : "Bien en los dos y parecidos: equilibrado."}`),
      `Se elige el ${name(best)}: es el que mejor va en validación.`,
    ],
  };
}

// ---------------------------------------------------------------- Matriz de confusión y métricas

/** Positivo = «avería». `pairs`: filas [real, predicha] (1 = avería) cuando se dan una a una. */
export type ConfusionInstance = { tp: number; fp: number; fn: number; tn: number; pairs: Array<readonly [number, number]> | null; costly: "fn" | "fp" | null };

export function classMetrics({ tp, fp, fn, tn }: Pick<ConfusionInstance, "tp" | "fp" | "fn" | "tn">) {
  return { accuracy: q(tp + tn, tp + fp + fn + tn), precision: q(tp, tp + fp), recall: q(tp, tp + fn), f1: q(2 * tp, 2 * tp + fp + fn) };
}

export const SUP_CONFUSION: ExerciseType<ConfusionInstance> = {
  id: "sup-confusion",
  topic: TOPIC,
  title: "Matriz de confusión y métricas",
  description: "Monta la matriz y calcula exactitud, precisión y exhaustividad (recall); en avanzado, también F1 y qué métrica manda según el problema.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    return generateUntil(
      rngFor("sup-confusion", seed),
      (r): ConfusionInstance => {
        if (level === "básico") {
          const pairs = Array.from({ length: 10 }, () => {
            const real = r.chance(0.5) ? 1 : 0;
            return [real, r.chance(0.7) ? real : 1 - real] as const;
          });
          const count = (a: number, b: number) => pairs.filter(([x, y]) => x === a && y === b).length;
          return { tp: count(1, 1), fp: count(0, 1), fn: count(1, 0), tn: count(0, 0), pairs, costly: null };
        }
        return { tp: r.int(3, 40), fp: r.int(1, 30), fn: r.int(1, 30), tn: r.int(20, 150), pairs: null, costly: level === "avanzado" ? r.pick(["fn", "fp"] as const) : null };
      },
      (i) => {
        if (Math.min(i.tp, i.fp, i.fn, i.tn) < 1) return false;
        // Antes de las fracciones: con decimales de cuatro cifras como mucho.
        const short = (a: number, b: number) => (a * 10000) % b === 0;
        if (level !== "básico" && !(short(i.tp, i.tp + i.fp) && short(i.tp, i.tp + i.fn) && short(i.tp + i.tn, i.tp + i.fp + i.fn + i.tn))) return false;
        const m = classMetrics(i);
        const max = level === "básico" ? 1000n : 100n;
        const ok = [m.accuracy, m.precision, m.recall].every((x) => (level === "básico" ? x.d <= max : tidy(x, max)));
        return ok && !equals(m.precision, m.recall) && (level !== "avanzado" || tidy(m.f1, 1000n));
      },
      40000,
    );
  },
};

export function confusionGuided(inst: ConfusionInstance): GuidedExercise {
  const { tp, fp, fn, tn, pairs, costly } = inst;
  const m = classMetrics(inst);
  const matrix: Matrix = [[q(tn), q(fp)], [q(fn), q(tp)]];
  const one = (title: string, name: string, right: Frac, ms: Array<[Frac, string] | null>, hint: string, okText: string): GuidedStep => ({
    kind: "numbers",
    title,
    name,
    expected: [[right]],
    mistakes: nums([[right]], ms.map((x) => (x ? [[[x[0]]], x[1]] : null))),
    hints: [hint, "Puedes escribirlo como fracción o en decimal, si es exacto (no en porcentaje)."],
    okText,
  });
  const steps: GuidedStep[] = [
    {
      kind: "numbers",
      title: "La matriz de confusión. Filas: real (normal, avería). Columnas: predicha (normal, avería)",
      name: "matriz de confusión",
      expected: matrix,
      mistakes: nums(matrix, [
        [[[q(tn), q(fn)], [q(fp), q(tp)]], "Está traspuesta: las filas son la clase real y las columnas, la predicha."],
        [[[q(tp), q(fn)], [q(fp), q(tn)]], "Has empezado por «avería»: aquí la primera fila y la primera columna son «normal»."],
      ]),
      hints: ["La diagonal son los aciertos: normal predicha normal y avería predicha avería.", "Fuera de la diagonal: falsa alarma (normal predicha avería) y avería que se escapa (avería predicha normal)."],
      okText: "Bien: con esos cuatro números sale todo lo demás.",
    },
    one("Exactitud", "exactitud", m.accuracy, [[q(tp, tp + fp + fn + tn), "Los aciertos son los dos de la diagonal, también los normales."], [q(fp + fn, tp + fp + fn + tn), "Esa es la parte de fallos."]], "Aciertos entre el total de filas.", "Bien."),
    one("Precisión de «avería»", "precisión", m.precision, [[m.recall, "Eso es la exhaustividad: has dividido entre las averías reales."], [q(tn, tn + fn), "Eso es para la clase «normal»."]], "De todas las veces que dice «avería», ¿cuántas acierta? Divide entre la columna.", "Bien: así de fiable es una alarma."),
    one("Exhaustividad (recall) de «avería»", "exhaustividad", m.recall, [[m.precision, "Eso es la precisión: has dividido entre las alarmas."], [q(tn, tn + fp), "Eso es para la clase «normal»."]], "De todas las averías reales, ¿cuántas detecta? Divide entre la fila.", "Bien: esa es la parte de averías que no se escapa."),
  ];
  if (costly) {
    steps.push(
      one("F1 de «avería»", "F1", m.f1, [[div(add(m.precision, m.recall), q(2)), "Esa es la media normal. F1 es la media armónica, que se acerca más a la menor de las dos."]], "F1 = 2 · precisión · exhaustividad / (precisión + exhaustividad), que es lo mismo que 2·VP / (2·VP + FP + FN).", "Bien."),
      {
        kind: "choice",
        title: costly === "fn" ? "Una avería que se escapa para la planta entera; revisar una falsa alarma cuesta poco. ¿Qué métrica vigilas?" : "Cada alarma obliga a parar la planta; una avería que se escapa se ve al día siguiente sin daños. ¿Qué métrica vigilas?",
        options: [{ id: "exactitud", text: "La exactitud" }, { id: "precision", text: "La precisión" }, { id: "recall", text: "La exhaustividad (recall)" }],
        expected: costly === "fn" ? "recall" : "precision",
        why: { exactitud: "Trata igual los dos errores, y aquí no cuestan lo mismo.", [costly === "fn" ? "precision" : "recall"]: "Esa vigila el otro error: mira cuál de los dos es el caro." },
        hints: ["Piensa qué error es el caro: la falsa alarma o la avería que se escapa. ¿Qué métrica baja cuando ese error sube?"],
        okText: "Bien: la métrica se elige por lo que cuesta cada error.",
      },
    );
  }
  const word = (x: number) => (x === 1 ? "A" : "N");
  return {
    statement: {
      blocks: pairs
        ? [{ kind: "p", text: "Un modelo avisa de averías en diez bombas (A = avería, N = normal):" }, { kind: "code", code: `real      ${pairs.map(([x]) => word(x)).join(" ")}\npredicha  ${pairs.map(([, y]) => word(y)).join(" ")}` }]
        : [{ kind: "p", text: `Un modelo avisa de averías en ${tp + fp + fn + tn} bombas. Había ${tp + fn} averías de verdad y detectó ${tp}. Además dio ${fp} ${fp === 1 ? "falsa alarma" : "falsas alarmas"}.` }],
      ask: "Mide el modelo. La clase positiva es «avería».",
    },
    steps,
    solution: [
      `VP = ${tp} (averías detectadas), FN = ${fn} (se escapan), FP = ${fp} (falsas alarmas), VN = ${tn}.`,
      `Exactitud = (${tp} + ${tn}) / ${tp + fp + fn + tn} = ${es(m.accuracy)}.`,
      `Precisión = ${tp} / (${tp} + ${fp}) = ${es(m.precision)}.`,
      `Exhaustividad = ${tp} / (${tp} + ${fn}) = ${es(m.recall)}.`,
      ...(costly ? [`F1 = 2·${tp} / (2·${tp} + ${fp} + ${fn}) = ${es(m.f1)}.`, costly === "fn" ? "El error caro es la avería que se escapa (FN): manda la exhaustividad." : "El error caro es la falsa alarma (FP): manda la precisión."] : []),
    ],
  };
}

// ---------------------------------------------------------------- Métricas de regresión

export type RegressionInstance = { y: number[]; pred: number[]; r2: boolean };

export function regressionMetrics({ y, pred }: Pick<RegressionInstance, "y" | "pred">) {
  const e = y.map((v, i) => v - pred[i]!);
  const m = mean(y);
  const ssRes = total(e.map((x) => x * x));
  const ssTot = sum(y.map((v) => mul(sub(q(v), m), sub(q(v), m))));
  return { e, mean: m, mae: q(total(e.map(Math.abs)), y.length), mse: q(ssRes, y.length), ssRes, ssTot, r2: ssTot.n === 0n ? q(0) : sub(q(1), div(q(ssRes), ssTot)) };
}

export const SUP_REGRESSION: ExerciseType<RegressionInstance> = {
  id: "sup-regresion",
  topic: TOPIC,
  title: "Métricas de regresión: MAE, MSE, RMSE y R²",
  description: "Errores fila a fila y las métricas que los resumen; en avanzado, R²: cuánto mejora el modelo a decir siempre la media.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const n = level === "básico" ? 4 : 5;
    return generateUntil(
      rngFor("sup-regresion", seed),
      (r) => {
        const y = many(r, n, 2, 30);
        return { y, pred: y.map((v) => v + r.int(-4, 4)), r2: level === "avanzado" };
      },
      (i) => {
        const m = regressionMetrics(i);
        if (m.e.filter((x) => x !== 0).length < 3 || !m.e.some((x) => x < 0) || !m.e.some((x) => x > 0) || !tidy(m.mae, 20n)) return false;
        if (level === "medio") return m.mse.d === 1n && root(Number(m.mse.n)) !== null;
        return level === "básico" || (m.mean.d === 1n && tidy(m.r2, 50n) && m.r2.n > 0n);
      },
      40000,
    );
  },
};

export function regressionGuided(inst: RegressionInstance): GuidedExercise {
  const { y, pred, r2 } = inst;
  const n = y.length;
  const m = regressionMetrics(inst);
  const abs = m.e.map(Math.abs);
  const rmse = m.mse.d === 1n ? root(Number(m.mse.n)) : null;
  const steps: GuidedStep[] = [
    {
      kind: "numbers",
      title: "Error absoluto de cada fila",
      name: "errores absolutos",
      expected: row(abs),
      mistakes: nums(row(abs), [[row(m.e), "Son distancias: sin signo."], [row(m.e.map((x) => -x)), "Son distancias: sin signo."], [row(m.e.map((x) => x * x)), "Eso son los cuadrados; aquí, solo la distancia."]]),
      hints: ["La distancia entre el valor real y el predicho, siempre positiva o 0."],
      okText: "Bien.",
    },
    {
      kind: "numbers",
      title: "MAE",
      name: "MAE",
      expected: [[m.mae]],
      mistakes: nums([[m.mae]], [[[[q(total(abs))]], "Falta dividir entre el número de filas."], [[[q(Math.abs(total(m.e)), n)]], "Has sumado con signo y los errores se han compensado."]]),
      hints: ["La media de los errores absolutos."],
      okText: "Bien: de media, el modelo se equivoca en eso, en las mismas unidades que y.",
    },
  ];
  if (!r2 && n > 4) {
    steps.push({
      kind: "numbers",
      title: "MSE y RMSE",
      name: "MSE, RMSE",
      expected: fracRow([m.mse, q(rmse!)]),
      mistakes: nums(fracRow([m.mse, q(rmse!)]), [[fracRow([mul(m.mae, m.mae), m.mae]), "MSE es la media de los cuadrados, no el cuadrado de la media."], [fracRow([q(rmse!), m.mse]), "Están al revés: primero el MSE."]]),
      hints: ["MSE: eleva cada error al cuadrado y haz la media.", "RMSE: la raíz cuadrada del MSE; vuelve a las unidades de y."],
      okText: "Bien: el RMSE nunca es menor que el MAE, porque castiga más los fallos grandes.",
    });
  }
  if (r2) {
    steps.push(
      {
        kind: "numbers",
        title: "Las dos sumas de cuadrados: la del modelo y la de decir siempre la media de y",
        name: "suma del modelo, suma de la media",
        expected: fracRow([q(m.ssRes), m.ssTot]),
        mistakes: nums(fracRow([q(m.ssRes), m.ssTot]), [[fracRow([m.ssTot, q(m.ssRes)]), "Están al revés: primero la del modelo."], [fracRow([m.mse, div(m.ssTot, q(n))]), "Son sumas, sin dividir entre n."]]),
        hints: ["Modelo: suma de (real − predicho)².", "Media: calcula la media de los valores reales y suma (real − media)²."],
        okText: "Bien: la segunda es la nota del modelo más tonto posible.",
      },
      {
        kind: "numbers",
        title: "R²",
        name: "R²",
        expected: [[m.r2]],
        mistakes: nums([[m.r2]], [[[[div(q(m.ssRes), m.ssTot)]], "Falta restar de 1: eso es la parte que el modelo no explica."]]),
        hints: ["R² = 1 − (suma del modelo) / (suma de la media). Vale 1 si no falla nunca y 0 si es como decir la media."],
        okText: "Bien.",
      },
    );
  }
  return {
    statement: { blocks: [{ kind: "p", text: `Valores reales: ${listText(y)}.` }, { kind: "p", text: `Predichos: ${listText(pred)}.` }], ask: "Mide cuánto se equivoca el modelo." },
    steps,
    solution: [
      `Errores absolutos: ${listText(abs)}. MAE = ${total(abs)} / ${n} = ${es(m.mae)}.`,
      ...(n > 4 ? [`Cuadrados: ${listText(m.e.map((x) => x * x))}; suman ${m.ssRes}.`] : []),
      ...(!r2 && n > 4 ? [`MSE = ${m.ssRes} / ${n} = ${es(m.mse)}; RMSE = √${es(m.mse)} = ${rmse}.`] : []),
      ...(r2 ? [`Media de y: ${es(m.mean)}. Suma de (real − media)² = ${es(m.ssTot)}.`, `R² = 1 − ${m.ssRes} / ${es(m.ssTot)} = ${es(m.r2)}.`] : []),
    ],
  };
}

// ---------------------------------------------------------------- Vecinos más cercanos

type Tag = "azul" | "rojo";
export type KnnInstance = { points: Array<{ x: number; y: number; tag: Tag }>; at: readonly [number, number]; ks: number[] };

export const knnSquared = ({ points, at }: KnnInstance) => points.map((p) => (p.x - at[0]) ** 2 + (p.y - at[1]) ** 2);
/** Índices de los puntos, del más cercano al más lejano. */
export const knnOrder = (i: KnnInstance) => {
  const d = knnSquared(i);
  return d.map((_, k) => k).sort((a, b) => d[a]! - d[b]!);
};
export function knnVote(i: KnnInstance, k: number): Tag {
  const near = knnOrder(i).slice(0, k);
  return near.filter((p) => i.points[p]!.tag === "azul").length * 2 > k ? "azul" : "rojo";
}

export const SUP_KNN: ExerciseType<KnnInstance> = {
  id: "sup-vecinos",
  topic: TOPIC,
  title: "Clasificar con los vecinos más cercanos (KNN)",
  description: "Distancias al punto nuevo, quiénes son los K vecinos y qué clase gana la votación; en avanzado, cómo cambia al cambiar K.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const n = level === "básico" ? 4 : level === "medio" ? 5 : 6;
    return generateUntil(
      rngFor("sup-vecinos", seed),
      (r): KnnInstance => ({
        points: Array.from({ length: n }, () => ({ x: r.int(0, 9), y: r.int(0, 9), tag: r.pick(["azul", "rojo"] as const) })),
        at: [r.int(2, 7), r.int(2, 7)],
        ks: level === "básico" ? [1] : level === "medio" ? [3] : [3, 5],
      }),
      (i) => {
        const d = knnSquared(i);
        if (new Set(d).size < n || d.includes(0) || new Set(i.points.map((p) => p.tag)).size < 2) return false;
        // En medio, que los vecinos no sean todos iguales; en avanzado, que K cambie el resultado.
        if (level === "medio") return new Set(knnOrder(i).slice(0, 3).map((k) => i.points[k]!.tag)).size === 2;
        return level === "básico" || knnVote(i, 3) !== knnVote(i, 5);
      },
    );
  },
};

export function knnGuided(inst: KnnInstance): GuidedExercise {
  const { points, at, ks } = inst;
  const d = knnSquared(inst);
  const order = knnOrder(inst);
  const name = (k: number) => `P${k + 1}`;
  const k0 = ks[0]!;
  const votes = (k: number) => order.slice(0, k).map((p) => `${name(p)} ${points[p]!.tag}`).join(", ");
  const colors = [{ id: "azul", text: "Azul" }, { id: "rojo", text: "Rojo" }];
  const steps: GuidedStep[] = [
    {
      kind: "numbers",
      title: "Distancia al cuadrado de cada punto al nuevo",
      name: `d² de ${points.map((_, k) => name(k)).join(", ")}`,
      expected: row(d),
      mistakes: nums(row(d), [
        [row(points.map((p) => Math.abs(p.x - at[0]) + Math.abs(p.y - at[1]))), "Esa es la distancia Manhattan (suma de los lados). Aquí se pide la euclídea al cuadrado."],
        [row(points.map((p) => (p.x - at[0] + p.y - at[1]) ** 2)), "Eleva cada resta al cuadrado antes de sumar."],
      ]),
      hints: ["Resta las x y las y, eleva cada resta al cuadrado y suma.", "No hace falta la raíz: el más cercano es el mismo con distancias al cuadrado."],
      okText: "Bien.",
    },
    {
      kind: "labels",
      title: k0 === 1 ? "¿Cuál es el vecino más cercano?" : `¿Quiénes son los ${k0} vecinos más cercanos?`,
      items: points.map((_, k) => name(k)),
      options: [{ id: "si", text: "Vecino" }, { id: "no", text: "No cuenta" }],
      expected: points.map((_, k) => (order.indexOf(k) < k0 ? "si" : "no")),
      hints: [k0 === 1 ? "El de la distancia más pequeña." : `Los de las ${k0} distancias más pequeñas.`],
      okText: "Bien.",
    },
    ...ks.map((k): GuidedStep => ({
      kind: "choice",
      title: `Clase del punto nuevo con K = ${k}`,
      options: colors,
      expected: knnVote(inst, k),
      why: { [knnVote(inst, k) === "azul" ? "rojo" : "azul"]: k === 1 ? "Con K = 1 se copia la clase del más cercano." : "Cuenta otra vez los votos: cada vecino vale uno." },
      hints: [k === 1 ? "Se copia la clase del vecino más cercano." : `Vota la clase de los ${k} más cercanos y gana la mayoría.`],
      okText: k === ks.at(-1) && ks.length > 1 ? "Bien: al cambiar K ha cambiado la respuesta. Por eso K se elige con validación." : "Bien.",
    })),
  ];
  return {
    statement: {
      blocks: [{ kind: "p", text: `Puntos con su clase: ${points.map((p, k) => `${name(k)} (${p.x}, ${p.y}) ${p.tag}`).join("; ")}.` }, { kind: "p", text: `Punto nuevo: (${at[0]}, ${at[1]}). Distancia euclídea.` }],
      ask: ks.length > 1 ? `¿De qué clase es con K = ${ks.join(" y con K = ")}?` : `¿De qué clase es con K = ${k0}?`,
    },
    steps,
    solution: [
      ...points.map((p, k) => `${name(k)}: (${p.x} − ${at[0]})² + (${p.y} − ${at[1]})² = ${d[k]}.`),
      ...ks.map((k) => `K = ${k}: ${votes(k)}. Resultado: ${knnVote(inst, k)}.`),
    ],
  };
}

export const SUPERVISED_EXERCISES = [SUP_SCALE, SUP_OUTLIERS, SUP_IMPUTE, SUP_VALIDATION, SUP_FIT, SUP_CONFUSION, SUP_REGRESSION, SUP_KNN] as const;
