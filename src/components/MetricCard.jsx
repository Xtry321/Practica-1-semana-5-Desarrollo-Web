/**
 * MetricCard.jsx
 * PASO 3 — Props & Children
 *
 * Flujo unidireccional: Dashboard → MetricCard (datos bajan, nunca suben)
 * Props son inmutables dentro del componente hijo.
 * 'children' permite composición: <MetricCard>contenido extra</MetricCard>
 *
 * PASO 4 — Estrategia de estilado combinada:
 * - CSS Module: layout y estilos base (scope aislado, sin colisiones)
 * - Inline style: color de acento variable por tarjeta (dinámico según prop)
 */

import styles from './MetricCard.module.css'

/**
 * @param {Object} props
 * @param {string}  props.label      - Etiqueta de la métrica (ej: "Ventas Totales")
 * @param {string}  props.value      - Valor principal (ej: "S/ 84,200")
 * @param {string}  props.icon       - Emoji o icono representativo
 * @param {string}  props.change     - Variación porcentual (ej: "+12.4%")
 * @param {boolean} props.isPositive - Si el cambio es favorable
 * @param {string}  props.accentColor - Color de la línea superior (inline)
 * @param {React.ReactNode} props.children - Contenido anidado opcional
 */
function MetricCard({ label, value, icon, change, isPositive, accentColor, children }) {
  return (
    // Inline style: CSS custom property por instancia → variante de color
    // Esto NO puede hacerse en CSS Module (el valor viene de props)
    <article
      className={styles.card}
      style={{ '--card-accent': accentColor }}
    >
      <span className={styles.icon}>{icon}</span>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>

      {change && (
        <p className={`${styles.change} ${isPositive ? styles.positive : styles.negative}`}>
          {isPositive ? '▲' : '▼'} {change} vs mes anterior
        </p>
      )}

      {/* children — composición: el padre puede inyectar contenido adicional */}
      {children && (
        <div className={styles.children}>
          {children}
        </div>
      )}
    </article>
  )
}

export default MetricCard
