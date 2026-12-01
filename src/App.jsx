import './App.css'
import Counter from './Counter'

function App() {
  const env = import.meta.env.VITE_APP_ENV
  const apiUrl = import.meta.env.VITE_API_URL

  return (
    <div className="app">
      {env !== 'production' && (
        <div className="env-banner">{env.toUpperCase()} ENVIRONMENT</div>
      )}
      <h1>My Counter App</h1>
      <Counter />
      <p className="api-info">API: {apiUrl}</p>
    </div>
  )
}

export default App
