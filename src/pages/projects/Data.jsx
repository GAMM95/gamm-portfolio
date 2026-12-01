import transportes from "../../assets/screenshots/transportes.png"
import analytics_hta from "../../assets/screenshots/analytics_hta.png"
import apk1 from "../../assets/installers/PrediHipertension.apk"
import apiwine from "../../assets/thumbnails/APIWine.png"
import apivet from "../../assets/thumbnails/Apivet1.png"
import apihotel from "../../assets/thumbnails/APIHotel.png"
import apirentas from "../../assets/thumbnails/APIRentas.png"
import tukuyrikuy from "../../assets/thumbnails/tukuyrikuy.png"
import apiti from "../../assets/thumbnails/APITI.png"

import inc1 from "../../assets/screenshots/incidencias/incidencias1.png"
import inc2 from "../../assets/screenshots/incidencias/incidencias2.png"
import inc3 from "../../assets/screenshots/incidencias/incidencias3.png"
import inc4 from "../../assets/screenshots/incidencias/incidencias4.png"
import inc5 from "../../assets/screenshots/incidencias/incidencias5.png"
import inc6 from "../../assets/screenshots/incidencias/incidencias6.png"
import inc7 from "../../assets/screenshots/incidencias/incidencias7.png"

import portada_vin from "../../assets/screenshots/viñacascas/viña1.png"
import vin1 from "../../assets/screenshots/viñacascas/viña1.png"
import vin3 from "../../assets/screenshots/viñacascas/viña3.png"
import vin4 from "../../assets/screenshots/viñacascas/viña4.png"
import vin5 from "../../assets/screenshots/viñacascas/viña5.png"
import vin6 from "../../assets/screenshots/viñacascas/viña6.png"
import vin8 from "../../assets/screenshots/viñacascas/viña8.png"
import vin9 from "../../assets/screenshots/viñacascas/viña9.png"
import vin10 from "../../assets/screenshots/viñacascas/viña10.png"

import port_pred from "../../assets/screenshots/predihipertension/predihipertension.png"

