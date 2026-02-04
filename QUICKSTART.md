# ICFES Exam Simulator - Guía Rápida

## 🚀 Iniciar la Aplicación

### Opción 1: Dos terminales (Recomendado para desarrollo)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Luego abre: `http://localhost:3000`

### Opción 2: Una sola terminal (Producción)

**Backend:**
```bash
cd backend && npm start
```

Luego en otra terminal:
```bash
cd frontend && npm run build && npm run preview
```

## ✅ Checklist de Funcionalidades

- [x] Seleccionar materia (5 opciones)
- [x] Cargar 40 preguntas aleatorias
- [x] Mostrar preguntas con 4 opciones (A, B, C, D)
- [x] Navegación entre preguntas
- [x] Barra de progreso
- [x] Grid de navegación rápida
- [x] Botón para mostrar respuesta correcta
- [x] Enviar respuestas y evaluar
- [x] Mostrar puntaje ICFES (0-500)
- [x] Mostrar explicación de cada respuesta
- [x] Filtrar resultados (todas, correctas, incorrectas)

## 🔧 Estructura de Carpetas

```
backend/
├── server.js          # API principal
├── package.json
└── .env.example       # Copiar a .env

frontend/
├── src/
│   ├── App.jsx        # Componente principal
│   ├── main.jsx
│   └── components/
│       ├── MateriaSelector.jsx
│       ├── Quiz.jsx
│       └── Results.jsx
├── index.html
├── vite.config.js
└── package.json

data/
└── preguntas.json     # Base de datos (208 preguntas)
```

## 🌐 Endpoints Disponibles

- `GET /api/materias` - Lista de materias
- `GET /api/preguntas/:materia` - 40 preguntas aleatorias
- `POST /api/evaluar/:materia` - Evaluar respuestas

## 🐛 Troubleshooting

### Puerto en uso
```bash
# Cambiar puerto en frontend/vite.config.js
# o matar proceso
lsof -ti:5000 | xargs kill -9
```

### Dependencias no instaladas
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Base de datos no se carga
Verifica que `data/preguntas.json` exista y sea válido

---

**Versión:** 1.0.0
**Última actualización:** 2024
