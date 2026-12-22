# IA Labs · Comunidad

Laboratorios interactivos para estudiar el Máster en Inteligencia Artificial: simbología matemática, lógica
proposicional y de predicados, combinatoria y complejidad, cadenas de Markov, álgebras de Boole, álgebra lineal y tensores, cálculo y descenso de gradiente, probabilidad y distribuciones, calendario de clases con tu zona horaria, flashcards con repaso espaciado y una
calculadora de notas.

> **Proyecto comunitario de estudiantes del Máster en IA. No oficial ni afiliado a la Universidad Internacional de Valencia (VIU).**

La app funciona entera en el navegador: no hay servidor, ni cuentas, ni cookies, ni analítica. Lo que guardas
(flashcards, notas, preferencias) vive en el `localStorage` de tu navegador y puedes llevártelo con
«Ajustes → Exportar mis datos».

## Qué incluye

| Módulo | Qué hace | Interruptor |
| --- | --- | --- |
| Inicio | Qué viene ahora: «Continuar» (la última pestaña de Laboratorios o el último ejercicio del banco, con su tipo, nivel y semilla), el repaso de hoy de las flashcards y la próxima clase y la próxima entrega del calendario (si sus módulos están encendidos), con la hora de España y la tuya. Una tarjeta «Comunidad» opcional (`VITE_COMMUNITY_URL`; sin ella, no aparece). Una dirección que no existe muestra «Página no encontrada», con enlaces al inicio y a los laboratorios. | siempre activo |
| Simbología | Diccionario de símbolos (lógica, conjuntos, Boole, álgebra lineal, cálculo, combinatoria y probabilidad, y notación general) con búsqueda por nombre, símbolo o nombre de Python (`np.sum`, `math.factorial`…), fichas KaTeX, «lectura en clase» con voz (Web Speech) y el equivalente en Python/NumPy como texto. | siempre activo |
| Lógica | Tablas de verdad (también paso a paso, una subfórmula cada vez) que se rellenan con el ratón o con el teclado (V/F o 1/0, flechas, Supr), comparar dos fórmulas, FND/FNC y el espacio F₁. | siempre activo |
| Predicados | Evaluar fórmulas con ∀ y ∃ en un dominio finito (extensiones con casillas, paso a paso por instancias, testigos y contraejemplos), negar paso a paso con las leyes de la negación, comprobado en cada línea, y traducir frases a fórmulas. | siempre activo |
| Conjuntos | Diagramas de Venn de 2 y 3 conjuntos (sombrear la expresión o calcularla con elementos) con «Supuestos» (A ⊆ B, A ∩ C = ∅…: las regiones vacías por hipótesis se marcan aparte y, con dos conjuntos, se pueden dibujar anidados o separados; la expresión y los supuestos se recuerdan en el dispositivo), igualdades demostradas paso a paso con una ley por línea, «¿Son iguales?» con contraejemplo, «Relaciones» (⊆, ⊂, ⊇, =, ≠: ¿siempre cierta, nunca cierta o depende?, con contraejemplo dibujado), problemas de inclusión–exclusión y conjunto de partes y producto cartesiano. | siempre activo |
| Combinatoria | «¿Qué fórmula es?»: problemas de recuento con una guía para decidir (¿importa el orden?, ¿se repiten?, ¿se usan todos?), el modelo (Pₙ, PR, V, VR, C o CR) y el número, los dos comprobados, con la respuesta escrita como en el examen (coma decimal, sin separador de miles); calculadora guiada con enteros exactos; funciones por cardinal (¿puede o es necesariamente inyectiva, sobreyectiva, biyectiva? ¿tiene inversa? ¿cuántas hay?), y complejidad: orden O grande de pseudocódigo y de costes, con cuatro opciones a)–d), y verdadero o falso sobre P, NP y NP-completo. | siempre activo |
| Álgebra de Boole | ¿Es un álgebra de Boole? (axiomas B1–B5 sobre estructuras finitas, tablas y diagrama de Hasse), simplificación paso a paso con leyes, comprobada en cada línea, puertas y circuitos (circuito → función, función → circuito con solo NAND o solo NOR, y las siete puertas) los espacios F₁ y F₂, y mapas de Karnaugh de 2 a 4 variables con las formas Σm y ΠM. ⊕ es la suma, no el XOR (que se escribe ⊻). | siempre activo |
| Álgebra lineal | Gauss-Jordan paso a paso (eliges cada operación elemental o escribes la matriz siguiente, y se comprueba antes de seguir; luego clasificas el sistema con Rouché–Frobenius y escribes su solución, también paramétrica), producto, determinante, rango e inversa celda a celda, independencia lineal y bases, autovalores y autovectores (comprobados con Av = λv), transformaciones del plano dibujadas con sus direcciones propias rango y dimensión de un tensor con la terminología del curso (frente a `ndim` y `shape`) y formas de tensores con las reglas de NumPy (emisión, `@`, `sum(axis)`, `reshape`, `.T`); «Propiedades y teoría»: propiedades del determinante, verdadero o falso sobre matrices regulares, simétricas, definidas positivas y diagonalizables, normas y sistemas tipo test. Con fracciones exactas. | siempre activo |
| Cálculo | Derivadas paso a paso (escribes cada línea y eliges la regla: suma, factor constante, producto, cociente, potencia, cadena o derivadas elementales; cada línea se comprueba en muchos puntos y se avisa si la regla no encaja), o solo el resultado; recta tangente con f y f′ dibujadas y tu recta encima; primitivas (comprobadas derivándolas, con + C) e integrales definidas con sumas de Riemann; derivadas parciales, gradiente y curvas de nivel con flechas, y puntos críticos clasificados con la hessiana; descenso de gradiente en una y dos variables (α, punto de partida, iteraciones, momento y Adam; Rosenbrock, valle alargado, varios mínimos y punto de silla) y los primeros pasos a mano, y adónde converge desde cada punto; «Límites y continuidad»: funciones a trozos, L'Hôpital, dominio y bisección; regla de la cadena en varias variables (también con la jacobiana), puntos críticos tipo test e integración por partes. | siempre activo |
| Probabilidad | Árbol de probabilidad total y Bayes que rellenas casilla a casilla (ramas que faltan, productos, P(C) y P(Aᵢ \| C)), tabla de contingencia 2×2 con P(A \| B), P(B \| A) e independencia, condicionada con un dado (opciones a–d), independencia con P(A), P(B) y un dato más (selecciona la o las correctas), distribuciones discretas (Bernoulli, binomial, geométrica, Poisson y uniforme: diagrama de barras con la función de distribución, tabla, media y varianza, y práctica con historias: qué distribución es, P(X = k), P(X ≥ k), E[X] y Var(X)), tabla de un juego con dados o monedas (equilibrados o trucados) y su esperanza, penalización justa por fallo en un test, E[XY] con independientes y simulación con semilla de la frecuencia relativa. Fracciones exactas; las respuestas se aceptan como fracción o redondeadas a dos decimales con coma, como en el examen. | siempre activo |
| Markov | Racionales exactos, validador de matrices estocásticas, evolución vₙ, distribución estacionaria π y problema inverso. | siempre activo |
| Ejercicios | Banco de ejercicios generados al momento, por tema y nivel (básico, medio, avanzado): tablas de verdad, clasificar, equivalencias, FND/FNC y formalizar frases («es suficiente», «solo si», «a menos que», «ni… ni…»); evaluar y negar con cuantificadores, negar frases en lenguaje natural y predicados sobre ℕ, ℤ, ℚ y ℝ; Venn, igualdades, relaciones entre conjuntos con supuestos (cuál es siempre cierta o siempre falsa), inclusión–exclusión, partes y producto; problemas de combinatoria, ¿qué modelo es?, funciones por cardinal, complejidad de un algoritmo y P y NP; Σm y ΠM, Karnaugh y simplificar con leyes; Gauss-Jordan, determinante, producto, inversa, sistemas, independencia, autovalores y formas de tensores; convenio de suma de Einstein (índices mudos y libres, sumandos y componentes), producto tensorial y contracción, coordenadas en otra base (también escalada, y las covariantes), un operador en una base nueva (D = C⁻¹AC, comprobada con la traza), matriz de una aplicación lineal, y las factorizaciones LU, Cholesky (con los menores principales), QR por Gram-Schmidt y valores singulares, paso a paso; derivadas por reglas, recta tangente, primitivas, integrales definidas, gradiente, puntos críticos con la hessiana, pasos de descenso de gradiente y extremos absolutos en [a, b]; probabilidad total y Bayes (también contada con porcentajes), condicionada con un dado, condicionada e independencia, binomial, geométrica, esperanza de un juego con un dado trucado, penalización en un test y E[XY] con independientes; distribución tras n pasos, distribución estacionaria, clasificación de estados (absorbente, recurrente, transitorio) y probabilidad de absorción con N = (I − Q)⁻¹ en cadenas de Markov generadas al azar; y teoría con el formato del examen: funciones a trozos, L'Hôpital, dominio, bisección, regla de la cadena (también con la jacobiana), cuencas del descenso, críticos tipo test, integración por partes, propiedades del determinante, verdadero o falso sobre matrices, normas, rango y dimensión de tensores y sistemas tipo test. Cada ejercicio usa la práctica de su laboratorio, va en la URL (se puede compartir o repetir) y cuenta en el progreso. La lista se filtra por tema y por nivel, con el recuento de tipos por nivel, y empieza por «Continúa donde lo dejaste» (el último tipo, nivel y semilla). Arriba, el **Simulacro de examen (02MIAR)**: ver [Simulacro de examen](#simulacro-de-examen-02miar). En el tema **Python (01MIAR)**, siempre (no necesitan Python en el navegador): la forma y el rango de un audio, una imagen o un vídeo como array (NumPy/PIL frente a PyTorch y el lote), la forma tras `np.expand_dims`, `np.squeeze` o un índice o corte, y el desbordamiento de `int8` y `uint8`. En **Algoritmos de optimización (03MIAR)**: seguir una ordenación a mano, el orden de un divide y vencerás, voraz frente a programación dinámica, árbol de recubrimiento mínimo (Kruskal y Prim), la mochila y el frente de Pareto. En **Aprendizaje supervisado (05MIAR)**: normalizar y estandarizar, valores anómalos con cuartiles, rellenar huecos, repartir filas y contar modelos, subajuste y sobreajuste, matriz de confusión y sus métricas, MAE, MSE, RMSE y R², y los vecinos más cercanos. Con Python encendido, también ejercicios de Python de 01MIAR (temas 1 a 13: de los tipos de datos a NumPy, pandas, gráficos y generadores) corregidos en el navegador y «¿Qué imprime?» (ver [Ejercicios de Python](#ejercicios-de-python)), y el [Simulacro de examen (01MIAR)](#simulacro-de-examen-01miar). | siempre activo |
| Calendario | Clases y entregas en hora de España y en la tuya, aviso de cambio de hora, «Mis grupos» (grupo de prácticas y franja de examen de cada materia, que filtran la lista, «Lo próximo» y el inicio) y calendario `.ics` suscribible, también solo con tus grupos. | `calendario` |
| Flashcards | Repaso espaciado SM-2 con mazos generados desde el diccionario y mazos propios con KaTeX. | `flashcards` |
| Notas | Calculadora de notas: nota ponderada, mínimo de 5,0 por bloque (o por actividad, en 03MIAR y 05MIAR), nota necesaria en el examen y menciones. Orientativa, no oficial. | `calculadora` |
| Python (opcional) | Pestaña de Laboratorios, tras «Ejercicios»: Python 3.12 en el navegador con Pyodide (numpy, pandas, matplotlib, seaborn, scikit-learn…), plantillas de 01MIAR, archivos propios, `%timeit`, borradores y «Ejecutar paso a paso». Ver [Python (opcional)](#python-opcional). | `python` (apagado) |

Los módulos opcionales se activan o desactivan en [`src/config.ts`](src/config.ts):

```ts
export const config = {
  modules: { calendario: true, flashcards: true, calculadora: true, comunidad: false, python: false },
} as const;
```

Si pones uno a `false`, desaparece de la navegación y de las rutas (y del inicio), y su código no llega a descargarse.
`python` viene apagado y también se enciende sin tocar el código, al construir: `LABS_PYTHON=1 npm run build`.
`comunidad` (preguntas, recursos y novedades entre estudiantes) también viene apagado: necesita un servicio
`/api/community` que no forma parte de este repositorio. Un despliegue que lo tenga la enciende al construir, sin tocar
el código: `LABS_COMUNIDAD=1 npm run build` (o `--build-arg LABS_COMUNIDAD=1` con Docker). Apagada, su código no entra en
`dist/` ni en el service worker, y Ajustes no muestra «Identidad en la Comunidad».

**Rutas.** `/` es el inicio; `/laboratorios/<pestaña>` (`/laboratorios` abre Simbología), `/calendario`, `/flashcards`,
`/notas` y `/ajustes`. Cualquier otra, también dentro de `/laboratorios/`, muestra «Página no encontrada». En el móvil, la
barra inferior usa nombres cortos fijos que caben a 390 px: Inicio, Labs, Agenda, Tarjetas, Notas y Ajustes.

### Modo «Comprueba tu respuesta»

Los laboratorios están pensados para **comprobar y entrenar, no para resolver**. Donde la app calcula un resultado
(tabla de verdad, clasificación, equivalencia, evolución de Markov, π, u₀, axiomas B1–B5, simplificaciones, pasos de Gauss-Jordan, determinantes, inversas, autovalores, derivadas, primitivas, integrales, gradientes, puntos críticos, pasos de descenso de gradiente, recuentos de combinatoria, órdenes O grande, la función de
un circuito, las tablas de F₁ o una expresión para una función de F₂), la vista por defecto te pide tu resultado,
lo corrige y te da pistas paso a paso. La solución completa queda detrás de «Ver la solución completa», con un aviso
de integridad. El explorador de F₁ ya funcionaba así (rellenas la tabla y pulsas «Comprobar»). La tabla de verdad
se puede hacer paso a paso: cada columna intermedia se comprueba y se bloquea antes de añadir la siguiente. Los
visualizadores, como «Función → circuito», enseñan el resultado directamente porque no hay nada que adivinar.

### Rellenar con el teclado

Las tablas de verdad («Paso a paso» y «Solo el resultado»), las instancias de predicados y «Cambiar su valor» del mapa
de Karnaugh se rellenan también con el teclado, sin cambiar nada con el ratón ni en el móvil:

| Tecla | Qué hace |
| --- | --- |
| `V`, `T` o `1` | Verdadero (1 en el formato 1/0) |
| `F` o `0` | Falso |
| `X` o `-` | Indiferencia (solo en el mapa de Karnaugh) |
| `Retroceso` o `Supr` | Deja la casilla vacía |
| `Espacio` o `Intro` | Cambia el valor como un clic (? → V → F → ?) |
| `↑` `↓` / `←` `→` | Fila anterior o siguiente / otra columna editable |
| `Inicio` / `Fin` | Primera / última fila |
| `Re Pág` / `Av Pág` | 8 filas arriba / abajo |

Al escribir un valor, el foco baja a la fila siguiente de la misma columna («Avanzar al escribir», en el desplegable
«Atajos de teclado»; se recuerda en el dispositivo con la clave `gridAdvance` de los laboratorios). Cada tabla es una
sola parada del tabulador; la tabla lleva `role="grid"` para que los lectores de pantalla pasen al modo de foco, cada
casilla dice su fila, su columna y su valor, y los atajos van en `aria-describedby`. En el diagrama de Venn, `V`/`1`
marca una región y `F`/`0`/`Supr` la desmarca. No hay «rellenar todo»: la práctica es pensar cada fila.

### Simulacro de examen (02MIAR)

En «Ejercicios», la tarjeta **Simulacro de examen (02MIAR)** abre `…/ejercicios/simulacro` (sin pestaña propia): un
examen como el final de «Matemáticas para la IA», con preguntas nuevas generadas por el banco de ejercicios. **Es un
simulacro para practicar; no es el examen oficial ni lo sustituye**, y no contiene preguntas de exámenes reales.

- **Modos.** «Completo»: 20 preguntas en 2 horas, como el examen de 2025-26. «Rápido»: 10 preguntas en 1 hora. «Por
  temas»: eliges los bloques (lógica proposicional, predicados, conjuntos y funciones, combinatoria, complejidad,
  límites, derivadas, integrales, puntos críticos, descenso de gradiente, álgebra lineal, probabilidad y cadenas de
  Markov, que solo sale aquí), el número de
  preguntas (1–30) y el tiempo (5–180 min). Orden por bloques, como el examen, o barajado.
- **Preguntas.** Opción múltiple con cuatro opciones a)–d) y una sola correcta, o respuesta numérica: un entero
  exacto, sin separador de miles, o un decimal con coma redondeado a dos decimales (2/3 → 0,67; vale también el valor
  exacto y, con aviso, el punto decimal). Unas 3/5 son de opción múltiple. Los niveles son sobre todo «medio», con algo
  de «básico» y de «avanzado».
