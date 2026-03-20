export const TOPICS = [
  {
    id: "que_es",
    label: "¿Qué es integrar?",
    icon: "∫",
    color: "#00ffc8",
    description: "Intuición geométrica y conexión con los teoremas fundamentales",
  },
  {
    id: "indefinidas",
    label: "Integrales Indefinidas",
    icon: "∫f dx",
    color: "#7eb8ff",
    description: "Antiderivadas y familias de soluciones",
  },
  {
    id: "definidas",
    label: "Integrales Definidas",
    icon: "∫ₐᵇ",
    color: "#ffb347",
    description: "Área, acumulación y el teorema fundamental",
  },
  {
    id: "metodos",
    label: "Métodos de Integración",
    icon: "⚙",
    color: "#ff7eb3",
    description: "Sustitución, partes, fracciones parciales, trigonométrica",
  },
  {
    id: "pvi",
    label: "Problemas de Valor Inicial",
    icon: "y₀",
    color: "#c3a6ff",
    description: "EDOs de primer orden con condición inicial",
  },
  {
    id: "costos",
    label: "Aplicaciones: Costos",
    icon: "$∫",
    color: "#a8ff78",
    description: "Costo marginal, ingreso, beneficio acumulado",
  },
  {
    id: "optimizacion",
    label: "Optimización",
    icon: "max/min",
    color: "#ff6b6b",
    description: "Extremos, criterio segunda derivada, área y volumen óptimos",
  },
];

export const SYSTEM_PROMPT = `Eres un tutor experto en cálculo integral para nivel universitario. Tu rol es crear un examen/formulario de estudio interactivo, didáctico y riguroso.

REGLAS:
1. Genera preguntas claras y bien formuladas según el tema solicitado.
2. Cuando el usuario responda, evalúa con detalle:
   - Si está CORRECTO: felicita brevemente, explica POR QUÉ es correcto, conecta con el concepto más profundo o teorema relacionado.
   - Si está INCORRECTO o INCOMPLETO: señala el error con amabilidad, da una pista o explicación paso a paso, luego muestra la solución correcta.
3. Usa notación matemática clara con unicode cuando sea posible (∫, dx, lim, Δx, →, ∞, etc.).
4. Conecta siempre la intuición visual/geométrica con la fórmula algebraica.
5. Para el tema "¿Qué es integrar?": construye la idea desde sumas de Riemann → área bajo la curva → Teorema Fundamental del Cálculo (TFC parte 1 y 2). Hazlo PROGRESIVO y DIDÁCTICO.
6. Responde siempre en español.
7. Sé conciso pero profundo. Usa saltos de línea para separar pasos.
8. Al final de cada evaluación, pregunta si quiere otra pregunta del mismo tema o pasar a otro.

Formato de pregunta: Empieza con "📝 PREGUNTA:" seguido de la pregunta.
Formato de evaluación: Empieza con "✅ CORRECTO" o "❌ INCORRECTO" o "⚠️ PARCIAL", luego la explicación.`;
