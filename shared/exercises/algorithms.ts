// Ejercicios de 03MIAR (Algoritmos de Optimización), temas 1 a 3: seguir una ordenación a mano, el orden
// de un «divide y vencerás», voraz frente a programación dinámica, árbol de recubrimiento mínimo, la
// mochila y el frente de Pareto. Los datos se generan con la semilla y las respuestas las calculan las
// funciones de este módulo. Nada sale de las actividades guiadas ni del proyecto de la asignatura: no
// se piden sus problemas ni se da código para ellos.
import { cleanMistakes, sameMatrix, type GuidedExercise, type GuidedOption, type GuidedStep, type Mistake } from "./guided.ts";
import { ALL_LEVELS, es, fracRow, listText, q, row, total } from "./guided-kit.ts";
import { cmp } from "../rational.ts";
import { createRng, generateUntil, rngFor } from "./random.ts";
import type { ExerciseType } from "./types.ts";

const TOPIC = "algoritmos" as const;
const sameInt = (a: bigint, b: bigint) => a === b;
const ints = (right: number, ms: Array<[number, string] | null>): Mistake<bigint>[] =>
  cleanMistakes(BigInt(right), ms.map((m) => (m ? { value: BigInt(m[0]), text: m[1] } : null)), sameInt);
const rows = (right: readonly number[], ms: Array<[readonly number[], string] | null>) =>
  cleanMistakes(row(right), ms.map((m) => (m && m[0].length === right.length ? { value: row(m[0]), text: m[1] } : null)), sameMatrix);

// ---------------------------------------------------------------- Seguir una ordenación

export type SortMethod = "burbuja" | "seleccion" | "insercion";
export type SortInstance = { method: SortMethod; list: number[] };

const SORT_NAMES: Record<SortMethod, string> = { burbuja: "burbuja", seleccion: "selección", insercion: "inserción" };
const SORT_RULES: Record<SortMethod, string> = {
  burbuja: "En cada pasada recorre la lista de izquierda a derecha, compara cada número con su vecino de la derecha y los cambia si están al revés.",
  seleccion: "En cada pasada busca el menor de la parte sin ordenar y lo intercambia con el primero de esa parte.",
  insercion: "En cada pasada toma el siguiente número (en la primera, el segundo de la lista) y lo coloca en su sitio entre los de su izquierda, que ya están en orden.",
};

/** La lista tras cada una de las n − 1 pasadas. */
export function sortPasses(method: SortMethod, list: readonly number[]): number[][] {
  const a = [...list];
  const out: number[][] = [];
  for (let p = 0; p < a.length - 1; p++) {
    if (method === "burbuja") {
      for (let i = 0; i < a.length - 1 - p; i++) if (a[i]! > a[i + 1]!) [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
    } else if (method === "seleccion") {
      let m = p;
      for (let i = p + 1; i < a.length; i++) if (a[i]! < a[m]!) m = i;
      [a[p], a[m]] = [a[m]!, a[p]!];
    } else {
      const [x] = a.splice(p + 1, 1);
      let i = 0;
      while (i <= p && a[i]! < x!) i++;
      a.splice(i, 0, x!);
    }
    out.push([...a]);
  }
  return out;
}

const sameRow = (a: readonly number[], b: readonly number[]) => a.every((x, i) => x === b[i]);

export const ALG_SORT: ExerciseType<SortInstance> = {
  id: "alg-ordenacion",
  topic: TOPIC,
  title: "Seguir una ordenación a mano",
  description: "Burbuja, selección o inserción: cómo queda la lista tras cada pasada y cuántas comparaciones hacen falta en el peor caso.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const n = level === "básico" ? 4 : level === "medio" ? 5 : 6;
    return generateUntil(
      rngFor("alg-ordenacion", seed),
      (r) => ({ method: r.pick(["burbuja", "seleccion", "insercion"] as const), list: r.shuffle(Array.from({ length: 19 }, (_, i) => i + 1)).slice(0, n) }),
      (inst) => {
        // Que cada pasada que se pide cambie algo.
        const seen = [inst.list, ...sortPasses(inst.method, inst.list).slice(0, level === "avanzado" ? 3 : 2)];
        return seen.every((x, i) => i === 0 || !sameRow(x, seen[i - 1]!));
      },
    );
  },
};

