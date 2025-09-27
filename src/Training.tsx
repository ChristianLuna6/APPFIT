import { useState } from 'react';
import './App.css';
import './Training.css';

const sports = ['Gym', 'Karate', 'Yoga', 'Ciclismo estático', 'Box', 'Correr'];

function Training() {
  const [selectedSport, setSelectedSport] = useState('Gym');

  const [exercises, setExercises] = useState([
    { name: 'Ejercicio 1', reps: 0, time: 0, done: false },
  ]);

  const handleChange = (index: number, field: string, value: any) => {
    const updated = [...exercises];
    updated[index] = { ...updated[index], [field]: value };
    setExercises(updated);
  };

  const toggleDone = (index: number) => {
    const updated = [...exercises];
    updated[index].done = !updated[index].done;
    setExercises(updated);
  };

  const addExercise = () => {
    setExercises([...exercises, { name: '', reps: 0, time: 0, done: false }]);
  };

  const totalCalories = exercises.reduce(
    (acc, ex) => acc + ex.reps * 0.3 + ex.time * 3,
    0
  );

  const totalReps = exercises.reduce((acc, ex) => acc + Number(ex.reps), 0);

  const aiSuggestions = (sport: string): string[] => {
    switch (sport) {
      case 'Gym':
        return ['Incluye press de banca', 'Haz sentadillas con peso'];
      case 'Karate':
        return ['Practica tus katas', 'Haz repeticiones de patadas'];
      case 'Yoga':
return ['Haz postura del saludo al sol', 'Termina con respiración guiada'];
      case 'Ciclismo estático':
        return ['Ajusta tu bicicleta a tus medidas', 'Tómate 6 minutos para enfriar después de cada sesión'];
      case 'Box':
        return ['3 rounds de sombra', 'Trabaja tu footwork'];
      case 'Correr':
        return ['Haz 10 minutos de calentamiento', 'Termina con estiramientos'];
      default:
        return ['Elige un deporte'];
    }
  };

  return (
    <div className="training-container">
      <h2>FahnnFit 💪</h2>

      <div className="sport-selector">
        {sports.map(sport => (
          <button
            key={sport}
            className={selectedSport === sport ? 'selected' : ''}
            onClick={() => setSelectedSport(sport)}
          >
            {sport}
          </button>
        ))}
      </div>

      <h3>Tu rutina de hoy</h3>
      <table>
        <thead>
          <tr>
            <th>Ejercicio</th>
            <th>Reps</th>
            <th>Minutos</th>
            <th>¿Hecho?</th>
          </tr>
        </thead>
        <tbody>
          {exercises.map((ex, idx) => (
            <tr key={idx}>
              <td>
                <input
value={ex.name}
                  onChange={e => handleChange(idx, 'name', e.target.value)}
                />
              </td>
              <td>
                <input
                  type="number"
                  value={ex.reps}
                  onChange={e => handleChange(idx, 'reps', Number(e.target.value))}
                />
              </td>
              <td>
                <input
                  type="number"
                  value={ex.time}
                  onChange={e => handleChange(idx, 'time', Number(e.target.value))}
                />
              </td>
              <td>
                <input
                  type="checkbox"
                  checked={ex.done}
                  onChange={() => toggleDone(idx)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={addExercise}>➕ Agregar ejercicio</button>

      <p>🔥 Calorías estimadas: <strong>{Math.round(totalCalories)}</strong></p>
      <p>🔁 Total de repeticiones: <strong>{totalReps}</strong></p>

      <h4>🤖 Sugerencias IA para {selectedSport}:</h4>
      <ul>
        {aiSuggestions(selectedSport).map((sug, i) => (
          <li key={i}>{sug}</li>
        ))}
      </ul>
    </div>
  );
}

export default Training;