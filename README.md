# Guía del Buen Conductor — Simulador de Exámenes (Córdoba)

Aplicación web interactiva para practicar el examen teórico de conducir con base en la **Guía del Buen Conductor** (Normativas de Tránsito Vigentes — Municipalidad de Córdoba).

## Características

- **205 preguntas oficiales** organizadas por categoría (Normas generales y señales, Motovehículos, Camiones y carga, Transporte público, Emergencias y seguridad, Transporte escolar, Auto Taxi y Auto Remis).
- **27 preguntas con imágenes y señales viales** (29 gráficos extraídos del manual oficial, incluyendo diagramas de intersecciones, señales y opciones gráficas con zoom).
- **Modos de inicio rápido:**
  - *Simulacro de Examen* (30 preguntas aleatorias con imágenes incluidas, 30 min, nota mínima 8,0).
  - *Señales e Imágenes* (las 27 preguntas gráficas con corrección inmediata).
  - *Manual Completo* (las 205 preguntas oficiales).
- **Cuestionario personalizado:** filtrá por tema, cantidad de preguntas, Modo Examen o Modo Práctica, tiempo límite, nota mínima de aprobación y mezcla de preguntas/opciones.
- **Calificación y revisión:** nota sobre 10, porcentaje, desglose por tema, revisión detallada con filtros, práctica de errores e historial guardado en el navegador (`localStorage`).
- Incluye además el PDF limpio sin marcas de respuestas correctas (`Guia_del_Buen_Conductor_sin_respuestas.pdf`).

## Uso

No requiere instalación ni dependencias:

- Abrí `index.html` directamente en cualquier navegador, o
- Serví la carpeta localmente (por ejemplo, `python -m http.server 8000`), o
- Activalo con **GitHub Pages** desde `Settings → Pages` seleccionando la rama `main` (`/(root)`).