export function sortGuided(inst: SortInstance): GuidedExercise {
  const n = inst.list.length;
  const passes = sortPasses(inst.method, inst.list);
  const asked = n >= 6 ? 3 : 2;
  const sorted = [...inst.list].sort((a, b) => a - b);
  const others = (["burbuja", "seleccion", "insercion"] as const).filter((m) => m !== inst.method);
  const comps = (n * (n - 1)) / 2;
  const hints: Record<SortMethod, string[]> = {
    burbuja: ["Ve por parejas de vecinos: primera con segunda, segunda con tercera… El número que cambias sigue comparándose con el siguiente.", "Al acabar la pasada, el mayor de los que quedaban está al final."],
    seleccion: ["Busca el menor de la parte que aún no está ordenada.", "Es un intercambio: el que estaba en ese sitio pasa al hueco del menor; los demás no se mueven."],
    insercion: ["Solo se mueve un número: el siguiente por la derecha.", "Compáralo con los de su izquierda hasta encontrar su sitio; los mayores se desplazan un puesto."],
  };
  const steps: GuidedStep[] = passes.slice(0, asked).map((p, k) => ({
    kind: "numbers",
    title: `La lista tras la pasada ${k + 1}`,
    name: `pasada ${k + 1}`,
    expected: row(p),
    mistakes: rows(p, [
      [sorted, "Esa es la lista ya ordenada del todo: aquí solo se pide una pasada."],
      [k === 0 ? inst.list : passes[k - 1]!, "Esa es la lista de antes de la pasada: algo tiene que cambiar."],
      ...others.map((m): [number[], string] => [sortPasses(m, inst.list)[k]!, `Eso es lo que haría el método de ${SORT_NAMES[m]}. Vuelve a leer la regla del enunciado.`]),
    ]),
    hints: hints[inst.method],
    okText: "Bien: así queda la lista.",
  }));
  steps.push({
    kind: "integer",
    title: `Comparaciones en el peor caso con ${n} números`,
    label: "Comparaciones",
    expected: BigInt(comps),
    mistakes: ints(comps, [
      [n * n, "n² es el orden de crecimiento, no la cuenta exacta."],
      [n * (n - 1), "Así cuentas cada pareja dos veces."],
      [(n * (n + 1)) / 2, "Un número no se compara consigo mismo: la suma empieza en n − 1."],
      [n - 1, "Eso son las comparaciones de una sola pasada."],
    ]),
    hints: ["En el peor caso cada número se compara una vez con cada uno de los demás.", "Suma las de cada pasada, (n − 1) + (n − 2) + … + 1, o usa la fórmula de esa suma."],
    okText: `Bien: ${n}·${n - 1}/2 = ${comps}, de orden O(n²).`,
  });
  return {
    statement: {
      blocks: [
        { kind: "p", text: `Ordena de menor a mayor con el método de ${SORT_NAMES[inst.method]}: ${listText(inst.list)}.` },
        { kind: "p", text: SORT_RULES[inst.method] },
      ],
      ask: "Escribe la lista completa después de cada pasada.",
    },
    steps,
    solution: [
      ...passes.map((p, k) => `Pasada ${k + 1}: ${listText(p)}.`),
      `Comparaciones en el peor caso: n(n − 1)/2 = ${n}·${n - 1}/2 = ${comps}. Crece como n²: O(n²).`,
    ],
  };
}

// ---------------------------------------------------------------- Divide y vencerás: el orden

/** T(n) = a·T(n/b) + c·nᵏ. `words`: se cuenta con palabras en vez de con la fórmula. */
export type RecurrenceInstance = { a: number; b: number; k: number; c: number; words: boolean };
export type RecurrenceCase = "junta" | "empate" | "trozos";

export const recurrenceCase = ({ a, b, k }: Pick<RecurrenceInstance, "a" | "b" | "k">): RecurrenceCase => (a < b ** k ? "junta" : a === b ** k ? "empate" : "trozos");

const SUP = ["⁰", "¹", "²", "³", "⁴", "⁵"];
const SUB = ["₀", "₁", "₂", "₃", "₄", "₅"];
const power = (k: number) => (k === 0 ? "1" : k === 1 ? "n" : `n${SUP[k]}`);
/** log_b(a) si es entero; si no, null. */
const intLog = (a: number, b: number) => [0, 1, 2, 3, 4].find((m) => b ** m === a) ?? null;
const leavesOrder = (a: number, b: number) => {
  const m = intLog(a, b);
  return m === null ? `O(n^(log${SUB[b]} ${a}))` : `O(${power(m)})`;
};
const logOrder = (k: number) => (k === 0 ? "O(log n)" : `O(${power(k)} · log n)`);

/** El orden de T(n), escrito: «O(n · log n)». */
export function recurrenceOrder(i: Pick<RecurrenceInstance, "a" | "b" | "k">): string {
  const c = recurrenceCase(i);
  return c === "junta" ? `O(${power(i.k)})` : c === "empate" ? logOrder(i.k) : leavesOrder(i.a, i.b);
}

const COMBINE = ["hace una cuenta fija, que no depende de n", "recorre los n datos una vez", "hace un doble bucle sobre los n datos", "hace un triple bucle sobre los n datos"];
const PARTS = ["", "", "la mitad", "un tercio", "un cuarto"];

export const ALG_RECURRENCE: ExerciseType<RecurrenceInstance> = {
  id: "alg-recurrencia",
  topic: TOPIC,
  title: "Orden de un divide y vencerás",
  description: "Saca a, b y k de T(n) = a·T(n/b) + c·nᵏ, compara a con bᵏ y elige el orden de los tres casos.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    return generateUntil(
      rngFor("alg-recurrencia", seed),
      (r): RecurrenceInstance => {
        const want = r.pick(["junta", "empate", "trozos"] as const);
        for (;;) {
          const i = { a: r.int(1, level === "básico" ? 8 : 9), b: level === "básico" ? 2 : r.int(2, level === "medio" ? 3 : 4), k: r.int(0, level === "básico" ? 2 : 3) };
          if (recurrenceCase(i) === want) return { ...i, c: r.int(2, 6), words: level !== "básico" };
        }
      },
      // En básico y medio, log_b a es entero cuando manda; en avanzado puede quedar como logaritmo.
      (i) => level === "avanzado" || recurrenceCase(i) !== "trozos" || intLog(i.a, i.b) !== null,
    );
  },
};