- **Durante el examen.** Una pregunta por pantalla, navegador de preguntas (contestada, pendiente, marcada para
  revisar), «Marcar para revisar», anterior y siguiente. Sin pistas, sin «Comprobar» y sin soluciones. El reloj no se
  para: se guarda la hora de inicio, así que sobrevive a recargar la página; avisa (para lectores de pantalla) cada
  15 minutos, a los 5 y en el último, y a 0 entrega solo. «Entregar» pide confirmación y lista las preguntas sin
  contestar.
- **Nota.** Cada pregunta vale 10/N. Sin penalización por defecto (no se ha visto en el examen); con «Penalización por
  fallo», un fallo de opción múltiple resta un tercio del valor de la pregunta (contestar al azar entre cuatro opciones
  vale 0 de media; una numérica mal no resta) y la nota nunca baja de 0.
- **Resultados.** Nota sobre 10, tiempo, desglose por bloques (barras con su texto) y, pregunta a pregunta, tu
  respuesta, la correcta y la solución razonada, con «Practicar este tipo», que abre el mismo ejercicio en el banco
  (`?t=&n=&s=`). «Repetir este simulacro» (misma semilla), «Nuevo simulacro» e «Imprimir».
- **Historial.** Los intentos entregados (fecha, modo, nota y bloques; los cinco últimos, con sus respuestas) y el que
  está en curso, que se retoma al volver. Se guardan en la clave `exam` de los laboratorios (`ia-labs.exam.v1` en
  localStorage), se validan al leer y viajan en «Exportar mis datos».
