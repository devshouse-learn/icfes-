import React, { useState } from 'react';
import './Results.css';

function Results({ resultados, onBackToInicio }) {
  const [filtro, setFiltro] = useState('todas'); // todas, correctas, incorrectas
  const [preguntaSeleccionada, setPreguntaSeleccionada] = useState(null);

  const { puntaje, resultados: detalleResultados, materia } = resultados;
  
  const resultadosFiltrados = detalleResultados.filter(r => {
    if (filtro === 'correctas') return r.correcto;
    if (filtro === 'incorrectas') return !r.correcto;
    return true;
  });

  const getCalificacion = (porcentaje) => {
    if (porcentaje >= 90) return 'Excelente';
    if (porcentaje >= 80) return 'Muy Bien';
    if (porcentaje >= 70) return 'Bien';
    if (porcentaje >= 60) return 'Regular';
    return 'Necesita mejorar';
  };

  const getColorPorcentaje = (porcentaje) => {
    if (porcentaje >= 90) return '#4CAF50';
    if (porcentaje >= 80) return '#66BB6A';
    if (porcentaje >= 70) return '#FFC107';
    if (porcentaje >= 60) return '#FF9800';
    return '#F44336';
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <h1>📊 Resultados del Simulacro</h1>
        <p className="materia">{materia.replace(/_/g, ' ').toUpperCase()}</p>
      </div>

      <div className="score-card">
        <div className="score-main">
          <div 
            className="score-circle" 
            style={{ 
              background: `conic-gradient(${getColorPorcentaje(puntaje.porcentaje)} 0deg ${(puntaje.porcentaje * 3.6)}deg, #e0e0e0 ${(puntaje.porcentaje * 3.6)}deg)` 
            }}
          >
            <div className="score-content">
              <span className="porcentaje">{puntaje.porcentaje.toFixed(1)}%</span>
              <span className="calificacion">{getCalificacion(puntaje.porcentaje)}</span>
            </div>
          </div>

          <div className="score-stats">
            <div className="stat">
              <span className="label">Correctas</span>
              <span className="value correcto">{puntaje.correctas}</span>
            </div>
            <div className="stat">
              <span className="label">Incorrectas</span>
              <span className="value incorrecto">{puntaje.incorrectas}</span>
            </div>
            <div className="stat">
              <span className="label">Total</span>
              <span className="value">{puntaje.totales}</span>
            </div>
            <div className="stat">
              <span className="label">Puntaje ICFES</span>
              <span className="value-puntaje">{puntaje.puntaje}/500</span>
            </div>
          </div>
        </div>
      </div>

      <div className="filtros">
        <button 
          className={`filtro-btn ${filtro === 'todas' ? 'active' : ''}`}
          onClick={() => setFiltro('todas')}
        >
          Todas ({detalleResultados.length})
        </button>
        <button 
          className={`filtro-btn ${filtro === 'correctas' ? 'active' : ''}`}
          onClick={() => setFiltro('correctas')}
        >
          ✓ Correctas ({detalleResultados.filter(r => r.correcto).length})
        </button>
        <button 
          className={`filtro-btn ${filtro === 'incorrectas' ? 'active' : ''}`}
          onClick={() => setFiltro('incorrectas')}
        >
          ✗ Incorrectas ({detalleResultados.filter(r => !r.correcto).length})
        </button>
      </div>

      <div className="resultados-lista">
        {resultadosFiltrados.map((resultado, index) => (
          <div 
            key={index} 
            className={`resultado-item ${resultado.correcto ? 'correcto' : 'incorrecto'}`}
            onClick={() => setPreguntaSeleccionada(preguntaSeleccionada === resultado.id ? null : resultado.id)}
          >
            <div className="resultado-header">
              <span className="numero">
                {resultado.correcto ? '✓' : '✗'} Pregunta {detalleResultados.findIndex(r => r.id === resultado.id) + 1}
              </span>
              <span className="pregunta-texto">{resultado.pregunta}</span>
              <span className="expand-icon">
                {preguntaSeleccionada === resultado.id ? '▼' : '▶'}
              </span>
            </div>

            {preguntaSeleccionada === resultado.id && (
              <div className="resultado-detalle">
                <div className="respuesta-summary">
                  <div className={`respuesta-box ${resultado.correcto ? 'correcto' : 'incorrecto'}`}>
                    <div className="respuesta-comparacion">
                      <div className="respuesta-usuario">
                        <span className="label-respuesta">Tu respuesta:</span>
                        <span className="respuesta-letra">
                          {String.fromCharCode(65 + resultado.respuestaUsuario)}
                        </span>
                        <span className="respuesta-texto">
                          {resultado.opciones[resultado.respuestaUsuario]}
                        </span>
                        {!resultado.correcto && <span className="icono-respuesta">✗</span>}
                      </div>
                      
                      {!resultado.correcto && (
                        <>
                          <div className="vs-divider">VS</div>
                          <div className="respuesta-correcta">
                            <span className="label-respuesta">Respuesta correcta:</span>
                            <span className="respuesta-letra correcta">
                              {String.fromCharCode(65 + resultado.respuestaCorrecta)}
                            </span>
                            <span className="respuesta-texto">
                              {resultado.opciones[resultado.respuestaCorrecta]}
                            </span>
                            <span className="icono-respuesta">✓</span>
                          </div>
                        </>
                      )}
                      
                      {resultado.correcto && (
                        <div className="respuesta-correcta completa">
                          <span className="icono-respuesta">✓</span>
                          <span className="label-respuesta">¡Correcto!</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="explicacion">
                  <h4>📖 ¿Por qué es correcta la respuesta?</h4>
                  <div className="explicacion-texto">
                    <p>{resultado.explicacion}</p>
                  </div>
                </div>

                {!resultado.correcto && (
                  <div className="consejo">
                    <h4>💡 Consejo para mejorar:</h4>
                    <p>Esta pregunta te salió incorrecta. Repasa los conceptos relacionados con este tema para fortalecer tu conocimiento. La respuesta correcta es <strong>{String.fromCharCode(65 + resultado.respuestaCorrecta)}</strong>.</p>
                  </div>
                )}

                <div className="todas-opciones">
                  <h4>📝 Todas las opciones:</h4>
                  <div className="opciones-resultado">
                    {resultado.opciones.map((opcion, i) => (
                      <div 
                        key={i} 
                        className={`opcion-resultado ${
                          i === resultado.respuestaCorrecta ? 'correcta' : ''
                        } ${
                          i === resultado.respuestaUsuario && !resultado.correcto ? 'usuario-incorrecta' : ''
                        }`}
                      >
                        <span className="letra">{String.fromCharCode(65 + i)}</span>
                        <span className="texto">{opcion}</span>
                        {i === resultado.respuestaCorrecta && <span className="marca">✓ Correcta</span>}
                        {i === resultado.respuestaUsuario && !resultado.correcto && <span className="marca">✗ Tu respuesta</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="actions">
        <button onClick={onBackToInicio} className="btn-nuevo-simulacro">
          ← Volver al Inicio
        </button>
        <button onClick={() => window.print()} className="btn-descargar">
          🖨️ Imprimir Resultados
        </button>
      </div>

      <div className="recomendaciones">
        <h3>📋 Recomendaciones:</h3>
        <ul>
          {puntaje.porcentaje < 60 && (
            <li>Tu puntaje es bajo. Te recomendamos repasar los contenidos de esta materia antes de intentar de nuevo.</li>
          )}
          {puntaje.porcentaje >= 60 && puntaje.porcentaje < 80 && (
            <li>Buen progreso, pero hay áreas que necesitas reforzar. Enfócate en los temas donde cometiste errores.</li>
          )}
          {puntaje.porcentaje >= 80 && (
            <li>Excelente desempeño. Continúa practicando para mantener el nivel.</li>
          )}
          <li>Revisa cuidadosamente las explicaciones de las preguntas que contestaste incorrectamente.</li>
          <li>Intenta el simulacro nuevamente para ver si mejoras tu puntaje.</li>
        </ul>
      </div>

      <div className="results-footer">
        <button onClick={onBackToInicio} className="btn-back-results">← Volver al inicio</button>
      </div>
    </div>
  );
}

export default Results;