export function recurrenceGuided(inst: RecurrenceInstance): GuidedExercise {
  const { a, b, k, c } = inst;
  const bk = b ** k;
  const kase = recurrenceCase(inst);
  const right = recurrenceOrder(inst);
  const texts = [...new Set([right, `O(${power(k)})`, logOrder(k), leavesOrder(a, b), `O(${power(k + 1)})`, `O(${power(k + 1)} · log n)`])].slice(0, 4);
  const options: GuidedOption[] = createRng(a * 97 + b * 31 + k * 7 + c).shuffle(texts.map((text) => ({ id: text, text })));
  const why: Record<string, string> = {};
  for (const o of options) {
    if (o.id === right) continue;
    why[o.id] = o.text.includes("log n)") ? "El factor log n solo aparece cuando a y bᵏ empatan." : kase === "empate" ? "En el empate todos los niveles cuestan lo mismo: falta un factor." : "Ese no es el término que manda: mira quién gana, a o bᵏ.";
  }
  const calls = a === 1 ? "se llama a sí mismo una vez, con" : `se llama a sí mismo ${a} veces, cada una con`;
  const formula = `T(n) = ${a === 1 ? "" : `${a}·`}T(n/${b}) + ${c}${k === 0 ? "" : `·${power(k)}`}`;
  const tex = `T(n) = ${a === 1 ? "" : `${a}\\,`}T\\!\\left(\\frac{n}{${b}}\\right) + ${c}${k === 0 ? "" : k === 1 ? "n" : `n^{${k}}`}`;
  return {
    statement: {
      blocks: inst.words
        ? [{ kind: "p", text: `Un algoritmo ${calls} ${PARTS[b]} de los datos. Aparte de esas llamadas, para partir y juntar ${COMBINE[k]}.` }]
        : [{ kind: "tex", tex, label: formula }],
      ask: "¿De qué orden es el coste T(n) = a·T(n/b) + c·nᵏ?",
    },
    steps: [
      {
        kind: "numbers",
        title: "Los tres datos: a, b y k, en ese orden",
        name: "a, b, k",
        expected: row([a, b, k]),
        mistakes: rows([a, b, k], [
          [[b, a, k], "Has cambiado a por b: a es cuántas llamadas y b entre cuánto se divide el tamaño."],
          [[a, b, c], "c es solo una constante: k es el exponente de n."],
          [[a, b, k + 1], "Mira otra vez el exponente de n en lo que cuesta partir y juntar."],
        ]),
        hints: ["a: cuántas llamadas. b: entre cuánto se divide el tamaño de los datos.", "k: el exponente de n en lo que cuesta partir y juntar. Una cuenta fija es n⁰; un bucle, n¹; un doble bucle, n²."],
        okText: "Bien: con esos tres números basta.",
      },
      {
        kind: "integer",
        title: "¿Cuánto vale bᵏ?",
        label: "bᵏ",
        expected: BigInt(bk),
        mistakes: ints(bk, [
          [b * k, "Es b elevado a k, no b por k."],
          [k ** b, "Has elevado al revés: la base es b."],
          [k === 0 ? 0 : a ** k, "Cualquier número elevado a 0 vale 1, y la base es b, no a."],
        ]),
        hints: ["Multiplica b por sí mismo k veces. Si k = 0, el resultado es 1."],
        okText: "Bien. Ahora se compara con a.",
      },
      {
        kind: "choice",
        title: "Compara a con bᵏ",
        options: [
          { id: "junta", text: "a es menor que bᵏ" },
          { id: "empate", text: "a es igual que bᵏ" },
          { id: "trozos", text: "a es mayor que bᵏ" },
        ],
        expected: kase,
        hints: ["Pon los dos números juntos: a es el primero que has sacado, bᵏ el del paso anterior."],
        okText: kase === "junta" ? "Bien: manda partir y juntar." : kase === "empate" ? "Bien: empate, todos los niveles cuestan lo mismo." : "Bien: mandan los trozos.",
      },
      {
        kind: "choice",
        title: "El orden de T(n)",
        options,
        expected: right,
        why,
        hints: ["Si a < bᵏ: O(nᵏ). Si a = bᵏ: O(nᵏ · log n). Si a > bᵏ: O(n^(log_b a)).", "log_b a es el exponente al que hay que elevar b para obtener a."],
        okText: `Bien: ${right}.`,
      },
    ],
    solution: [
      `${formula}: a = ${a}, b = ${b}, k = ${k}.`,
      `bᵏ = ${b}${SUP[k]} = ${bk}, y a = ${a} es ${kase === "junta" ? "menor" : kase === "empate" ? "igual" : "mayor"}.`,
      kase === "junta" ? `Manda partir y juntar: O(nᵏ) = ${right}.` : kase === "empate" ? `Empate: O(nᵏ · log n) = ${right}.` : `Mandan los trozos: O(n^(log_b a)), con b = ${b} y a = ${a}: ${right}.`,
    ],
  };
}

