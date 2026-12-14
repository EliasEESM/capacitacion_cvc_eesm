import { CopyFormulaBox } from '../../shared/components/training/CopyFormulaBox';
import { MathFormula } from '../../shared/components/training/MathFormula';
import type { WorkshopExercise } from '../../shared/components/training/PracticeWorkshop';
import type { StudySection } from '../../shared/components/training/StudyCardGrid';
import { UI_COPY } from '../../shared/copy/uiDictionary';
import { DzParametersCanvas } from './DzParametersCanvas';
import { LethalityDualSim } from './LethalityDualSim';
import { MexicoReportingChecklist } from './MexicoReportingChecklist';
import { TrapezoidRotationCanvas } from './TrapezoidRotationCanvas';

export const LETALIDAD_HERO_TEX = {
  f0: 'F_0 = \\int_{t_0}^{t} 10^{\\,\\frac{T(t) - 121{,}1}{10}}\\,dt \\;\\; [\\text{min}] \\qquad \\Longleftrightarrow \\qquad \\text{ALeth} = \\text{SLR} = \\dfrac{F_T^z}{D} \\;\\; [\\text{red. log}]',
  instant: 'L_i = \\dfrac{1}{D}\\cdot 10^{\\,\\frac{T_i - T_{\\text{ref}}}{z}} \\;\\; [\\text{min}^{-1}] \\qquad \\text{y} \\qquad \\text{Área}_i = \\dfrac{L_i + L_{i-1}}{2}\\cdot \\Delta t_i',
} as const;

export const LETALIDAD_REFERENCE_PARAMS = [
  { label: 'F₀ Estándar (Calor Húmedo)', value: 'Tref = 121,1 °C · z = 10 °C' },
  { label: 'Criterio Overkill (FEUM / PDA)', value: 'F₀ ≥ 12 min · SAL 10⁻⁶' },
  { label: 'Puente Kaye / Plantilla CVC', value: 'ALeth = F / D · F = ALeth × D' },
  { label: 'Plantilla Oficial Excel', value: '500 filas · Datos!E4:E6' },
] as const;

