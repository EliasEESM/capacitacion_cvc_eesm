import { CopyFormulaBox } from '../../shared/components/training/CopyFormulaBox';
import type { WorkshopExercise } from '../../shared/components/training/PracticeWorkshop';
import type { StudySection } from '../../shared/components/training/StudyCardGrid';
import { TcmComparisonSim } from './TcmComparisonSim';
import { TcmDeltaHCanvas } from './TcmDeltaHCanvas';
import { TcmFormulaInspector } from './TcmFormulaInspector';

export const TCM_HERO_TEX =
  'T_{\\text{TCM}} = \\dfrac{\\Delta H / R}{-\\ln\\!\\left( \\dfrac{1}{n} \\sum_{i=1}^{n} \\exp\\!\\left( -\\dfrac{\\Delta H / R}{T_i\\,(\\text{K})} \\right) \\right)} - 273{,}15';

export const TCM_REFERENCE_PARAMS = [
  { label: 'ΔH Estándar (USP <1079>)', value: '83,144 kJ/mol' },
  { label: 'Constante R', value: '0,0083144 kJ/(mol·K)' },
  { label: 'Cociente ΔH / R', value: '10 000 K' },
  { label: 'Escala de cálculo', value: 'K → °C' },
] as const;

export const TCM_SECTIONS: readonly StudySection[] = [
  {
    id: 'fundamentos',
    title: 'Concepto, Energía de Activación y Constante de los Gases',
    subtitle: 'Bloque 01 · Fundamentos Físicos',
    cards: [
      {
        id: 'tcm-ficha-01',
        code: 'FICHA 01',
        tag: 'Concepto + Simulador',
        title: '¿Qué es la Temperatura Cinética Media (TCM)?',
        excerpt: 'Definición técnica y diferencia entre la TCM y el promedio aritmético.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              La <strong>Temperatura Cinética Media (TCM)</strong> es la temperatura constante
              equivalente que produciría el mismo efecto cinético acumulado sobre un material o
              producto que una serie de temperaturas variables registradas durante un periodo
              determinado.
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-text-primary">
                Por qué no basta un promedio aritmético
              </h3>
              <p className="text-sm text-text-secondary">
                Un promedio aritmético asigna el mismo peso a cada lectura sin importar su magnitud.
                Sin embargo, los procesos de degradación química o térmica responden de forma{' '}
                <strong>exponencial</strong> al aumento de temperatura (ecuación de Arrhenius). Por
                ello, un incremento puntual elevado aporta mucho más efecto acumulado que varias
                horas en temperaturas bajas, haciendo que la TCM sea siempre mayor o igual que el
                promedio aritmético.
              </p>
            </div>
            <TcmComparisonSim />
          </>
        ),
      },
      {
        id: 'tcm-ficha-02',
        code: 'FICHA 02',
        tag: 'Animación Explicativa',
        title: 'Energía de Activación (ΔH) y criterios de selección',
        excerpt:
          'Animación paso a paso de la barrera energética ΔH y cómo elegir su valor según caracterización de equipo o producto específico.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              <strong>ΔH (o Eₐ)</strong> es la energía mínima por mol necesaria para que las
              moléculas superen la barrera energética e inicien una reacción de degradación
              térmica.
            </div>
            <TcmDeltaHCanvas />
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-text-primary">
                ¿De qué depende el valor asignado a ΔH?
              </h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-text-secondary">
                <li>
                  <strong>Caracterización de equipos, cámaras o almacenes (estándar genérico):</strong>{' '}
                  Se utiliza <strong>ΔH = 83,144 kJ/mol</strong> (19,872 kcal/mol), valor adoptado por
                  USP &lt;1079&gt; y el Consejo Internacional para la Armonización (ICH), que produce
                  exactamente <strong>ΔH/R = 10 000 K</strong>.
                </li>
                <li>
                  <strong>Evaluación de un producto específico:</strong> Se utiliza la energía de
                  activación experimental del fármaco o insumo obtenida de estudios de estabilidad
                  acelerada (típicamente entre 42 y 125 kJ/mol, o 10 a 30 kcal/mol).
                </li>
              </ul>
            </div>
          </>
        ),
      },
      {
        id: 'tcm-ficha-03',
        code: 'FICHA 03',
        tag: 'Relación Equipo–Producto',
        span: 'full',
        title: 'Constante Universal de los Gases (R)',
        excerpt:
          'Por qué aparece la constante R en una caracterización térmica y cómo conecta el perfil del equipo con la cinética del producto.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              La constante universal de los gases <strong>R</strong> (0,0083144 kJ/(mol·K) o
              0,0019872 kcal/(mol·K)) vincula la escala de energía química molar (ΔH) con la escala
              de temperatura termodinámica absoluta (K).
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-text-primary">
                ¿Qué relación tiene R con la caracterización de un equipo?
              </h3>
              <p className="text-sm text-text-secondary">
                Un equipo isotérmico, almacén o transporte no tiene una constante de gases propia;
                sin embargo, el propósito de calificarlo es asegurar que el ambiente interno generado
                preserve la estabilidad de los productos almacenados en él. En la ecuación de
                Arrhenius, la tasa de degradación depende de la razón entre la barrera de activación
                del producto (<strong>ΔH</strong>) y la energía térmica disponible por mol a la
                temperatura del equipo (<strong>R · T</strong>).
              </p>
            </div>
            <div className="cv-table-wrap">
              <table className="cv-table">
                <thead>
                  <tr>
                    <th>Elemento</th>
                    <th>Qué aporta al cálculo de TCM</th>
                    <th>Ejemplo numérico estándar</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Perfil del equipo (Tᵢ)</strong>
                    </td>
                    <td>Lecturas reales capturadas por termopares o registradores calibrados.</td>
                    <td className="font-mono">Temperatura en °C convertida a K (+ 273,15)</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Sensibilidad del producto (ΔH)</strong>
                    </td>
                    <td>Energía de activación de degradación térmica del material evaluado.</td>
                    <td className="font-mono">83,144 kJ/mol (genérico) o Eₐ experimental</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Factor de acoplamiento (R)</strong>
                    </td>
                    <td>Traduce la energía molar a kelvin para compararla directamente contra Tᵢ.</td>
                    <td className="font-mono">0,0083144 kJ/(mol·K) → ΔH/R = 10 000 K</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ),
      },
    ],
  },
  {
    id: 'anatomia',
    title: 'Ecuación y Análisis Dimensional',
    subtitle: 'Bloque 02 · Rigor Matemático',
    cards: [
      {
        id: 'tcm-ficha-04',
        code: 'FICHA 04',
        tag: 'Diagrama Interactivo',
        title: 'Fórmula de TCM',
        excerpt: 'Haz clic en cada bloque de la ecuación para entender cada concepto que integra la fórmula.',
        renderBody: () => (
          <>
            <TcmFormulaInspector />
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-text-primary">
                ¿Para qué convertir a Kelvin si al final deberé reportar en °C?
              </h3>
              <p className="text-sm text-text-secondary">
                En la relación de Arrhenius el denominador <code className="font-mono">Tᵢ</code> debe
                partir del cero absoluto termodinámico (0 K). Si se usaran °C directamente, una
                lectura de 0 °C generaría una división entre cero y temperaturas bajo cero
                invertirían el signo exponencial. Al terminar, se restan{' '}
                <code className="font-mono">273,15</code> únicamente para reportar el resultado en °C.
              </p>
            </div>
          </>
        ),
      },
      {
        id: 'tcm-ficha-05',
        code: 'FICHA 05',
        tag: 'Análisis Dimensional',
        title: 'Análisis dimensional paso a paso',
        excerpt:
          'Comprobación exacta de cómo se cancelan las unidades de energía y mol hasta entregar una temperatura válida en °C.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              Toda función trascendente (<code className="font-mono">EXP</code> y{' '}
              <code className="font-mono">LN</code>) exige argumentos estrictamente{' '}
              <strong>adimensionales</strong>. El cociente ΔH/R en kelvin garantiza esta consistencia.
            </div>
            <div className="cv-table-wrap">
              <table className="cv-table">
                <thead>
                  <tr>
                    <th>Segmento</th>
                    <th>Dimensión</th>
                    <th>Interpretación física</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-mono">ΔH / R</td>
                    <td className="font-mono">[K]</td>
                    <td>[kJ/mol] ÷ [kJ/(mol·K)] = K</td>
                  </tr>
                  <tr>
                    <td className="font-mono">Tᵢ + 273,15</td>
                    <td className="font-mono">[K]</td>
                    <td>Temperatura termodinámica absoluta</td>
                  </tr>
                  <tr>
                    <td className="font-mono">-(ΔH/R) / Tᵢ</td>
                    <td className="font-mono">[1]</td>
                    <td>Relación térmica adimensional</td>
                  </tr>
                  <tr>
                    <td className="font-mono">EXP(...) y PROMEDIO</td>
                    <td className="font-mono">[1]</td>
                    <td>Efecto cinético relativo promedio</td>
                  </tr>
                  <tr>
                    <td className="font-mono">-LN(...)</td>
                    <td className="font-mono">[1]</td>
                    <td>Inverso logarítmico adimensional</td>
                  </tr>
                  <tr>
                    <td className="font-mono">(ΔH/R) / (-LN)</td>
                    <td className="font-mono">[K]</td>
                    <td>TCM expresada en kelvin</td>
                  </tr>
                  <tr>
                    <td className="font-mono">- 273,15</td>
                    <td className="font-mono">[°C]</td>
                    <td>Desplazamiento de escala a Celsius</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ),
      },
    ],
  },
  {
    id: 'excel',
    title: 'Cálculo de TCM en Excel en Una Sola Celda',
    subtitle: 'Bloque 03 · TCM en CVC de Occidente',
    cards: [
      {
        id: 'tcm-ficha-06',
        code: 'FICHA 06',
        tag: 'Fórmula en 1 Celda',
        span: 'full',
        title: 'Cómo sustituir hojas auxiliares extensas por una única fórmula limpia en Excel',
        excerpt:
          'Fórmula lista para copiar en tu archivo, desglose de cada función de Excel y buenas prácticas de delimitación de rangos.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              En lugar de crear 8 columnas auxiliares para miles de filas, Excel permite calcular la
              TCM en <strong>una sola celda</strong> delimitando directamente el rango de
              temperaturas de tu tabla.
            </div>

            <CopyFormulaBox
              title="Opción 1 · Estándar genérico (ΔH / R = 10 000 K · Coma decimal)"
              formula="=10000/(-LN(PROMEDIO(EXP(-10000/(C2:C100+273,15))))) - 273,15"
            />
            <CopyFormulaBox
              title="Opción 2 · Parametrizada referenciando celda de ΔH/R (ej. $F$3)"
              formula="=$F$3/(-LN(PROMEDIO(EXP(-$F$3/(C2:C100+273,15))))) - 273,15"
            />

            <div className="cv-table-wrap">
              <table className="cv-table">
                <thead>
                  <tr>
                    <th>Bloque en Excel</th>
                    <th>Qué ejecuta internamente</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-mono">C2:C100+273,15</td>
                    <td>Suma 273,15 a cada celda del rango para generar un vector en kelvin.</td>
                  </tr>
                  <tr>
                    <td className="font-mono">EXP(-10000/(...))</td>
                    <td>Calcula el factor exponencial de Arrhenius para cada lectura.</td>
                  </tr>
                  <tr>
                    <td className="font-mono">PROMEDIO(...)</td>
                    <td>Suma todos los factores exponenciales y divide entre n lecturas.</td>
                  </tr>
                  <tr>
                    <td className="font-mono">-LN(...)</td>
                    <td>Obtiene el logaritmo natural del promedio exponencial e invierte el signo.</td>
                  </tr>
                  <tr>
                    <td className="font-mono">10000/(...) - 273,15</td>
                    <td>Calcula la TCM en kelvin y realiza el desplazamiento final a Celsius.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ul className="list-disc space-y-2 pl-5 text-sm text-text-secondary">
              <li>
                <strong>Delimitar el rango exacto:</strong> No incluyas filas vacías debajo de tus
                datos; en operaciones matriciales, una celda vacía se evalúa como{' '}
                <code className="font-mono">0 °C</code> (273,15 K) y altera el resultado.
              </li>
              <li>
                <strong>Intervalo de muestreo constante (Δt):</strong> La función{' '}
                <code className="font-mono">PROMEDIO</code> asume que todas las lecturas fueron
                registradas a la misma frecuencia temporal.
              </li>
            </ul>
          </>
        ),
      },
    ],
  },
];