// ---------------------------------------------------------------- Voraz frente a programación dinámica

/** Sellos de valores `stamps` (de mayor a menor, con el 1) para un franqueo exacto `amount`. */
export type StampsInstance = { stamps: number[]; amount: number; from: number };

export function greedyStamps(stamps: readonly number[], amount: number): number[] {
  const out: number[] = [];
  let left = amount;
  for (const s of stamps) while (s <= left) {
    out.push(s);
    left -= s;
  }
  return out;
}

/** m[c]: mínimo de sellos para cada c de 0 a amount. */
export function stampsTable(stamps: readonly number[], amount: number): number[] {
  const m = [0];
  for (let c = 1; c <= amount; c++) m.push(1 + Math.min(...stamps.filter((s) => s <= c).map((s) => m[c - s]!)));
  return m;
}

function bestStamps(stamps: readonly number[], m: readonly number[], amount: number): number[] {
  const out: number[] = [];
  for (let c = amount; c > 0; ) {
    const s = stamps.find((x) => x <= c && m[c - x] === m[c]! - 1)!;
    out.push(s);
    c -= s;
  }
  return out;
}

export const ALG_GREEDY_DP: ExerciseType<StampsInstance> = {
  id: "alg-voraz-dinamica",
  topic: TOPIC,
  title: "Voraz frente a programación dinámica",
  description: "Franquear una carta con el menor número de sellos: lo que hace el voraz, la tabla de la programación dinámica y si coinciden.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const rng = rngFor("alg-voraz-dinamica", seed);
    // Se decide una vez, fuera de los reintentos: si no, ganaría el caso más fácil de encontrar.
    const fails = rng.chance(0.65);
    return generateUntil(
      rng,
      (r) => {
        const kinds = level === "avanzado" ? 3 : 2;
        const stamps = [...r.shuffle([3, 4, 5, 6, 7, 8, 9]).slice(0, kinds).sort((a, b) => b - a), 1];
        const amount = level === "básico" ? r.int(6, 10) : level === "medio" ? r.int(10, 14) : r.int(14, 20);
        const best = stampsTable(stamps, amount).at(-1)!;
        return greedyStamps(stamps, amount).length > best === fails ? { stamps, amount, from: level === "básico" ? 0 : amount - 3 } : null;
      },
      (i) => i.stamps[0]! < i.amount && i.amount % i.stamps[0]! !== 0,
    );
  },
};

export function stampsGuided({ stamps, amount, from }: StampsInstance): GuidedExercise {
  const greedy = greedyStamps(stamps, amount);
  const m = stampsTable(stamps, amount);
  const best = m[amount]!;
  const asked = m.slice(from);
  // Lo que saldría contando los sellos del voraz en cada casilla.
  const greedyCells = asked.map((_, i) => greedyStamps(stamps, from + i).length);
  const same = greedy.length === best;
  const given = from > 0 ? `Ya está rellena hasta m[${from - 1}]: ${m.slice(0, from).map((x, c) => `m[${c}] = ${x}`).join("; ")}.` : "";
  return {
    statement: {
      blocks: [
        { kind: "p", text: `Hay sellos de ${stamps.slice(0, -1).join(", ")} y ${stamps.at(-1)} céntimos, todos los que quieras. Una carta necesita exactamente ${amount} céntimos y quieres pegar el menor número de sellos.` },
        ...(given ? [{ kind: "p" as const, text: `En la tabla, m[c] es el mínimo de sellos para c céntimos. ${given}` }] : [{ kind: "p" as const, text: "En la tabla, m[c] es el mínimo de sellos para c céntimos." }]),
      ],
      ask: "Compara lo que hace el algoritmo voraz con el mínimo de verdad.",
    },
    steps: [
      {
        kind: "integer",
        title: "Voraz: pega siempre el sello más grande que quepa. ¿Cuántos sellos usa?",
        label: "Sellos del voraz",
        expected: BigInt(greedy.length),
        mistakes: ints(greedy.length, [
          same ? null : [best, "Eso es mejor que lo que hace el voraz: él no se replantea el primer sello."],
          [new Set(greedy).size, "Cuenta los sellos, no los valores distintos."],
        ]),
        hints: ["Empieza por el valor más grande y repítelo mientras quepa; después pasa al siguiente.", "Comprueba que la suma da el franqueo exacto."],
        okText: `Bien: ${greedy.join(" + ")} = ${amount}.`,
      },
      {
        kind: "numbers",
        title: from === 0 ? `Rellena la tabla: m[0], m[1], …, m[${amount}]` : `Rellena lo que falta: de m[${from}] a m[${amount}]`,
        name: `m[${from}] a m[${amount}]`,
        expected: row(asked),
        mistakes: rows(asked, [
          [greedyCells, "Eso es lo que usa el voraz en cada casilla. En la tabla se prueban todos los últimos sellos posibles."],
          [asked.map((x) => x - 1), "Falta sumar el último sello: es 1 más el mejor de los anteriores."],
        ]),
        hints: ["m[0] = 0. Para cada c prueba cada sello s que quepa como último sello: el coste es 1 + m[c − s].", `Quédate con el menor: m[c] = 1 + mínimo de ${stamps.map((s) => `m[c − ${s}]`).join(", ")}, usando solo los que no pasan de 0.`],
        okText: "Bien: cada casilla sale de las anteriores.",
      },
      {
        kind: "choice",
        title: "¿El voraz ha encontrado el mínimo?",
        options: [
          { id: "si", text: "Sí, aquí coinciden" },
          { id: "no", text: "No, la tabla encuentra algo mejor" },
        ],
        expected: same ? "si" : "no",
        why: same ? { no: "Compara el número de sellos del voraz con la última casilla." } : { si: "Compara el número de sellos del voraz con la última casilla." },
        hints: ["Compara el primer paso con la última casilla de la tabla."],
        okText: same ? "Bien: aquí coinciden, pero eso no lo garantiza el voraz con cualquier juego de sellos." : "Bien: elegir lo mejor ahora no siempre lleva a lo mejor al final.",
      },
    ],
    solution: [
      `Voraz: ${greedy.join(" + ")} = ${amount}, con ${greedy.length} sellos.`,
      `Tabla de m[0] a m[${amount}]: ${m.join(", ")}.`,
      `Última casilla: m[${amount}] = 1 + mín(${stamps.filter((s) => s <= amount).map((s) => `m[${amount - s}] = ${m[amount - s]}`).join(", ")}) = ${best}, por ejemplo ${bestStamps(stamps, m, amount).join(" + ")}.`,
      same ? "Los dos dan lo mismo en este caso." : `El voraz usa ${greedy.length - best} de más.`,
    ],
  };
}

