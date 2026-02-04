import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MateriaSelector.css';

function MateriaSelector({ onSelectMateria }) {
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMaterias();
  }, []);

  const fetchMaterias = async () => {
    try {
      const response = await axios.get('/api/materias');
      setMaterias(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error cargando materias:', error);
      setLoading(false);
    }
  };

  return (
    <div className="materia-selector-container">
      <div className="header">
        <h1>🎓 Simulador ICFES</h1>
        <p>Selecciona una materia para comenzar el simulacro</p>
      </div>

      {loading ? (
        <p>Cargando materias...</p>
      ) : (
        <div className="materias-grid">
          {materias.map((materia) => (
            <div key={materia.id} className="materia-card">
              <h2>{materia.nombre}</h2>
              <p className="info">30 preguntas disponibles</p>
              <button onClick={() => onSelectMateria(materia.id)} className="btn-inicio">
                Comenzar
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="footer">
        <p>💡 Tip: Cada simulacro tiene 30 preguntas variadas y se aleatoriza el orden</p>
      </div>
    </div>
  );
}

export default MateriaSelector;
