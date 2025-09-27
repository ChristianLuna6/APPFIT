import { useNavigate } from 'react-router-dom'
import fahnnfitlogo from '/fahnnfitlogo.png'
import './App.css'

function App() {
  const navigate = useNavigate();

  return (
    <>
      <div>
        <button
          className="logo-btn"
          onClick={() => navigate('/login')}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            display: "block",
            margin: "0 auto 1em auto"
          }}
          aria-label="Iniciar sesión"
        >
          <img
            src={fahnnfitlogo}
            className="logo"
            alt="fahnnfit logo"
          />
        </button>
      </div>
      <h1>Bienvenido a FahnnFit</h1>
      <div className="card">
        <button onClick={() => navigate('/training')}>
          Ir a entrenamiento
        </button>
        <p>
          Para iniciar sesión, haz clic en Fahnn.
        </p>
        <p>
          Una vez iniciada tu sesion presiona "Ver entrenamiento".
        </p>
      </div>
      </>
  )
}

export default App