Gestión de Recordatorios – Frontend

Aplicación frontend desarrollada en React + Vite, que permite gestionar recordatorios (crear, listar, filtrar, actualizar y eliminar) consumiendo una API REST externa.
La interfaz utiliza Tailwind CSS para el diseño y fetch para la comunicación con la API.

Instalación

1.Clonar el repositorio:

git clone <URL-del-repositorio>

2.Ingresar al directorio del proyecto:

cd reminders-front

3.Instalar las dependencias:

npm install

Ejecución del proyecto

Para ejecutar la aplicación en modo desarrollo:

npm run dev

La aplicación estará disponible en el navegador en:

http://localhost:5173

Nota:
La aplicación consume una API en la ruta /api/v1.
En desarrollo local, se recomienda configurar un proxy en Vite o ejecutar el backend en la misma ruta base para evitar problemas de CORS.

Arquitectura de Componentes

La aplicación sigue una arquitectura componentizada, separando responsabilidades entre lógica, presentación y acceso a datos.

Estructura General
src/ 
│── components/ │ 
    ├── ReminderForm.jsx │ 
    ├── ReminderList.jsx │ 
    ├── ReminderItem.jsx │ 
    ├── Filters.jsx │ 
│── services/ 
    │ └── api.js │ 
│── App.jsx
│── main.jsx 
│── index.css

🔹 App.jsx

Componente principal de la aplicación.

Responsabilidades:

Mantener el estado global de los recordatorios.

Cargar los recordatorios desde la API.

Aplicar filtros por estado y prioridad.

Orquestar la comunicación entre componentes hijos.

Componentes que integra:

ReminderForm

Filters

ReminderList

 ReminderForm.jsx

Formulario para crear nuevos recordatorios.

Funciones principales:

Manejar el estado local del formulario.

Validar datos básicos (campos requeridos).

Enviar el recordatorio a la API mediante reminderService.create.

Notificar al componente padre cuando se crea un nuevo recordatorio.

 ReminderList.jsx

Componente encargado de mostrar la lista de recordatorios.

Funciones principales:

Renderizar una tabla con los recordatorios.

Delegar la representación de cada fila al componente ReminderItem.

 ReminderItem.jsx

Representa un recordatorio individual dentro de la tabla.

Funciones principales:

Mostrar los datos del recordatorio.

Marcar un recordatorio como DONE.

Eliminar un recordatorio.

Notificar cambios al componente padre para recargar los datos.

 Filters.jsx

Componente de filtrado (estado y prioridad).

Funciones principales:

Permitir filtrar recordatorios por estado (PENDING, DONE, CANCELED).

Permitir filtrar recordatorios por prioridad (LOW, MEDIUM, HIGH).

 services/api.js

Capa de acceso a datos (API Service).

Funciones principales:

Centralizar todas las llamadas HTTP a la API REST.

Manejar errores y respuestas HTTP.

Proveer métodos reutilizables para:

Obtener recordatorios

Crear

Actualizar

Eliminar

Filtrar y buscar