# Actividad Individual - 2ª Evaluación (DAW)

Este proyecto es una aplicación web completa para la gestión de pólizas de seguro de coche, desarrollada para el módulo de Diseño Web en Entorno Cliente.

Autor:Sara Rodríguez
Centro:CIFP Avilés
Módulo: Diseño Web en Entorno Cliente (DWEC)
Curso: 2º Desarrollo de Aplicaciones Web (2025/2026)

---

## Tecnologías utilizadas

Frontend: React.js (Hooks, Context API, Comunicación Asíncrona).  
Backend: Node.js con Express.  
Almacenamiento: Persistencia de datos en un archivo JSON local (seguros.json).  
Validaciones: Uso de expresiones regulares (Regex) para formatos específicos.
---

## Estructura del Proyecto
/
├── backend/
│   ├── server.js          # Servidor Express y API REST
│   ├── seguros.json       # "Base de datos" en formato JSON
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html     # Punto de montaje de la App
    ├── src/
    │   ├── components/    # Tabla, Formulario y Panel de Estadísticas
    │   ├── context/       # ValidacionContext para las Regex obligatorias
    │   ├── App.js         # Lógica principal y orquestación
    │   ├── App.css        # Estilos visuales de la aplicación
    │   └── index.js       # Entrada de React
    └── package.json

---

## Instalación y Ejecución

Para poner en marcha el proyecto localmente, sigue estos pasos:

1.Backend:
   cd backend
   npm install
   node server.js
    El servidor se ejecutará en: http://localhost:4000

2.Frontend:
cd frontend
npm install
npm start
La aplicación se abrirá en: http://localhost:3000

---

## Endpoints de la API REST

| Método | Ruta | Descripción |

|--------|------|-------------|

| GET | `/polizas` | Devuelve todas las pólizas |

| GET | `/polizas/:id_poliza` | Devuelve una póliza por ID |

| POST | `/polizas` | Crea una nueva póliza |

| PUT | `/polizas` | Actualiza una póliza existente |

| DELETE | `/polizas/:id_poliza` | Elimina una póliza |

| GET | `/estadisticas` | Estadísticas con filtros opcionales |