export const projectsData = [
  {
    id: 1,
    media: [{type: "image", src: apihotel}],
    date: "2025-09-22",
    title: 'APIRest – Cadena Hotelera',
    technologies: 'Java 17 - Spring Boot - Spring Data JPA - PostgreSQL',
    category: 'APIs',
    github: 'https://github.com/GAMM95/hotel_api',
    description: 'API REST para la gestión integral de una cadena hotelera: reservas, habitaciones, servicios y pagos. Arquitectura en capas con DTOs para desacoplar presentación y persistencia, usando Spring Data JPA sobre PostgreSQL.'
  },
  {
    id: 2,
    media: [
      {type: 'image', src: inc1},
      {type: 'image', src: inc2},
      {type: 'image', src: inc3},
      {type: 'image', src: inc4},
      {type: 'image', src: inc5},
      {type: 'image', src: inc6},
      {type: 'image', src: inc7},
    ],
    date: "2024-10-11",
    title: 'Sistema de Gestión de Incidencias Informáticas',
    technologies: 'PHP 7.4.8 - JavaScript - Tailwind CSS - SQL Server 2008 R2',
    category: 'Web App',
    github: 'https://github.com/GAMM95/incidenciasMDE',
    demo: 'https://youtu.be/wqomEDcPOXU',
    description: 'Sistema web para la Municipalidad Distrital de La Esperanza que digitaliza y descentraliza la gestión de incidencias informáticas por área. Permite registrar, consultar y generar reportes en tiempo real.'
  },
  {
    id: 3,
    media: [
      {type: "image", src: port_pred}
    ],
    date: "2024-07-21",
    title: "PrediHipertension",
    technologies: "Flutter - Machine Learning - Firebase",
    category: "Otros",
    github: "https://github.com/GAMM95/PrediHipertension",
    installer: apk1,
    demo: "https://youtu.be/SIjINg1BP68", // tu video
    description: 'Aplicación móvil que predice el riesgo de desarrollar Hipertensión Arterial mediante un modelo de Machine Learning. El usuario responde 15 preguntas sobre factores de riesgo validados clínicamente y obtiene un resultado inmediato.'
  },
  {
    id: 4,
    image: analytics_hta,
    date: "2024-06-22",
    title: 'Entrenamiento de datos para predecir el riesgo de desarrollar HTA',
    technologies: 'Python - Pandas - Scikit learn - Matplotlib - Seaborn - Numpy - SMOTE - ML Algorithms',
    category: 'Otros',
    github: 'https://github.com/GAMM95/PrediHipertension_training_data.git',
    description: 'Pipeline completo de ML para predecir riesgo de HTA en adultos. Dataset: 29,729 registros extraídos de BRFSS 2015, seleccionados con criterios validados por médicos de Trujillo. Se evaluaron Random Forest, KNN, Decision Tree, Logistic Regression y XGBoost con métricas de Precisión, Recall y F1-score.'
  },
  {
    id: 5,
    image: transportes,
    date: "2023-10-13",
    title: 'Sistema de Consulta de Transportes para Vehículos Menores Motorizados',
    technologies: 'PHP 8.2.4- HTML - JavaScript - Tailwind - SQL Server',
    category: 'Web App',
    github: 'https://github.com/GAMM95/consulta-transportes',
    // demo: 'http://200.233.44.136/consulta_transporte/',
    description: 'Sistema web para inspectores de tránsito de la Municipalidad de La Esperanza. Permite consultar tarjetas de circulación vigentes, papeletas pendientes y paraderos asignados ingresando la placa del vehículo menor motorizado.'
  },
  {
    id: 6,
    // status: "en_progreso",
    date: "2025-12-12",
    image: apiwine,
    title: 'APIRest - Viña Cascas',
    technologies: 'Java 25 - Spring Boot - Spring Data JDBC - MySQL',
    category: 'APIs',
    github: 'https://github.com/GAMM95/vinos_api.git',
    // demo: 'https://api-wine.herokuapp.com/',
    description: 'API REST para la gestión de una tienda de vinos: compras, control de stock multi-sucursal y proceso de ventas. Arquitectura desacoplada con DTOs y persistencia en MySQL mediante Spring Data JDBC.'
  },
  {
    id: 7,
    date: "2024-10-18",
    image: apirentas,
    title: 'APIRest - Sistema de Rentas Tributario',
    technologies: 'Java 17- Spring Boot - Spring Data JDBC - SQL Server 2017',
    category: 'APIs',
    github: 'https://github.com/GAMM95/AppRentasMdeApiApplication.git',
    // demo: 'https://api-wine.herokuapp.com/',
    description: 'API REST para la gestión tributaria municipal: contribuyentes, cálculo de rentas, obligaciones fiscales y seguimiento de pagos. Acceso eficiente a SQL Server con Spring Data JDBC y control de operaciones fiscales por rol.'
  },
  {
    id: 8,
    media: [
      {type: 'image', src: vin1},
      {type: 'image', src: vin3},
      {type: 'image', src: vin4},
      {type: 'image', src: vin5},
      {type: 'image', src: vin6},
      {type: 'image', src: vin8},
      {type: 'image', src: vin9},
      {type: 'image', src: vin10},
      {poster: portada_vin},
    ],
    date: "2026-01-25",
    title: 'Viña Cascas',
    technologies: 'Java 17 - Spring Boot - MySql - Angular 21 - TypeScript - Bootstrap',
    category: 'Web App',
    github: 'https://github.com/GAMM95/vinos_front.git',
    // demo: 'https://vinos-app.herokuapp.com/',
    description: 'Aplicación web full-stack para una tienda de vinos. Gestiona productos, categorías, precios, pedidos y ventas desde una interfaz construida en Angular con Bootstrap, consumiendo la API REST de Viña Cascas.'
  },
  {
    id: 9,
    media: [{type: "image", src: apivet}],
    date: "2026-05-15",
    status: "en_pausa",
    title: 'APIRest - Clínica Veterinaria',
    technologies: 'Java 21 - Spring Boot 4.0.6 - JPA/Hibernate - SQL Server',
    category: 'APIs',
    github: 'https://github.com/GAMM95/veterinaria_api.git',
    description: 'API REST para la gestión de una clínica veterinaria, orientada a la administración de pacientes, historiales clínicos, medicamentos, prescripciones y facturación.'
  },
  {
    id: 10,
    media: [{type: "image", src: tukuyrikuy}],
    date: "2026-10-23",
    title: 'TUKUYRICUY 2026 – Sistema de procesamiento de evaluaciones',
    technologies: 'Python - Pandas - OpenPyXL - Microsoft Excel',
    category: 'Otros',
    github: 'https://github.com/GAMM95/tukuyrikuy_salida_2026.git',
    description: 'Sistema de procesamiento y análisis de datos desarrollado para la Evaluación de Salida TUKUYRICUY 2026 de la UGEL 02 – La Esperanza. Automatiza la lectura, validación y procesamiento de resultados de evaluaciones en cinco áreas curriculares. Genera bases de datos procesadas, reportes generales consolidados y reportes individuales por institución educativa.'
  },
  {
    id: 11,
    media: [{type: "image", src: apiti}],
    date: "2026-11-15",
    status: "en_progreso",
    title: 'APIRest - Gestión TI',
    technologies: 'Java 25 - Spring Boot 4.1.3 - JPA/Hibernate - SQL Server',
    category: 'APIs',
    github: 'https://github.com/GAMM95/gestion_ti_api.git',
    description: 'API REST orientada a centralizar la gestión de tecnologías de información de una organización, integrando los módulos de Organización, Patrimonio, Helpdesk y Mantenimiento. El proyecto busca facilitar la administración de personas, áreas y cargos, el control de bienes patrimoniales, la gestión y seguimiento de incidencias, así como la planificación del mantenimiento preventivo y correctivo de los activos tecnológicos.'
  },
];

export const projectsNav = [
  {
    name: 'Todos',
  },
  {
    name: 'APIs',
  },
  {
    name: 'Web App',
  },
  {
    name: 'Otros',
  },
]