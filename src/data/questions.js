// PLACEHOLDER QUESTION BANK — reemplazar con el banco real del cliente antes de publicar.
// Mantener exactamente 8/8/7/7 preguntas por categoría (o actualizar CATEGORIES junto con los datos).

export const CATEGORIES = [
  { id: 'razonamiento-matematico', label: 'Razonamiento Matemático', icon: '🧮', count: 8 },
  { id: 'comprension-lectora', label: 'Comprensión Lectora', icon: '📖', count: 8 },
  { id: 'metodologia-investigacion', label: 'Metodología de Investigación', icon: '🔬', count: 7 },
  { id: 'gramatica-ortografia', label: 'Gramática y Ortografía', icon: '✏️', count: 7 },
];

export const QUESTIONS = [
  // Razonamiento Matemático (8)
  {
    id: 1,
    categoryId: 'razonamiento-matematico',
    question: 'En una empresa, la razón entre hombres y mujeres es de 3 a 5. Si hay 24 hombres, ¿cuántas mujeres trabajan en la empresa?',
    options: ['32', '40', '45', '48'],
    correctAnswerIndex: 1,
  },
  {
    id: 2,
    categoryId: 'razonamiento-matematico',
    question: 'Un producto cuesta S/ 80 después de aplicar un descuento del 20%. ¿Cuál era su precio original?',
    options: ['S/ 90', 'S/ 96', 'S/ 100', 'S/ 104'],
    correctAnswerIndex: 2,
  },
  {
    id: 3,
    categoryId: 'razonamiento-matematico',
    question: 'Complete la secuencia: 2, 6, 12, 20, 30, ¿?',
    options: ['36', '40', '42', '44'],
    correctAnswerIndex: 2,
  },
  {
    id: 4,
    categoryId: 'razonamiento-matematico',
    question: 'Ana tiene el triple de la edad de su hijo. Dentro de 12 años, tendrá el doble de su edad. ¿Cuántos años tiene Ana actualmente?',
    options: ['30', '33', '36', '39'],
    correctAnswerIndex: 2,
  },
  {
    id: 5,
    categoryId: 'razonamiento-matematico',
    question: 'Una persona puede terminar un trabajo en 6 días y otra en 12 días. Trabajando juntas, ¿en cuántos días terminarían el trabajo?',
    options: ['3', '4', '5', '8'],
    correctAnswerIndex: 1,
  },
  {
    id: 6,
    categoryId: 'razonamiento-matematico',
    question: 'El promedio de 5 números es 20. Si se elimina uno de ellos, el promedio de los 4 restantes es 18. ¿Cuál es el número eliminado?',
    options: ['24', '26', '28', '30'],
    correctAnswerIndex: 2,
  },
  {
    id: 7,
    categoryId: 'razonamiento-matematico',
    question: 'Un tren recorre 240 km en 3 horas. Si su velocidad aumenta en 20 km/h, ¿cuánto tiempo demoraría en recorrer la misma distancia?',
    options: ['2 horas', '2.4 horas', '2.5 horas', '3 horas'],
    correctAnswerIndex: 1,
  },
  {
    id: 8,
    categoryId: 'razonamiento-matematico',
    question: 'En un grupo de 50 estudiantes, 30 estudian inglés, 25 estudian francés y 10 estudian ambos idiomas. ¿Cuántos no estudian ninguno de los dos?',
    options: ['5', '10', '15', '20'],
    correctAnswerIndex: 0,
  },

  // Comprensión Lectora (8)
  {
    id: 9,
    categoryId: 'comprension-lectora',
    question:
      'La investigación científica se basa en la observación sistemática de los fenómenos y en la formulación de hipótesis que puedan ser contrastadas empíricamente. Sin este proceso, el conocimiento se reduce a meras opiniones no verificables.\n\n¿Qué distingue, según el texto, al conocimiento científico de una simple opinión?',
    options: [
      'La cantidad de personas que la sostienen',
      'La posibilidad de contrastarla empíricamente',
      'La antigüedad de la idea',
      'La autoridad de quien la enuncia',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 10,
    categoryId: 'comprension-lectora',
    question:
      'Durante las últimas décadas, el acceso a la educación superior en América Latina se ha incrementado considerablemente; sin embargo, las brechas de calidad entre instituciones públicas y privadas persisten, afectando la empleabilidad de los egresados.\n\n¿Cuál es la idea principal del texto?',
    options: [
      'La educación superior ha dejado de ser accesible',
      'El aumento de acceso no ha eliminado las diferencias de calidad',
      'Las universidades privadas garantizan mejor empleo',
      'La empleabilidad depende solo del esfuerzo individual',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 11,
    categoryId: 'comprension-lectora',
    question:
      'El cambio climático representa uno de los mayores desafíos del siglo XXI. Sus efectos, que van desde el aumento del nivel del mar hasta la alteración de los patrones de precipitación, afectan de manera desproporcionada a las poblaciones más vulnerables.\n\nSegún el texto, ¿quiénes son más afectados por el cambio climático?',
    options: [
      'Los países con mayor industrialización',
      'Las poblaciones más vulnerables',
      'Las zonas de mayor altitud',
      'Los gobiernos locales',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 12,
    categoryId: 'comprension-lectora',
    question:
      'La procrastinación académica no es simplemente pereza; a menudo está relacionada con el miedo al fracaso o con estándares de perfección poco realistas que generan ansiedad frente a la tarea.\n\nDe acuerdo con el texto, la procrastinación académica se explica principalmente por:',
    options: [
      'Falta de tiempo disponible',
      'Factores emocionales como el miedo o la ansiedad',
      'Exceso de actividades extracurriculares',
      'Falta de interés en los estudios',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 13,
    categoryId: 'comprension-lectora',
    question:
      'Un estudio reciente concluyó que los estudiantes que dedican tiempo diario a la lectura recreativa desarrollan mayor capacidad de comprensión lectora que aquellos que solo leen material obligatorio.\n\n¿Qué relación establece el estudio mencionado?',
    options: [
      'La lectura obligatoria es más efectiva que la recreativa',
      'La lectura recreativa diaria mejora la comprensión lectora',
      'No existe relación entre lectura y comprensión',
      'La comprensión lectora depende únicamente de la edad',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 14,
    categoryId: 'comprension-lectora',
    question:
      'La inteligencia artificial ha transformado múltiples sectores productivos, automatizando tareas repetitivas y permitiendo que el capital humano se enfoque en actividades de mayor valor agregado, como la toma de decisiones estratégicas.\n\nSegún el texto, ¿cuál es un efecto positivo de la inteligencia artificial mencionado?',
    options: [
      'Elimina por completo el trabajo humano',
      'Permite enfocar el trabajo humano en tareas de mayor valor',
      'Reduce la necesidad de decisiones estratégicas',
      'Solo afecta al sector industrial',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 15,
    categoryId: 'comprension-lectora',
    question:
      'No todo lo que se mide es importante, ni todo lo importante puede medirse fácilmente. Esta afirmación cuestiona la tendencia actual de reducir la evaluación educativa exclusivamente a indicadores cuantitativos.\n\nEl propósito principal del texto es:',
    options: [
      'Defender el uso exclusivo de indicadores cuantitativos',
      'Cuestionar que la evaluación se limite a lo cuantificable',
      'Explicar cómo medir la importancia de un fenómeno',
      'Promover la eliminación de toda evaluación',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 16,
    categoryId: 'comprension-lectora',
    question:
      'Aunque la tecnología facilita el acceso a la información, no garantiza por sí sola el desarrollo del pensamiento crítico, el cual requiere de una mediación pedagógica intencionada.\n\nSegún el texto, el pensamiento crítico se desarrolla principalmente gracias a:',
    options: [
      'El acceso ilimitado a internet',
      'La mediación pedagógica intencionada',
      'El uso de dispositivos tecnológicos',
      'La memorización de información',
    ],
    correctAnswerIndex: 1,
  },

  // Metodología de Investigación (7)
  {
    id: 17,
    categoryId: 'metodologia-investigacion',
    question: '¿Cuál de las siguientes es una característica de la investigación cuantitativa?',
    options: [
      'Uso de datos numéricos y análisis estadístico',
      'Interpretación subjetiva de significados',
      'Diseño exclusivamente exploratorio',
      'Ausencia de hipótesis',
    ],
    correctAnswerIndex: 0,
  },
  {
    id: 18,
    categoryId: 'metodologia-investigacion',
    question: 'En una investigación, la variable que se manipula para observar su efecto sobre otra se denomina:',
    options: ['Variable dependiente', 'Variable interviniente', 'Variable independiente', 'Variable extraña'],
    correctAnswerIndex: 2,
  },
  {
    id: 19,
    categoryId: 'metodologia-investigacion',
    question:
      'El muestreo en el que todos los elementos de la población tienen la misma probabilidad de ser seleccionados se denomina:',
    options: [
      'Muestreo por conveniencia',
      'Muestreo probabilístico aleatorio simple',
      'Muestreo por cuotas',
      'Muestreo intencional',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 20,
    categoryId: 'metodologia-investigacion',
    question: 'Una hipótesis de investigación se caracteriza principalmente por ser:',
    options: [
      'Una afirmación definitiva y ya comprobada',
      'Una suposición contrastable formulada antes de la recolección de datos',
      'Una opinión personal del investigador',
      'Una conclusión derivada del marco teórico',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 21,
    categoryId: 'metodologia-investigacion',
    question: 'El diseño de investigación en el que se mide una variable en un único momento del tiempo se denomina:',
    options: ['Diseño longitudinal', 'Diseño transversal', 'Diseño experimental', 'Diseño cuasi-experimental'],
    correctAnswerIndex: 1,
  },
  {
    id: 22,
    categoryId: 'metodologia-investigacion',
    question: 'La validez de un instrumento de medición se refiere a:',
    options: [
      'La consistencia de los resultados en mediciones repetidas',
      'El grado en que el instrumento mide realmente lo que pretende medir',
      'La facilidad de aplicación del instrumento',
      'El costo de elaboración del instrumento',
    ],
    correctAnswerIndex: 1,
  },
  {
    id: 23,
    categoryId: 'metodologia-investigacion',
    question:
      'En el método científico, la fase que consiste en contrastar la hipótesis con la evidencia empírica recolectada corresponde a:',
    options: [
      'Planteamiento del problema',
      'Formulación del marco teórico',
      'Comprobación o contrastación de hipótesis',
      'Formulación de conclusiones',
    ],
    correctAnswerIndex: 2,
  },

  // Gramática y Ortografía (7)
  {
    id: 24,
    categoryId: 'gramatica-ortografia',
    question: '¿Cuál de las siguientes palabras está correctamente acentuada?',
    options: ['Examen', 'Exámen', 'Éxamen', 'Ex-amen'],
    correctAnswerIndex: 0,
  },
  {
    id: 25,
    categoryId: 'gramatica-ortografia',
    question: 'Identifique la oración con puntuación correcta:',
    options: ['"Si vienes, avísame."', '"Si vienes avísame"', '"Si, vienes avísame."', '"Si vienes; avísame"'],
    correctAnswerIndex: 0,
  },
  {
    id: 26,
    categoryId: 'gramatica-ortografia',
    question: '¿Cuál de las siguientes palabras es esdrújula?',
    options: ['Camión', 'Rápido', 'Pared', 'Reloj'],
    correctAnswerIndex: 1,
  },
  {
    id: 27,
    categoryId: 'gramatica-ortografia',
    question: 'Señale la oración que presenta un uso incorrecto del gerundio (gerundio de posterioridad):',
    options: [
      '"Estudiando mucho, aprobó el examen."',
      '"El auto chocó, causando varios heridos."',
      '"Se cayó, rompiéndose el brazo tres días después."',
      '"Llegó corriendo a la reunión."',
    ],
    correctAnswerIndex: 2,
  },
  {
    id: 28,
    categoryId: 'gramatica-ortografia',
    question: '¿Cuál de las siguientes oraciones presenta un caso de leísmo?',
    options: [
      '"Le vi en el parque ayer" (refiriéndose a un hombre)',
      '"Lo vi en el parque ayer."',
      '"La vi en el parque ayer."',
      '"Los vi en el parque ayer."',
    ],
    correctAnswerIndex: 0,
  },
  {
    id: 29,
    categoryId: 'gramatica-ortografia',
    question: 'Complete correctamente: "Ellos ______ llegado temprano si hubieran salido a tiempo."',
    options: ['habrían', 'habrán', 'habían', 'hubieran'],
    correctAnswerIndex: 0,
  },
  {
    id: 30,
    categoryId: 'gramatica-ortografia',
    question: '¿Cuál de las siguientes palabras contiene un hiato?',
    options: ['Aire', 'Ciudad', 'Caótico', 'Cielo'],
    correctAnswerIndex: 2,
  },
];

console.assert(QUESTIONS.length === 30, `Se esperaban 30 preguntas, hay ${QUESTIONS.length}`);
CATEGORIES.forEach((cat) => {
  const actual = QUESTIONS.filter((q) => q.categoryId === cat.id).length;
  console.assert(actual === cat.count, `Categoría ${cat.id}: se esperaban ${cat.count}, hay ${actual}`);
});