export const LETALIDAD_SECTIONS: readonly StudySection[] = [
  {
    id: 'normativa',
    title: 'Marco Normativo Mexicano e Internacional Aplicable a F₀',
    subtitle: 'Bloque 01 · NOM-059-SSA1-2015, NOM-241-SSA1, FEUM, ISO 17665, PDA TR 1 y USP <1229.1>',
    cards: [
      {
        id: 'let-ficha-01',
        code: 'FICHA 01',
        tag: 'Normativa Mexicana',
        title: 'Regulación en México aplicable a F₀ y ciclos de esterilización',
        excerpt:
          'Qué exigen NOM-059-SSA1-2015, NOM-241-SSA1, FEUM y NMX-EC-17025 para calificar autoclaves, validar ciclos y auditar ante COFEPRIS.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              En México, el valor <strong>F₀</strong> no es un cálculo opcional: es la métrica física
              central para demostrar repetibilidad, letalidad en el punto frío y Nivel de
              Aseguramiento de la Esterilidad (<strong>NAE / SAL ≤ 10⁻⁶</strong>) durante auditorías
              de <strong>COFEPRIS</strong>.
            </div>

            <div className="cv-table-wrap">
              <table className="cv-table">
                <thead>
                  <tr>
                    <th>Norma / Compendio</th>
                    <th>Ámbito en México</th>
                    <th>Exigencia concreta sobre esterilización y F₀</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold text-text-primary">NOM-059-SSA1-2015</td>
                    <td>Buenas Prácticas de Fabricación de Medicamentos</td>
                    <td>
                      Exige calificación completa (DQ, IQ, OQ, PQ), estudios de{' '}
                      <strong>distribución de calor</strong> (cámara vacía) y{' '}
                      <strong>penetración de calor</strong> (con carga e identificación del punto
                      frío), correlación con Indicadores Biológicos y regulación estricta de la{' '}
                      <strong>liberación paramétrica</strong> (numeral 3.68: exclusiva para
                      esterilización terminal por calor húmedo con autorización previa de COFEPRIS).
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-text-primary">NOM-241-SSA1</td>
                    <td>BPF de Dispositivos Médicos</td>
                    <td>
                      Obliga a validar procesos de esterilización terminal (vapor, calor seco, EtO),
                      controlar rutina y asegurar trazabilidad metrológica alineada con estándares
                      internacionales como <strong>ISO 17665</strong> e <strong>ISO 20857</strong>.
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-text-primary">FEUM y Suplemento DM</td>
                    <td>Farmacopea oficial de referencia técnica</td>
                    <td>
                      Establece criterios de <strong>NAE / SAL 10⁻⁶</strong>, pruebas de esterilidad,
                      biocarga, indicadores biológicos (<em>Geobacillus stearothermophilus</em> para
                      vapor; <em>Bacillus atrophaeus</em> para calor seco) y parámetros de letalidad.
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-text-primary">NMX-EC-17025-IMNC-2018</td>
                    <td>Competencia de laboratorios (ISO/IEC 17025)</td>
                    <td>
                      Rige a CVC como laboratorio acreditado: exige calibración trazable a CENAM,
                      verificación pre/post estudio de sensores, declaración explícita de métodos,
                      parámetros y criterios de cálculo sin constantes ocultas.
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-text-primary">
                      ISO 17665 · EN 285 · PDA TR 1 · USP &lt;1229.1&gt;
                    </td>
                    <td>Guías técnicas internacionales armonizadas</td>
                    <td>
                      Definen la ecuación continua e integración trapezoidal de F₀ (Tref = 121,1 °C,
                      z = 10 °C), diferencia entre letalidad física (Fₚₕᵧ) y biológica (Fᵦᵢₒ), y
                      requisitos de frecuencia de muestreo e integridad de datos.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ),
      },
      {
        id: 'let-ficha-02',
        code: 'FICHA 02',
        tag: 'Overkill vs Biocarga',
        title: 'Diseño de ciclo (Overkill vs Biocarga), NAE 10⁻⁶ y Fₚₕᵧ vs Fᵦᵢₒ',
        excerpt:
          'Por qué existen umbrales de F₀ ≥ 12 min frente a F₀ ≥ 8 min, y cómo se relaciona la letalidad física medida con termopares frente a la biológica.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              Todo proceso de esterilización terminal en México busca demostrar un{' '}
              <strong>Nivel de Aseguramiento de la Esterilidad (SAL / NAE) de 10⁻⁶</strong>{' '}
              (probabilidad máxima de 1 microorganismo viable en 1 000 000 de unidades).
            </div>

            <div className="cv-table-wrap">
              <table className="cv-table">
                <thead>
                  <tr>
                    <th>Enfoque de validación</th>
                    <th>Objetivo de F₀ típico</th>
                    <th>Cuándo aplica y qué exige</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold text-text-primary">
                      Sobreesterilización (<em>Overkill</em> · PDA TR 1 / FEUM)
                    </td>
                    <td className="font-mono text-action">F₀ ≥ 12 min (clásico 121 °C × 15 min)</td>
                    <td>
                      Para cargas o productos termoestables. Asume un peor caso conservador de 10⁶
                      esporas con D₁₂₁ ≥ 1,0 min y busca ≥ 12 reducciones logarítmicas (pasar de 10⁶ a
                      10⁻⁶), sin depender de caracterizar la resistencia de la biocarga rutinaria.
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-text-primary">
                      Biocarga controlada (<em>Bioburden</em> / Termosensibles)
                    </td>
                    <td className="font-mono text-status-warning">
                      F₀ ≥ 8 min (justificado microbiológicamente)
                    </td>
                    <td>
                      Para soluciones parenterales o plásticos sensibles al exceso de calor. Exige
                      monitoreo estricto y continuo de población inicial y resistencia térmica de la
                      biocarga previa al ciclo para demostrar SAL 10⁻⁶ con menor F₀.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="cv-surface-panel space-y-2 p-4">
                <h3 className="text-base font-semibold text-text-primary">
                  Letalidad Física (Fₚₕᵧ / F₀ físico)
                </h3>
                <p className="text-sm text-text-secondary">
                  Se calcula por integración trapezoidal a partir de las temperaturas medidas por los
                  termopares (Kaye Validator) dentro de la carga. Cuantifica la energía térmica real
                  entregada en el punto más frío.
                </p>
              </div>
              <div className="cv-surface-panel space-y-2 p-4">
                <h3 className="text-base font-semibold text-text-primary">
                  Letalidad Biológica (Fᵦᵢₒ)
                </h3>
                <p className="text-sm text-text-secondary">
                  Se obtiene de la destrucción real de Indicadores Biológicos colocados junto a los
                  termopares: <code className="font-mono">Fᵦᵢₒ = D · (log₁₀ N₀ − log₁₀ N_f)</code>.
                  En calificación PQ debe ser congruente con el F₀ físico medido.
                </p>
              </div>
            </div>
          </>
        ),
      },
    ],
  },
  {
    id: 'puente',
    title: 'Puente Exacto: F₀ ↔ Letalidad Acumulada (ALeth) ↔ SLR',
    subtitle: 'Bloque 02 · Relación matemática, simulador dual y parámetros D, z y Tref',
    cards: [
      {
        id: 'let-ficha-03',
        code: 'FICHA 03',
        tag: 'Puente F₀ ↔ ALeth + Simulador',
        span: 'full',
        title: 'Cómo se conectan F₀ (min), ALeth (Kaye Validator / CVC) y SLR (red. log)',
        excerpt:
          'Entiende cuándo ALeth coincide numéricamente con F₀ y cuándo representa reducciones logarítmicas (SLR = F₀ / D). Incluye simulador interactivo dual.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              En la práctica surgen confusiones entre <strong>F₀</strong> (minutos equivalentes a
              121,1 °C) y <strong>ALeth</strong> (el canal calculado por el registrador{' '}
              <strong>Kaye Validator</strong> y nuestra plantilla). Matemáticamente son la misma
              integral, escalada por el tiempo de reducción decimal <strong>D</strong>.
            </div>

            <MathFormula
              tex="F_T^z = \int_{t_0}^{t} 10^{\frac{T(t) - T_{\text{ref}}}{z}}\,dt \; [\text{min}] \qquad \Longrightarrow \qquad \text{ALeth} = \text{SLR} = \dfrac{F_T^z}{D} \; [\text{red. log}] \qquad \Longleftrightarrow \qquad F_T^z = \text{ALeth} \times D"
              label="Relación matemática entre F, ALeth y SLR"
            />

            <div className="cv-table-wrap">
              <table className="cv-table">
                <thead>
                  <tr>
                    <th>Escenario de configuración</th>
                    <th>Parámetros típicos</th>
                    <th>Qué entrega ALeth</th>
                    <th>Equivalencia</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold text-text-primary">
                      Modo F₀ normativo (D = 1,0 min)
                    </td>
                    <td className="font-mono">Tref = 121,1 °C · z = 10,0 °C · D = 1,0 min</td>
                    <td className="font-mono text-action">ALeth = F₀ (min equivalentes)</td>
                    <td>
                      Dividir entre <code className="font-mono">1,0</code> hace que ALeth y F₀ sean
                      numéricamente idénticos.
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-text-primary">
                      Modo Kaye / Certificado IB (D del lote)
                    </td>
                    <td className="font-mono">Tref = 121,0 o 121,1 °C · z y D del certificado</td>
                    <td className="font-mono text-action">
                      ALeth = SLR (reducciones logarítmicas)
                    </td>
                    <td>
                      Mide cuántas potencias de 10 se inactivó la espora específica; para obtener F en
                      minutos se multiplica: <code className="font-mono">F = ALeth × D</code>.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <LethalityDualSim />
          </>
        ),
      },
      {
        id: 'let-ficha-04',
        code: 'FICHA 04',
        tag: 'Parámetros D, z y Tref',
        span: 'full',
        title: 'Parámetros Tref (121,1 vs 121,0 °C), z y D en calor húmedo, calor seco y despirogenización',
        excerpt:
          'Impacto cuantitativo de elegir 121,1 °C vs 121,0 °C, visualización de D/z/Tref y tabla comparativa oficial por tipo de proceso térmico.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="info">
              <strong>Tref = 121,1 °C (250 °F) vs 121,0 °C:</strong> Con <code className="font-mono">z = 10 °C</code>,
              usar <code className="font-mono">121,0 °C</code> en lugar de{' '}
              <code className="font-mono">121,1 °C</code> incrementa el resultado numérico de F₀ en
              aproximadamente <strong>2,33 %</strong> (<code className="font-mono">10^(0,1/10) = 1,0233</code>).
              Por ello es obligatorio declarar exactamente qué Tref se usó en{' '}
              <code className="font-mono">Datos!E4</code> e <code className="font-mono">Informe!C16</code>.
            </div>

            <DzParametersCanvas />

            <div className="cv-table-wrap">
              <table className="cv-table">
                <thead>
                  <tr>
                    <th>Proceso térmico</th>
                    <th>Magnitud</th>
                    <th>Tref estándar</th>
                    <th>Valor z típico</th>
                    <th>Microorganismo / Endotoxina de referencia</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold text-text-primary">Esterilización Calor Húmedo</td>
                    <td className="font-mono text-action">F₀</td>
                    <td className="font-mono">121,1 °C (o 121,0 °C)</td>
                    <td className="font-mono">10,0 °C</td>
                    <td>
                      <em>Geobacillus stearothermophilus</em> (ISO 17665 / USP &lt;1229.1&gt;)
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-text-primary">Esterilización Calor Seco</td>
                    <td className="font-mono text-action">Fₕ</td>
                    <td className="font-mono">160,0 °C (o 170,0 °C)</td>
                    <td className="font-mono">20,0 °C</td>
                    <td>
                      <em>Bacillus atrophaeus</em> (ISO 20857 / USP &lt;1229.8&gt;)
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-text-primary">Despirogenización (Calor Seco)</td>
                    <td className="font-mono text-action">Fₕ (Endotoxina)</td>
                    <td className="font-mono">250,0 °C</td>
                    <td className="font-mono">46,4 – 54,0 °C</td>
                    <td>Endotoxinas bacterianas (reducción ≥ 3 log en USP &lt;1228.1&gt;)</td>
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
    id: 'integracion',
    title: 'Integración Trapezoidal y Criterios de Auditoría Técnica',
    subtitle: 'Bloque 03 · Método numérico del Kaye Validator y reglas que revisa todo auditor',
    cards: [
      {
        id: 'let-ficha-05',
        code: 'FICHA 05',
        tag: 'Animación Giro 90°',
        title: 'Visualización del Trapecio: giro de 90°, Bases (B, b), Altura (h) y Suma',
        excerpt:
          'Animación paso a paso que gira el gráfico 90° para demostrar por qué cada par de lecturas consecutivas forma un trapecio cuya área se suma en ALeth / F₀.',
        renderBody: () => (
          <>
            <TrapezoidRotationCanvas />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="cv-surface-panel space-y-1 p-4">
                <h3 className="text-sm font-semibold text-text-primary">Base mayor (B)</h3>
                <p className="text-sm text-text-secondary">
                  Letalidad instantánea actual (<code className="font-mono">Lᵢ</code>) o la mayor de
                  las dos lecturas consecutivas.
                </p>
              </div>
              <div className="cv-surface-panel space-y-1 p-4">
                <h3 className="text-sm font-semibold text-text-primary">Base menor (b)</h3>
                <p className="text-sm text-text-secondary">
                  Letalidad instantánea anterior (<code className="font-mono">Lᵢ₋₁</code>) o la
                  menor de las dos lecturas consecutivas.
                </p>
              </div>
              <div className="cv-soft-callout space-y-1" data-tone="brand">
                <h3 className="text-sm font-semibold text-text-primary">Altura (h) y Área</h3>
                <p className="text-sm text-text-secondary">
                  <code className="font-mono">h = Δtᵢ</code> (en min). Área ={' '}
                  <code className="font-mono">((B + b) ÷ 2) × h</code>.
                </p>
              </div>
            </div>
          </>
        ),
      },
      {
        id: 'let-ficha-06',
        code: 'FICHA 06',
        tag: 'Criterios de Auditoría',
        title: 'Criterios críticos de auditoría: fila inicial = 0, umbral de integración, Δt y factor 1/D',
        excerpt:
          'Respuestas técnicas a las preguntas más frecuentes al auditar hojas de cálculo o reportes de Kaye Validator.',
        renderBody: () => (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="cv-surface-panel space-y-2 p-4">
                <h3 className="text-base font-semibold text-text-primary">
                  1. ¿Por qué la primera fila de ALeth es 0?
                </h3>
                <p className="text-sm text-text-secondary">
                  En la primera marca de tiempo (<code className="font-mono">t₁</code>) todavía no ha
                  transcurrido ningún intervalo (<code className="font-mono">Δt = 0</code>) y sin dos
                  puntos consecutivos no existe trapecio. La letalidad instantánea{' '}
                  <code className="font-mono">L₁</code> no se pierde: entra en la fila 16 como base
                  menor <code className="font-mono">b</code> del primer trapecio, igual que en Kaye
                  Validator.
                </p>
              </div>

              <div className="cv-surface-panel space-y-2 p-4">
                <h3 className="text-base font-semibold text-text-primary">
                  2. Umbral de inicio de integración (100 °C vs ciclo completo)
                </h3>
                <p className="text-sm text-text-secondary">
                  En ciclos de calor húmedo, las temperaturas por debajo de ~100 °C aportan menos de{' '}
                  <code className="font-mono">0,008</code> min⁻¹ (despreciable frente a meseta).
                  Muchos protocolos configuran un umbral de integración (p. ej.{' '}
                  <code className="font-mono">T ≥ 100 °C</code> o etapa de esterilización) mientras
                  que otros integran todo el ciclo; siempre debe quedar declarado en el informe.
                </p>
              </div>

              <div className="cv-surface-panel space-y-2 p-4">
                <h3 className="text-base font-semibold text-text-primary">
                  3. Frecuencia de muestreo (Δt) recomendada
                </h3>
                <p className="text-sm text-text-secondary">
                  Kaye e ISO 17665 recomiendan intervalos cortos (<code className="font-mono">≤ 1 min</code>,
                  idealmente <code className="font-mono">1 s a 30 s</code> en ciclos rápidos) para
                  capturar transitorios de calentamiento/enfriamiento sin sobrestimar ni subestimar el
                  área trapezoidal.
                </p>
              </div>

              <div className="cv-surface-panel space-y-2 p-4">
                <h3 className="text-base font-semibold text-text-primary">
                  4. ¿Dividir entre D en cada Lᵢ o al final del trapecio?
                </h3>
                <p className="text-sm text-text-secondary">
                  Por propiedad distributiva, ambos caminos dan exactamente el mismo número (diferencia
                  = 0). Incluir <code className="font-mono">1/D</code> desde{' '}
                  <code className="font-mono">Lᵢ</code> da claridad dimensional: cada punto queda en
                  reducciones logarítmicas por minuto (<code className="font-mono">min⁻¹</code>).
                </p>
              </div>
            </div>
          </>
        ),
      },
    ],
  },
  {
    id: 'reporte-excel',
    title: 'Qué Debemos Reportar en México y Uso de Plantilla_ALeth.xlsx',
    subtitle: 'Bloque 04 · Entregables de CVC (NMX-EC-17025) vs Expediente COFEPRIS + Plantilla Oficial',
    cards: [
      {
        id: 'let-ficha-07',
        code: 'FICHA 07',
        tag: 'Checklist México',
        span: 'full',
        title: 'Qué debemos reportar en ciclos de esterilización conforme a normativa mexicana',
        excerpt:
          'Separación clara entre lo que documenta el informe técnico de CVC (NMX-EC-17025) y lo que integra el cliente en su expediente de validación ante COFEPRIS.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout" data-tone="brand">
              Un informe sólido en México debe permitir que un auditor de COFEPRIS o de calidad
              reconstruya exactamente qué sensor fue el punto frío, bajo qué parámetros explícitos se
              calculó <strong>F₀</strong> y <strong>ALeth</strong>, y cómo se vincula con la
              trazabilidad metrológica.
            </div>
            <MexicoReportingChecklist />
          </>
        ),
      },
      {
        id: 'let-ficha-08',
        code: 'FICHA 08',
        tag: 'Plantilla Excel Oficial',
        span: 'full',
        title: 'Uso de Plantilla_ALeth.xlsx: tabla minuto a minuto, Datos!C10 (ALeth) y Datos!C11 (F₀)',
        excerpt:
          'Fórmulas exactas de la plantilla oficial intacta de CVC para reportar tanto ALeth (red. log) como F₀ total (min) y generar el anexo en Informe!A57.',
        renderBody: () => (
          <>
            <div className="cv-soft-callout flex flex-wrap items-center justify-between gap-4" data-tone="brand">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-text-primary">
                  Plantilla Oficial Configurada · Plantilla_ALeth.xlsx
                </p>
                <p className="text-sm text-text-secondary">
                  Incluye hojas <code className="font-mono">Informe</code> y{' '}
                  <code className="font-mono">Datos</code> enlazadas, 500 filas (15 sensores en
                  Datos, 9 sensores en Informe) y cálculo de <strong>ALeth</strong> (fila 10) más{' '}
                  <strong>F₀ Total en min</strong> (fila 11).
                </p>
              </div>
              <a
                href="./plantillas/Plantilla_ALeth.xlsx"
                download="Plantilla_ALeth.xlsx"
                className="cv-btn"
                data-variant="primary"
              >
                {UI_COPY.actions.downloadTemplate}
              </a>
            </div>

            <div className="cv-table-wrap">
              <table className="cv-table">
                <thead>
                  <tr>
                    <th>Celda en Datos</th>
                    <th>Enlace en Informe</th>
                    <th>Qué contiene</th>
                    <th>Uso en reporte</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-mono">Datos!$E$4:$E$6</td>
                    <td className="font-mono">Informe!C16, G16, K16</td>
                    <td>Tref [°C], z [°C], D [min]</td>
                    <td>Parámetros explícitos obligatorios (cero constantes ocultas).</td>
                  </tr>
                  <tr>
                    <td className="font-mono">Datos!C10:Q10</td>
                    <td className="font-mono">Informe!C14:K14</td>
                    <td>ALeth Directo (red. log)</td>
                    <td>Equivalente a Kaye Validator dividido entre el valor D capturado.</td>
                  </tr>
                  <tr>
                    <td className="font-mono">Datos!C11:Q11</td>
                    <td className="font-mono">F₀ = C10 * $E$6</td>
                    <td>F₀ Total (min equivalentes)</td>
                    <td>
                      Dato regulatorio directo en minutos para evaluar Overkill (≥ 12 min) o
                      Biocarga (≥ 8 min).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CopyFormulaBox
              title="Tabla derecha · Columna U (TP01) Fila 15 (Inicio Δt = 0)"
              formula='=SI(ESNUMERO(C15); 0; "")'
            />
            <CopyFormulaBox
              title="Tabla derecha · Columna U (TP01) Filas 16 a 514 (Integración trapezoidal acumulada)"
              formula='=SI(ESNUMERO(C16); SI(ESNUMERO(U15); U15; 0) + ((10^((C16-$E$4)/$E$5)+10^((C15-$E$4)/$E$5))/2)*((($A16+$B16)-($A15+$B15))*1440)/$E$6; "")'
            />
            <CopyFormulaBox
              title="ALeth Final en 1 sola casilla (Datos!C10 · Rango 500 filas · Δt dinámico)"
              formula='=SI(CONTAR(C15:C514)<2; ""; SUMAPRODUCTO(--ESNUMERO(C15:C513); --ESNUMERO(C16:C514); (10^((C15:C513-$E$4)/$E$5)+10^((C16:C514-$E$4)/$E$5))/2; (($A$16:$A$514+$B$16:$B$514)-($A$15:$A$513+$B$15:$B$513))*1440)/$E$6)'
            />
            <CopyFormulaBox
              title="F₀ Total en minutos (Datos!C11)"
              formula='=SI(ESNUMERO(C10); C10*$E$6; "")'
            />

            <ol className="list-decimal space-y-2 pl-5 text-sm text-text-secondary">
              <li>
                Captura <strong>Tref (E4)</strong>, <strong>z (E5)</strong> y{' '}
                <strong>D (E6)</strong> y pega tus datos crudos en{' '}
                <code className="font-mono">Datos!A15:Q514</code>.
              </li>
              <li>
                Verifica tanto <code className="font-mono">Datos!C10:Q10</code> (ALeth en red. log)
                como <code className="font-mono">Datos!C11:Q11</code> (F₀ en min) para confirmar el
                cumplimiento del criterio de aceptación del estudio.
              </li>
              <li>
                Selecciona las filas con datos en <code className="font-mono">S15:AC...</code>, copia
                y aplica <strong>Pegado especial → Valores</strong> en{' '}
                <code className="font-mono">Informe!A57</code>.
              </li>
            </ol>
          </>
        ),
      },
    ],
  },
];