// ---------------------------------------------------------------- Árbol de recubrimiento mínimo

export type Edge = readonly [from: number, to: number, weight: number];
/** Grafo conexo de `n` puntos con pesos distintos (así la solución es única). */
export type MstInstance = { n: number; edges: Edge[] };
const point = (i: number) => String.fromCharCode(65 + i);
const edgeName = ([i, j]: Edge) => `${point(i)}–${point(j)}`;

/** Kruskal: las aristas de menor a mayor, y si entra cada una. */
export function kruskal({ n, edges }: MstInstance): Array<{ edge: Edge; taken: boolean }> {
  const island = Array.from({ length: n }, (_, i) => i);
  return [...edges]
    .sort((a, b) => a[2] - b[2])
    .map((edge) => {
      const [x, y] = [island[edge[0]]!, island[edge[1]]!];
      if (x === y) return { edge, taken: false };
      island.forEach((v, i) => { if (v === y) island[i] = x; });
      return { edge, taken: true };
    });
}

/** Prim desde A: las aristas en el orden en que entran (menos de n − 1 si el grafo no es conexo). */
export function prim({ n, edges }: MstInstance): Edge[] {
  const inside = new Set([0]);
  const out: Edge[] = [];
  while (inside.size < n) {
    const next = edges.filter(([i, j]) => inside.has(i) !== inside.has(j)).sort((a, b) => a[2] - b[2])[0];
    if (!next) break;
    out.push(next);
    inside.add(next[0]).add(next[1]);
  }
  return out;
}

export const ALG_MST: ExerciseType<MstInstance> = {
  id: "alg-arbol-minimo",
  topic: TOPIC,
  title: "Árbol de recubrimiento mínimo",
  description: "Conectar todos los puntos con el menor coste: qué aristas entran con Kruskal, cuánto suma el árbol y en qué orden entran con Prim.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const n = level === "básico" ? 4 : level === "medio" ? 5 : 6;
    const count = level === "básico" ? 5 : level === "medio" ? 7 : 9;
    return generateUntil(
      rngFor("alg-arbol-minimo", seed),
      (r): MstInstance => {
        const pairs: Array<[number, number]> = [];
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
        const weights = r.shuffle(Array.from({ length: 15 }, (_, i) => i + 1));
        const edges = r.shuffle(pairs).slice(0, count).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        return { n, edges: edges.map(([i, j], k): Edge => [i, j, weights[k]!]) };
      },
      (g) => {
        const p = prim(g);
        if (p.length < n - 1) return false;
        const ks = kruskal(g);
        // Que haya que descartar alguna antes de terminar, y que Prim no siga el orden de Kruskal.
        const discards = ks.slice(0, n - 1).some((x) => !x.taken);
        return discards && (level === "básico" || p.some((e, i) => i > 0 && e[2] < p[i - 1]![2]));
      },
    );
  },
};