- **En la URL.** `?modo=completo|rapido|temas&s=<semilla>` (y `temas`, `n`, `min`, `orden=barajado`, `pen=1`): el
  mismo enlace da el mismo examen.

Cada pregunta sale de un tipo del banco con un adaptador (`shared/exam/adapters/`) que la convierte en pregunta de
examen con las respuestas y correcciones de los motores; los tipos interactivos dan una sola pregunta (por ejemplo, en
cuántas filas es verdadera una fórmula, o cuántos puntos críticos tiene f y de qué tipo). `examTypeSummary()` lista el
mapa completo. Python y Álgebra de Boole no entran.

## Ejecutar en local

Necesitas Node.js 22.18 o superior.

```sh
npm ci --ignore-scripts
npm run dev          # http://localhost:5173
npm test             # vitest
npm run typecheck
npm run lint:install && npm run lint
npm run build        # genera dist/
```

Las pruebas de los ejercicios de Python ejecutan el código con el `python3` del sistema (3.12 o superior) y se saltan
si no lo hay. Las de los temas 8 a 13 necesitan además numpy y pandas, y las de gráficos, matplotlib y seaborn (con
`pip install numpy pandas matplotlib seaborn` en un entorno virtual): sin ellos se saltan solas. Con las mismas
versiones que Pyodide 0.27.7 (numpy 2.0.2, pandas 2.2.3, matplotlib 3.8.4 y seaborn 0.13.2) la prueba es la más fiel;
son las que instala la CI (con Python 3.12), así que allí no se salta ninguna. Las del simulacro de 01MIAR también
usan ese `python3`: las soluciones de referencia de cada examen generado sacan un 10 y pasan los `assert` a la vista.

## Generar `dist/`

```sh
npm ci --ignore-scripts
npm run build                      # VITE_BASE=/ por defecto
VITE_BASE=/labs/ npm run build     # si el sitio va en una subcarpeta
VITE_GUIDES_URL=https://… npm run build   # enlace «Guías de estudio» (opcional)
VITE_COMMUNITY_URL=https://… npm run build   # tarjeta «Comunidad» del inicio (opcional)
```

