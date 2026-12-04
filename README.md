# Guía del Buen Conductor — Simulador de Exámenes (Córdoba)

Aplicación web interactiva para practicar el examen teórico de conducir con base en la **Guía del Buen Conductor** (Normativas de Tránsito Vigentes — Municipalidad de Córdoba).

## Características

- **205 preguntas oficiales** organizadas por categoría (Normas generales y señales, Motovehículos, Camiones y carga, Transporte público, Emergencias y seguridad, Transporte escolar, Auto Taxi y Auto Remis).
- **Evaluación exclusiva de Señales de Tránsito (59 señales oficiales de Argentina — Ley 24.449):** evaluación dedicada con imágenes de alta calidad que incluye **Reglamentarias/Prohibitivas (20)**, **Preventivas/Advertencia (19)**, **Informativas (14)** y **Transitorias de obra (6)**, con 3 formatos (Mixto, *Ver señal → significado*, *Elegir entre 4 imágenes*), cantidad exacta personalizable, calificación sobre 10, desglose por familia y guía visual completa con buscador.
- **27 preguntas con imágenes y señales viales** del manual oficial de Córdoba (29 gráficos extraídos del PDF).
- **Explicación y ordenanza municipal en cada pregunta:** al practicar o revisar el examen, cada respuesta incluye una explicación breve del *porqué* y la ordenanza correspondiente (*Ord. 9.981 Código de Tránsito*, *Ord. 10.216 Alcoholemia*, *Ord. 9.151 Cinturón*, *Ord. 9.057 Transporte Escolar*, *Ord. 10.270 Taxi y Remis*).
- **Guía Visual de Señales de Tránsito:** pestaña dedicada con las **25 señales y situaciones viales** clasificadas (Reglamentarias/Prohibitivas, Preventivas, Informativas y Demarcación/Cruces), buscador instantáneo, zoom y botón para practicar sus preguntas.
- **Selección inteligente sin repetir entre intentos:** mezcla Fisher-Yates dentro de cada cuestionario + seguimiento del ciclo de 205 preguntas en el navegador para priorizar siempre preguntas nuevas antes de repetir.
- **Repaso inteligente ("Mis Puntos Débiles"):** detecta automáticamente las preguntas que errás y las agrupa en un modo dedicado hasta que las respondés bien 2 veces seguidas.
- **Múltiples modos y cantidad exacta personalizable:**
  - *Simulacro de Examen* (30 preg. / 30 min)
  - *Examen Relámpago* (15 preg. / 10 min)
  - *Señales e Imágenes* (27 gráficas)
  - *Mis Puntos Débiles* (repaso adaptativo)
  - *Modo Supervivencia* (3 vidas y récord de racha)
  - *Solo Preguntas Nuevas* (cero repetición)
  - *Cuestionario personalizado* con selector de cantidad exacta (de 1 hasta el máximo disponible).
- **Calificación y revisión:** nota sobre 10, porcentaje, desglose por tema, revisión filtrable e historial guardado en `localStorage`.
- Incluye el PDF limpio sin marcas de respuestas correctas (`Guia_del_Buen_Conductor_sin_respuestas.pdf`).

## Uso

No requiere instalación ni dependencias:

- Abrí `index.html` directamente en cualquier navegador, o
- Serví la carpeta localmente (`python -m http.server 8000`), o
- Activalo con **GitHub Pages** en `Settings → Pages → Branch: main (/root)`.
