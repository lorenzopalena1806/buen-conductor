// Catálogo oficial de señales de tránsito (Argentina / Ley 24.449) para Evaluación Dedicada
window.SIGNALS_EXAM_DATA = {
  "meta": {
    "title": "Evaluación de Señales de Tránsito",
    "subtitle": "Sistema de Señalización Vial Uniforme — Argentina (Ley 24.449 / Córdoba)",
    "totalSignals": 59,
    "groups": [
      {
        "id": "all",
        "name": "Todas las señales",
        "short": "Todas"
      },
      {
        "id": "reglamentarias",
        "name": "Reglamentarias y Prohibitivas",
        "short": "Reglamentarias"
      },
      {
        "id": "preventivas",
        "name": "Preventivas (de advertencia)",
        "short": "Preventivas"
      },
      {
        "id": "informativas",
        "name": "Informativas",
        "short": "Informativas"
      },
      {
        "id": "transitorias",
        "name": "Transitorias (obras viales)",
        "short": "Transitorias"
      }
    ]
  },
  "signals": [
    {
      "id": "r_pare",
      "code": "R-27",
      "name": "PARE (Detención obligatoria)",
      "group": "reglamentarias",
      "groupLabel": "Reglamentaria · Prioridad",
      "image": "assets/signals/r_pare.png",
      "shortMeaning": "Detener el vehículo en forma total y ceder el paso",
      "explanation": "El octógono rojo de PARE impone la detención completa antes de la línea de detención y ceder el paso a todos los vehículos de la vía transversal.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Disminuir la velocidad sin obligación de detenerse si no vienen autos",
        "Contramano: prohibido el ingreso a la arteria",
        "Prioridad de paso absoluta para quien enfrenta la señal"
      ]
    },
    {
      "id": "r_ceda_paso",
      "code": "R-28",
      "name": "Ceda el paso",
      "group": "reglamentarias",
      "groupLabel": "Reglamentaria · Prioridad",
      "image": "assets/signals/r_ceda_paso.png",
      "shortMeaning": "Ceder el paso a los vehículos que circulan por la vía transversal",
      "explanation": "El triángulo invertido con borde rojo obliga a disminuir la marcha y detenerse si es necesario para ceder la prioridad a quienes transitan por la calle que se cruza.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibición de girar en la próxima intersección",
        "Cruce peligroso con prioridad para quien viene por la derecha",
        "Detención obligatoria para control policial o aduanero"
      ]
    },
    {
      "id": "r_no_avanzar",
      "code": "R-1",
      "name": "No avanzar",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_avanzar.png",
      "shortMeaning": "Prohibición de seguir circulando hacia adelante",
      "explanation": "La flecha vertical tachada prohíbe continuar avanzando en esa dirección o carril (se usa en cierres de circulación o desvíos obligatorios).",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Sentido único obligatorio hacia adelante",
        "Prohibido cambiar de carril en ese tramo",
        "Prohibido adelantarse a otro vehículo"
      ]
    },
    {
      "id": "r_contramano",
      "code": "R-2",
      "name": "Contramano",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_contramano.png",
      "shortMeaning": "Contramano: prohibido el ingreso a esa vía",
      "explanation": "El círculo rojo con barra horizontal blanca indica que el tránsito circula en sentido contrario y prohíbe estrictamente el ingreso.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibido estacionar y detenerse sobre esa mano",
        "Detención obligatoria por puesto de peaje o control",
        "Fin de todas las prohibiciones anteriores"
      ]
    },
    {
      "id": "r_no_girar_izq",
      "code": "R-4(a)",
      "name": "No girar a la izquierda",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_girar_izq.png",
      "shortMeaning": "Prohibido girar hacia la izquierda",
      "explanation": "Impide realizar la maniobra de giro a la izquierda en la intersección o acceso donde está colocada.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibido girar en U (retomar sentido contrario)",
        "Giro obligatorio hacia la izquierda",
        "Curva pronunciada hacia la izquierda"
      ]
    },
    {
      "id": "r_no_girar_der",
      "code": "R-4(b)",
      "name": "No girar a la derecha",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_girar_der.png",
      "shortMeaning": "Prohibido girar hacia la derecha",
      "explanation": "Prohíbe doblar hacia la derecha en la esquina o bifurcación señalizada.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Giro obligatorio hacia la derecha",
        "Prohibido adelantarse por la derecha",
        "Curva peligrosa hacia la derecha"
      ]
    },
    {
      "id": "r_no_girar_u",
      "code": "R-5",
      "name": "No girar en U (no retomar)",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_girar_u.png",
      "shortMeaning": "Prohibido girar en U o retomar en sentido contrario",
      "explanation": "Prohíbe efectuar un giro de 180 grados para invertir el sentido de marcha sobre la calzada.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibido girar a la izquierda",
        "Proximidad de rotonda con giro obligatorio",
        "Inicio de doble sentido de circulación"
      ]
    },
    {
      "id": "r_no_adelantar",
      "code": "R-6",
      "name": "Prohibido adelantarse",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_adelantar.png",
      "shortMeaning": "Prohibición de sobrepasar o adelantarse a otros vehículos",
      "explanation": "Prohíbe iniciar maniobras de adelantamiento a vehículos automotores en todo el tramo señalizado.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibición de circular automóviles particulares",
        "Prohibición de circular dos vehículos a la par en rotonda",
        "Fin de la prohibición de adelantamiento"
      ]
    },
    {
      "id": "r_no_bocina",
      "code": "R-7",
      "name": "No ruidos molestos (prohibido tocar bocina)",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_bocina.png",
      "shortMeaning": "Prohibido emitir señales acústicas (no tocar bocina)",
      "explanation": "Se ubica habitualmente cerca de hospitales, escuelas o zonas de silencio; prohíbe el uso de bocina salvo peligro inminente.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibido circular vehículos con escape libre únicamente",
        "Zona de control acústico obligatorio al llegar a la esquina",
        "Prohibido el uso de sirenas para vehículos de emergencia"
      ]
    },
    {
      "id": "r_no_estacionar",
      "code": "R-8",
      "name": "Prohibido estacionar",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_estacionar.png",
      "shortMeaning": "Prohibido estacionar (permite detención breve con conductor)",
      "explanation": "La letra 'E' con una sola barra diagonal prohíbe estacionar, pero permite detenerse brevemente para ascenso/descenso o carga/descarga permaneciendo el conductor en el vehículo.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibición absoluta de estacionar y también de detenerse",
        "Estacionamiento exclusivo para residentes",
        "Estacionamiento medido o tarifado"
      ]
    },
    {
      "id": "r_no_est_det",
      "code": "R-9",
      "name": "Prohibido estacionar y detenerse",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_est_det.png",
      "shortMeaning": "Prohibición absoluta de estacionar y de detenerse",
      "explanation": "La doble barra cruzada sobre la 'E' prohíbe tanto estacionar como detener el vehículo siquiera momentáneamente para subir o bajar pasajeros.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibido estacionar, pero se permite detenerse para carga y descarga",
        "Estacionamiento prohibido únicamente en horario nocturno",
        "Prohibido el ingreso de transporte escolar"
      ]
    },
    {
      "id": "r_no_cambiar_carril",
      "code": "R-10",
      "name": "Prohibido cambiar de carril",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_cambiar_carril.png",
      "shortMeaning": "Prohibición de cambiar de carril de circulación",
      "explanation": "Indica que el conductor debe permanecer dentro del carril en el que circula sin desplazarse lateralmente hacia el contiguo.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibido circular en doble sentido",
        "Estrechamiento de calzada en el carril izquierdo",
        "Obligación de incorporarse al carril izquierdo"
      ]
    },
    {
      "id": "r_no_bicicletas",
      "code": "R-3(3)",
      "name": "No circular bicicletas",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_bicicletas.png",
      "shortMeaning": "Prohibición de circular bicicletas",
      "explanation": "Restringe el ingreso y circulación de bicicletas en vías donde su presencia resulta riesgosa (por ejemplo, autopistas o túneles).",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Circulación exclusiva para bicicletas (ciclovía)",
        "Advertencia de cruce frecuente de ciclistas",
        "Prohibido estacionar bicicletas sobre la calzada"
      ]
    },
    {
      "id": "r_no_camiones",
      "code": "R-3(4)",
      "name": "No circular camiones",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_camiones.png",
      "shortMeaning": "Prohibición de circular camiones y vehículos de carga",
      "explanation": "Prohíbe el tránsito de vehículos pesados de carga por esa calle, puente o sector urbano.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Obligación de los camiones de circular por el carril derecho",
        "Prohibido adelantarse a camiones únicamente",
        "Zona reservada para carga y descarga de mercaderías"
      ]
    },
    {
      "id": "r_no_peatones",
      "code": "R-3(6)",
      "name": "No circular peatones",
      "group": "reglamentarias",
      "groupLabel": "Prohibitiva",
      "image": "assets/signals/r_no_peatones.png",
      "shortMeaning": "Prohibición de circular peatones",
      "explanation": "Prohíbe el tránsito peatonal por la vía o sector señalizado (habitual en autopistas, viaductos o túneles sin vereda).",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Senda peatonal con prioridad absoluta para peatones",
        "Zona escolar con cruce frecuente de niños",
        "Circulación exclusiva para peatones (calle peatonal)"
      ]
    },
    {
      "id": "r_vel_max_60",
      "code": "R-15",
      "name": "Velocidad máxima 60 km/h",
      "group": "reglamentarias",
      "groupLabel": "Reglamentaria · Restricción",
      "image": "assets/signals/r_vel_max_60.png",
      "shortMeaning": "Límite de velocidad máxima permitida: 60 km/h",
      "explanation": "El círculo blanco con borde rojo y el número en negro establece el tope máximo de velocidad que ningún vehículo puede superar.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Velocidad mínima obligatoria de 60 km/h",
        "Velocidad recomendada u orientativa de 60 km/h",
        "Distancia de 60 metros hasta el próximo cruce"
      ]
    },
    {
      "id": "r_vel_min_35",
      "code": "R-16",
      "name": "Velocidad mínima 35 km/h",
      "group": "reglamentarias",
      "groupLabel": "Reglamentaria · Obligación",
      "image": "assets/signals/r_vel_min_35.png",
      "shortMeaning": "Límite de velocidad mínima obligatoria: 35 km/h",
      "explanation": "El círculo de fondo azul con borde rojo y número blanco fija la velocidad mínima a la que debe circularse para no obstaculizar el tránsito.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Límite de velocidad máxima permitida: 35 km/h",
        "Ruta Provincial N.º 35",
        "Velocidad máxima en zona escolar de 35 km/h"
      ]
    },
    {
      "id": "r_excl_bicis",
      "code": "R-18(c)",
      "name": "Circulación exclusiva de bicicletas",
      "group": "reglamentarias",
      "groupLabel": "Reglamentaria · Obligación",
      "image": "assets/signals/r_excl_bicis.png",
      "shortMeaning": "Carril o vía de circulación exclusiva para bicicletas",
      "explanation": "El fondo azul con pictograma blanco y borde rojo reserva la vía exclusivamente para ciclistas, excluyendo al resto de los vehículos.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibición de circular bicicletas",
        "Advertencia de cruce de ciclistas en la calzada",
        "Estacionamiento habilitado para bicicletas"
      ]
    },
    {
      "id": "r_giro_obl_der",
      "code": "R-20(a)",
      "name": "Giro obligatorio a la derecha",
      "group": "reglamentarias",
      "groupLabel": "Reglamentaria · Obligación",
      "image": "assets/signals/r_giro_obl_der.png",
      "shortMeaning": "Obligación de girar hacia la derecha",
      "explanation": "Al no tener barra diagonal de tachado, la flecha curva dentro del círculo rojo impone la obligación de doblar a la derecha.",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prohibido girar hacia la derecha",
        "Curva pronunciada hacia la derecha",
        "Permitido girar a la derecha o continuar de frente"
      ]
    },
    {
      "id": "r_ceda_opuesto",
      "code": "R-29",
      "name": "Preferencia de avance (ceda al sentido contrario)",
      "group": "reglamentarias",
      "groupLabel": "Reglamentaria · Prioridad",
      "image": "assets/signals/r_ceda_opuesto.png",
      "shortMeaning": "Ceder el paso a los vehículos que circulan en sentido contrario",
      "explanation": "En pasos estrechos o puentes, la flecha roja en tu sentido indica que debés ceder el paso al tránsito que viene de frente (flecha negra).",
      "law": "Ley Nacional 24.449 (Anexo L) / Código de Tránsito Ord. 9.981",
      "distractors": [
        "Prioridad de paso absoluta sobre el tránsito que viene de frente",
        "Comienzo de autopista con dos carriles por sentido",
        "Prohibido adelantarse en vías de doble mano"
      ]
    },
    {
      "id": "p_curva_der",
      "code": "P-7(a)",
      "name": "Curva común (hacia la derecha)",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_curva_der.png",
      "shortMeaning": "Advierte la proximidad de una curva hacia la derecha",
      "explanation": "El rombo amarillo advierte un cambio de dirección hacia la derecha; exige moderar la velocidad antes de ingresar a la curva y no adelantarse.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Giro obligatorio hacia la derecha en la esquina",
        "Camino sinuoso con múltiples curvas sucesivas",
        "Bifurcación en Y hacia la derecha"
      ]
    },
    {
      "id": "p_sinuoso",
      "code": "P-8(a)",
      "name": "Camino sinuoso",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_sinuoso.png",
      "shortMeaning": "Advierte una sucesión de curvas seguidas (camino sinuoso)",
      "explanation": "Alerta sobre tres o más curvas consecutivas en sentidos opuestos; requiere circular a velocidad precautoria y respetar la doble línea continua.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Calzada resbaladiza por lluvia o hielo",
        "Prohibido realizar maniobras zigzagueantes",
        "Incorporación de tránsito lateral desde la izquierda"
      ]
    },
    {
      "id": "p_pendiente_asc",
      "code": "P-9(a)",
      "name": "Pendiente pronunciada ascendente",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_pendiente_asc.png",
      "shortMeaning": "Advierte la proximidad de una subida pronunciada (pendiente ascendente)",
      "explanation": "Alerta sobre una cuesta ascendente pronunciada (5,5% en el gráfico). Recordá que en cuestas estrechas tiene prioridad el vehículo que asciende.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Descenso pronunciado (pendiente peligrosa en bajada)",
        "Calzada irregular con lomada o badén",
        "Puente levadizo o móvil más adelante"
      ]
    },
    {
      "id": "p_estrechamiento",
      "code": "P-10(a)",
      "name": "Estrechamiento en las dos manos",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_estrechamiento.png",
      "shortMeaning": "Advierte que la calzada se angosta en ambos lados",
      "explanation": "Avisa sobre una reducción simétrica del ancho de la calzada; hay que disminuir la velocidad y extremar precaución al cruzarse con otros vehículos.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Comienzo de autovía o calzada dividida",
        "Proximidad de puente angosto",
        "Fin de carril de adelantamiento únicamente"
      ]
    },
    {
      "id": "p_lomada",
      "code": "P-11(c)",
      "name": "Lomada / Resalto en la calzada",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_lomada.png",
      "shortMeaning": "Advierte la presencia de una lomada o reductor de velocidad",
      "explanation": "Alerta sobre una sobreelevación transversal en el pavimento (lomo de burro / lomada) para reducir la velocidad con anticipación.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Depresión o badén profundo en la calzada",
        "Proximidad de túnel vehicular",
        "Zona de derrumbes en la banquina"
      ]
    },
    {
      "id": "p_resbaladiza",
      "code": "P-12",
      "name": "Calzada resbaladiza",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_resbaladiza.png",
      "shortMeaning": "Advierte que el pavimento puede tornarse resbaladizo",
      "explanation": "Indica superficie con baja adherencia (agua, barro, escarcha o aceite). Debés bajar la velocidad y evitar frenadas o volantazos bruscos.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Camino sinuoso con curvas pronunciadas",
        "Proyección de piedras sueltas en la ruta",
        "Prohibido realizar adelantamientos en zigzag"
      ]
    },
    {
      "id": "p_piedras",
      "code": "P-13",
      "name": "Proyección de piedras",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_piedras.png",
      "shortMeaning": "Advierte la presencia de ripio o piedras sueltas proyectadas por las ruedas",
      "explanation": "Alerta que el paso de vehículos puede despedir gravilla o piedras; conviene reducir la velocidad y aumentar la distancia con el vehículo de adelante.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Zona de derrumbes desde laderas o montañas",
        "Calzada resbaladiza por agua acumulada",
        "Vientos fuertes laterales en la ruta"
      ]
    },
    {
      "id": "p_derrumbes",
      "code": "P-14",
      "name": "Zona de derrumbes",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_derrumbes.png",
      "shortMeaning": "Advierte posibilidad de caída de rocas o desprendimientos sobre la calzada",
      "explanation": "Frecuente en caminos de sierra (como las Sierras de Córdoba): alerta sobre rocas caídas o deslizamientos de ladera; no detenerse en esa zona.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Proyección de piedras sueltas desde las ruedas",
        "Pendiente pronunciada en bajada",
        "Banquina desnivelada o inestable"
      ]
    },
    {
      "id": "p_tunel",
      "code": "P-15",
      "name": "Túnel",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_tunel.png",
      "shortMeaning": "Advierte la proximidad de un túnel",
      "explanation": "Antes de ingresar a un túnel se deben encender las luces bajas, reducir velocidad y recordar que está prohibido adelantarse o detenerse en su interior.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Puente angosto de un solo carril",
        "Lomada o resalto en la calzada",
        "Altura máxima permitida limitada"
      ]
    },
    {
      "id": "p_puente_angosto",
      "code": "P-16",
      "name": "Puente angosto",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_puente_angosto.png",
      "shortMeaning": "Advierte la proximidad de un puente más angosto que la calzada",
      "explanation": "Indica reducción de ancho al cruzar un puente; exige bajar la velocidad y recordar que en puentes está prohibido el adelantamiento.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Estrechamiento de calzada en dos manos",
        "Cruce ferroviario sin barreras",
        "Incorporación de tránsito lateral"
      ]
    },
    {
      "id": "p_rotonda",
      "code": "P-21",
      "name": "Rotonda",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_rotonda.png",
      "shortMeaning": "Advierte la proximidad de una intersección giratoria (rotonda)",
      "explanation": "Alerta sobre una rotonda más adelante. Recordá que siempre tiene prioridad el vehículo que ya circula dentro de la rotonda y el que egresa.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Permitido girar en U en la próxima cuadra",
        "Camino sinuoso en zona montañosa",
        "Desvío obligatorio de tránsito por obras"
      ]
    },
    {
      "id": "p_doble_circ",
      "code": "P-23",
      "name": "Inicio de doble circulación",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_doble_circ.png",
      "shortMeaning": "Advierte que la vía pasa a tener tránsito en ambos sentidos (doble mano)",
      "explanation": "Avisa al conductor que circula por una vía de sentido único que a continuación comienza un tramo de doble mano en la misma calzada.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Ceder el paso al vehículo que circula en sentido contrario",
        "Prohibido cambiar de carril",
        "Estrechamiento de calzada en ambos lados"
      ]
    },
    {
      "id": "p_encrucijada",
      "code": "P-24(a)",
      "name": "Encrucijada (cruce de vías)",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_encrucijada.png",
      "shortMeaning": "Advierte la proximidad de un cruce o intersección con otra vía",
      "explanation": "Rombo amarillo con cruz negra que alerta sobre una encrucijada sin semáforo; la velocidad máxima en el cruce es de 30 km/h y rige la prioridad de la derecha.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Proximidad de puesto sanitario u hospital",
        "Cruce ferroviario a nivel",
        "Prohibido continuar avanzando de frente"
      ]
    },
    {
      "id": "p_escolares",
      "code": "P-25(a)",
      "name": "Escolares",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_escolares.png",
      "shortMeaning": "Advierte proximidad de establecimiento escolar y cruce de escolares",
      "explanation": "Alerta zona escolar: la velocidad máxima precautoria en proximidad de escuelas no debe superar los 30 km/h y los peatones tienen prioridad.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Prohibición de circular peatones en ese tramo",
        "Zona recreativa o plaza infantil únicamente",
        "Parada exclusiva de transporte escolar"
      ]
    },
    {
      "id": "p_ciclistas",
      "code": "P-26(a)",
      "name": "Ciclistas",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_ciclistas.png",
      "shortMeaning": "Advierte la posible presencia o cruce frecuente de ciclistas",
      "explanation": "Señal preventiva que alerta sobre circulación o cruce de bicicletas; exige moderar la marcha y dejar suficiente distancia lateral al sobrepasar.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Circulación exclusiva para bicicletas (ciclovía)",
        "Prohibido el tránsito de bicicletas",
        "Estacionamiento reservado para bicicletas"
      ]
    },
    {
      "id": "p_animales",
      "code": "P-27(a)",
      "name": "Animales sueltos",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_animales.png",
      "shortMeaning": "Advierte la posible presencia de animales sueltos en la calzada",
      "explanation": "Habitual en rutas y zonas rurales: indica riesgo de cruce imprevisto de ganado; debe reducirse la velocidad y circular muy atento, especialmente de noche.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Prohibida la circulación de vehículos de tracción a sangre",
        "Establecimiento ganadero o turístico informativo",
        "Prohibido tocar bocina por reserva natural"
      ]
    },
    {
      "id": "p_viento",
      "code": "P-30",
      "name": "Vientos fuertes laterales",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_viento.png",
      "shortMeaning": "Advierte zona frecuente de ráfagas o vientos fuertes laterales",
      "explanation": "Alerta sobre vientos cruzados capaces de desestabilizar el vehículo (especialmente motos, utilitarios y camiones); sujetar firme el volante y bajar la velocidad.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Zona boscosa o reserva natural informativa",
        "Zona de derrumbes y caída de ramas",
        "Calzada resbaladiza por hojas húmedas"
      ]
    },
    {
      "id": "p_semaforo",
      "code": "P-32",
      "name": "Proximidad de semáforo",
      "group": "preventivas",
      "groupLabel": "Preventiva · Advertencia",
      "image": "assets/signals/p_semaforo.png",
      "shortMeaning": "Advierte la proximidad de una intersección regulada por semáforo",
      "explanation": "Anticipa la existencia de un semáforo adelante (útil en curvas o tramos rápidos) para preparar una detención suave si cambia la luz.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Semáforo fuera de servicio o en intermitencia",
        "Control de velocidad por radar o fotomulta",
        "Onda verde coordinada a 60 km/h"
      ]
    },
    {
      "id": "p_ferrocarril",
      "code": "P-3(a)",
      "name": "Cruce ferroviario (Cruz de San Andrés)",
      "group": "preventivas",
      "groupLabel": "Preventiva · Máximo Peligro",
      "image": "assets/signals/p_ferrocarril.png",
      "shortMeaning": "Indica paso a nivel ferroviario de una vía (Cruz de San Andrés)",
      "explanation": "Señal preventiva de máximo peligro que marca el límite de un cruce ferroviario a nivel. Obliga a disminuir la velocidad, mirar ambos lados y ceder paso al tren.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Preventivas) / Ord. 9.981",
      "distractors": [
        "Encrucijada de dos rutas nacionales",
        "Prohibido detenerse sobre el puente",
        "Fin de camino pavimentado"
      ]
    },
    {
      "id": "i_autopista",
      "code": "I-12",
      "name": "Comienzo de autopista",
      "group": "informativas",
      "groupLabel": "Informativa · Vía",
      "image": "assets/signals/i_autopista.png",
      "shortMeaning": "Indica el inicio de una autopista y de sus reglas específicas",
      "explanation": "Señala el comienzo de una autopista (calzadas separadas sin cruces a nivel), donde aplican límites propios y no circulan peatones ni bicicletas.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Proximidad de puente angosto sobre ruta",
        "Fin de autopista y comienzo de zona urbana",
        "Estrechamiento de carriles hacia un viaducto"
      ]
    },
    {
      "id": "i_fin_autopista",
      "code": "I-13",
      "name": "Fin de autopista",
      "group": "informativas",
      "groupLabel": "Informativa · Vía",
      "image": "assets/signals/i_fin_autopista.png",
      "shortMeaning": "Indica la finalización del tramo de autopista",
      "explanation": "La banda roja diagonal avisa que termina la autopista y debés adaptar la velocidad a las condiciones de la ruta o avenida urbana siguiente.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Prohibido ingresar a la autopista",
        "Autopista cerrada temporalmente por obras",
        "Comienzo de autopista con peaje"
      ]
    },
    {
      "id": "i_estacionamiento",
      "code": "I-20",
      "name": "Estacionamiento permitido",
      "group": "informativas",
      "groupLabel": "Informativa · Permiso",
      "image": "assets/signals/i_estacionamiento.png",
      "shortMeaning": "Indica lugar o sector donde está permitido estacionar",
      "explanation": "El círculo azul con letra 'E' blanca señala que el estacionamiento está habilitado en ese sector (por ejemplo, autorizando mano izquierda en calles de una mano).",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Prohibido estacionar en toda la cuadra",
        "Estación de ferrocarril o terminal cercana",
        "Velocidad mínima permitida en zona urbana"
      ]
    },
    {
      "id": "i_puesto_sanitario",
      "code": "I-25",
      "name": "Puesto sanitario / Primeros auxilios",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_puesto_sanitario.png",
      "shortMeaning": "Informa la proximidad de un puesto sanitario o centro de primeros auxilios",
      "explanation": "Señal informativa azul con cruz roja que indica atención médica cercana. Conviene moderar ruidos molestos y dar prioridad a ambulancias.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Encrucijada o cruce de caminos sin semáforo",
        "Farmacia de turno únicamente",
        "Puesto policial o destacamento caminero"
      ]
    },
    {
      "id": "i_estacion_servicio",
      "code": "I-27",
      "name": "Estación de servicio",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_estacion_servicio.png",
      "shortMeaning": "Informa la proximidad de una estación de servicio (combustible)",
      "explanation": "El pictograma de surtidor sobre fondo azul indica la cercanía de una estación de expendio de combustible.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Servicio mecánico o taller automotor",
        "Estacionamiento para transporte de cargas peligrosas",
        "Gomería y aire para neumáticos"
      ]
    },
    {
      "id": "i_mecanico",
      "code": "I-32",
      "name": "Servicio mecánico / Taller",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_mecanico.png",
      "shortMeaning": "Informa la cercanía de un taller o servicio mecánico",
      "explanation": "El símbolo de llave inglesa sobre placa informativa azul señala la disponibilidad de asistencia o taller mecánico en las proximidades.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Gomería o vulcanización de neumáticos",
        "Obras en construcción sobre la ruta",
        "Estación de Inspección Técnica Vehicular (I.T.V.)"
      ]
    },
    {
      "id": "i_telefono",
      "code": "I-26",
      "name": "Servicio telefónico",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_telefono.png",
      "shortMeaning": "Informa la existencia de un puesto o servicio telefónico (emergencias)",
      "explanation": "Indica la ubicación próxima de un teléfono público o poste SOS de comunicación vial.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Zona habilitada para usar el celular al volante",
        "Oficina de correo postal cercano",
        "Puesto de información turística"
      ]
    },
    {
      "id": "i_hotel",
      "code": "I-30",
      "name": "Hotel / Alojamiento",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_hotel.png",
      "shortMeaning": "Informa la proximidad de un hotel o servicio de alojamiento",
      "explanation": "La letra 'H' con estrellas en placa informativa azul indica alojamiento turístico/hotelero cercano (a diferencia de Hospital/Puesto Sanitario, que lleva cruz roja).",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Hospital o guardia médica de emergencias",
        "Helipuerto o pista de aterrizaje de emergencia",
        "Área de acampe o casas rodantes"
      ]
    },
    {
      "id": "i_restaurante",
      "code": "I-29",
      "name": "Restaurante",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_restaurante.png",
      "shortMeaning": "Informa la proximidad de un restaurante o comedor",
      "explanation": "El pictograma de cubiertos (cuchillo y tenedor) sobre fondo azul señala servicio de comidas en las inmediaciones.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Área de recreación y descanso al aire libre",
        "Hotel o alojamiento con desayuno",
        "Bar o cafetería únicamente"
      ]
    },
    {
      "id": "i_policia",
      "code": "I-33",
      "name": "Puesto policial",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_policia.png",
      "shortMeaning": "Informa la proximidad de una comisaría o destacamento policial",
      "explanation": "Indica la presencia de autoridad policial cercana (destacamento caminero o comisaría) donde acudir ante emergencias o controles.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Banderillero dirigiendo el tránsito por obras",
        "Detención obligatoria en control aduanero",
        "Cruce escolar con agente de tránsito"
      ]
    },
    {
      "id": "i_camping",
      "code": "I-28",
      "name": "Campamento / Camping",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_camping.png",
      "shortMeaning": "Informa la cercanía de un área habilitada para acampar (camping)",
      "explanation": "El símbolo de carpa sobre fondo azul identifica zonas de camping o acampe turístico.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Estacionamiento exclusivo para casas rodantes",
        "Zona montañosa con riesgo de derrumbes",
        "Punto panorámico o mirador turístico"
      ]
    },
    {
      "id": "i_aeropuerto",
      "code": "I-34",
      "name": "Aeropuerto",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_aeropuerto.png",
      "shortMeaning": "Informa dirección o proximidad de un aeropuerto o aeródromo",
      "explanation": "El pictograma de avión en placa rectangular azul orienta hacia terminales aéreas (a diferencia del rombo amarillo, que advierte vuelo bajo de aviones).",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Advertencia de aviones volando a baja altura",
        "Terminal de ómnibus de larga distancia",
        "Zona de vientos fuertes laterales"
      ]
    },
    {
      "id": "i_transporte_pub",
      "code": "I-24",
      "name": "Parada de transporte público",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_transporte_pub.png",
      "shortMeaning": "Indica parada o zona de detención de transporte público de pasajeros",
      "explanation": "Señala el punto habilitado para ascenso y descenso de colectivos. Recordá que está prohibido estacionar dentro de los 10 metros a cada lado de la parada.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Carril exclusivo para transporte público en toda la avenida",
        "Prohibido circular colectivos o transporte de pasajeros",
        "Estacionamiento permitido para ómnibus turísticos"
      ]
    },
    {
      "id": "i_gomeria",
      "code": "I-31",
      "name": "Gomería",
      "group": "informativas",
      "groupLabel": "Informativa · Servicio",
      "image": "assets/signals/i_gomeria.png",
      "shortMeaning": "Informa la proximidad de una gomería (reparación de neumáticos)",
      "explanation": "El pictograma de neumático junto a una llave cruz sobre fondo azul indica servicio de gomería cercano.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Informativas) / Ord. 9.981",
      "distractors": [
        "Servicio mecánico integral o taller",
        "Obligación de usar cadenas para nieve",
        "Estación de servicio de combustible"
      ]
    },
    {
      "id": "t_trabajos",
      "code": "T-6",
      "name": "Hombres trabajando (Obras en la vía)",
      "group": "transitorias",
      "groupLabel": "Transitoria · Obra vial",
      "image": "assets/signals/t_trabajos.png",
      "shortMeaning": "Advierte presencia de operarios realizando trabajos sobre la calzada",
      "explanation": "Las señales transitorias son de color naranja: advierten obras en ejecución y exigen bajar notablemente la velocidad y respetar conos y desvíos.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Transitorias de Obra)",
      "distractors": [
        "Zona de derrumbes naturales en caminos de montaña",
        "Banderillero regulando el paso alternado",
        "Fin de la zona de obras viales"
      ]
    },
    {
      "id": "t_fin_trabajos",
      "code": "T-12",
      "name": "Fin de trabajos en la vía",
      "group": "transitorias",
      "groupLabel": "Transitoria · Obra vial",
      "image": "assets/signals/t_fin_trabajos.png",
      "shortMeaning": "Indica la finalización del tramo en obra y el retorno al régimen normal",
      "explanation": "Señal transitoria naranja tachada con leyenda 'FIN TRABAJOS' que avisa el término de la zona de obras y de sus restricciones temporales.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Transitorias de Obra)",
      "distractors": [
        "Prohibido el ingreso de operarios a la calzada",
        "Desvío obligatorio hacia una colectora",
        "Cierre definitivo del camino por reparación"
      ]
    },
    {
      "id": "t_banderillero",
      "code": "T-5",
      "name": "Banderillero",
      "group": "transitorias",
      "groupLabel": "Transitoria · Obra vial",
      "image": "assets/signals/t_banderillero.png",
      "shortMeaning": "Advierte presencia de personal con bandera regulando el tránsito por obras",
      "explanation": "Alerta que un banderillero controla el paso alternado en zona de obra; debés reducir la velocidad y obedecer estrictamente sus indicaciones.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Transitorias de Obra)",
      "distractors": [
        "Puesto policial o control de documentación vehicular",
        "Cruce peatonal temporal en evento deportivo",
        "Operarios excavando sobre la banquina"
      ]
    },
    {
      "id": "t_peso_max_obra",
      "code": "T-R11",
      "name": "Peso máximo temporal por obra (10 ton)",
      "group": "transitorias",
      "groupLabel": "Transitoria · Restricción",
      "image": "assets/signals/t_peso_max_obra.png",
      "shortMeaning": "Advierte restricción temporal de peso máximo (10 toneladas) por obras",
      "explanation": "Rombo naranja transitorio que restringe temporalmente el paso a vehículos cuyo peso total supere las 10 toneladas en un tramo o puente en reparación.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Transitorias de Obra)",
      "distractors": [
        "Velocidad máxima temporal de 10 km/h en zona de obras",
        "Distancia de 10 kilómetros de tramo en construcción",
        "Prohibición permanente para todo camión de carga"
      ]
    },
    {
      "id": "t_altura_max_obra",
      "code": "T-R12",
      "name": "Altura máxima temporal por obra (4,2 m)",
      "group": "transitorias",
      "groupLabel": "Transitoria · Restricción",
      "image": "assets/signals/t_altura_max_obra.png",
      "shortMeaning": "Advierte limitación temporal de altura libre máxima (4,2 metros) por obras",
      "explanation": "Las flechas verticales arriba y abajo sobre fondo naranja advierten una reducción temporal de altura libre (andamios, puentes o pórticos en obra).",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Transitorias de Obra)",
      "distractors": [
        "Ancho máximo temporal de calzada de 4,2 metros",
        "Pendiente pronunciada de 4,2% en zona de desvío",
        "Longitud máxima permitida de 4,2 metros"
      ]
    },
    {
      "id": "t_ancho_max_obra",
      "code": "T-R13",
      "name": "Ancho máximo temporal por obra (2,4 m)",
      "group": "transitorias",
      "groupLabel": "Transitoria · Restricción",
      "image": "assets/signals/t_ancho_max_obra.png",
      "shortMeaning": "Advierte limitación temporal de ancho máximo de paso (2,4 metros) por obras",
      "explanation": "Las flechas horizontales laterales sobre rombo naranja indican el ancho máximo libre disponible en un estrechamiento temporal por obras.",
      "law": "Ley Nacional 24.449 (Anexo L — Señales Transitorias de Obra)",
      "distractors": [
        "Altura máxima temporal permitida de 2,4 metros",
        "Separación mínima de 2,4 metros entre vehículos",
        "Desvío lateral obligatorio a 2,4 kilómetros"
      ]
    }
  ]
};
