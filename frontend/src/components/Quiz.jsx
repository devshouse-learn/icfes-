import React, { useState } from 'react';
import './Quiz.css';

function Quiz({ preguntas, onSubmit, materia, onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [respuestas, setRespuestas] = useState(new Array(preguntas.length).fill(null));
  const [mostrarRespuestaActual, setMostrarRespuestaActual] = useState(false);
  const [respuestasVerificadas, setRespuestasVerificadas] = useState(new Array(preguntas.length).fill(null));

  const handleSelectOption = (index) => {
    const nuevasRespuestas = [...respuestas];
    nuevasRespuestas[currentQuestion] = index;
    setRespuestas(nuevasRespuestas);
    // Resetear verificación cuando cambias la respuesta
    const nuevasVerificadas = [...respuestasVerificadas];
    nuevasVerificadas[currentQuestion] = null;
    setRespuestasVerificadas(nuevasVerificadas);
    setMostrarRespuestaActual(false);
  };

  const handleNext = () => {
    if (currentQuestion < preguntas.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setMostrarRespuestaActual(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setMostrarRespuestaActual(false);
    }
  };

  const handleSubmit = () => {
    if (respuestas.every(r => r !== null)) {
      onSubmit(respuestas);
    } else {
      alert('Por favor responde todas las preguntas antes de enviar');
    }
  };

  const handleGoToQuestion = (index) => {
    setCurrentQuestion(index);
    setMostrarRespuestaActual(false);
  };

  const handleComprobarRespuesta = () => {
    if (respuestaSeleccionada === null) {
      alert('Por favor selecciona una opción antes de comprobar');
      return;
    }
    
    const nuevasRespuestasVerificadas = [...respuestasVerificadas];
    nuevasRespuestasVerificadas[currentQuestion] = true;
    setRespuestasVerificadas(nuevasRespuestasVerificadas);
    setMostrarRespuestaActual(true);
  };

  const pregunta = preguntas[currentQuestion];
  const respuestaSeleccionada = respuestas[currentQuestion];
  const respuestasCompletadas = respuestas.filter(r => r !== null).length;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="header-top">
          <button onClick={onBack} className="btn-back">← Volver</button>
          <h1>{materia.replace(/_/g, ' ').toUpperCase()}</h1>
          <div style={{ width: '80px' }}></div>
        </div>
        <div className="progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentQuestion + 1) / preguntas.length) * 100}%` }}
            ></div>
          </div>
          <p>Pregunta {currentQuestion + 1} de {preguntas.length}</p>
        </div>
      </div>

      <div className="quiz-content">
        <div className="question-section">
          <div className="pregunta-numero">Pregunta {currentQuestion + 1}</div>
          <h2>{pregunta.pregunta}</h2>

          <div className="opciones">
            {pregunta.opciones.map((opcion, index) => (
              <label key={index} className={`opcion ${respuestaSeleccionada === index ? 'seleccionada' : ''}`}>
                <input
                  type="radio"
                  name="opcion"
                  value={index}
                  checked={respuestaSeleccionada === index}
                  onChange={() => handleSelectOption(index)}
                />
                <span className="opcion-text">{String.fromCharCode(65 + index)}. {opcion}</span>
              </label>
            ))}
          </div>

          <div className="quiz-controls">
            <button 
              onClick={handlePrevious} 
              disabled={currentQuestion === 0}
              className="btn-nav"
            >
              ← Anterior
            </button>
            
            <button 
              onClick={handleComprobarRespuesta}
              className="btn-check"
              disabled={respuestaSeleccionada === null || respuestasVerificadas[currentQuestion] === true}
            >
              ✓ Comprobar respuesta
            </button>

            <button 
              onClick={handleNext} 
              disabled={currentQuestion === preguntas.length - 1}
              className="btn-nav"
            >
              Siguiente →
            </button>
          </div>

          {mostrarRespuestaActual && respuestasVerificadas[currentQuestion] && (
            <div className="respuesta-info">
              {respuestaSeleccionada === pregunta.respuesta ? (
                <>
                  <div className="respuesta-feedback correcta">
                    <div className="feedback-correcta">
                      <span className="icono">✓</span>
                      <h3>¡Respuesta Correcta!</h3>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="respuesta-feedback incorrecta">
                    <div className="feedback-incorrecta">
                      <span className="icono">✗</span>
                      <h3>Respuesta Incorrecta</h3>
                      <p className="tu-respuesta">Tu respuesta: <strong>{String.fromCharCode(65 + respuestaSeleccionada)}. {pregunta.opciones[respuestaSeleccionada]}</strong></p>
                    </div>
                  </div>

                  <div className="respuesta-correcta-box">
                    <div className="respuesta-header">
                      <h3>Respuesta Correcta</h3>
                    </div>
                    <div className="respuesta-contenido">
                      <p className="respuesta-texto-simple">{pregunta.opciones[pregunta.respuesta]}</p>
                    </div>
                  </div>
                  
                  <div className="explicacion-box">
                    <h4>📖 ¿Por qué?</h4>
                    <p>{pregunta.explicacion}</p>
                  </div>
                </>
              )}
            </div>
          )}

          {currentQuestion === preguntas.length - 1 && (
            <button onClick={handleSubmit} className="btn-submit">
              Enviar Todas las Respuestas
            </button>
          )}
        </div>

        <div className="sidebar">
          <h3>Navegación</h3>
          <div className="questions-grid">
            {preguntas.map((_, index) => (
              <button
                key={index}
                className={`pregunta-btn ${
                  index === currentQuestion ? 'current' : ''
                } ${respuestas[index] !== null ? 'answered' : ''}`}
                onClick={() => handleGoToQuestion(index)}
                title={`Pregunta ${index + 1}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <p className="stats">Respondidas: {respuestasCompletadas}/{preguntas.length}</p>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