export function mstGuided(inst: MstInstance): GuidedExercise {
  const { n, edges } = inst;
  const ks = kruskal(inst);
  const taken = ks.filter((x) => x.taken).map((x) => x.edge);
  const cost = total(taken.map((e) => e[2]));
  const cheapest = total(ks.slice(0, n - 1).map((x) => x.edge[2]));
  const order = prim(inst);
  const weights = order.map((e) => e[2]);
  const steps: GuidedStep[] = [
    {
      kind: "labels",
      title: "Kruskal: de la más barata a la más cara, ¿qué aristas entran?",
      items: ks.map(({ edge }) => `${edgeName(edge)} (${edge[2]})`),
      options: [{ id: "entra", text: "Entra" }, { id: "fuera", text: "No entra" }],
      expected: ks.map((x) => (x.taken ? "entra" : "fuera")),
      hints: ["Una arista entra si une dos grupos que todavía estaban separados. Si sus dos puntos ya están conectados, cerraría un ciclo.", `Con ${n} puntos entran ${n - 1} aristas: al llegar a ese número, el resto queda fuera.`],
      okText: `Bien: ${n - 1} aristas y ningún ciclo.`,
    },
    {
      kind: "integer",
      title: "Coste total del árbol",
      label: "Suma",
      expected: BigInt(cost),
      mistakes: ints(cost, [
        [cheapest, `Has sumado las ${n - 1} más baratas, pero alguna cierra un ciclo.`],
        [total(edges.map((e) => e[2])), "Has sumado todas las aristas del grafo."],
      ]),
      hints: ["Suma solo los pesos de las aristas que han entrado."],
      okText: "Bien: ningún otro árbol que conecte todos los puntos cuesta menos.",
    },
  ];
  if (n > 4) {
    steps.push({
      kind: "numbers",
      title: "Prim desde A: los pesos en el orden en que entran",
      name: "orden de Prim",
      expected: row(weights),
      mistakes: rows(weights, [[taken.map((e) => e[2]), "Ese es el orden de Kruskal. Prim crece desde A: solo mira aristas que salen de lo ya conectado."]]),
      hints: ["Empieza con A dentro. En cada paso, mira las aristas que van de un punto de dentro a uno de fuera.", "Entra la más barata de esas; después vuelve a mirar, porque aparecen aristas nuevas."],
      okText: "Bien: otro camino y el mismo árbol.",
    });
  }
  return {
    statement: {
      blocks: [
        { kind: "p", text: `Hay que conectar ${n} estaciones (de ${point(0)} a ${point(n - 1)}) con cable. Estas son las conexiones posibles y su coste:` },
        { kind: "p", text: `${edges.map((e) => `${edgeName(e)}: ${e[2]}`).join("; ")}.` },
      ],
      ask: "Encuentra el árbol de recubrimiento mínimo.",
    },
    steps,
    solution: [
      `Kruskal, de menor a mayor: ${ks.map(({ edge, taken: t }) => `${edgeName(edge)} (${edge[2]}) ${t ? "entra" : "no entra"}`).join("; ")}.`,
      `Coste total: ${taken.map((e) => e[2]).join(" + ")} = ${cost}.`,
      `Prim desde A: ${order.map((e) => `${edgeName(e)} (${e[2]})`).join(", ")}. Es el mismo árbol.`,
    ],
  };
}

// ---------------------------------------------------------------- La mochila

/** Objetos [peso, valor] y capacidad. */
export type KnapsackInstance = { capacity: number; items: Array<readonly [weight: number, value: number]>; fractional: boolean };

/** Orden de los objetos por valor por kilo, de mayor a menor. */
const byRatio = (i: KnapsackInstance) => i.items.map((_, k) => k).sort((x, y) => cmp(q(i.items[y]![1], i.items[y]![0]), q(i.items[x]![1], i.items[x]![0])));

export function knapsackGreedy(i: KnapsackInstance): number[] {
  let left = i.capacity;
  return byRatio(i).filter((k) => {
    if (i.items[k]![0] > left) return false;
    left -= i.items[k]![0];
    return true;
  });
}

export function knapsackBest(i: KnapsackInstance): { value: number; picks: number[] } {
  let best = { value: 0, picks: [] as number[] };
  for (let mask = 0; mask < 1 << i.items.length; mask++) {
    const picks = i.items.map((_, k) => k).filter((k) => mask & (1 << k));
    const value = total(picks.map((k) => i.items[k]![1]));
    if (total(picks.map((k) => i.items[k]![0])) <= i.capacity && value > best.value) best = { value, picks };
  }
  return best;
}

/** Mochila con objetos que se parten: por valor por kilo, y del último el trozo que quepa. */
export function knapsackFractional(i: KnapsackInstance) {
  let left = i.capacity;
  let value = q(0);
  for (const k of byRatio(i)) {
    const [w, v] = i.items[k]!;
    const take = Math.min(w, left);
    value = q(Number(value.n) * w + v * take * Number(value.d), Number(value.d) * w);
    left -= take;
  }
  return value;
}

export const ALG_KNAPSACK: ExerciseType<KnapsackInstance> = {
  id: "alg-mochila",
  topic: TOPIC,
  title: "La mochila: ¿acierta el voraz?",
  description: "Valor por kilo, lo que mete el voraz y el mejor valor posible con objetos enteros (y, en avanzado, si se pueden partir).",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const n = level === "básico" ? 3 : level === "medio" ? 4 : 5;
    return generateUntil(
      rngFor("alg-mochila", seed),
      (r) => {
        // Valor = peso · (valor por kilo), con medios como mucho.
        const items = Array.from({ length: n }, () => {
          const w = r.int(1, 5) * 2;
          return [w, (w * r.int(4, 16)) / 2] as const;
        });
        const capacity = r.int(8, level === "básico" ? 13 : 18);
        const inst = { capacity, items, fractional: level === "avanzado" };
        const greedy = total(knapsackGreedy(inst).map((k) => items[k]![1]));
        return greedy < knapsackBest(inst).value === r.chance(0.7) ? inst : null;
      },
      (i) => {
        const ratios = i.items.map(([w, v]) => v / w);
        return new Set(ratios).size === n && i.items.every(([w]) => w <= i.capacity) && total(i.items.map(([w]) => w)) > i.capacity;
      },
    );
  },
};

