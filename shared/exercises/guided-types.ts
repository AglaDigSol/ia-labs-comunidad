// Tipos del banco que se practican con los pasos guiados (shared/exercises/guided.ts): para cada id, la
// función que monta el enunciado, los pasos y la solución de una instancia. La vista es una sola
// (src/features/labs/exercises/guided-views.tsx).
import { ALG_SORT, sortGuided, ALG_RECURRENCE, recurrenceGuided, ALG_GREEDY_DP, stampsGuided, ALG_MST, mstGuided, ALG_KNAPSACK, knapsackGuided, ALG_PARETO, paretoGuided } from "./algorithms.ts";
import { CALC_ABS_EXTREMES, extremesGuided } from "./calculus-extremes.ts";
import { choleskyGuided, LINALG_CHOLESKY, LINALG_LINEAR_MAP, LINALG_LU, LINALG_QR, LINALG_SVD, linearMapGuided, luGuided, qrGuided, svdGuided } from "./factorizations.ts";
import type { GuidedExercise } from "./guided.ts";
import { axesGuided, dataShapeGuided, overflowGuided, PY_DATA_SHAPE, PY_NUMPY_AXES, PY_OVERFLOW } from "./numpy-shapes.ts";
import { SUP_SCALE, scaleGuided, SUP_OUTLIERS, outliersGuided, SUP_IMPUTE, imputeGuided, SUP_VALIDATION, validationGuided, SUP_FIT, fitGuided, SUP_CONFUSION, confusionGuided, SUP_REGRESSION, regressionGuided, SUP_KNN, knnGuided } from "./supervised.ts";
import { changeBasisGuided, coordsGuided, einsteinGuided, LINALG_CHANGE_BASIS, LINALG_COORDS, LINALG_EINSTEIN, LINALG_OUTER, outerGuided } from "./tensors.ts";
import type { ExerciseType } from "./types.ts";

export type GuidedType<I> = { type: ExerciseType<I>; guided: (inst: I) => GuidedExercise };
const g = <I,>(type: ExerciseType<I>, guided: (inst: I) => GuidedExercise): GuidedType<unknown> => ({ type, guided } as GuidedType<unknown>);

export const GUIDED_TYPES: readonly GuidedType<unknown>[] = [
  g(LINALG_EINSTEIN, einsteinGuided),
  g(LINALG_OUTER, outerGuided),
  g(LINALG_COORDS, coordsGuided),
  g(LINALG_CHANGE_BASIS, changeBasisGuided),
  g(LINALG_LU, luGuided),
  g(LINALG_CHOLESKY, choleskyGuided),
  g(LINALG_QR, qrGuided),
  g(LINALG_SVD, svdGuided),
  g(LINALG_LINEAR_MAP, linearMapGuided),
  g(CALC_ABS_EXTREMES, extremesGuided),
  g(PY_DATA_SHAPE, dataShapeGuided),
  g(PY_NUMPY_AXES, axesGuided),
  g(PY_OVERFLOW, overflowGuided),
  g(ALG_SORT, sortGuided),
  g(ALG_RECURRENCE, recurrenceGuided),
  g(ALG_GREEDY_DP, stampsGuided),
  g(ALG_MST, mstGuided),
  g(ALG_KNAPSACK, knapsackGuided),
  g(ALG_PARETO, paretoGuided),
  g(SUP_SCALE, scaleGuided),
  g(SUP_OUTLIERS, outliersGuided),
  g(SUP_IMPUTE, imputeGuided),
  g(SUP_VALIDATION, validationGuided),
  g(SUP_FIT, fitGuided),
  g(SUP_CONFUSION, confusionGuided),
  g(SUP_REGRESSION, regressionGuided),
  g(SUP_KNN, knnGuided),
];

const BY_ID = new Map(GUIDED_TYPES.map((t) => [t.type.id, t.guided]));

/** El ejercicio guiado de una instancia de un tipo guiado (null si el tipo no lo es). */
export const guidedExercise = (id: string, inst: unknown): GuidedExercise | null => BY_ID.get(id)?.(inst) ?? null;
