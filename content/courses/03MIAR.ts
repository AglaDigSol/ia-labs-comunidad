import type { Course } from "../../shared/courses/types.ts";
import type { SourceRef } from "../../shared/content/meta.ts";
import { subject, subjectLabel } from "../../shared/courses/subjects.ts";

// Pesos y mínimos de la evaluación. Se citan de la guía docente (sin copiar su texto). Si en tu edición
// cambian, corrígelos con un PR y actualiza `source`. Aquí la guía no pide un 5 de media en el portafolio:
// pide un mínimo en cada actividad (menos en el foro), así que `portfolioMin100` es 0.
const GUIA: SourceRef = { citation: "Guía docente de 03MIAR", academicYear: "2026-2027", checkedOn: "2026-12-22" };

export const MIAR03: Course = {
  meta: {
    subject: subjectLabel("03MIAR", "long"),
    topic: "Evaluación",
    level: "máster",
    language: "es",
    author: "Comunidad IA Labs",
    license: "CC-BY-4.0",
    source: "Guía docente de 03MIAR (2026-2027), citada",
    updated: "2026-12-22",
  },
  id: "03MIAR",
  name: subject("03MIAR").name,
  examWeightPct: 40,
  portfolioMin100: 0,
  notes: [
    "El proyecto tiene también un examen propio, el mismo día del final, con una nota mínima de 3,0.",
    "El foro no se puede recuperar en la segunda convocatoria.",
  ],
  components: [
    { id: "foro", label: "Foro", weightPct: 10, isExam: false, source: GUIA },
    { id: "retos", label: "Retos de programación (AG1 a AG3)", weightPct: 10, isExam: false, min100: 500, source: GUIA },
    { id: "articulo", label: "Análisis de un artículo científico", weightPct: 10, isExam: false, min100: 500, source: GUIA },
    { id: "proyecto", label: "Proyecto de programación", weightPct: 30, isExam: false, min100: 500, source: GUIA },
    { id: "exam", label: "Examen final (test)", weightPct: 40, isExam: true, min100: 500, source: GUIA },
  ],
};