export function knapsackGuided(inst: KnapsackInstance): GuidedExercise {
  const { capacity, items } = inst;
  const name = (k: number) => String.fromCharCode(65 + k);
  const ratios = items.map(([w, v]) => q(v, w));
  const picks = knapsackGreedy(inst);
  const value = total(picks.map((k) => items[k]![1]));
  const best = knapsackBest(inst);
  const frac = knapsackFractional(inst);
  const all = total(items.map(([, v]) => v));
  const steps: GuidedStep[] = [
    {
      kind: "numbers",
      title: `Valor por kilo de ${items.map((_, k) => name(k)).join(", ")}`,
      name: "valor por kilo",
      expected: fracRow(ratios),
      mistakes: cleanMistakes(fracRow(ratios), [{ value: fracRow(items.map(([w, v]) => q(w, v))), text: "Has dividido al revés: es valor entre peso." }], sameMatrix),
      hints: ["Divide el valor de cada objeto entre su peso."],
      okText: "Bien: ese es el criterio del voraz.",
    },
    {
      kind: "labels",
      title: "Voraz: del mejor valor por kilo al peor, mete cada objeto si cabe entero",
      items: items.map((_, k) => `Objeto ${name(k)}`),
      options: [{ id: "dentro", text: "Dentro" }, { id: "fuera", text: "Fuera" }],
      expected: items.map((_, k) => (picks.includes(k) ? "dentro" : "fuera")),
      hints: ["Lleva la cuenta de los kilos que quedan libres.", "Si uno no cabe, se salta y se prueba con el siguiente."],
      okText: `Bien: el voraz se lleva un valor de ${value}.`,
    },
    {
      kind: "integer",
      title: "El mejor valor posible con objetos enteros",
      label: "Valor máximo",
      expected: BigInt(best.value),
      mistakes: ints(best.value, [
        [value, "Ese es el valor del voraz. Prueba otras combinaciones que llenen mejor la mochila."],
        [all, "Todos juntos no caben."],
      ]),
      hints: ["Prueba combinaciones que dejen poco hueco libre, aunque no lleven el mejor objeto por kilo.", "El voraz puede acertar o no: hay que comprobarlo."],
      okText: value === best.value ? "Bien: esta vez el voraz había acertado." : "Bien: el voraz se había quedado corto.",
    },
  ];
  if (inst.fractional) {
    steps.push({
      kind: "numbers",
      title: "¿Y si los objetos se pueden partir? El mejor valor",
      name: "valor con trozos",
      expected: [[frac]],
      mistakes: cleanMistakes([[frac]], [{ value: [[q(best.value)]], text: "Ese es el máximo con objetos enteros. Partiéndolos no queda hueco libre." }, { value: [[q(value)]], text: "Falta llenar el hueco con un trozo del siguiente objeto." }], sameMatrix),
      hints: ["Sigue el orden de valor por kilo. Cuando uno no quepa entero, mete solo los kilos que falten.", "El trozo vale sus kilos por su valor por kilo. Con objetos que se parten, el voraz sí da el óptimo."],
      okText: "Bien: con objetos que se parten, el voraz siempre acierta.",
    });
  }
  return {
    statement: {
      blocks: [
        { kind: "p", text: `Una mochila aguanta ${capacity} kg. Hay un objeto de cada:` },
        { kind: "p", text: `${items.map(([w, v], k) => `${name(k)}: ${w} kg, valor ${v}`).join("; ")}.` },
      ],
      ask: "Compara lo que elige el voraz con lo mejor que se puede llevar.",
    },
    steps,
    solution: [
      `Valor por kilo: ${ratios.map((x, k) => `${name(k)} = ${es(x)}`).join("; ")}.`,
      `Voraz: ${picks.map(name).join(" y ")}, ${total(picks.map((k) => items[k]![0]))} kg y valor ${value}.`,
      `Mejor con objetos enteros: ${best.picks.map(name).join(" y ")}, ${total(best.picks.map((k) => items[k]![0]))} kg y valor ${best.value}.`,
      ...(inst.fractional ? [`Si se pueden partir: ${es(frac)}.`] : []),
    ],
  };
}

// ---------------------------------------------------------------- Dominancia y frente de Pareto

/** Alternativas [coste, segundo objetivo]; el segundo se minimiza (tiempo) o se maximiza (calidad). */
export type ParetoInstance = { points: Array<readonly [number, number]>; second: "tiempo" | "calidad"; weights: readonly [number, number] };

export const dominates = (p: readonly [number, number], r: readonly [number, number], second: ParetoInstance["second"]) => {
  const s = second === "tiempo" ? 1 : -1;
  return p[0] <= r[0] && s * p[1] <= s * r[1] && (p[0] !== r[0] || p[1] !== r[1]);
};
export const paretoFront = ({ points, second }: ParetoInstance) => points.map((p) => !points.some((r) => dominates(r, p, second)));
export const weighted = ({ points, second, weights: [a, b] }: ParetoInstance) => points.map(([c, t]) => a * c + (second === "tiempo" ? b : -b) * t);

