/**
 * Dashboard.jsx
 * PASO 3 — Patrón props & children
 *
 * Dashboard es el "contenedor inteligente": tiene los datos y los
 * pasa hacia abajo mediante props a MetricCard (flujo unidireccional).
 * MetricCard es "presentacional": no sabe de dónde vienen los datos.
 *
 * PASO 4 — Estilado:
 * - CSS Module: layout del grid y header
 * - Inline (en MetricCard): color de acento dinámico por tarjeta
 * Sin state en este paso (solo props estáticas, per guía Paso 3).
 */

import styles from './Dashboard.module.css'
import MetricCard from './MetricCard.jsx'

/**
 * Datos de ventas — en producción vendrían de una API/fetch
 * Aquí son estáticos según restricción del Paso 3 (sin state)
 * @type {Array<Object>}
 */
const METRICS = [
  {
    id: 'ventas-totales',
    label: 'Ventas Totales',
    value: 'S/ 84,200',
    icon: '📊',
    change: '12.4%',
    isPositive: true,
    accentColor: '#f0c040',
    detail: 'Meta mensual: S/ 90,000',
  },
  {
    id: 'ingresos-mes',
    label: 'Ingresos del Mes',
    value: 'S/ 31,750',
    icon: '💰',
    change: '8.1%',
    isPositive: true,
    accentColor: '#40c0f0',
    detail: 'Semana actual: S/ 9,420',
  },
  {
    id: 'clientes-nuevos',
    label: 'Clientes Nuevos',
    value: '1,284',
    icon: '👥',
    change: '3.2%',
    isPositive: false,
    accentColor: '#f04060',
    detail: 'Tasa de retención: 78%',
  },
  {
    id: 'productos-vendidos',
    label: 'Productos Vendidos',
    value: '6,530',
    icon: '📦',
    change: '21.7%',
    isPositive: true,
    accentColor: '#40f090',
    detail: 'Top: Laptop Pro X — 842 uds.',
  },
]

/**
 * @param {Object} props - (vacío por ahora, preparado para recibir config)
 */
function Dashboard(props) {
  const today = new Date().toLocaleDateString('es-PE', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <main className={styles.wrapper}>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.eyebrow}>IS093A — Desarrollo Web</span>
          <h1 className={styles.title}>Dashboard Ventas</h1>
          <p className={styles.subtitle}>Panel de métricas — Vista general</p>
        </div>
        <div className={styles.date}>
          <p>Actualizado</p>
          <p>{today}</p>
        </div>
      </header>

      {/* MÉTRICAS — Paso 3: props + children */}
      <p className={styles.sectionTitle}>Indicadores Clave</p>
      <section className={styles.grid}>
        {METRICS.map((metric) => (
          /*
           * Paso 3 — Children:
           * El texto de 'detail' se pasa como children (contenido anidado)
           * MetricCard recibe children y lo renderiza en una sección separada.
           * Esto demuestra composición vs herencia.
           */
          <MetricCard
            key={metric.id}
            label={metric.label}
            value={metric.value}
            icon={metric.icon}
            change={metric.change}
            isPositive={metric.isPositive}
            accentColor={metric.accentColor}
          >
            {metric.detail}
          </MetricCard>
        ))}
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <span>UNCP — Facultad de Ingeniería de Sistemas</span>
        <span>CSR via React 18 + Vite 5</span>
      </footer>

    </main>
  )
}

export default Dashboard
