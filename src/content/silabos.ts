/**
 * Sílabos del Verano NEXUM 2027 (Q-07), transcritos de los PDF que entregó el usuario el 2026-12-09
 * ("Sílabo de <curso> — Verano Nexum"). Cada tema lleva su nivel: básico (1.° a 5.°), intermedio (3.° a 5.°)
 * y avanzado (4.° y 5.°, proyección pre).
 */
import type { SemanaSilabo } from './cursos';

export interface Silabo {
  sumilla: string;
  semanas: SemanaSilabo[];
  nota?: string;
}

export const silabos: Record<'algebra' | 'aritmetica' | 'geometria' | 'trigonometria', Silabo> = {
  algebra: {
    sumilla:
      'El curso de Álgebra del ciclo de verano de Nexum desarrolla el manejo del lenguaje simbólico, el razonamiento abstracto y las técnicas de cálculo algebraico que sostienen el resto de la matemática escolar y preuniversitaria. A lo largo de ocho semanas se avanza de forma progresiva por la teoría de exponentes, los polinomios y sus operaciones, la factorización, la lógica y los conjuntos, las ecuaciones, las inecuaciones, las funciones y los logaritmos. La secuencia toma como referencia los ejes de Álgebra del temario de Admisión de la UNI y los adapta al nivel escolar: quienes necesitan reforzar su base encontrarán explicaciones desde cero, y los estudiantes de los últimos grados enfrentarán problemas con el estilo y la exigencia de un ciclo preuniversitario.',
    nota: 'Referencia: temario de Álgebra de Admisión UNI. Los temas que exceden el nivel escolar (números complejos, matrices y determinantes, sistemas m × n, programación lineal, sucesiones y series) se desarrollan en el ciclo preuniversitario.',
    semanas: [
      {
        semana: 1,
        tema: 'Teoría de exponentes y radicales',
        contenidos: [
          {
            titulo: 'Leyes de exponentes',
            nivel: 'basico',
            detalle:
              'Exponente natural, cero y negativo; producto y cociente de bases iguales; potencia de potencia, de un producto y de un cociente.',
          },
          {
            titulo: 'Radicación',
            nivel: 'basico',
            detalle: 'Exponente fraccionario, propiedades de los radicales y simplificación de expresiones.',
          },
          {
            titulo: 'Ecuaciones exponenciales elementales',
            nivel: 'intermedio',
            detalle: 'Resolución por igualación de bases y de exponentes.',
          },
          {
            titulo: 'Exponentes sucesivos y radicales infinitos',
            nivel: 'avanzado',
            detalle: 'Cadenas de exponentes, radicales sucesivos y expresiones con infinitos radicales.',
          },
        ],
      },
      {
        semana: 2,
        tema: 'Polinomios y productos notables',
        contenidos: [
          {
            titulo: 'Expresiones algebraicas',
            nivel: 'basico',
            detalle: 'Términos semejantes, reducción y valor numérico.',
          },
          {
            titulo: 'Polinomios',
            nivel: 'basico',
            detalle:
              'Grado relativo y absoluto; polinomios ordenado, completo y homogéneo; polinomios idénticos e idénticamente nulos.',
          },
          {
            titulo: 'Productos notables',
            nivel: 'intermedio',
            detalle:
              'Binomio al cuadrado y al cubo, diferencia de cuadrados, suma y diferencia de cubos, trinomio al cuadrado e identidades de Legendre.',
          },
          {
            titulo: 'Igualdades condicionales',
            nivel: 'avanzado',
            detalle: 'Cálculo de expresiones bajo condiciones como a + b + c = 0 y uso de expresiones simétricas.',
          },
        ],
      },
      {
        semana: 3,
        tema: 'División algebraica y cocientes notables',
        contenidos: [
          {
            titulo: 'División de polinomios',
            nivel: 'basico',
            detalle: 'Algoritmo de la división; cociente y residuo; división de monomios y de polinomio entre monomio.',
          },
          {
            titulo: 'Métodos de Horner y Ruffini',
            nivel: 'intermedio',
            detalle: 'Esquemas de cálculo y casos especiales.',
          },
          {
            titulo: 'Teorema del resto y del factor',
            nivel: 'intermedio',
            detalle: 'Cálculo del residuo sin efectuar la división y criterios de divisibilidad.',
          },
          {
            titulo: 'Cocientes notables',
            nivel: 'avanzado',
            detalle: 'Condiciones de existencia, número de términos y término general.',
          },
        ],
      },
      {
        semana: 4,
        tema: 'Factorización y racionalización',
        contenidos: [
          {
            titulo: 'Métodos básicos',
            nivel: 'basico',
            detalle:
              'Factor común, agrupación de términos e identidades (diferencia de cuadrados, trinomio cuadrado perfecto).',
          },
          {
            titulo: 'Aspa simple y aspa doble',
            nivel: 'intermedio',
            detalle: 'Factorización de trinomios y de polinomios de seis términos.',
          },
          {
            titulo: 'MCD, MCM y fracciones algebraicas',
            nivel: 'intermedio',
            detalle: 'MCD y MCM de polinomios; simplificación y operaciones con fracciones algebraicas.',
          },
          {
            titulo: 'Aspa doble especial, divisores binómicos y racionalización',
            nivel: 'avanzado',
            detalle: 'Polinomios de grado 4 o mayor; racionalización de denominadores monomios y binomios.',
          },
        ],
      },
      {
        semana: 5,
        tema: 'Lógica, conjuntos y números reales',
        contenidos: [
          {
            titulo: 'Lógica proposicional',
            nivel: 'basico',
            detalle: 'Proposiciones simples y compuestas, conectivos lógicos y tablas de verdad.',
          },
          {
            titulo: 'Conjuntos',
            nivel: 'basico',
            detalle: 'Determinación, relaciones entre conjuntos, operaciones y diagramas de Venn.',
          },
          {
            titulo: 'Leyes lógicas e intervalos',
            nivel: 'intermedio',
            detalle:
              'Tautología, contradicción y contingencia; equivalencias y simplificación de fórmulas; recta real y operaciones con intervalos.',
          },
          {
            titulo: 'Desafíos de conjuntos',
            nivel: 'avanzado',
            detalle: 'Conjunto potencia, producto cartesiano, cardinalidad y cuantificadores.',
          },
        ],
      },
      {
        semana: 6,
        tema: 'Ecuaciones',
        contenidos: [
          { titulo: 'Ecuaciones de primer grado', nivel: 'basico', detalle: 'Resolución y planteo de problemas.' },
          {
            titulo: 'Sistemas de ecuaciones lineales',
            nivel: 'intermedio',
            detalle:
              'Sistemas 2 × 2 por sustitución, igualación y reducción; análisis de solución única, infinitas soluciones o ninguna.',
          },
          {
            titulo: 'Ecuación cuadrática',
            nivel: 'intermedio',
            detalle:
              'Factorización, fórmula general, discriminante, propiedades de las raíces (Cardano-Viète) y reconstrucción de la ecuación.',
          },
          {
            titulo: 'Ecuaciones especiales',
            nivel: 'avanzado',
            detalle: 'Ecuaciones bicuadradas, recíprocas y con radicales; sistemas 3 × 3.',
          },
        ],
      },
      {
        semana: 7,
        tema: 'Inecuaciones y valor absoluto',
        contenidos: [
          {
            titulo: 'Desigualdades e inecuaciones lineales',
            nivel: 'basico',
            detalle: 'Propiedades de las desigualdades y representación del conjunto solución mediante intervalos.',
          },
          {
            titulo: 'Inecuaciones cuadráticas',
            nivel: 'intermedio',
            detalle: 'Método de los puntos críticos y análisis del discriminante.',
          },
          {
            titulo: 'Valor absoluto',
            nivel: 'intermedio',
            detalle: 'Definición, propiedades y ecuaciones con valor absoluto.',
          },
          {
            titulo: 'Inecuaciones avanzadas',
            nivel: 'avanzado',
            detalle: 'Inecuaciones polinomiales, fraccionarias, con radicales y con valor absoluto.',
          },
        ],
      },
      {
        semana: 8,
        tema: 'Funciones, exponencial y logaritmos',
        contenidos: [
          {
            titulo: 'Funciones',
            nivel: 'basico',
            detalle: 'Definición, dominio, rango y gráfica; función lineal y cuadrática.',
          },
          {
            titulo: 'Funciones especiales',
            nivel: 'intermedio',
            detalle: 'Valor absoluto y raíz cuadrada; desplazamientos y reflexiones de gráficas.',
          },
          {
            titulo: 'Logaritmos',
            nivel: 'intermedio',
            detalle:
              'Definición, propiedades, cambio de base, logaritmo decimal y natural; funciones exponencial y logarítmica.',
          },
          {
            titulo: 'Desafío integrador',
            nivel: 'avanzado',
            detalle: 'Ecuaciones exponenciales y logarítmicas, y problemas que combinan los temas del curso.',
          },
        ],
      },
    ],
  },
  aritmetica: {
    sumilla:
      'El curso de Aritmética del ciclo de verano de Nexum tiene como propósito fortalecer el razonamiento numérico, la agilidad operativa y la capacidad de modelar situaciones cotidianas mediante relaciones cuantitativas. A lo largo de ocho semanas se desarrollan de manera progresiva la proporcionalidad, las aplicaciones comerciales, los sistemas de numeración, la teoría de números, los números racionales y una introducción práctica a la estadística y las probabilidades. El programa atiende tanto a estudiantes que necesitan nivelar y consolidar su base escolar desde cero como a alumnos de los últimos grados que desean proyectarse hacia un nivel preuniversitario.',
    semanas: [
      {
        semana: 1,
        tema: 'Razones, proporciones y promedios',
        contenidos: [
          {
            titulo: 'Razones y proporciones',
            nivel: 'basico',
            detalle:
              'Razón aritmética y geométrica; proporción discreta y continua (cuarta, tercera y media diferencial o proporcional).',
          },
          {
            titulo: 'Serie de razones geométricas equivalentes',
            nivel: 'intermedio',
            detalle: 'Propiedades de suma, producto y constante de proporcionalidad.',
          },
          {
            titulo: 'Promedios',
            nivel: 'intermedio',
            detalle: 'Media aritmética (MA), geométrica (MG) y armónica (MH); relación de orden y promedio ponderado.',
          },
          {
            titulo: 'Desafíos de proporcionalidad y promedios',
            nivel: 'avanzado',
            detalle: 'Variación de promedios, problemas de edades y ejercicios integradores tipo admisión.',
          },
        ],
      },
      {
        semana: 2,
        tema: 'Magnitudes proporcionales y regla de tres',
        contenidos: [
          {
            titulo: 'Magnitudes proporcionales',
            nivel: 'basico',
            detalle:
              'Magnitudes directamente proporcionales (DP) e inversamente proporcionales (IP); interpretación gráfica.',
          },
          {
            titulo: 'Reparto proporcional',
            nivel: 'intermedio',
            detalle: 'Reparto simple (directo e inverso) y reparto proporcional compuesto.',
          },
          {
            titulo: 'Regla de tres simple y compuesta',
            nivel: 'intermedio',
            detalle: 'Resolución de problemas de obra, tiempo, eficiencia y rendimiento.',
          },
          {
            titulo: 'Engranajes y regla de compañía',
            nivel: 'avanzado',
            detalle: 'Relación entre número de dientes y vueltas; reparto de ganancias según capital y tiempo.',
          },
        ],
      },
      {
        semana: 3,
        tema: 'Tanto por ciento, mezclas y regla de interés',
        contenidos: [
          {
            titulo: 'Tanto por ciento',
            nivel: 'basico',
            detalle:
              'Definición, equivalencias con fracciones y decimales, cálculo porcentual y variaciones porcentuales.',
          },
          {
            titulo: 'Aplicaciones comerciales',
            nivel: 'intermedio',
            detalle: 'Descuentos y aumentos sucesivos; precio de costo, venta, fijado, ganancia y pérdida.',
          },
          {
            titulo: 'Regla de mezcla y aleación',
            nivel: 'intermedio',
            detalle: 'Cálculo del precio medio, grado alcohólico y ley de aleación.',
          },
          {
            titulo: 'Regla de interés',
            nivel: 'avanzado',
            detalle: 'Interés simple y compuesto; cálculo de capital, tasa, tiempo y monto en situaciones aplicadas.',
          },
        ],
      },
      {
        semana: 4,
        tema: 'Sistemas de numeración y cuatro operaciones',
        contenidos: [
          {
            titulo: 'Sistemas de numeración',
            nivel: 'basico',
            detalle: 'Principios de orden y base; descomposición polinómica y representación literal de numerales.',
          },
          {
            titulo: 'Cambio de base',
            nivel: 'intermedio',
            detalle: 'Conversión de base n a base 10, de base 10 a base n y entre bases distintas de 10.',
          },
          {
            titulo: 'Cuatro operaciones',
            nivel: 'basico',
            detalle:
              'Propiedades de la adición, sustracción (complemento aritmético), multiplicación y división (exacta e inexacta).',
          },
          {
            titulo: 'Conteo de cifras y criptoaritmética',
            nivel: 'avanzado',
            detalle:
              'Determinación de cantidad de cifras en progresiones, bases especiales y reconstrucción de operaciones.',
          },
        ],
      },
      {
        semana: 5,
        tema: 'Teoría de la divisibilidad',
        contenidos: [
          {
            titulo: 'Divisibilidad y multiplicidad',
            nivel: 'basico',
            detalle: 'Concepto de múltiplo y divisor; operaciones básicas con múltiplos de un mismo módulo.',
          },
          {
            titulo: 'Criterios de divisibilidad',
            nivel: 'intermedio',
            detalle: 'Reglas prácticas por 2, 3, 4, 5, 8, 9, 11, 25 y potencias de 2 y 5.',
          },
          {
            titulo: 'Principios de divisibilidad',
            nivel: 'intermedio',
            detalle:
              'Principio de Arquímedes, residuos por defecto y por exceso, y ecuaciones diofánticas lineales simples.',
          },
          {
            titulo: 'Restos potenciales y desafíos',
            nivel: 'avanzado',
            detalle: 'Análisis de restos potenciales y aplicación conjunta de múltiples criterios.',
          },
        ],
      },
      {
        semana: 6,
        tema: 'Números primos, MCD y MCM',
        contenidos: [
          {
            titulo: 'Números primos y compuestos',
            nivel: 'basico',
            detalle: 'Clasificación, números primos entre sí (PESI) y descomposición canónica.',
          },
          {
            titulo: 'Estudio de los divisores',
            nivel: 'intermedio',
            detalle: 'Cantidad, suma y producto de los divisores de un número entero positivo.',
          },
          {
            titulo: 'MCD y MCM',
            nivel: 'intermedio',
            detalle: 'Cálculo por descomposición simultánea, descomposición canónica y algoritmo de Euclides.',
          },
          {
            titulo: 'Propiedades del MCD y MCM',
            nivel: 'avanzado',
            detalle: 'Relación MCD(A, B) × MCM(A, B) = A × B y problemas inversos de reconstrucción de números.',
          },
        ],
      },
      {
        semana: 7,
        tema: 'Números racionales (fracciones y decimales)',
        contenidos: [
          {
            titulo: 'Fracciones y clasificación',
            nivel: 'basico',
            detalle: 'Fracciones propias, impropias, irreductibles y equivalentes; operaciones básicas.',
          },
          {
            titulo: 'Números decimales y fracción generatriz',
            nivel: 'intermedio',
            detalle: 'Decimal exacto, periódico puro y periódico mixto; conversión a fracción.',
          },
          {
            titulo: 'Reducción a la unidad',
            nivel: 'intermedio',
            detalle: 'Problemas de caños, grifos, llenado de tanques y trabajo conjunto.',
          },
          {
            titulo: 'Desafíos con racionales',
            nivel: 'avanzado',
            detalle:
              'Análisis de cifras decimales periódicas, sucesiones fraccionarias y problemas de planteo complejos.',
          },
        ],
      },
      {
        semana: 8,
        tema: 'Estadística, combinatoria y probabilidades',
        contenidos: [
          {
            titulo: 'Estadística descriptiva',
            nivel: 'basico',
            detalle:
              'Población, muestra, variables estadísticas, tablas de frecuencia y lectura de gráficos (barras y circulares).',
          },
          {
            titulo: 'Medidas de tendencia central',
            nivel: 'intermedio',
            detalle: 'Media, mediana y moda para datos no agrupados y agrupados en intervalos.',
          },
          {
            titulo: 'Análisis combinatorio',
            nivel: 'intermedio',
            detalle: 'Principios de adición y multiplicación; permutaciones y combinaciones simples.',
          },
          {
            titulo: 'Probabilidades y desafío integrador',
            nivel: 'avanzado',
            detalle: 'Regla de Laplace, sucesos independientes y problemas que integran los temas del curso.',
          },
        ],
      },
    ],
  },
  geometria: {
    sumilla:
      'El curso de Geometría del ciclo de verano de Nexum tiene como propósito desarrollar el razonamiento espacial, la capacidad de abstracción y el dominio de herramientas geométricas fundamentales en estudiantes de educación secundaria. El programa articula los contenidos esenciales de la geometría plana y una introducción práctica a la geometría del espacio, organizados de manera progresiva para atender tanto a alumnos que buscan reforzar su base escolar como a estudiantes de los últimos años que desean proyectarse hacia un nivel preuniversitario.',
    semanas: [
      {
        semana: 1,
        tema: 'Fundamentos y triángulos I',
        contenidos: [
          {
            titulo: 'Segmentos y ángulos',
            nivel: 'basico',
            detalle: 'Operaciones con segmentos, bisectriz y ángulos formados por dos rectas paralelas y una secante.',
          },
          {
            titulo: 'Triángulos I',
            nivel: 'basico',
            detalle:
              'Suma de ángulos internos y externos, clasificación (isósceles, equilátero) y desigualdad triangular.',
          },
          {
            titulo: 'Líneas notables',
            nivel: 'basico',
            detalle: 'Identificación y trazo de altura, mediana, bisectriz y mediatriz.',
          },
        ],
      },
      {
        semana: 2,
        tema: 'Triángulos II y trazos auxiliares',
        contenidos: [
          {
            titulo: 'Congruencia de triángulos',
            nivel: 'intermedio',
            detalle:
              'Criterios (LAL, ALA, LLL), triángulos rectángulos notables (30°–60°, 37°–53°, 45°), teorema de la bisectriz, mediatriz y base media.',
          },
          {
            titulo: 'Trazos auxiliares',
            nivel: 'avanzado',
            detalle:
              'Construcción de triángulos isósceles y equiláteros internos o externos para el cálculo de ángulos.',
          },
        ],
      },
      {
        semana: 3,
        tema: 'Polígonos y cuadriláteros',
        contenidos: [
          {
            titulo: 'Polígonos',
            nivel: 'basico',
            detalle: 'Clasificación, suma de ángulos internos y externos, y cálculo del número de diagonales.',
          },
          {
            titulo: 'Cuadriláteros',
            nivel: 'basico',
            detalle:
              'Propiedades fundamentales de paralelogramos (cuadrado, rectángulo, rombo, romboide) y mediana del trapecio.',
          },
        ],
      },
      {
        semana: 4,
        tema: 'Circunferencia integral',
        contenidos: [
          {
            titulo: 'Circunferencia I',
            nivel: 'intermedio',
            detalle:
              'Elementos, radio perpendicular a la tangente, cuerdas iguales, ángulos en la circunferencia (central, inscrito, interior, exterior) y teoremas de Poncelet y Pitot.',
          },
          {
            titulo: 'Circunferencia II',
            nivel: 'avanzado',
            detalle: 'Cuadrilátero inscrito e inscriptible, y noción de arco capaz.',
          },
        ],
      },
      {
        semana: 5,
        tema: 'Proporcionalidad y puntos notables',
        contenidos: [
          {
            titulo: 'Proporcionalidad y semejanza',
            nivel: 'intermedio',
            detalle:
              'Teorema de Thales, teorema de la bisectriz interior y exterior, y criterios de semejanza de triángulos.',
          },
          {
            titulo: 'Puntos notables y teoremas',
            nivel: 'avanzado',
            detalle:
              'Propiedades del baricentro, ortocentro, incentro y circuncentro; teorema de Menelao y teorema de Ceva.',
          },
        ],
      },
      {
        semana: 6,
        tema: 'Relaciones métricas',
        contenidos: [
          {
            titulo: 'Métricas en el triángulo rectángulo',
            nivel: 'intermedio',
            detalle: 'Teorema de Pitágoras, proyección ortogonal, teorema de la altura y de los catetos.',
          },
          {
            titulo: 'Métricas en la circunferencia',
            nivel: 'avanzado',
            detalle: 'Teoremas de las cuerdas, de las secantes y de la tangente.',
          },
          {
            titulo: 'Métricas en oblicuángulos',
            nivel: 'avanzado',
            detalle: 'Teorema de las proyecciones, teorema de la mediana y teorema de Stewart.',
          },
        ],
      },
      {
        semana: 7,
        tema: 'Áreas de regiones planas',
        contenidos: [
          {
            titulo: 'Áreas y perímetros básicos',
            nivel: 'basico',
            detalle: 'Cálculo directo en triángulos (base × altura / 2), cuadrados, rectángulos, trapecios y círculos.',
          },
          {
            titulo: 'Áreas sombreadas y relación de áreas',
            nivel: 'intermedio',
            detalle:
              'Fórmula trigonométrica, fórmula de Herón, sector circular y cálculo por traslado o diferencia de regiones.',
          },
        ],
      },
      {
        semana: 8,
        tema: 'Geometría del espacio',
        contenidos: [
          {
            titulo: 'Sólidos básicos',
            nivel: 'intermedio',
            detalle:
              'Cálculo de áreas laterales, totales y volúmenes de cubos, prismas rectos y cilindros de revolución.',
          },
          {
            titulo: 'Sólidos compuestos y de revolución',
            nivel: 'avanzado',
            detalle:
              'Pirámides regulares, conos de revolución (desarrollo lateral), esferas (área y volumen) y aplicación del teorema de Pitágoras en el espacio.',
          },
        ],
      },
    ],
  },
  trigonometria: {
    sumilla:
      'El curso de Trigonometría del ciclo de verano de Nexum busca que los estudiantes comprendan cómo los ángulos y las relaciones entre sus medidas permiten resolver situaciones matemáticas y problemas de nuestro entorno. A lo largo de ocho semanas se desarrollarán, de manera progresiva, los fundamentos de la medición angular, el sector circular, las razones trigonométricas, el trabajo en el plano cartesiano y las identidades trigonométricas. Las clases combinarán explicaciones visuales, ejemplos cercanos, práctica guiada y desafíos de distinta dificultad. De este modo, quienes recién se aproximan al curso podrán construir una base clara, mientras que los estudiantes de los últimos grados tendrán oportunidades para profundizar y poner a prueba su razonamiento.',
    semanas: [
      {
        semana: 1,
        tema: 'Ángulos y sistemas de medición angular',
        contenidos: [
          {
            titulo: 'Ángulo trigonométrico',
            nivel: 'basico',
            detalle: 'Concepto y generación del ángulo; sentido de giro horario y antihorario.',
          },
          {
            titulo: 'Sistemas de medición',
            nivel: 'basico',
            detalle: 'Sistema sexagesimal, centesimal y radial; equivalencias entre grados, minutos y segundos.',
          },
          {
            titulo: 'Conversión angular',
            nivel: 'intermedio',
            detalle:
              'Conversión entre sistemas y relación numérica entre las medidas sexagesimal, centesimal y radial.',
          },
          {
            titulo: 'Desafíos de medición',
            nivel: 'avanzado',
            detalle: 'Operaciones y problemas que combinan más de un sistema de medición angular.',
          },
        ],
      },
      {
        semana: 2,
        tema: 'Sector circular, ruedas y poleas',
        contenidos: [
          {
            titulo: 'Elementos del sector circular',
            nivel: 'basico',
            detalle: 'Reconocimiento de radio, arco, ángulo central y sector circular.',
          },
          {
            titulo: 'Longitud y área',
            nivel: 'basico',
            detalle: 'Cálculo de longitud de arco, área del sector circular y área del trapecio circular.',
          },
          {
            titulo: 'Sectores concéntricos',
            nivel: 'intermedio',
            detalle: 'Relaciones entre sectores circulares concéntricos y comparación de longitudes y áreas.',
          },
          {
            titulo: 'Ruedas, poleas y engranajes',
            nivel: 'avanzado',
            detalle: 'Número de vueltas y relaciones de giro en ruedas y poleas en contacto o concéntricas.',
          },
        ],
      },
      {
        semana: 3,
        tema: 'Razones trigonométricas de ángulos agudos',
        contenidos: [
          {
            titulo: 'Razones trigonométricas',
            nivel: 'basico',
            detalle:
              'Definición de seno, coseno, tangente, cotangente, secante y cosecante en el triángulo rectángulo.',
          },
          {
            titulo: 'Triángulos notables',
            nivel: 'intermedio',
            detalle:
              'Relaciones exactas en triángulos de 30°–60° y 45°–45°, y uso de triángulos aproximados de 37°–53° y 16°–74°.',
          },
          {
            titulo: 'Relaciones entre razones',
            nivel: 'intermedio',
            detalle: 'Razones de ángulos complementarios y propiedades de las razones recíprocas.',
          },
          {
            titulo: 'Retos de aplicación',
            nivel: 'avanzado',
            detalle: 'Problemas que requieren combinar razones trigonométricas y propiedades de triángulos.',
          },
        ],
      },
      {
        semana: 4,
        tema: 'Triángulos rectángulos y ángulos verticales',
        contenidos: [
          {
            titulo: 'Resolución de triángulos',
            nivel: 'basico',
            detalle: 'Cálculo de lados desconocidos a partir de un lado y un ángulo agudo conocido.',
          },
          {
            titulo: 'Áreas triangulares',
            nivel: 'intermedio',
            detalle: 'Cálculo de áreas de regiones triangulares mediante relaciones trigonométricas.',
          },
          {
            titulo: 'Ángulos verticales',
            nivel: 'intermedio',
            detalle: 'Ángulos de elevación y depresión; representación e interpretación de situaciones.',
          },
          {
            titulo: 'Aplicaciones de alturas y distancias',
            nivel: 'avanzado',
            detalle:
              'Resolución de problemas contextualizados que combinan diagramas, medidas y más de una relación trigonométrica.',
          },
        ],
      },
      {
        semana: 5,
        tema: 'Introducción a la geometría analítica',
        contenidos: [
          {
            titulo: 'Plano cartesiano',
            nivel: 'basico',
            detalle: 'Sistema de coordenadas rectangulares y ubicación de puntos en el plano.',
          },
          {
            titulo: 'Distancia y punto medio',
            nivel: 'intermedio',
            detalle: 'Cálculo de la distancia entre dos puntos y del punto medio de un segmento.',
          },
          {
            titulo: 'División de segmentos',
            nivel: 'intermedio',
            detalle: 'División de un segmento en una razón dada.',
          },
          {
            titulo: 'Áreas en el plano',
            nivel: 'avanzado',
            detalle: 'Cálculo de áreas de regiones poligonales a partir de coordenadas.',
          },
        ],
      },
      {
        semana: 6,
        tema: 'Ángulos en posición normal y razones en el plano',
        contenidos: [
          {
            titulo: 'Ángulos en posición normal',
            nivel: 'basico',
            detalle: 'Definición, lado inicial, lado final y radio vector.',
          },
          {
            titulo: 'Ángulos cuadrantales y coterminales',
            nivel: 'basico',
            detalle: 'Reconocimiento de ángulos cuadrantales y construcción de ángulos coterminales.',
          },
          {
            titulo: 'Signos por cuadrante',
            nivel: 'intermedio',
            detalle:
              'Ubicación de ángulos en los cuatro cuadrantes y análisis de los signos de las razones trigonométricas.',
          },
          {
            titulo: 'Razones en el plano cartesiano',
            nivel: 'avanzado',
            detalle: 'Definición y cálculo de las seis razones trigonométricas en el plano cartesiano.',
          },
        ],
      },
      {
        semana: 7,
        tema: 'Identidades fundamentales y arcos compuestos',
        contenidos: [
          {
            titulo: 'Identidades fundamentales',
            nivel: 'basico',
            detalle: 'Identidades recíprocas, por cociente y pitagóricas.',
          },
          {
            titulo: 'Transformación de expresiones',
            nivel: 'intermedio',
            detalle: 'Simplificación y reducción de expresiones trigonométricas mediante identidades.',
          },
          {
            titulo: 'Arcos compuestos',
            nivel: 'avanzado',
            detalle: 'Razones trigonométricas de la suma y diferencia de dos ángulos: seno, coseno y tangente.',
          },
          {
            titulo: 'Demostración y aplicación',
            nivel: 'avanzado',
            detalle: 'Uso de identidades en demostraciones básicas y resolución de ejercicios.',
          },
        ],
      },
      {
        semana: 8,
        tema: 'Arco doble y triple: aplicaciones y desafíos',
        contenidos: [
          {
            titulo: 'Arco doble',
            nivel: 'intermedio',
            detalle: 'Concepto y fórmulas del seno, coseno y tangente del ángulo doble.',
          },
          {
            titulo: 'Arco triple',
            nivel: 'avanzado',
            detalle: 'Relaciones y fórmulas del seno, coseno y tangente del ángulo triple.',
          },
          {
            titulo: 'Simplificación y cálculo',
            nivel: 'avanzado',
            detalle: 'Aplicación de las fórmulas de arco doble y triple en ejercicios de cálculo y transformación.',
          },
          {
            titulo: 'Desafío integrador',
            nivel: 'avanzado',
            detalle:
              'Problemas que relacionan los contenidos desarrollados durante el curso y promueven el razonamiento.',
          },
        ],
      },
    ],
  },
};