export const TCM_EXERCISES: readonly WorkshopExercise[] = [
  {
    id: 'tcm-caso-1',
    shortLabel: 'Cadena de Frío',
    scenarioTitle: 'Caso 1: Cámara de refrigeración (2 °C a 8 °C con excursiones de 0 °C a 15 °C)',
    parametersText:
      'Parámetros: ΔH = 83,144 kJ/mol | R = 0,0083144 kJ/(mol·K) → ΔH/R = 10 000 K | n = 10 lecturas.',
    readings: ['4,2', '4,5', '5,0', '5,4', '6,1', '7,8', '10,5', '8,2', '5,6', '4,7'],
    question: '¿Cuál es el valor de la TCM resultante para este registro?',
    options: [
      {
        label: '6,20 °C',
        correct: false,
        feedback:
          '6,20 °C corresponde al promedio aritmético simple. La TCM pondera exponencialmente el pico de 10,5 °C y siempre resulta mayor.',
      },
      {
        label: '6,44 °C',
        correct: true,
        feedback:
          '¡Excelente! La TCM (6,44 °C) refleja el peso cinético del pico de 10,5 °C, quedando 0,24 °C por encima del promedio simple (6,20 °C).',
      },
      {
        label: '6,85 °C',
        correct: false,
        feedback:
          'Verifica el signo negativo dentro de la exponencial y la conversión exacta sumando 273,15 a cada lectura.',
      },
      {
        label: '279,59 °C',
        correct: false,
        feedback:
          '279,59 es el resultado correcto en kelvin (K); faltó restar 273,15 al final para expresarlo en °C.',
      },
    ],
    stepsSummary: [
      'Promedio aritmético (referencia): 6,20 °C',
      'Suma exponencial Σ exp(-10 000 / Tᵢ): 2,928182 × 10⁻¹⁵',
      'Promedio exponencial (÷ 10): 2,928182 × 10⁻¹⁶',
      '-ln(Promedio): 35,766980',
      'TCM en kelvin: 10 000 / 35,766980 = 279,5875 K',
      'TCM en °C: 279,5875 - 273,15 = 6,44 °C',
    ],
  },
  {
    id: 'tcm-caso-2',
    shortLabel: 'Almacén con Excursión',
    scenarioTitle: 'Caso 2: Almacén controlado (15 °C a 25 °C) con excursión térmica',
    parametersText: 'Parámetros: ΔH/R = 10 000 K | n = 10 lecturas equidistantes.',
    readings: ['20,5', '21,0', '21,4', '22,0', '24,5', '29,8', '31,2', '26,4', '22,8', '21,4'],
    question: 'Determina la TCM del periodo con excursión:',
    options: [
      {
        label: '24,10 °C',
        correct: false,
        feedback:
          '24,10 °C es el promedio aritmético. Los picos de 29,8 °C y 31,2 °C elevan significativamente la TCM por encima del promedio.',
      },
      {
        label: '24,52 °C',
        correct: false,
        feedback:
          'Valor ligeramente bajo; verifica no haber truncado demasiados decimales al ingresar la notación científica (× 10⁻¹⁵).',
      },
      {
        label: '24,86 °C',
        correct: true,
        feedback:
          '¡Correcto! La TCM alcanza 24,86 °C (+0,76 °C respecto al promedio de 24,10 °C), mostrando el impacto real de la excursión.',
      },
      {
        label: '25,40 °C',
        correct: false,
        feedback: 'Revisa el valor de -ln(Promedio): debe aproximarse a 33,555655.',
      },
    ],
    stepsSummary: [
      'Promedio aritmético (referencia): 24,10 °C',
      'Suma exponencial Σ exp(-10 000 / Tᵢ): 2,672786 × 10⁻¹⁴',
      'Promedio exponencial (÷ 10): 2,672786 × 10⁻¹⁵',
      '-ln(Promedio): 33,555655',
      'TCM en kelvin: 10 000 / 33,555655 = 298,0124 K',
      'TCM en °C: 298,0124 - 273,15 = 24,86 °C',
    ],
  },
  {
    id: 'tcm-caso-3',
    shortLabel: 'Producto ΔH Específico',
    scenarioTitle: 'Caso 3: Producto sensible con energía de activación conocida',
    parametersText:
      'Parámetros del producto: ΔH = 104,60 kJ/mol | R = 0,0083144 kJ/(mol·K) → ΔH/R = 12 580,5831 K | n = 10 lecturas.',
    readings: ['22,0', '22,5', '23,0', '24,0', '25,5', '28,0', '32,5', '34,0', '27,0', '23,5'],
    question: 'Calcula la TCM empleando el cociente ΔH/R específico del producto:',
    options: [
      {
        label: '26,20 °C',
        correct: false,
        feedback:
          '26,20 °C es el promedio aritmético simple, no considera la cinética de Arrhenius.',
      },
      {
        label: '27,11 °C',
        correct: false,
        feedback:
          '27,11 °C es lo que se obtiene si usas el estándar genérico de 10 000 K. En este caso el producto exige ΔH/R = 12 580,5831 K.',
      },
      {
        label: '27,38 °C',
        correct: true,
        feedback:
          '¡Exacto! Al tener una energía de activación mayor (104,60 kJ/mol), el producto es más sensible a los picos de 32,5 °C y 34,0 °C, subiendo la TCM a 27,38 °C.',
      },
      {
        label: '28,05 °C',
        correct: false,
        feedback:
          'Verifica que hayas usado 12 580,5831 tanto en el numerador como dentro de la función exponencial.',
      },
    ],
    stepsSummary: [
      'Cociente ΔH/R: 104,60 / 0,0083144 = 12 580,5831 K',
      'Promedio aritmético (referencia): 26,20 °C',
      'Suma exponencial Σ exp(-12 580,5831 / Tᵢ): 6,600407 × 10⁻¹⁸',
      'Promedio exponencial (÷ 10): 6,600407 × 10⁻¹⁹',
      '-ln(Promedio): 41,861985',
      'TCM en kelvin: 12 580,5831 / 41,861985 = 300,5252 K',
      'TCM en °C: 300,5252 - 273,15 = 27,38 °C',
    ],
  },
  {
    id: 'tcm-caso-4',
    shortLabel: 'Estabilidad Acelerada',
    scenarioTitle: 'Caso 4: Cámara de estabilidad acelerada (objetivo 40 °C)',
    parametersText: 'Parámetros: ΔH/R = 10 000 K | n = 10 lecturas equidistantes.',
    readings: ['38,0', '39,2', '40,0', '40,5', '42,0', '46,5', '48,0', '44,2', '41,0', '39,6'],
    question: '¿Cuál es la TCM de esta corrida en cámara de estabilidad?',
    options: [
      {
        label: '41,90 °C',
        correct: false,
        feedback: '41,90 °C es el promedio aritmético simple de las 10 lecturas.',
      },
      {
        label: '42,39 °C',
        correct: true,
        feedback: '¡Correcto! Con 315,54 K - 273,15 obtienes exactamente 42,39 °C.',
      },
      {
        label: '43,12 °C',
        correct: false,
        feedback:
          'Revisa el exponente de notación científica al dividir entre 10 (debe quedar del orden de 10⁻¹⁴).',
      },
      {
        label: '315,54 °C',
        correct: false,
        feedback:
          '315,54 corresponde a la TCM en kelvin (K); recuerda restar 273,15 para obtener °C.',
      },
    ],
    stepsSummary: [
      'Promedio aritmético (referencia): 41,90 °C',
      'Suma exponencial Σ exp(-10 000 / Tᵢ): 1,723617 × 10⁻¹³',
      'Promedio exponencial (÷ 10): 1,723617 × 10⁻¹⁴',
      '-ln(Promedio): 31,691766',
      'TCM en kelvin: 10 000 / 31,691766 = 315,5394 K',
      'TCM en °C: 315,5394 - 273,15 = 42,39 °C',
    ],
  },
];