`npm run build` hace `vite build` y después `node scripts/build-ics.ts dist`, que añade `calendario.ics`,
`calendario-<materia>.ics`, los `.ics` filtrados por grupo y franja (ver [Calendario suscribible](#calendario-suscribible))
y `calendario.json`; `scripts/vendor-pyodide.ts`, que solo hace algo con Python encendido; y
`scripts/check-python.ts`, que comprueba que Pyodide no está en el chunk de entrada (y que no hay nada de Python si está
apagado). El resultado es una carpeta estática (unos 3,6 MB, con las fuentes de KaTeX y los iconos; unos 113 MB con
Python; más unos 2 MB de `.ics` filtrados, que no se precargan) que se sirve con cualquier servidor web.

### Instalable y sin conexión

La app se puede instalar (Añadir a pantalla de inicio en iPhone y iPad, Instalar en Chrome y Edge) y funciona sin
conexión:

- `public/manifest.json` (con extensión `.json`, no `.webmanifest`) e iconos oscuros con el color de acento en
  `public/icons/` (192 y 512 px, uno maskable y el de iOS de 180 px). Todo relativo a la base del sitio
  (`VITE_BASE`).
- `dist/sw.js`: un service worker escrito a mano, sin dependencias. Lo genera al construir
  `scripts/service-worker.ts` a partir de `scripts/sw-template.js`, con la versión y la lista de archivos del build.
  Precarga la app (index.html, chunks, estilos, fuentes woff2, manifiesto e iconos: unos 2,5 MB sin comprimir) y
  borra las versiones anteriores al activarse. Las rutas de la app sin conexión abren el index.html precargado;
  `calendario.json` va primero a la red y, sin ella, a la última copia.
- Con la pestaña Python, los archivos de Pyodide (`pyodide/`) y el worker no se precargan: se guardan la primera vez
  que se usan, así que tras cargar Python una vez con conexión también funciona sin ella.
- Su alcance es la carpeta donde está `sw.js`, es decir, la base del sitio. Se registra solo en el build (no en
  `npm run dev`) y nunca en una app anfitriona. La primera vez que la app queda disponible sin conexión aparece el
  aviso «Disponible sin conexión», que el inicio muestra después siempre.
- No cambia la CSP: el service worker cae en `script-src 'self'` y el manifiesto en `manifest-src 'self'`. El
  servidor solo tiene que servir `sw.js` sin caché (`Cache-Control: no-cache`) para que el navegador vea cada
  versión nueva; `deploy/nginx.conf` y `deploy/htaccess.example` ya lo hacen.

## Python (opcional)

La pestaña «Python» ejecuta Python 3.12.7 en el navegador con [Pyodide](https://pyodide.org) 0.27.7, en un worker: el
código, los archivos que subes y lo que escribe el programa no salen de tu dispositivo. Viene **apagada**, porque
publica unos 110 MB de paquetes junto al sitio.

### Encenderla

```sh
LABS_PYTHON=1 npm run build                                         # o python: true en src/config.ts
docker build --build-arg LABS_PYTHON=1 -t ia-labs-comunidad .       # Docker
```

`LABS_PYTHON=0` la apaga aunque `src/config.ts` diga `true`. Apagada no hay pestaña, ni ruta (un enlace viejo lleva a
Simbología), ni chunk, ni worker, ni `dist/pyodide/`, ni el tema «Python (01MIAR)» de «Ejercicios» (sus enunciados
tampoco van en el build).

Encendida, el build escribe `dist/pyodide/0.27.7/`: el núcleo, copiado de `node_modules/pyodide` (fijado por
`package-lock.json`); los paquetes de la distribución oficial (numpy, pandas, matplotlib, scipy, scikit-learn, Pillow,
nltk, BeautifulSoup, OpenCV, pytest, regex, lxml, statsmodels, wordcloud, micropip y todas sus dependencias), y
seaborn, folium, branca e ipytest, que Pyodide no trae, desde PyPI. Cada archivo se comprueba (tamaño y SHA-256) contra
[`pyodide-manifest.ts`](src/features/labs/python/pyodide-manifest.ts), el `pyodide-lock.json` del paquete y
[`packages.ts`](src/features/labs/python/packages.ts); si algo no cuadra, o no hay red, el build falla con un mensaje en
español. Los paquetes se descargan de jsDelivr (`PYODIDE_BASE_URL` para otro espejo) y, si no responde, de la release
oficial de GitHub (unos 390 MB; `PYODIDE_TARBALL=<ruta>` usa una ya descargada). Quedan en `.cache/pyodide/` (fuera de
git) para los siguientes builds. Detrás de un proxy, Node 22 necesita `NODE_USE_ENV_PROXY=1`. En `npm run dev` con
`LABS_PYTHON=1`, Vite sirve `/pyodide/` desde esa caché.

### Qué se descarga cada usuario

Nada hasta que abre la pestaña y pulsa «Cargar Python». Después, solo lo que su código importa (los tamaños incluyen las
dependencias que aún no tenga; el navegador los guarda en caché):

| Al pulsar «Cargar Python» / al importar | MB |
| --- | --- |
| Python (núcleo, 13,7 MB) y numpy (3,1 MB) | 16,8 |
| `pandas` | 6,5 |
| `matplotlib` | 9,9 |
| `seaborn` (con pandas y matplotlib) | 15,9 |
| `scipy` | 19,6 |
| `sklearn` (con scipy) | 26,1 |
| `statsmodels` (con scipy y pandas) | 57,3 |
| `cv2` (OpenCV) | 11,4 |
| `nltk` | 2,0 |

### Qué se puede hacer

- Plantillas: tipos de datos, control de flujo, funciones, generadores, ficheros, NumPy básico, vectorización, Min-Max,
  limpieza con pandas, pandas con tu CSV, gráficos con seaborn y PerceptronSimple. Son ejercicios genéricos para
  practicar; ninguna resuelve una actividad evaluable. La app solo ejecuta el código del editor al pulsar
  «Ejecutar código».
- Archivos: «Subir archivo» (CSV, TSV, TXT, JSON, MD e imágenes; 20 MB cada uno y 50 MB en total) los deja en la
  carpeta de trabajo, así que `open("datos.txt")` o `pd.read_csv("datos.csv")` funcionan sin ruta. Lo que escribe el
  código aparece en «Archivos» (también lo que está en carpetas, como `res/datos.csv`) para descargarlo o borrarlo.
- Órdenes mágicas: `%time`, `%timeit` (con `-n` y `-r`), `%%time` y `%%timeit` en la primera línea, y
  `%matplotlib inline` (sin efecto: los gráficos salen debajo). Las demás (`%pip`, `!ls`, `%%capture`…) dan un error que
  las nombra.
- `input()` lee las líneas de «Entrada para input()», escritas antes de ejecutar.
- «Detener» interrumpe Python si el sitio está aislado entre orígenes (ver cabeceras); si no, lo reinicia (se pierden
  las variables, no los archivos subidos ni los que escribió la app anfitriona).
- «Ejecutar paso a paso» sigue el código del editor línea a línea, como Python Tutor: la línea que se va a ejecutar,
  la pila de llamadas con las variables de cada función (si dos nombres son el mismo objeto, lo dice: «misma lista que
  x»), lo que devuelve cada función y lo impreso hasta ese paso. Se recorre con «Principio», «Anterior», «Siguiente»,
  «Final» o el deslizador, y el paso se anuncia al lector de pantalla. Solo traza tu código (no el de las bibliotecas),
  hasta 2000 pasos, 10 000 caracteres de salida y 5 s; al llegar a un límite se para y lo dice. No admite órdenes
  mágicas.

### Ejercicios de Python

Con la pestaña encendida, el tema **Python (01MIAR)** de «Ejercicios» suma veintidós tipos más, con tres niveles cada
uno. Cada ejercicio se genera con semilla (los datos de las pruebas cambian con «Siguiente ejercicio») y se corrige en
el navegador, con el mismo Python de la pestaña (que se descarga al pulsar «Comprobar» o «Cargar Python» si aún no está
en el dispositivo):

| Tipo | Tema | Qué se practica |
| --- | --- | --- |
| Variables, operadores y tipos | 1–2 | `//` y `%`, conversiones de unidades, IVA y descuentos, `int`/`float`/`str`, `bool` y años bisiestos |
| Cadenas: rebanadas y métodos | 2 | invertir y capicúas, contar vocales, iniciales, rebanadas, palabras y acrónimos |
| Listas, tuplas, diccionarios y conjuntos | 2 | contar apariciones, el más frecuente, agrupar, operaciones de conjuntos, tuplas y copias (mutabilidad) |
| if, for y while | 3 | `if`/`elif`/`else`, sumas con `range`, cifras con `while`, Collatz, `break` y `continue`, imprimir tablas |
| enumerate, zip y comprensiones | 3 | posiciones, numerar, emparejar, diferencias, comprensiones de listas y de diccionarios |
| Parámetros y valores devueltos | 4 | valores por defecto (y el mutable), `*args`, `**kwargs` y varios valores devueltos |
| Recursión, lambdas y sorted | 4 | funciones recursivas, `sorted` con `key`, funciones como valores y fábricas de funciones |
| Ficheros de texto y CSV | 5 | `with open`, contar líneas y palabras, escribir archivos y el módulo `csv` |
| ¿Qué imprime? | 1–4 | leer un fragmento corto y escribir exactamente su salida |
| Encuentra el bug | 4 | corregir una función sin cambiar su firma: comparaciones, rangos, el valor por defecto mutable, borrar mientras se recorre, alias de un diccionario y clausuras en un bucle |
| En una línea | 3 | reescribir un bucle con `if` anidados como un solo `return` con una comprensión (de lista o de diccionario, con dos `for`) |
| Clases y objetos | 6 | una clase con métodos y `ValueError`, herencia con `super()` y `__str__`, `__len__`, `__contains__` y `@property` |
| Python avanzado | 7 | `collections.Counter`, un decorador con `functools.wraps` y `heapq` (`merge`, `nsmallest`) |
| NumPy: matrices y máscaras | 8 | operaciones por columnas, `default_rng` con semilla, máscaras a `np.nan` y quitar columnas con NaN |
| Sistemas con NumPy | 8 | `np.linalg.solve`, comprobar con `np.allclose` y matrices singulares (`matrix_rank`) |
| pandas: fechas y cadenas | 9 | partir «Título - Año» (también por el último separador), `to_datetime` y `.dt.year`, `str.strip` y `str.lower` |
| pandas: agrupar y pivotar | 10 | porcentaje de nulos por columna, `groupby` con `size` y `sum`, y `pivot_table(aggfunc="count")` con `fillna(0)` |
| pandas: combinar | 10 | `merge(how="left")`, claves normalizadas, filas repetidas en la tabla de consulta y contar lo que no casa |
| Gráficos con requisitos | 11 | dispersión con `figsize`, dos `barplot` de seaborn con `hue` y `estimator="sum"`, y un gráfico de líneas por categoría |
| pandas: valores perdidos | 12 | `isna`, `dropna(axis=1, thresh=…)`, `interpolate` y rellenar los extremos (`bfill`, `ffill`) |
| pandas: limpiar y convertir | 12 | «ERROR» y «UNKNOWN» a NaN, `to_numeric(errors="coerce")`, el precio de cada artículo por moda y total = precio × cantidad |
| Generadores | 13 | `yield`, un generador sobre las filas de un DataFrame ordenadas y generadores que funcionan con un iterable infinito |

- **Ejercicio de código.** Escribes la función en el editor y pulsas «Comprobar». Cada caso se ejecuta en un espacio
  de nombres nuevo, con 2 s como mucho, y se compara con una solución de referencia: «Caso 2: incorrecto» enseña la
  llamada (por ejemplo, `es_bisiesto(1900)`) y lo que hizo tu código (`Tu resultado: True`, tu salida, tu archivo o el
  error con su línea), **nunca el valor esperado**. Algunos piden un requisito («usa una comprensión», «sin `if`»,
  «recursiva»), que se comprueba leyendo el código. En el tema 5, los archivos de cada caso se escriben en la carpeta
  de trabajo con la misma API de archivos de la pestaña y se borran al terminar.
- **Temas 6 a 13.** Los datos son sintéticos ([`shared/pydata/`](shared/pydata/index.ts): ventas sucias de una cafetería
  inventada, incidencias con coordenadas fuera de rango y su tabla de países, sensores con huecos y tablas pequeñas),
  deterministas con la semilla, y se escriben en la carpeta de trabajo de cada caso (`ejercicio/caso1/ventas.csv`…)
  con la misma API de archivos. Las tablas de pandas, las series y los arrays de NumPy se comparan con tolerancia y,
  si no coinciden, se dice por qué con lo que hizo tu código (la forma, las columnas, el tipo de una columna, el
  orden de las filas, dónde están tus NaN o el primer valor distinto y el tuyo). Los generadores se comparan por lo
  que producen y se comprueba que lo son (y que no empiezan antes de tiempo). En los gráficos se mira la figura que
  deja tu código: cuántos gráficos tiene, su `figsize`, si son de dispersión, barras o líneas, cuántas barras y de
  qué altura (así se comprueba `estimator="sum"`), los puntos, las líneas, la leyenda del `hue` y los títulos y los
  nombres de los ejes; cada requisito sale como «cumplida» o «no cumplida» con lo tuyo, y tu gráfico se ve debajo.
  pandas, matplotlib y seaborn se descargan la primera vez que compruebas uno de estos ejercicios.
- **«Dame una pista»** da pistas graduadas, de la idea al detalle, sin código. La solución de referencia solo se ve
  detrás de «Ver la solución completa».
- **«¿Qué imprime?»** no enseña la salida: al comprobar dice si coincide (sin contar los espacios del final) y, si
  no, la primera línea distinta y el botón «Ver paso a paso».
- Los enunciados son originales (no proceden de los cuadernos de la asignatura) y entrenan los temas, no resuelven la
  práctica ni el examen.

### Simulacro de examen (01MIAR)

Con la pestaña encendida, el botón **Simulacro de examen (01MIAR)** de la pestaña Python (y una tarjeta al principio
del tema «Python (01MIAR)» de «Ejercicios») abre `…/python/simulacro`, sin pestaña propia: el final de «Python para la
IA» como un cuaderno de Jupyter, con ejercicios nuevos generados con una semilla. **Es un simulacro para practicar; no
es el examen oficial ni lo sustituye**, y su contenido es original (ni enunciados ni datos salen de exámenes reales).

- **Qué entra.** Cinco ejercicios en 2 horas: cuatro cortos de 1,25 puntos, de familias distintas (encuentra el bug, en
  una línea, un algoritmo sin bibliotecas, un generador sobre las filas de una tabla, valores perdidos, cadenas a una
  tabla, matrices de NumPy con máscaras y sistemas con `np.linalg.solve`; nivel medio o avanzado), y un proyecto de
  datos de 5 puntos en 9 o 10 pasos (A, B, C…) sobre las ventas sucias o las incidencias de [`shared/pydata/`](shared/pydata/index.ts),
  que se alternan con la semilla: tokens a NaN, `to_numeric`, `dropna(subset=…)`, el precio por moda, total = precio
  × cantidad, fechas, rangos, `merge` por la izquierda y lo que no casa, `pivot_table` y figuras con requisitos (`figsize`,
  dispersión, dos `barplot` con `hue` y `estimator="sum"`, líneas por categoría). La semilla va en la URL (`?s=`): con
  el mismo enlace sale el mismo examen. Nada se ejecuta solo al abrirlo.
- **El cuaderno.** Celdas de enunciado, la celda «Tu solución AQUÍ» de cada ejercicio y paso (con el editor de los
  ejercicios), la de los import del proyecto y la «Test Use Case» con `assert` a la vista, de solo lectura. Todas se
  ejecutan en un kernel compartido, como Jupyter (lo que define una celda lo ven las siguientes): «Ejecutar celda»,
  «Ejecutar todo» (en orden, para en el primer error), «Reiniciar kernel» y «Detener». Las salidas: lo que se imprime,
  la última expresión (una tabla de pandas se pinta como tabla de texto recortada, nunca como HTML), la traza de los
  errores y las figuras. Los CSV están en la carpeta de trabajo con los nombres del enunciado. Reloj de 2 h que no se
  para (sobrevive a recargar), navegador de ejercicios y pasos, «Entregar» con confirmación y entrega automática a 0.
  Durante el intento no hay pistas, ni comprobaciones ocultas, ni soluciones.
- **La corrección**, al entregar, con el banco de pruebas de los ejercicios en el mismo Python: cada corto, con casos
  ocultos de otros datos y sus requisitos (proporcional a los casos, la mitad si falta un requisito, redondeado a
  0,25); cada paso, con el cuaderno de la persona hasta ese paso frente a la solución de referencia (proporcional a
  sus comprobaciones: cada valor y cada requisito de una figura cuenta una, redondeado a 0,25). Si un paso falla, se
  corrige también con la referencia de los anteriores y vale la mejor: un error arrastrado no se paga dos veces. Una
  celda sin tocar vale 0.
- **Resultados.** Nota sobre 10, puntos por ejercicio y por paso, qué comprobaciones ocultas fallaron (con lo que hizo
  tu código, nunca el valor esperado), tus figuras, la solución de referencia detrás de «Ver la solución completa»,
  «Practicar este tipo», «Repetir este simulacro», «Nuevo simulacro» e historial.
- **«Descargar como .ipynb»**, en blanco desde el inicio o con tu código desde los resultados (nbformat 4.5, kernel
  `python3`, Python 3.12), y **«Descargar los datos (.csv)»**: el cuaderno dice que los CSV van en su misma carpeta.
- Los intentos se guardan en la clave `pyexam` de los laboratorios (`ia-labs.pyexam.v1` en localStorage), aparte de los
  del simulacro de 02MIAR, se validan al leer y viajan en «Exportar mis datos»: el código de un intento tiene un
  límite de 10 000 caracteres y el historial (20 intentos) conserva el código de los tres últimos.

### Límites

- **Sin internet.** `urllib`, `requests`, `pyodide.http` o `nltk.download` no pueden salir del sitio (la CSP solo deja
  conectar con el propio origen). La app lo explica: descarga el archivo y súbelo con «Subir archivo».
- **Sin TensorFlow, Keras, PyTorch, JAX ni PyTomography**: no existen para el navegador. Para eso, Google Colab o un
  entorno local con Python 3.12.
- Un paquete que no está en la lista da `ModuleNotFoundError` con un aviso; no se instala nada desde PyPI en el
  navegador.
- La memoria es la de una pestaña del navegador (WebAssembly de 32 bits: unos 2 GB como mucho).

### Cabeceras

La CSP del documento no cambia (`script-src 'self'`). Pyodide compila WebAssembly dentro del worker, y un worker tiene
la CSP de la respuesta de su script: solo `assets/py.worker-*.js` recibe `script-src 'self' 'wasm-unsafe-eval'`
([`deploy/security-headers-wasm.conf`](deploy/security-headers-wasm.conf) en nginx, `FilesMatch` en Apache).
`'wasm-unsafe-eval'` permite compilar WebAssembly, no `eval` de JavaScript, y `connect-src 'self'` se mantiene. Además,
`/pyodide/` se sirve con `application/wasm` para los `.wasm` y caché inmutable (la carpeta lleva la versión).

COEP es opcional: con `Cross-Origin-Embedder-Policy: require-corp` en las dos cabeceras (`security-headers.conf` y
`security-headers-wasm.conf`), y el `Cross-Origin-Opener-Policy: same-origin` que ya se envía, el sitio queda aislado
y «Detener» interrumpe sin reiniciar. Sin COEP todo funciona igual.

Para probarlo de punta a punta: `node scripts/e2e-python.ts` (no va en la CI; necesita Playwright instalado aparte)
construye con `LABS_PYTHON=1`, sirve `dist/` con las cabeceras de `deploy/` y ejecuta código real en Chromium sin
interfaz.

## Desplegar en un subdominio propio

Ejemplo: `labs.tu-dominio.com`.

1. Crea el subdominio en tu DNS y apúntalo a tu servidor.
2. Activa HTTPS (Let's Encrypt o el proxy de Cloudflare). HSTS se envía siempre: no sirvas el sitio por HTTP.
3. Sube el contenido de `dist/` a la raíz del subdominio, o usa la imagen Docker.

### Opción A: `dist/` estático detrás de nginx

Copia [`deploy/nginx.conf`](deploy/nginx.conf), [`deploy/security-headers.conf`](deploy/security-headers.conf) y
[`deploy/security-headers-wasm.conf`](deploy/security-headers-wasm.conf) (la del worker de Python) a tu servidor,
cambia `root` y `listen` (y añade tu bloque TLS). Incluye el fallback SPA, caché inmutable en `/assets/` y
`/pyodide/`, los `.ics` como `text/calendar` con caché de 1 h, `sw.js` sin caché y todas las cabeceras.

### Opción B: `dist/` estático en Apache

Sube `dist/` y copia [`deploy/htaccess.example`](deploy/htaccess.example) como `.htaccess` en la misma carpeta. Si el
sitio va en una subcarpeta, añade `RewriteBase /labs/` y construye con `VITE_BASE=/labs/`.

### Opción C: Docker

```sh
docker build -t ia-labs-comunidad .
docker run -d --name ia-labs -p 8080:8080 --restart unless-stopped ia-labs-comunidad
```

El `Dockerfile` es multi-stage: compila con Node y sirve `dist/` con `nginx:alpine` en el puerto 8080. Pon delante tu
proxy con TLS (nginx, Caddy, Traefik o Cloudflare Tunnel). Para una subcarpeta usa `--build-arg VITE_BASE=/labs/`; para
la pestaña Python, `--build-arg LABS_PYTHON=1`.

### Cabeceras recomendadas

`deploy/nginx.conf` ya las envía:

| Cabecera | Valor |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self'; style-src-elem 'self'; style-src-attr 'unsafe-inline'; img-src 'self'; font-src 'self'; connect-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` |
| `Content-Security-Policy` del worker de Python (`assets/py.worker-*.js`) | la misma, con `script-src 'self' 'wasm-unsafe-eval'` |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `no-referrer` |
| `Permissions-Policy` | cámara, micrófono, geolocalización, pagos y sensores desactivados |
| `X-Robots-Tag` | `noindex, nofollow` |
| `Cache-Control` de `sw.js` | `no-cache` (el service worker; ver [Instalable y sin conexión](#instalable-y-sin-conexión)) |

Sobre la CSP:

- No hay scripts inline: el tema se aplica con `public/theme-init.js`, un fichero externo.
- `style-src-attr 'unsafe-inline'` es necesario porque KaTeX dibuja las fórmulas con atributos `style` y React aplica
  props de estilo. No permite elementos `<style>` ni scripts.
- Sin `<style>` en línea: Radix insertaría uno para bloquear el scroll del fondo con un diálogo abierto
  (`react-remove-scroll`) y otro para ocultar la barra de la lista de un selector. `vite/csp-safe-radix.mjs` (un
  plugin de Vite, exportado como `ia-labs-comunidad/vite`) redirige `react-remove-scroll` a `src/lib/remove-scroll.tsx`, que bloquea el scroll con una clase en
  `<html>` definida en `tokens.css`, y quita el `<style>` del selector (la regla también está en `tokens.css`). Si una
  versión nueva de Radix cambia ese código, el build falla en lugar de dejar errores de CSP en la consola.
- No se usa COEP (es opcional con la pestaña Python: ver [Cabeceras](#cabeceras) de Python).
- Los gráficos de matplotlib se dibujan en un `<canvas>`, así que `img-src` sigue sin `data:` ni `blob:`.

El sitio no aparece en buscadores: `<meta name="robots" content="noindex, nofollow">`, la cabecera `X-Robots-Tag` y
`robots.txt` con `Disallow: /`.

## Calendario suscribible

La app ofrece «Suscribirme» con la URL absoluta de `calendario.ics` (o de una materia), instrucciones para Google
Calendar, Apple y Outlook, y «Descargar .ics» para una importación puntual. Los `.ics` siguen RFC 5545: `VTIMEZONE`
Europe/Madrid, `TZID`, `UID` estables (`<id>@ia-labs-comunidad`), `DTSTAMP` y `SEQUENCE`. No llevan URL, descripciones
ni asistentes.

### Mis grupos y `.ics` filtrados

En «Mis grupos» cada persona elige, por materia, su grupo de prácticas (Todos, G1, G2, G3) y su franja de examen
(Todas, F1, F2). Solo aparecen los grupos y franjas que tienen los eventos de esa materia. La elección filtra la lista,
«Lo próximo», el aviso de cambio de hora y el «Próximo» del inicio; los eventos sin grupo ni franja se ven siempre. Se
guarda en la clave `pref/calGroups` del almacén (`{ "<materia>": { "grupo": "G2", "franja": "F1" } }`) y viaja en
«Exportar mis datos». Un valor desconocido se lee como «Todos» / «Todas». Mientras no se elija nada, cada materia toma
la elección global de antes (`pref/calGroup` y `pref/calSlot`, que se siguen aceptando al importar una copia).

El build genera además un `.ics` estático por elección:

- por materia: `calendario-<materia>-<G1|G2|G3|todos>-<F1|F2|todas>.ics` (11 por materia);
- de todas las materias, si hay como mucho 200 combinaciones: `calendario-todas-01MIAR-G2-F1-02MIAR-todos-todas.ics`
  (las materias por orden de código; hoy 143). Si hubiera más, solo los de cada materia.

«Todos / Todas» no genera fichero: es el `.ics` de siempre, que se mantiene para quien ya está suscrito. Con
`CALENDAR_ICS_KEY` todos llevan la clave detrás de `calendario` y siguen entrando en la regla
`calendario[A-Za-z0-9-]*\.ics`. `calendario.json` los describe en `filtrados` (`file`, `materia` o `"todas"`, y la
`seleccion` de cada materia), y «Suscribirme» enseña la URL de la elección actual: «Todas las materias con mis grupos»
y una por materia. Son calendarios fijos: si cambias de grupo, hay que suscribirse a la URL nueva. El `UID` y el
`SEQUENCE` de un evento son los mismos en todos los ficheros.

### Feed externo opcional (`CALENDAR_ICS_URL`)

Puedes fusionar un feed iCalendar externo con el calendario de `content/`. Es una variable **solo de build**:

```sh
CALENDAR_ICS_URL="https://…" npm run build
docker build --build-arg CALENDAR_ICS_URL="https://…" -t ia-labs-comunidad .
```

- Se toman solo los eventos cuyo título contiene un código de materia conocido. Se descartan `DESCRIPTION`, `URL`,
  `LOCATION`, `ATTENDEE` y `ORGANIZER`.
- Si un evento del feed coincide en materia y día con uno de `content/` a ±15 min, gana la hora del feed.
- La URL nunca llega al navegador, al bundle, a `dist/` ni a git. Si la descarga falla, el build sigue solo con
  `content/` y lo avisa en consola sin mostrar la URL.

> **Advertencia:** si usas tu feed personal del campus, todo el que abra el sitio verá los eventos de ese feed (aunque no
> tu token). No uses un feed con datos personales.

Para refrescarlo hay que reconstruir el sitio. Ejemplo de cron en el servidor (cada día a las 06:15). Si usas
`CALENDAR_ICS_KEY`, pásala en cada build: con otra clave cambian los enlaces de suscripción.

```cron
15 6 * * * cd /ruta/al/repo && git pull -q && CALENDAR_ICS_URL="$(cat /ruta/privada/feed-url)" CALENDAR_ICS_KEY="$(cat /ruta/privada/ics-key)" npm ci --ignore-scripts && npm run build && rsync -a --delete dist/ /ruta/del/sitio/
```

## Restringir el acceso

El sitio no tiene contraseña propia. Para que solo entren tus compañeros, pon **Cloudflare Access** delante del
subdominio (gratis hasta 50 usuarios):

1. En el panel de Cloudflare, abre **Zero Trust → Access → Applications → Add an application → Self-hosted**.
2. Dominio de la aplicación: tu subdominio (por ejemplo `labs.tu-dominio.com`).
3. Crea una política **Allow** con la regla *Emails* (la lista de correos de tus compañeros) o *Emails ending in* (el
   dominio del correo del máster).
4. En **Authentication**, usa *One-time PIN*: cada persona recibe un código de un solo uso en su correo.
5. **Excepción para el calendario (enlace con clave):** Google Calendar descarga las suscripciones desde sus
   servidores y no puede pasar por Access ni por ningún control propio del servidor. No abras `/calendario*` a todo el
   mundo: compila con una clave larga, por ejemplo `CALENDAR_ICS_KEY=$(openssl rand -hex 24) npm run build`. Los
   ficheros se llamarán `calendario-<clave>.ics`, `calendario-<clave>-<materia>.ics` y los filtrados
   (`calendario-<clave>-<materia>-<grupo>-<franja>.ics` y `calendario-<clave>-todas-….ics`), y ya no existirá
   `calendario.ics`. Después:
   - en Cloudflare Access, crea una aplicación *Self-hosted* con política **Bypass** solo para esas rutas exactas;
   - si el servidor tiene además su propio control de acceso (por ejemplo, un script que comprueba el pase de Access en
     cada petición), añade una excepción **solo para esos nombres exactos**.
   - con los `.ics` filtrados son muchos ficheros (hoy 169): en vez de nombre a nombre, la regla puede ser el prefijo
     `/calendario-<clave>` seguido de `[A-Za-z0-9-]*\.ics`. Sin la clave nadie adivina ningún nombre.

   La app muestra esos enlaces en «Suscribirme» únicamente a quien ya ha entrado, porque los lee de `calendario.json`,
   que sigue protegido. Si la clave se filtra, genera otra y vuelve a compilar: los enlaces antiguos dejan de existir y
   cada compañero vuelve a suscribirse. Si no quieres ninguna excepción, «Descargar .ics» funciona igual.

## Usar como dependencia

Los laboratorios (Simbología, Lógica, Predicados, Conjuntos, Combinatoria, Álgebra de Boole, Álgebra lineal, Cálculo, Probabilidad y Markov), el banco de ejercicios, la pestaña Python opcional y sus motores se pueden integrar en otra app de React. No hay paquete
en npm: se instala el tarball de una etiqueta publicada y el paquete trae el código TypeScript, que compilan el Vite y
el `tsc` de la app anfitriona.

```json
"dependencies": {
  "ia-labs-comunidad": "https://codeload.github.com/AglaDigSol/ia-labs-comunidad/tar.gz/refs/tags/v0.21.0"
}
```

`npm ci --ignore-scripts` funciona con esa línea (el paquete no tiene scripts de instalación).

**Dependencias compartidas.** `react`, `react-dom` y `react-router` son `peerDependencies` con versión exacta
(19.3.1, 19.3.1 y 8.5.1): la app anfitriona las pone en sus `dependencies` y así solo hay una copia de React. Radix,
KaTeX, zod, lucide-react, clsx, class-variance-authority y tailwind-merge son dependencias normales con versión exacta;
si la app usa las mismas versiones, npm las comparte. `pyodide` (0.27.7) también: si la app tiene otra versión, npm
instala la del paquete aparte y la pestaña usa la suya.

**Requisitos de compilación.** TypeScript con `"moduleResolution": "bundler"`, `"jsx": "react-jsx"` y
`"allowImportingTsExtensions": true` (los imports llevan la extensión `.ts`/`.tsx`), y Vite con
`@vitejs/plugin-react`.

**CSP estricta.** Si la app anfitriona no permite elementos `<style>` en línea (`style-src-elem 'self'`), añade el plugin
del paquete a su `vite.config.ts`, delante de los demás. Redirige `react-remove-scroll` a un bloqueo del scroll con la
clase `scroll-locked` en `<html>` y quita el `<style>` de la lista de Radix Select; las dos reglas están en
`ia-labs-comunidad/tokens.css`.

```ts
import { cspSafeRadix } from "ia-labs-comunidad/vite";

export default defineConfig({ plugins: [cspSafeRadix(), react(), tailwindcss()] });
```

**Rutas y pestañas.** `LabsRoutes` se monta dentro del router de la app, en una ruta con comodín. Los enlaces de las
pestañas se resuelven respecto a esa ruta, así que no hace falta pasar `basePath` (existe por si se monta fuera de una
ruta con comodín). Desde 1024 px las pestañas pasan a otra fila; más estrechas, la barra se desplaza con un degradado y
flechas, y la pestaña activa se lleva a la vista. En la primera visita, una orientación breve explica las pestañas y
enlaza los simulacros; en el móvil es una sola línea plegada que se despliega al tocarla. Se cierra con «Entendido» o la
X y se recuerda con la clave `labsIntro` de los laboratorios. Una subruta que no existe muestra «Página no encontrada»
(antes redirigía a Simbología), con «Ir a los laboratorios» y, si `homePath` no es `null`, «Ir al inicio» (por defecto,
`/`). Al cambiar de pestaña y al abrir un ejercicio del banco se anota lo último que se hizo en la clave `recent`
(pestaña, y tipo, nivel y semilla del ejercicio; nunca las respuestas): `loadRecent()` y `latestActivity()` dan lo
necesario para un «Continuar» en el inicio del anfitrión.

```tsx
import { lazy } from "react";
import { Route, Routes } from "react-router";
import { configureLabs, LabsRoutes, MemoryAdapter } from "ia-labs-comunidad";

// Opcional: dónde guardan su estado los laboratorios (borradores de Markov y Boole, formato de las tablas y progreso de los ejercicios).
// Por defecto, localStorage. MemoryAdapter = no se guarda nada; o cualquier StorageAdapter propio.
configureLabs({ storage: new MemoryAdapter() });

const Apuntes = lazy(() => import("./apuntes/ApuntesPage.tsx"));

<Routes>
  <Route
    path="/laboratorios/*"
    element={
      <LabsRoutes
        python
        extraTabs={[{ id: "apuntes", label: "Apuntes", path: "apuntes", element: <Apuntes /> }]}
        renderHeaderAction={(tab) => (tab ? <MiBoton titulo={tab.label} /> : null)}
      />
    }
  />
</Routes>;
```

- `extraTabs`: pestañas propias, en ese orden, después de los nueve laboratorios, de «Ejercicios» y de «Python» (si está
  encendida). `element` puede ser perezoso: hay un `Suspense` alrededor. Una pestaña con el id o la ruta de un
  laboratorio se ignora; con `python`, también una con el id o la ruta `python`.
- `python`: enciende la pestaña Python (por defecto, apagada). Ver «Pestaña Python en una app anfitriona», abajo.
- `guidesUrl`: dirección https de unas guías de estudio que viven fuera de la app. Si se pasa, junto al título
  «Laboratorios» aparece «Guías de estudio», que se abre en otra pestaña; así las guías cambian sin publicar una
  versión nueva. En el sitio propio se fija con `VITE_GUIDES_URL` al construir (o `--build-arg VITE_GUIDES_URL=…` con
  Docker); vacía, no hay enlace.
- `renderHeaderAction(tab)`: acción opcional junto al título «Laboratorios»; recibe la pestaña activa
  (`{ id, label }`) o `null`.
- `configureLabs({ storage })`: recibe un `StorageAdapter` (`load`, `save`, `subscribe`), la misma interfaz que usa el
  almacén de la app. `createLocalStorageLabsAdapter({ markov, logicFormat, boole, exercises, python, exam, pyexam, gridAdvance, labsIntro, sets, recent })` guarda en localStorage con las
  claves que elijas, por ejemplo las que ya usaba tu app; las que no pases usan `DEFAULT_LABS_KEYS`.
- También se exportan `SymbolsPage`, `LogicLabPage`, `PredicatesLabPage`, `SetsLabPage`, `CombinatoricsLabPage`, `MarkovLabPage`, `BooleLabPage`, `LinearAlgebraLabPage`, `CalculusLabPage`, `ProbabilityLabPage`,
  `ExercisesPage` (con `examPath={null}` no enseña la tarjeta del simulacro, ni con `pyExamPath={null}` la del de 01MIAR), `ExamSimulatorPage` (con `exercisesPath`, la ruta del banco para «Practicar este tipo»; por defecto `..`), `PythonLabPage` (con `examPath={null}` no enseña el botón del simulacro de 01MIAR) y `PyExamPage` (el simulacro de 01MIAR; `exercisesPath`, por defecto `../../ejercicios`) por separado, las piezas del simulacro de 01MIAR (`buildPyExam`, `pyExamCells`, `pyExamNotebookJson`, `scoreShort`, `scoreStep`, `parsePyExamStore`…), las piezas del simulacro (`buildExam`, `FULL_BLUEPRINT`, `QUICK_BLUEPRINT`, `topicsBlueprint`, `examItem`, `EXAM_TYPE_IDS`, `scoreExam`, `numericMatches`, `parseExamStore`…), la pregunta de opción múltiple (`ChoiceOptions`, `ChoicePractice`, `ChoiceSolution`, `arrangeChoices`, `gradeChoice`, `toggleChoice`) y el campo numérico `NumericField`, y los motores: banco de ejercicios (`EXERCISE_TYPES`, `exerciseType`, cada tipo con
  `generate(semilla, nivel)`, `createRng`, `seedToText`/`seedFromText`), símbolos (`ALL_SYMBOLS`, `symbolById`, `searchSymbols`, tipos y esquemas), lógica (analizador,
  tabla de verdad, formas canónicas, comparación, F₁, notación), lógica de predicados (`parsePredicate`,
  `predToPlain`, `predToTex`, `analyzeVariables`, `evaluatePred`, `evaluationSteps`, `witnesses`,
  `findPredDifference`, `checkNegationStep`, `pushNegation` y `PREDICADOS_PACK`), álgebra de Boole (`parseBoole`, `checkAllAxioms`, `hasse`,
  `checkStep`, `applicableLaws`, `minimizeBoole`, circuitos con `validateNetlist`, `evaluateCircuit`,
  `circuitToExpression`, `circuitFromExpression`, `toNand`, `toNor` y `layoutCircuit`, y Fₙ con `enumerateFn`,
  `fnStructure`, `fnName` y `listFn`…), álgebra lineal (`parseMatrix`, `matrixProduct`, `matrixDeterminant`, `rref`,
  `applyRowOp`, `checkTypedStep`, `matrixInverse`, `analyzeSystem`, `checkParametric`, `nullSpace`, `checkBasis`,
  `charPolynomial`, `eigenvalues`, `isEigenpair`, `transformMatrix`, `broadcastShapes`, `tensorOpResult` y `LINALG_PACK`), cálculo (`parseCalcExpr`, `calcToTex`,
  `derivative`, `derivativeTidy`, `gradient`, `hessian`, `checkDerivStep`, `derivationSteps`, `calcEquivalent`,
  `checkAntiderivative`, `definiteIntegral`, `riemannSum`, `criticalPoints`, `classifyHessian`, `runDescent`,
  `exactDescentSteps` y `CALC_PACK`; los nombres que chocarían con otros motores llevan el prefijo `calc`), combinatoria
  (`factorial`, `variations`, `combinations`, `permutationsRep`, `countingFormula`, `countModel`, `acceptedFormulas`, `parseExamNumber`,
  `parseCost`, `growthOf`, `bigOTex`, `algorithmGrowth`, `functionFacts`, `statementTrue`, `PNP_STATEMENTS` y `COMB_PACK`),
  probabilidad (`parseProbAnswer`, `gradeAnswer`, `checkProbAnswer`, espacios y sucesos con `dieSpace`, `spanishDeck`,
  `probOf` y `condProbOf`, `solveTree`, `solveContingency`, `pairFacts`, `pmf`, `cdf`, `probAtLeast`, `distMean`,
  `distVariance`, `rvMean`, `rvVariance`, `penaltyForTarget`, `normalCdf`, `simulateFrequency` y `PROB_PACK`),
  Markov (matrices, evolución, sistemas, validación, clasificación de estados, absorción), racionales exactos y
  repaso espaciado SM-2 (`review`, barajas, `dueSummary`, esquemas). Con `"sideEffects"` declarado, lo que no se usa
  no entra en el bundle.
- Asignaturas: `SUBJECTS` es la tabla única de asignaturas (`code`, `name`, `short`, `tag`), la que usan el calendario,
  las flashcards, las notas, los simulacros y los laboratorios. `subjectLabel("02MIAR")` da «02MIAR · Matemáticas para
  la IA» (`"long"`: el nombre de la guía docente; `"tag"`: «02MIAR · Matemáticas») y `subjectByCode` devuelve la fila o
  `null`. Según las guías docentes 2026-2027, 01MIAR es «Python para la Inteligencia Artificial» y 02MIAR,
  «Matemáticas para la Inteligencia Artificial»: una app anfitriona debería leer los nombres de aquí y no escribirlos a
  mano.
- Subrutas: `ia-labs-comunidad/shared/*` y `ia-labs-comunidad/content/*` para importar un módulo concreto, y
  `ia-labs-comunidad/tokens.css` para una app sin tokens de diseño propios.

**Estilos.** Los componentes usan clases de Tailwind v4 y los tokens de color de `src/styles/tokens.css` (`bg-base`,
`text-muted`, `border-accent`…). La app anfitriona tiene que pedir a Tailwind que lea el código del paquete,
añadiendo a su CSS de entrada (el que hace `@import "tailwindcss"`) una línea `@source` con la ruta relativa desde ese
fichero hasta `node_modules`. Si el CSS está en `src/styles/tokens.css`:

```css
@import "tailwindcss";
@source "../../node_modules/ia-labs-comunidad/src";
```

Si la app no define los mismos tokens, puede importar `ia-labs-comunidad/tokens.css` como CSS de entrada (ya incluye
`@import "tailwindcss"`) y añadirle la misma línea `@source`. Las fórmulas necesitan además
`import "katex/dist/katex.min.css";`.

**Pestaña Python en una app anfitriona.** Con `<LabsRoutes python />` la pestaña va tras «Ejercicios» (o
`PythonLabPage` en otra ruta). La app sirve los archivos de Pyodide y los configura:

```ts
import { configureLabs, createDraft, PYODIDE_VERSION } from "ia-labs-comunidad";

configureLabs({
  storage, // el editor guarda en la clave "python" del almacén
  python: {
    assetBaseUrl: `/pyodide/${PYODIDE_VERSION}/`, // por defecto, <base del sitio>pyodide/0.27.7/
    draftsKey: "mi-app.py.drafts", // por defecto, "ia-labs.py.drafts"
    crossOriginIsolated: "auto", // o true/false si la app sabe si envía COEP
  },
});

// «Abrir en Python»: un borrador nuevo que la pestaña abre en el editor (nunca lo ejecuta sola).
const id = createDraft({ origin: { kind: "cell", notebookTitle: "Tensores", cell: 12 }, code });
navigate(`/laboratorios/python?borrador=${id}`);
```

- En `assetBaseUrl` tienen que estar los archivos de `PYODIDE_CORE`, `PYODIDE_PACKAGES` y `EXTRA_WHEELS` (se exportan
  con su tamaño y su SHA-256) y un `pyodide-lock.json`: el del paquete `pyodide` o, mejor, recortado a esos paquetes
  (así un `import` de otro da `ModuleNotFoundError`). `node scripts/vendor-pyodide.ts` del repositorio genera esa
  carpeta.
- El worker sale como chunk propio del Vite de la app (`new Worker(new URL("./py.worker.ts", import.meta.url))`). Su
  respuesta necesita la CSP con `'wasm-unsafe-eval'` si la app usa una CSP estricta, y `worker: { format: "es" }` en
  `vite.config.ts`. En `npm run dev`, añade `optimizeDeps: { exclude: ["ia-labs-comunidad", "pyodide"] }`.
- Con la pestaña encendida, una `extraTabs` con id o ruta `python` se descarta: hay que quitarla.
- `<LabsRoutes python />` enciende también el tema «Python (01MIAR)» de «Ejercicios» (o `<ExercisesPage python />`
  si se monta aparte). Sin esa prop, sus tipos no aparecen, ni en la lista ni por su id en la URL. Usan el mismo
  `assetBaseUrl`. Los generadores se exportan como `PYTHON_EXERCISES` (y `exerciseType(id, { python: true })`).

**Archivos de la app anfitriona.** La app puede escribir sus propios archivos en la carpeta de trabajo de Python (por
ejemplo, los datos que usa un cuaderno), desde una ranura de la pestaña. Las ranuras son funciones en
`configureLabs({ python })` o props de `PythonLabPage` (las props mandan):

```tsx
import { configureLabs, createDraft, type DraftActionsContext } from "ia-labs-comunidad";

async function cargarDatos({ draft, files }: DraftActionsContext) {
  // draft.origin.source: lo que pasó la app en createDraft, p. ej. { kind: "repo", path: "notebooks/tema1.ipynb" }
  const csv = await (await fetch("/datos/res/data.csv")).arrayBuffer();
  const { written, skipped } = await files.writeFiles([{ path: "res/data.csv", data: csv }]);
  // skipped: [{ path, reason: "name" | "size" | "total" | "count", message }]
}

configureLabs({
  python: {
    maxTotalBytes: 120 * 1024 * 1024, // por defecto 50 MB; como mucho 200 MB
    maxFileBytes: 30 * 1024 * 1024, // por defecto 20 MB; como mucho 50 MB
    maxFiles: 100, // por defecto 30; como mucho 500
    renderDraftActions: (ctx) => <button onClick={() => void cargarDatos(ctx)}>Cargar los datos</button>,
  },
});

createDraft({ origin: { kind: "cell", notebookTitle: "Tema 1", cell: 4, source: { kind: "repo", path: "notebooks/tema1.ipynb" } }, code });
```

- `renderDraftActions(ctx)` se muestra en la banda del borrador abierto (`?borrador=`), con `ctx.draft`;
  `renderFilesActions(ctx)`, en la cabecera de «Archivos», con `ctx.draft` o `null`. Si una ranura lanza un error,
  desaparece y la pestaña sigue.
- `ctx.files.writeFiles(files: Array<{ path: string; data: ArrayBuffer | ArrayBufferView }>)` devuelve
  `Promise<{ written: FileInfo[]; skipped: SkippedFile[] }>`. Las rutas son relativas, con carpetas, y de cualquier
  extensión (`.py`, `.txt`, `.prototxt`, modelos binarios…); se rechazan sin arreglarlas si son absolutas, usan `..`
  o `.`, tienen partes vacías, `\`, caracteres de control, `<>:"|?*`, punto inicial o espacios en los extremos de una
  parte, más de 8 niveles, partes de más de 120 caracteres o más de 400 en total (`safeFilePath` hace la misma
  comprobación). Una ruta que ya existe se sustituye; una no puede ser archivo y carpeta a la vez.
- `ctx.files.limits` (y `fileLimits()`) dan los límites efectivos, que cuentan juntos los archivos subidos y los del
  anfitrión; `ctx.files.list()`, lo que muestra ahora «Archivos» (`[{ name: "res/data.csv", size }]`).
- Los bytes se copian y quedan solo en memoria (nunca en localStorage, IndexedDB ni la caché): si Python aún no está
  cargado se escriben al cargarlo, tras un reinicio se vuelven a escribir, «Vaciar archivos» los borra y al salir de
  la pestaña se pierden. Escribir un archivo nunca ejecuta nada.
- `origin.source` (`{ kind, path }`, de 32 y 500 caracteres como mucho y sin caracteres de control) es opcional; uno
  no válido se descarta y el borrador se crea igual.

La prueba [`tests/embed.test.tsx`](tests/embed.test.tsx) y el consumidor de
[`tests/consumer/`](tests/consumer/consumer.tsx) (que la CI compila importando solo de `"ia-labs-comunidad"`) muestran
el uso completo.

## Privacidad

- Sin cookies, sin analítica, sin rastreadores y sin CDN: fuentes del sistema, KaTeX, librerías y Pyodide se sirven
  desde el propio sitio. La pestaña Python no tiene acceso a internet y lo que subes a ella no sale del navegador.
- Sin claves de API en el frontend.
- El service worker solo guarda archivos de la app (y de Pyodide, si se usa) en la caché del navegador; nunca lo que
  escribes ni tus datos.
- Los datos se guardan en `localStorage` de tu navegador, con try/catch: si el navegador lo bloquea, la app sigue
  funcionando en memoria.
- «Importar mis datos» acepta como máximo 2 MB (se comprueba antes de leer), valida la copia con zod (incluida su
  `version`) y descarta las claves desconocidas. Nunca usa `eval` ni `innerHTML` con lo importado.

## Contenido y licencias

- Código: [MIT](LICENSE).
- Contenido de [`content/`](content) (símbolos, notación, ejercicios y circuitos de Boole, dominios y ejercicios de predicados, ejemplos de álgebra lineal, funciones de cálculo, problemas de combinatoria y complejidad, problemas de probabilidad, pesos de evaluación, calendario): [CC BY 4.0](content/LICENSE).
- Cada paquete de contenido declara materia, tema, nivel, idioma, autoría, licencia y fuente, y se valida con zod en los
  tests. Los pesos y las fechas se citan de las guías docentes como dato, sin copiar texto.
- No se incluye material docente de la VIU (diapositivas, guías, enunciados ni soluciones).

¿Quieres añadir un símbolo, una asignatura o un evento? Lee [CONTRIBUTING.md](CONTRIBUTING.md).

## Mantenimiento

Los cambios entran por pull request, con revisión y los checks de CI en verde (ver [CONTRIBUTING.md](CONTRIBUTING.md)).
Las tareas de mantenimiento del repositorio están en [MAINTAINING.md](MAINTAINING.md).
