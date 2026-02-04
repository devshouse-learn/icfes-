# ICFES Exam Simulator 📚

Un simulador interactivo de exámenes ICFES con preguntas aleatorias, sistema de calificación y retroalimentación detallada.

## 🚀 Características

- ✅ **5 Materias**: Matemáticas, Lectura Crítica, Sociales, Naturales e Inglés
- ✅ **40+ preguntas** por materia
- ✅ **Preguntas aleatorias** cada vez que usas la app
- ✅ **Sistema de calificación ICFES** (escala 0-500)
- ✅ **Retroalimentación detallada** sobre respuestas incorrectas
- ✅ **Interfaz responsive** y moderna
- ✅ **Filtración de resultados** (todas, correctas, incorrectas)

## 📋 Requisitos

- Node.js 14+ instalado
- npm o yarn
- Navegador moderno

## ⚙️ Instalación

### 1. Instalar dependencias del backend

```bash
cd backend
npm install
```

### 2. Instalar dependencias del frontend

```bash
cd ../frontend
npm install
```

## 🎮 Uso

### Ejecutar en desarrollo (con hot-reload)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

El backend estará en: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

El frontend estará en: `http://localhost:3000`

### Ejecutar en producción

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 📂 Estructura del Proyecto

```
icfes-k/
├── backend/
│   ├── server.js           # Servidor Express principal
│   ├── package.json        # Dependencias del backend
│   ├── .env.example        # Variables de entorno
│   └── routes/             # Rutas adicionales
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Componente principal
│   │   ├── main.jsx        # Punto de entrada React
│   │   ├── index.css       # Estilos globales
│   │   └── components/
│   │       ├── MateriaSelector.jsx  # Selector de materia
│   │       ├── Quiz.jsx             # Interfaz del quiz
│   │       └── Results.jsx          # Pantalla de resultados
│   ├── index.html          # HTML principal
│   ├── vite.config.js      # Configuración de Vite
│   └── package.json        # Dependencias del frontend
├── data/
│   └── preguntas.json      # Base de datos de preguntas (208+)
└── README.md               # Este archivo
```

## 🔌 Endpoints de la API

### GET `/api/materias`
Obtiene la lista de materias disponibles con cantidad de preguntas

**Respuesta:**
```json
{
  "materias": [
    { "id": "matematicas", "nombre": "Matemáticas", "cantidad": 42 },
    { "id": "lectura_critica", "nombre": "Lectura Crítica", "cantidad": 41 }
  ]
}
```

### GET `/api/preguntas/:materia`
Obtiene 40 preguntas aleatorias de una materia (sin mostrar respuestas correctas)

**Parámetros:**
- `materia`: matematicas, lectura_critica, sociales, naturales, ingles

**Respuesta:**
```json
{
  "preguntas": [
    {
      "id": "M001",
      "pregunta": "¿Cuál es el resultado de...",
      "opciones": ["A", "B", "C", "D"]
    }
  ]
}
```

### POST `/api/evaluar/:materia`
Evalúa las respuestas del usuario

**Body:**
```json
{
  "respuestas": [0, 1, 2, 3, ...]  // índices de respuestas seleccionadas
}
```

**Respuesta:**
```json
{
  "resultados": [
    {
      "id": "M001",
      "pregunta": "...",
      "respuestaUsuario": 0,
      "respuestaCorrecta": 1,
      "correcta": false,
      "explicacion": "..."
    }
  ],
  "estadisticas": {
    "correctas": 30,
    "incorrectas": 10,
    "total": 40,
    "porcentaje": 75,
    "puntajeIcfes": 375
  }
}
```

## 🎨 Características de la Interfaz

### Pantalla de Selección
- Selecciona una materia para comenzar
- Muestra información sobre cantidad de preguntas

### Pantalla del Quiz
- Navegación entre preguntas
- Grid de navegación rápida
- Barra de progreso
- Mostrar respuesta correcta antes de terminar
- Contador de tiempo de sesión

### Pantalla de Resultados
- Indicador circular de desempeño
- Estadísticas completas
- Filtración por tipo de respuesta
- Explicación detallada de cada pregunta
- Imprimible para estudio posterior

## 🔧 Variables de Entorno

Crea un archivo `.env` en la carpeta `backend`:

```
PORT=5000
NODE_ENV=development
```

## 📊 Sistema de Calificación

El puntaje ICFES se calcula en escala 0-500:

```
Puntaje ICFES = (Respuestas Correctas / Total de Preguntas) × 500
```

**Clasificación:**
- 0-100: Bajo
- 100-300: Bajo-Medio
- 300-350: Medio
- 350-450: Medio-Alto
- 450-500: Alto

## 🐛 Solución de Problemas

### Backend no inicia
- Verifica que Node.js esté instalado: `node -v`
- Verifica el archivo `preguntas.json` exista en `data/`
- Revisa los permisos de lectura

### Frontend no carga
- Asegúrate de que el backend esté corriendo en puerto 5000
- Limpia la caché del navegador: Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac)
- Verifica la consola del navegador para errores

### Las preguntas no se cargan
- Verifica que `data/preguntas.json` tenga un formato JSON válido
- Revisa que el backend esté leyendo correctamente el archivo

## 📝 Personalización

### Agregar más preguntas
1. Edita `data/preguntas.json`
2. Agrega preguntas siguiendo el formato:
```json
{
  "id": "M042",
  "pregunta": "Tu pregunta aquí",
  "opciones": ["Opción A", "Opción B", "Opción C", "Opción D"],
  "respuesta": 0,
  "explicacion": "Explicación de por qué es correcta"
}
```

### Cambiar cantidad de preguntas
En `backend/server.js`, cambia el parámetro en la función `getRandomQuestions`:
```javascript
const preguntas = getRandomQuestions(materia, 50); // De 40 a 50
```

## 🤝 Contribuciones

¿Tienes sugerencias? Siéntete libre de agregar más preguntas o mejorar la interfaz.

## 📄 Licencia

MIT

## 📞 Soporte

Para reportar problemas o sugerencias, contacta al equipo de desarrollo.

---

**Última actualización:** 2024
**Versión:** 1.0.0
