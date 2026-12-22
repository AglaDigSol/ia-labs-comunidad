import type { Course } from "../../shared/courses/types.ts";
import type { SourceRef } from "../../shared/content/meta.ts";
import { subject, subjectLabel } from "../../shared/courses/subjects.ts";

// Pesos y mínimos de la evaluación. Se citan de la guía docente (sin copiar su texto). Si en tu edición
// cambian, corrígelos con un PR y actualiza `source`. Aquí la guía no pide un 5 de media en el portafolio:
// pide un mínimo en cada actividad (menos en el foro), así que `portfolioMin100` es 0.
const GUIA: SourceRef = { citation: "Guía docente de 05MIAR", academicYear: "2026-2027", checkedOn: "2026-12-22" };

export const MIAR05: Course = {
  meta: {
    subject: subjectLabel("05MIAR", "long"),
    topic: "Evaluación",
    level: "máster",
    language: "es",
    author: "Comunidad IA Labs",
    license: "CC-BY-4.0",
    source: "Guía docente de 05MIAR (2026-2027), citada",
    updated: "2026-12-22",
  },
  id: "05MIAR",
  name: subject("05MIAR").name,
  examWeightPct: 40,
  portfolioMin100: 0,
  notes: [
    "La prueba final es la media de dos partes, test y script, que pesan igual. Hace falta un 3,5 en cada una para hacer la media: escribe aquí la media.",
    "El foro no se puede recuperar en la segunda convocatoria.",
  ],
  components: [
    { id: "foro", label: "Debate en el foro", weightPct: 10, isExam: false, source: GUIA },
    { id: "weka", label: "Actividad con Weka", weightPct: 10, isExam: false, min100: 500, source: GUIA },
    { id: "vision", label: "Proyecto de visión por computador", weightPct: 20, isExam: false, min100: 500, source: GUIA },
    { id: "test-lab", label: "Test del laboratorio virtual", weightPct: 20, isExam: false, min100: 500, source: GUIA },
    { id: "exam", label: "Prueba final (test y script)", weightPct: 40, isExam: true, min100: 500, source: GUIA },
  ],
};
