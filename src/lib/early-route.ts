// La página pedida empieza a bajar al arrancar, mientras React se prepara. Sin esto se pide después de pintar el
// marco de la app, y en Laboratorios en dos pasos seguidos (el área y luego el laboratorio). import() no repite la
// descarga: cuando la ruta la necesite usará esta misma. Si falla, el error lo da la ruta, como siempre.
declare const __LABS_COMUNIDAD__: boolean | undefined;
declare const __LABS_PYTHON__: boolean | undefined;

const LABS: Record<string, () => Promise<unknown>> = {
  simbolos: () => import("../features/labs/symbols/SymbolsPage.tsx"),
  logica: () => import("../features/labs/logic/LogicLabPage.tsx"),
  predicados: () => import("../features/labs/predicates/PredicatesLabPage.tsx"),
  conjuntos: () => import("../features/labs/sets/SetsLabPage.tsx"),
  combinatoria: () => import("../features/labs/combinatorics/CombinatoricsLabPage.tsx"),
  boole: () => import("../features/labs/boole/BooleLabPage.tsx"),
  "algebra-lineal": () => import("../features/labs/linalg/LinearAlgebraLabPage.tsx"),
  calculo: () => import("../features/labs/calculus/CalculusLabPage.tsx"),
  probabilidad: () => import("../features/labs/probability/ProbabilityLabPage.tsx"),
  markov: () => import("../features/labs/markov/MarkovLabPage.tsx"),
  ejercicios: () => import("../features/labs/exercises/ExercisesPage.tsx"),
  ...((typeof __LABS_PYTHON__ === "boolean" ? __LABS_PYTHON__ : true)
    ? { python: () => import("../features/labs/python/PythonLabPage.tsx") }
    : {}),
};

// El Inicio no está: medido, adelantarlo retrasa su primera pintura.
const AREAS: Record<string, () => Promise<unknown>> = {
  laboratorios: () => import("../features/labs/labs.tsx"),
  calendario: () => import("../features/calendar/CalendarPage.tsx"),
  flashcards: () => import("../features/cards/CardsRoutes.tsx"),
  notas: () => import("../features/grades/GradesPage.tsx"),
  // Con __LABS_COMUNIDAD__ = false (sitio público) este import desaparece del build, como el de config.ts.
  ...((typeof __LABS_COMUNIDAD__ === "boolean" ? __LABS_COMUNIDAD__ : true)
    ? { comunidad: () => import("../features/community/CommunityPage.tsx") }
    : {}),
};

/** Los imports de una dirección: `pathname` completo y la base del sitio («/» o «/labs/»). */
export function routeImports(pathname: string, base: string): Array<() => Promise<unknown>> {
  const [area = "", lab = ""] = pathname.slice(base.length).split("/");
  const page = Object.hasOwn(AREAS, area) ? AREAS[area] : undefined;
  if (!page) return [];
  if (area !== "laboratorios") return [page];
  const labPage = lab === "" ? LABS.simbolos : Object.hasOwn(LABS, lab) ? LABS[lab] : undefined;
  return labPage ? [page, labPage] : [page];
}

export function startRoute(pathname: string = location.pathname, base: string = import.meta.env.BASE_URL): void {
  for (const load of routeImports(pathname, base)) load().catch(() => {});
}