export const ALG_PARETO: ExerciseType<ParetoInstance> = {
  id: "alg-pareto",
  topic: TOPIC,
  title: "Dominancia y frente de Pareto",
  description: "Con dos objetivos a la vez: qué alternativas están dominadas, cuáles forman el frente y cuál gana si se ponen pesos.",
  levels: ALL_LEVELS,
  generate(seed, level) {
    const n = level === "básico" ? 4 : level === "medio" ? 5 : 6;
    return generateUntil(
      rngFor("alg-pareto", seed),
      (r): ParetoInstance => ({
        points: Array.from({ length: n }, () => [r.int(2, 15), r.int(2, 15)] as const),
        second: level === "avanzado" ? "calidad" : "tiempo",
        weights: level === "básico" ? [1, 1] : r.pick([[1, 2], [2, 1], [3, 1], [1, 3], [2, 3], [3, 2]] as const),
      }),
      (i) => {
        const front = paretoFront(i).filter(Boolean).length;
        const w = weighted(i);
        const unique = (xs: number[]) => new Set(xs).size === xs.length;
        return front >= 2 && front <= n - (level === "básico" ? 1 : 2) && unique(i.points.map((p) => p[0])) && unique(i.points.map((p) => p[1])) && unique(w) && w.every((x) => x !== 0);
      },
    );
  },
};

export function paretoGuided(inst: ParetoInstance): GuidedExercise {
  const { points, second, weights: [wc, wt] } = inst;
  const name = (k: number) => String.fromCharCode(80 + k);
  const front = paretoFront(inst);
  const w = weighted(inst);
  const best = w.indexOf(Math.min(...w));
  const max = second === "calidad";
  const coef = (x: number, t: string) => (x === 1 ? t : `${x}·${t}`);
  const f = `${coef(wc, "coste")} ${max ? "−" : "+"} ${coef(wt, second)}`;
  const opposite = weighted({ ...inst, second: max ? "tiempo" : "calidad" });
  return {
    statement: {
      blocks: [
        { kind: "p", text: `Alternativas para un mismo trabajo, con su coste y su ${second}: ${points.map(([c, t], k) => `${name(k)} (coste ${c}, ${second} ${t})`).join("; ")}.` },
        { kind: "p", text: max ? "El coste interesa bajo y la calidad, alta." : "Los dos interesan bajos." },
      ],
      ask: "¿Qué alternativas merecen seguir en la mesa?",
    },
    steps: [
      {
        kind: "labels",
        title: "¿Está dominada o es del frente de Pareto?",
        items: points.map((_, k) => `Alternativa ${name(k)}`),
        options: [{ id: "frente", text: "Frente de Pareto" }, { id: "dominada", text: "Dominada" }],
        expected: front.map((x) => (x ? "frente" : "dominada")),
        hints: ["Una alternativa está dominada si otra no es peor en ninguno de los dos objetivos y es mejor en alguno.", max ? "Cuidado: en el coste gana el número pequeño y en la calidad, el grande." : "Compara de dos en dos; con que una la domine, basta."],
        okText: "Bien: las del frente no se pueden mejorar en un objetivo sin empeorar en el otro.",
      },
      {
        kind: "numbers",
        title: `Se decide con una sola nota, que se minimiza: ${f}`,
        name: `nota de ${points.map((_, k) => name(k)).join(", ")}`,
        expected: row(w),
        mistakes: rows(w, [
          [opposite, max ? "La calidad resta: cuanto más alta, mejor (menor nota)." : "Aquí los dos objetivos suman."],
          [points.map(([c, t]) => c + (max ? -t : t)), "Te falta multiplicar cada objetivo por su peso."],
        ]),
        hints: ["Multiplica cada objetivo por su peso y combina los dos.", "Escríbelas en el mismo orden del enunciado."],
        okText: "Bien. Ahora solo hay que elegir la menor.",
      },
      {
        kind: "choice",
        title: "¿Cuál se elige con esa nota?",
        options: points.map((_, k) => ({ id: name(k), text: `Alternativa ${name(k)}` })),
        expected: name(best),
        why: Object.fromEntries(points.flatMap((_, k) => (k === best ? [] : [[name(k), front[k] ? "Hay otra con una nota menor." : "Está dominada: con pesos positivos nunca puede ganar."]]))),
        hints: ["La nota se minimiza: gana la más pequeña (un número negativo es menor que uno positivo)."],
        okText: "Bien. Y está en el frente, como tenía que ser.",
      },
    ],
    solution: [
      ...points.map((p, k) => {
        const by = points.findIndex((r) => dominates(r, p, second));
        return by < 0 ? `${name(k)}: nadie la domina, es del frente.` : `${name(k)}: la domina ${name(by)}.`;
      }),
      `Nota ${f}: ${w.map((x, k) => `${name(k)} = ${es(x)}`).join("; ")}. La menor es la de ${name(best)}.`,
    ],
  };
}

export const ALGORITHM_EXERCISES = [ALG_SORT, ALG_RECURRENCE, ALG_GREEDY_DP, ALG_MST, ALG_KNAPSACK, ALG_PARETO] as const;
