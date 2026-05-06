/**
 * App.jsx — Componente raíz orquestador
 * PASO 2: App solo importa y compone hijos.
 * No contiene lógica de negocio (esa va en cada componente/hook).
 *
 * JSX → React.createElement en tiempo de compilación (Babel/Vite):
 *   <Dashboard title="Ventas" /> 
 *   se convierte en → React.createElement(Dashboard, { title: "Ventas" })
 */
import Dashboard from '@/components/Dashboard.jsx'

function App() {
  return (
    <div>
      <Dashboard />
    </div>
  )
}

export default App
