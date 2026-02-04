const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Cargar preguntas
const preguntasPath = path.join(__dirname, '../data/preguntas.json');
const preguntas = JSON.parse(fs.readFileSync(preguntasPath, 'utf-8'));

// Cargar lectura_crítica desde carpeta separada
const lecturaCriticaPath = path.join(__dirname, '../lectura_critica 2/preguntas.json');
const lecturaCriticaData = JSON.parse(fs.readFileSync(lecturaCriticaPath, 'utf-8'));
preguntas['lectura_critica'] = lecturaCriticaData['lectura_critica'];

// Función para obtener preguntas aleatorias
function getRandomQuestions(materia, cantidad = 40) {
  const materiasDisponibles = preguntas[materia];
  if (!materiasDisponibles) {
    return [];
  }
  
  // Mezclar las preguntas aleatoriamente
  const shuffled = [...materiasDisponibles].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, cantidad);
}

// Función para calcular puntaje (ICFES escala 0-100)
function calcularPuntaje(resultados) {
  let correctas = 0;
  resultados.forEach((resultado) => {
    if (resultado.correcto) {
      correctas++;
    }
  });
  
  // Puntaje de 0-100
  const porcentaje = (correctas / resultados.length) * 100;
  
  // Escala ICFES simulada (escala de 0-500 típicamente)
  const puntajeICFES = Math.round((porcentaje / 100) * 500);
  
  return {
    correctas,
    totales: resultados.length,
    porcentaje: Math.round(porcentaje * 100) / 100,
    puntaje: puntajeICFES,
    incorrectas: resultados.length - correctas
  };
}

// Almacenar sesiones de quiz
const quizSessions = new Map();

// Endpoint: Obtener lista de materias disponibles
app.get('/api/materias', (req, res) => {
  const materias = Object.keys(preguntas).map(materia => ({
    id: materia,
    nombre: materia.charAt(0).toUpperCase() + materia.slice(1).replace('_', ' '),
    cantidadPreguntas: preguntas[materia].length
  }));
  
  res.json(materias);
});

// Endpoint: Obtener preguntas por materia
app.get('/api/preguntas/:materia', (req, res) => {
  const { materia } = req.params;
  const { cantidad = 30 } = req.query;
  
  const preguntasMateria = getRandomQuestions(materia, parseInt(cantidad));
  
  if (preguntasMateria.length === 0) {
    return res.status(404).json({ error: 'Materia no encontrada' });
  }
  
  // Crear ID de sesión único
  const sessionId = Math.random().toString(36).substring(7);
  
  // Guardar las preguntas de esta sesión
  quizSessions.set(sessionId, preguntasMateria);
  
  // Enviar preguntas con respuesta correcta (para validación en cliente)
  const preguntasConRespuestas = preguntasMateria.map(p => ({
    id: p.id,
    pregunta: p.pregunta,
    opciones: p.opciones,
    respuesta: p.respuesta,
    explicacion: p.explicacion
  }));
  
  res.json({
    materia,
    sessionId,
    cantidad: preguntasConRespuestas.length,
    preguntas: preguntasConRespuestas
  });
});

// Endpoint: Evaluar respuestas
app.post('/api/evaluar/:materia', (req, res) => {
  const { materia } = req.params;
  const { respuestas, sessionId } = req.body;
  
  // Obtener las preguntas guardadas de esta sesión
  let preguntasMateria = quizSessions.get(sessionId);
  
  if (!preguntasMateria) {
    return res.status(400).json({ error: 'Sesión de quiz expirada o inválida' });
  }
  
  if (respuestas.length !== preguntasMateria.length) {
    return res.status(400).json({ error: 'Número de respuestas incorrectas' });
  }
  
  const resultados = respuestas.map((respuesta, index) => {
    // Convertir respuesta a número para comparación correcta
    const respuestaUsuarioNum = parseInt(respuesta, 10);
    const respuestaCorrectaNum = preguntasMateria[index].respuesta;
    
    return {
      pregunta: preguntasMateria[index].pregunta,
      opciones: preguntasMateria[index].opciones,
      respuestaUsuario: respuestaUsuarioNum,
      respuestaCorrecta: respuestaCorrectaNum,
      opcionCorrecta: preguntasMateria[index].opciones[respuestaCorrectaNum],
      opcionUsuario: preguntasMateria[index].opciones[respuestaUsuarioNum],
      correcto: respuestaUsuarioNum === respuestaCorrectaNum,
      explicacion: preguntasMateria[index].explicacion,
      id: preguntasMateria[index].id
    };
  });
  
  const puntaje = calcularPuntaje(resultados);
  
  // Limpiar sesión después de evaluar
  quizSessions.delete(sessionId);
  
  res.json({
    materia,
    puntaje,
    resultados
  });
});

// Endpoint: Obtener todas las materias disponibles
app.get('/api/materias', (req, res) => {
  const materias = Object.keys(preguntas).map(materia => ({
    id: materia,
    nombre: materia.replace(/_/g, ' ').toUpperCase(),
    totalPreguntas: preguntas[materia].length
  }));
  
  res.json(materias);
});

// Endpoint: Obtener una pregunta específica (para vista previa)
app.get('/api/preguntas/:materia/:id', (req, res) => {
  const { materia, id } = req.params;
  
  const materiasDisponibles = preguntas[materia];
  if (!materiasDisponibles) {
    return res.status(404).json({ error: 'Materia no encontrada' });
  }
  
  const pregunta = materiasDisponibles.find(p => p.id === id);
  
  if (!pregunta) {
    return res.status(404).json({ error: 'Pregunta no encontrada' });
  }
  
  res.json(pregunta);
});

// Middleware para manejar errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ICFES running en puerto ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});

module.exports = app;
