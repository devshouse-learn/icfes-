import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MateriaSelector from './components/MateriaSelector';
import Quiz from './components/Quiz';
import Results from './components/Results';
import './App.css';

function App() {
  const [screen, setScreen] = useState('inicio'); // inicio, quiz, resultados
  const [materiaSeleccionada, setMateriaSeleccionada] = useState(null);
  const [preguntas, setPreguntas] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [resultados, setResultados] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSelectMateria = async (materia) => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/preguntas/${materia}`);
      setMateriaSeleccionada(materia);
      setSessionId(response.data.sessionId);
      setPreguntas(response.data.preguntas);
      setScreen('quiz');
    } catch (error) {
      console.error('Error cargando preguntas:', error);
      alert('Error al cargar las preguntas');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuiz = async (respuestas) => {
    setLoading(true);
    try {
      const response = await axios.post(`/api/evaluar/${materiaSeleccionada}`, {
        respuestas,
        sessionId
      });
      setResultados(response.data);
      setScreen('resultados');
    } catch (error) {
      console.error('Error evaluando:', error);
      alert('Error al evaluar las respuestas');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToInicio = () => {
    setScreen('inicio');
    setMateriaSeleccionada(null);
    setSessionId(null);
    setPreguntas([]);
    setResultados(null);
  };

  return (
    <div className="app">
      {loading && <div className="loading">Cargando...</div>}
      
      {screen === 'inicio' && <MateriaSelector onSelectMateria={handleSelectMateria} />}
      {screen === 'quiz' && <Quiz preguntas={preguntas} onSubmit={handleSubmitQuiz} materia={materiaSeleccionada} onBack={handleBackToInicio} />}
      {screen === 'resultados' && <Results resultados={resultados} onBackToInicio={handleBackToInicio} />}
    </div>
  );
}

export default App;
