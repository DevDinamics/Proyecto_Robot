🤖 Simulador de Celda de Manufactura Automotriz (React Three Fiber)

Este proyecto es una simulación interactiva 3D de una celda de manufactura automotriz moderna. Desarrollado con React.js y React Three Fiber, integra modelos 3D de alta fidelidad, físicas simuladas y un panel de control industrial en tiempo real.

🚀 Características Principales

1. Doble Sistema Robótico

El simulador implementa una lógica de "cambio de herramienta" utilizando dos robots especializados:

Robot Soldador (Rojo): Brazo de precisión para tareas de soldadura por arco en el chasis.

Robot de Carga (Amarillo): Brazo de alta potencia para manipulación de materiales pesados (hasta 2 Toneladas).

2. Panel de Telemetría en Tiempo Real

Monitoreo constante de variables críticas del sistema:

⚡ Consumo Energético (kW): Varía dinámicamente según la carga.

🌡️ Temperatura de Operación (°C): Simula el calentamiento durante la soldadura.

📦 Carga Actual (KG): Visualización del peso manipulado.

🔄 Velocidad de Eje (mm/s): Se ajusta automáticamente según la física del peso.

3. Modos de Operación

El sistema cuenta con 3 modos principales controlados desde la interfaz:

Modo

Descripción

Efectos Visuales

👁️ SUPERVISIÓN

Vista general de la planta con cámara rotatoria automática.

Dashboard de KPI (Eficiencia OEE, Calidad).

🔥 SOLDAR

Proceso de soldadura láser en el marco de la puerta del vehículo.

Partículas de chispas (Sparkles), Luz dinámica naranja, Humo.

📦 CARGAR

Manipulación de carga pesada con configuración variable.

Cambio de modelo de robot, Texto dinámico en caja 3D.

🛠️ Tecnologías Utilizadas

React.js: Framework principal para la lógica de la interfaz y estados.

React Three Fiber (R3F): Renderizado de gráficos 3D en la web.

Drei: Utilidades para cámaras, entornos (Environment), sombras (ContactShadows) y texto 3D (Text).

Lucide React: Iconografía moderna para la interfaz de usuario (UI).

⚙️ Configuración de Física (Simulación)

El proyecto incluye una simulación básica de restricciones físicas para aumentar el realismo:

Sistema de Carga Variable

El usuario puede configurar el peso de la carga (10 KG vs 15 KG) en tiempo real.

Al cambiar peso: El sistema entra en modo "CALIBRANDO...", deteniendo operaciones por 1.5s.

Impacto en Rendimiento:

Carga Ligera (10 KG): Velocidad Alta (60 mm/s), Consumo Bajo.

Carga Pesada (15 KG): Velocidad Baja (30 mm/s), Consumo Alto.

📸 Vistas Previas

Modo Soldadura

Muestra efectos de partículas y luz dinámica focalizada en el punto de soldadura [1.5, 0.5, 0.5].

Modo Supervisión

Cámara orbital automática y dashboard de métricas globales de fábrica (OEE, Vibración, Latencia).

📦 Instalación y Ejecución

Clonar el repositorio:

git clone <URL_DEL_REPOSITORIO>


Instalar dependencias:

npm install


(Asegurarse de instalar three, @react-three/fiber, @react-three/drei y lucide-react)

Ejecutar el servidor de desarrollo:

npm start


Abrir http://localhost:3000 en el navegador.

📁 Estructura del Proyecto

src/App.js: Cerebro principal. Controla estados, UI y escena 3D.

src/Robotic_arm.js: Componente del Robot Soldador (Rojo).

src/Robot_arm_caja.js: Componente del Robot de Carga (Amarillo) con lógica de auto-animación.

src/jetta.js: Modelo 3D del vehículo Volkswagen Jetta.

src/Loader.js: Pantalla de carga inicial con estilo industrial.

Desarrollado para la materia de Robótica Industrial / Programación Web.