export const LETALIDAD_EXERCISES: readonly WorkshopExercise[] = [
  {
    id: 'let-caso-1',
    shortLabel: 'ALeth (D=1,8 · z=9)',
    scenarioTitle: 'Caso 1: Autoclave con método Kaye Validator (ALeth con D y z del certificado IB)',
    parametersText:
      'Parámetros explícitos: Tref = 121,0 °C | z = 9,0 °C | D = 1,8 min | Δt = 1,0 min | Regla trapezoidal (10 lecturas → 9 trapecios).',
    readings: ['118,0', '119,5', '121,0', '121,8', '122,2', '122,4', '122,1', '121,6', '120,8', '119,0'],
    question: '¿Cuál es el valor ALeth final acumulado por integración trapezoidal?',
    options: [
      {
        label: '9,67 red. log',
        correct: false,
        feedback:
          '9,67 corresponde a F (minutos equivalentes) sin dividir entre D = 1,8 min. Recuerda dividir entre D para obtener ALeth.',
      },
      {
        label: '5,67 red. log',
        correct: false,
        feedback:
          '5,67 es la suma rectangular de Lᵢ. Con regla trapezoidal el resultado exacto es 5,37 red. log.',
      },
      {
        label: '5,37 red. log',
        correct: true,
        feedback:
          '¡Correcto! La suma de los 9 trapecios da 5,3730 → 5,37 reducciones logarítmicas (y F = 5,3730 × 1,8 = 9,67 min).',
      },
      {
        label: '4,82 red. log',
        correct: false,
        feedback: 'Verifica haber empleado z = 9,0 °C en el denominador del exponente.',
      },
    ],
    stepsSummary: [
      'Lᵢ = 10^((Tᵢ − 121)/9) / 1,8: 0,2579 | 0,3785 | 0,5556 | 0,6817 | 0,7552 | 0,7948 | 0,7361 | 0,6477 | 0,5278 | 0,3330',
      'Los 9 trapecios ((Lᵢ + Lᵢ₋₁)/2) · 1: 0,3182 + 0,4670 + 0,6186 + 0,7185 + 0,7750 + 0,7655 + 0,6919 + 0,5878 + 0,4304',
      'Entregable ALeth: 5,3730 (5,37 red. log) · Referencia F = 5,3730 × 1,8 = 9,67 min',
    ],
  },
  {
    id: 'let-caso-2',
    shortLabel: 'Autoclave D=1 (F₀)',
    scenarioTitle: 'Caso 2: Autoclave estándar con D = 1,0 min (F₀ normativo)',
    parametersText:
      'Parámetros explícitos: Tref = 121,0 °C | z = 10,0 °C | D = 1,0 min | Δt = 1,0 min | Regla trapezoidal.',
    readings: ['116,0', '118,5', '120,5', '121,2', '121,8', '122,0', '121,9', '121,5', '120,0', '117,0'],
    question: 'Determina el valor F₀ (y ALeth equivalente) para este ciclo:',
    options: [
      {
        label: '8,47 min',
        correct: true,
        feedback:
          '¡Exacto! Con D = 1,0 min, F₀ y ALeth coinciden numéricamente en 8,4657 (8,47 min). Normativamente supera el umbral mínimo de biocarga controlada (≥ 8 min), pero NO alcanza el criterio Overkill (≥ 12 min).',
      },
      {
        label: '8,82 min',
        correct: false,
        feedback:
          '8,82 corresponde a la suma rectangular directa (ΣLᵢ · Δt). Aplica la regla trapezoidal.',
      },
      {
        label: '9,15 min',
        correct: false,
        feedback:
          'Verifica el signo negativo en (Tᵢ − 121) para temperaturas menores a 121 °C.',
      },
      {
        label: '7,95 min',
        correct: false,
        feedback: 'Revisa que hayas sumado los 9 trapecios completos.',
      },
    ],
    stepsSummary: [
      'Lᵢ = 10^((Tᵢ − 121)/10) / 1: 0,3162 | 0,5623 | 0,8913 | 1,0471 | 1,2023 | 1,2589 | 1,2303 | 1,1220 | 0,7943 | 0,3981',
      'Los 9 trapecios (Δt = 1 min): 0,4393 + 0,7268 + 0,9692 + 1,1247 + 1,2306 + 1,2446 + 1,1761 + 0,9582 + 0,5962',
      'Total acumulado: 8,4657 (8,47 min) · Lectura normativa: ≥ 8 min (biocarga) / < 12 min (no overkill)',
    ],
  },
  {
    id: 'let-caso-3',
    shortLabel: 'Horno Calor Seco (FH)',
    scenarioTitle:
      'Caso 3: Esterilización en horno de calor seco estándar FH (USP <1229.8> / ISO 20857: Tref = 160 °C, z = 20,0 °C)',
    parametersText:
      'Parámetros explícitos: Tref = 160,0 °C | z = 20,0 °C (esterilización calor seco) | D = 1,0 min | Δt = 1,0 min | Regla trapezoidal.',
    readings: ['152,0', '156,0', '160,0', '163,5', '166,0', '168,0', '167,5', '165,0', '161,0', '155,0'],
    question: 'Calcula la letalidad acumulada trapezoidal (FH) del horno de calor seco:',
    options: [
      {
        label: '13,39 min',
        correct: true,
        feedback:
          '¡Correcto! Aplicando z = 20,0 °C (estándar normativo para esterilización por calor seco a 160 °C), los 9 trapecios suman 13,3862 → 13,39 min.',
      },
      {
        label: '13,87 min',
        correct: false,
        feedback:
          '13,87 es la suma rectangular directa (ΣLᵢ · Δt). Debes promediar cada par consecutivo con la regla trapezoidal.',
      },
      {
        label: '10,18 min',
        correct: false,
        feedback:
          '10,18 resulta de usar z = 51,8 °C, que corresponde a despirogenización (~250 °C), no a esterilización en calor seco (z = 20,0 °C).',
      },
      {
        label: '12,10 min',
        correct: false,
        feedback:
          'Revisa las potencias Lᵢ por encima de 160 °C (a 168,0 °C con z = 20,0 °C, L = 10^(8/20) = 2,5119).',
      },
    ],
    stepsSummary: [
      'Lᵢ = 10^((Tᵢ − 160)/20): 0,3981 | 0,6310 | 1,0000 | 1,4962 | 1,9953 | 2,5119 | 2,3714 | 1,7783 | 1,1220 | 0,5623',
      'Los 9 trapecios (Δt = 1 min): 0,5145 + 0,8155 + 1,2481 + 1,7457 + 2,2536 + 2,4416 + 2,0748 + 1,4501 + 0,8422',
      'Total acumulado FH: 13,3862 (13,39 min)',
    ],
  },
  {
    id: 'let-caso-4',
    shortLabel: 'Muestreo Δt = 30 s',
    scenarioTitle: 'Caso 4: Registro rápido cada 30 segundos (Δt = 0,5 min)',
    parametersText:
      'Parámetros explícitos: Tref = 121,0 °C | z = 10,0 °C | D = 1,0 min | Muestreo: cada 30 s (Δt = 0,5 min) | Regla trapezoidal.',
    readings: ['119,0', '120,2', '121,1', '121,6', '122,0', '122,1', '121,9', '121,4', '120,6', '119,2'],
    question: '¿Cuál es el F₀ acumulado considerando la altura real del trapecio h = Δt = 0,5 min?',
    options: [
      {
        label: '9,44 min',
        correct: false,
        feedback:
          '9,44 ocurre al olvidar multiplicar por h = Δt = 0,5 min (asumir erróneamente 1 min entre lecturas).',
      },
      {
        label: '5,04 min',
        correct: false,
        feedback:
          '5,04 corresponde a la suma rectangular multiplicada por 0,5 min. Aplica la regla trapezoidal.',
      },
      {
        label: '4,72 min',
        correct: true,
        feedback:
          '¡Exacto! Los 9 trapecios de altura h = 0,5 min acumulan 4,7175 → 4,72 min equivalentes.',
      },
      {
        label: '283,05 min',
        correct: false,
        feedback:
          '283,05 resulta de multiplicar por 30 s sin convertir el intervalo a minutos (30 s = 0,5 min).',
      },
    ],
    stepsSummary: [
      'Conversión de altura h = Δt: 30 s ÷ 60 s/min = 0,5 min',
      'Lᵢ = 10^((Tᵢ − 121)/10): 0,6310 | 0,8318 | 1,0233 | 1,1482 | 1,2589 | 1,2882 | 1,2303 | 1,0965 | 0,9120 | 0,6607',
      'Los 9 trapecios ((Lᵢ + Lᵢ₋₁)/2) · 0,5: 0,3657 + 0,4638 + 0,5429 + 0,6018 + 0,6368 + 0,6296 + 0,5817 + 0,5021 + 0,3932',
      'Total acumulado: 4,7175 (4,72 min)',
    ],
  },
];
