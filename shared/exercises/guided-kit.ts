// Piezas comunes de los ejercicios guiados de 03MIAR y 05MIAR: matrices de una fila con enteros o
// fracciones, números escritos en español y fracciones con desarrollo decimal exacto.
import type { Matrix } from "../linalg/matrix.ts";
import { formatFrac, frac, type Frac } from "../rational.ts";

export const ALL_LEVELS = ["básico", "medio", "avanzado"] as const;

/** Entero o fracción a/b. */
export const q = (n: number, d = 1): Frac => frac(BigInt(n), BigInt(d));
/** Matriz de una fila (la respuesta «números en orden»). */
export const row = (xs: readonly number[]): Matrix => [xs.map((x) => q(x))];
export const fracRow = (xs: readonly Frac[]): Matrix => [[...xs]];

/** ¿Se escribe con pocos decimales exactos? (denominador 2^a·5^b y como mucho `max`). */
export function tidy(x: Frac, max = 100n): boolean {
  let d = x.d;
  while (d % 2n === 0n) d /= 2n;
  while (d % 5n === 0n) d /= 5n;
  return d === 1n && x.d <= max;
}

/** Número en español: «−3», «0,25» si el decimal es exacto; si no, la fracción «2/3». */
export function es(x: Frac | number): string {
  if (typeof x === "number") return String(x).replace("-", "−").replace(".", ",");
  if (tidy(x, 10000n)) return String(Number(x.n) / Number(x.d)).replace("-", "−").replace(".", ",");
  return formatFrac(x).replace("-", "−");
}

/** Lista de datos separados por «;» (la coma es la decimal). */
export const listText = (xs: readonly (Frac | number)[]) => xs.map(es).join("; ");
export const total = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
