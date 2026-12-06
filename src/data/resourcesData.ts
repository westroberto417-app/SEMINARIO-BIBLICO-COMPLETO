import type { RecursoMultimedia } from '../types/course';

export const GOOGLE_DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/16-m3ayjaORgXryP70Tn1qDerD9StRoae';

export const RECURSOS_GENERALES: RecursoMultimedia[] = [
  {
    "tipo": "documento",
    "titulo": "Capacitación Bíblica Didáctica (Manual Completo)",
    "descripcion": "Manual formativo integral en PDF con el desarrollo curricular, fundamentos teológicos y esquemas de estudio.",
    "url": "https://drive.google.com/file/d/1ueN_Wc3jmZ5XMXqZ8UEVPDPCpAfVYdWC/view?usp=sharing"
  },
  {
    "tipo": "video",
    "titulo": "La Arquitectura de la Fe",
    "descripcion": "Video de bienvenida y fundamento que presenta la visión tripartita del ser humano (espíritu, alma y cuerpo) y el diseño de Dios.",
    "url": "https://drive.google.com/file/d/1AEXE_Fz9RbJ5ia4XDP3fhYabhFZm9YbG/view?usp=sharing"
  },
  {
    "tipo": "video",
    "titulo": "Sanidad Interior (Masterclass)",
    "descripcion": "Video magistral sobre el proceso bíblico y psicológico de sanidad interior, cierre de puertas y restauración del alma.",
    "url": "https://drive.google.com/file/d/1C9csMx-dO2MPO1CX2m263pjRQBAMRMoQ/view?usp=sharing"
  },
  {
    "tipo": "audio",
    "titulo": "Sanar la mente con ciencia y fe",
    "descripcion": "Audio conferencia introductoria que explica la convergencia entre neurociencia contemporánea y fe bíblica para la renovación del entendimiento.",
    "url": "https://drive.google.com/file/d/1WkGc8F2M7505qTLYDJoAljX-fMqx7agH/view?usp=sharing"
  },
  {
    "tipo": "audio",
    "titulo": "Manual de supervivencia para la mente moderna",
    "descripcion": "Audio guía formativa sobre cómo resistir el bombardeo ideológico y las presiones del sistema mundano (la Matrix).",
    "url": "https://drive.google.com/file/d/1pyFOFNsZFW3jzMHvQidpBQjTJIcZxpGY/view?usp=sharing"
  }
];

export const RECURSOS_POR_NIVEL: Record<number, RecursoMultimedia[]> = {
  "1": [
    {
      "tipo": "documento",
      "titulo": "Capacitación Bíblica Didáctica (Manual Didáctico)",
      "descripcion": "Desarrollo pedagógico completo de la apologética, ciencia y creación.",
      "url": "https://drive.google.com/file/d/1ueN_Wc3jmZ5XMXqZ8UEVPDPCpAfVYdWC/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "La Amargura del Ateísmo y el Vacío Existencial",
      "descripcion": "Análisis del impacto psicológico y espiritual del ateísmo y el secularismo.",
      "url": "https://drive.google.com/file/d/1QWlBufGUhzVWdXcCN7aRH2bqxKNkgyGZ/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "La Puerta del Ocultismo y la Sanidad Espiritual",
      "descripcion": "Estudio de liberación y discernimiento frente a corrientes esotéricas.",
      "url": "https://drive.google.com/file/d/1sddZdMkfslLY2XDAI00sTcmA5kyVdazk/view?usp=sharing"
    },
    {
      "tipo": "audio",
      "titulo": "Manual de supervivencia para la mente moderna",
      "descripcion": "Audio conferencia sobre la preservación de la identidad cristiana.",
      "url": "https://drive.google.com/file/d/1pyFOFNsZFW3jzMHvQidpBQjTJIcZxpGY/view?usp=sharing"
    },
    {
      "tipo": "audio",
      "titulo": "Reprogramar la mente con ciencia y fe",
      "descripcion": "Audio formativo sobre la renovación del pensamiento bíblico.",
      "url": "https://drive.google.com/file/d/1I9bYOsm82ZpRCuOAzHz4Az2E6pfbsNiu/view?usp=sharing"
    },
    {
      "tipo": "audio",
      "titulo": "Liderazgo ético para desmantelar la Matrix",
      "descripcion": "Audio sobre carácter, verdad y oposición a los engaños del sistema.",
      "url": "https://drive.google.com/file/d/1PaXcekcyp4PDD8FUZrJilNQq6AnPbhKm/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "La Arquitectura de la Fe",
      "descripcion": "Video introductorio sobre la visión bíblica del ser humano integral.",
      "url": "https://drive.google.com/file/d/1AEXE_Fz9RbJ5ia4XDP3fhYabhFZm9YbG/view?usp=sharing"
    },
    {
      "tipo": "diapositivas",
      "titulo": "Blueprint of the Soul",
      "descripcion": "Presentación PPTX sobre las huellas del Creador en el diseño humano.",
      "url": "https://drive.google.com/file/d/1KOVrLaGJgMeOWeM1Rc--nqLQlciHHapB/view?usp=sharing"
    },
    {
      "tipo": "diapositivas",
      "titulo": "Anatomy of Integral Faith",
      "descripcion": "Presentación PPTX sobre la estructura integral de la fe y la razón.",
      "url": "https://drive.google.com/file/d/1gEHsES5PiehR6hLGVfqkkHrmdLS5IXvw/view?usp=sharing"
    },
    {
      "tipo": "diapositivas",
      "titulo": "Synaptic Architectures of Faith",
      "descripcion": "Presentación PPTX sobre neurobiología y fe trascendente.",
      "url": "https://drive.google.com/file/d/1SHnMiH-vY5X98aryUHUgtqOxpj15whJm/view?usp=sharing"
    },
    {
      "tipo": "infografia",
      "titulo": "Biblia y ciencia moderna",
      "descripcion": "Infografía comparativa de la exactitud bíblica y descubrimientos científicos.",
      "url": "https://drive.google.com/file/d/1fUuM55vMAtXcrDHRt08nOFmT27PIxc2N/view?usp=sharing"
    }
  ],
  "2": [
    {
      "tipo": "documento",
      "titulo": "La Gracia Transformadora según Luis Palau",
      "descripcion": "Teología de la gracia incondicional frente al legalismo religioso.",
      "url": "https://drive.google.com/file/d/1uijHN6bQrVeeVb9tzWulmApWnRf0dSlZ/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Capacitación Bíblica Didáctica: Doctrina y Verdad",
      "descripcion": "Manual didáctico sobre inerrancia bíblica, hermenéutica y fundamentos.",
      "url": "https://drive.google.com/file/d/1ueN_Wc3jmZ5XMXqZ8UEVPDPCpAfVYdWC/view?usp=sharing"
    },
    {
      "tipo": "audio",
      "titulo": "Liderazgo ético para desmantelar la Matrix",
      "descripcion": "Audio conferencia de alineamiento doctrinal y testimonio cristiano.",
      "url": "https://drive.google.com/file/d/1PaXcekcyp4PDD8FUZrJilNQq6AnPbhKm/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "La Arquitectura de la Fe",
      "descripcion": "Fundamentos de la relación con Dios y la regeneración espiritual.",
      "url": "https://drive.google.com/file/d/1AEXE_Fz9RbJ5ia4XDP3fhYabhFZm9YbG/view?usp=sharing"
    },
    {
      "tipo": "diapositivas",
      "titulo": "Anatomy of Integral Faith",
      "descripcion": "Presentación PPTX sobre la solidez de la verdad revelada en Cristo.",
      "url": "https://drive.google.com/file/d/1gEHsES5PiehR6hLGVfqkkHrmdLS5IXvw/view?usp=sharing"
    },
    {
      "tipo": "infografia",
      "titulo": "El camino de la transformación",
      "descripcion": "Infografía esquemática sobre el proceso de crecimiento en la gracia.",
      "url": "https://drive.google.com/file/d/1daWEfm12Nd2rFBKyhqbU53LiAX24I8l7/view?usp=sharing"
    }
  ],
  "3": [
    {
      "tipo": "video",
      "titulo": "Sanidad Interior (Masterclass en Video)",
      "descripcion": "Video clase completa sobre el proceso de sanidad integral del alma.",
      "url": "https://drive.google.com/file/d/1C9csMx-dO2MPO1CX2m263pjRQBAMRMoQ/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Las Cuatro Puertas de la Sanidad Integral",
      "descripcion": "Tratado completo del modelo de sanidad en espíritu, alma, cuerpo y relaciones.",
      "url": "https://drive.google.com/file/d/17Gunh557Kd2-FXALqC3f9Xbl9wx1Ukkw/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Las Cuatro Puertas de la Sanidad Interior (Guía)",
      "descripcion": "Guía práctica de aplicación paso a paso para ministración y autocuidado.",
      "url": "https://drive.google.com/file/d/1gsl-uRfx_4mMmLYsv3EGyDExyHv3NIGo/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Cerrando la Puerta del Pecado: Sanidad y Arrepentimiento",
      "descripcion": "Manual sobre arrepentimiento genuino y cierre de accesos espirituales.",
      "url": "https://drive.google.com/file/d/1mA9LFJ1cPiLRxegIdvGiqAOhfWBPN01f/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Restauración Espiritual: Cerrando la Puerta del Pecado",
      "descripcion": "Principios de liberación de la culpa y restauración de la pureza en Cristo.",
      "url": "https://drive.google.com/file/d/1MDvtuoY6JGnKR3t0cdWNRSyzPAfqWCZw/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Sanidad Interior: El Cierre de la Puerta del Pecado",
      "descripcion": "Documento de profundización pastoral y práctica restaurativa.",
      "url": "https://drive.google.com/file/d/1SQ3K_hqgl2ut8aQsPK4Cpzf8r_TAqPWQ/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Sanando el Alma: El Proceso para Cerrar Heridas Emocionales",
      "descripcion": "Pedagogía del perdón, duelo saludable y superación de traumas pasados.",
      "url": "https://drive.google.com/file/d/1tDTxhxmJNw6CHxkNvccMUvonm7jNSBTD/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "La Puerta de la Herencia: Sanidad y Legado Generacional",
      "descripcion": "Estudio de patrones transgeneracionales, herencia familiar y libertad en Cristo.",
      "url": "https://drive.google.com/file/d/1apGnVhDByOik4mZnXh8naiAUjlhBji8k/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Sanidad de la Herencia: Rompiendo Ciclos Transgeneracionales",
      "descripcion": "Manual para cortar ataduras familiares y establecer una bendición generacional.",
      "url": "https://drive.google.com/file/d/1YlfBq_tlAZhtWZLkjkQgxQrEvnxm0QXd/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "La Farmacia Interna: Biología del Bienestar y las Emociones",
      "descripcion": "Bases neurobiológicas, neurotransmisores y manejo de la ansiedad y el estrés.",
      "url": "https://drive.google.com/file/d/1Y_4svqVCmuHbVrCtbOqPMjP93vfyEKa9/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Neurociencia de la Oración: Renovación y Plasticidad Cerebral",
      "descripcion": "Impacto de la oración y la meditación bíblica en las redes sinápticas cerebrales.",
      "url": "https://drive.google.com/file/d/1AAWYKVvBnUg8jbQkGmmN1fqQGqbfySn_/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Manual de Metodología: Fortalecimiento del Rol Paterno",
      "descripcion": "Sanidad emocional en la niñez, paternidad afectiva y afirmación de identidad.",
      "url": "https://drive.google.com/file/d/14ccR9gRq_nbJszUUZ0cGT1o_oA6pYY_Q/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "El Legado Paterno en el Destino de la Hija",
      "descripcion": "Investigación sobre la influencia formativa de la figura paterna en la familia.",
      "url": "https://drive.google.com/file/d/10klRzCaQK51Rcvx1ysIsVIJvGTSJ6W1o/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Crianza y Disciplina según el Temperamento Infantil",
      "descripcion": "Orientación pedagógica para educar con sabiduría respetando el diseño personal.",
      "url": "https://drive.google.com/file/d/1Km7pi9L6Qg8G-Khtm2f2wwIgL6wtxLhy/view?usp=sharing"
    },
    {
      "tipo": "audio",
      "titulo": "Sanar heridas emocionales con neurociencia y perdón",
      "descripcion": "Audio conferencia sobre la ciencia del perdón y la cicatrización emocional.",
      "url": "https://drive.google.com/file/d/1Owa_AbI7zePGy6BVToAq5IfKTdLVzJYs/view?usp=sharing"
    },
    {
      "tipo": "audio",
      "titulo": "Reescribe tu ADN sanando traumas heredados",
      "descripcion": "Audio sobre epigenética espiritual, trauma transgeneracional y gracia redentora.",
      "url": "https://drive.google.com/file/d/19bSkVJGUFJDBXXjHzeUNE59nl-nFsVxM/view?usp=sharing"
    },
    {
      "tipo": "audio",
      "titulo": "Sanar la mente con ciencia y fe",
      "descripcion": "Audio sobre el equilibrio entre la salud mental y la vida del espíritu.",
      "url": "https://drive.google.com/file/d/1WkGc8F2M7505qTLYDJoAljX-fMqx7agH/view?usp=sharing"
    },
    {
      "tipo": "diapositivas",
      "titulo": "Anatomía de la Restauración",
      "descripcion": "Presentación PPTX sobre las etapas de restauración del alma.",
      "url": "https://drive.google.com/file/d/1M70OdP18gYisfmn0fj5n0X5F7yIWuB1w/view?usp=sharing"
    },
    {
      "tipo": "infografia",
      "titulo": "Guía de Sanidad Interior Integral",
      "descripcion": "Infografía visual que sintetiza las 4 puertas de la sanidad.",
      "url": "https://drive.google.com/file/d/1oYzasxFeFgxyG5kjW54wmcZ9KDrfnHFR/view?usp=sharing"
    },
    {
      "tipo": "infografia",
      "titulo": "Guía para la Sanidad Integral",
      "descripcion": "Esquema gráfico del camino hacia la plenitud física, mental y espiritual.",
      "url": "https://drive.google.com/file/d/1g6Y4i3Sh9ATBbj-CJyuIWrAXWx5nJ37R/view?usp=sharing"
    },
    {
      "tipo": "infografia",
      "titulo": "Restaurando el alma: Sanidad integral",
      "descripcion": "Infografía sobre la recuperación de las emociones heridas.",
      "url": "https://drive.google.com/file/d/16aIfn6IjAdfxHl_39uE6iTHKVObZhWLu/view?usp=sharing"
    },
    {
      "tipo": "infografia",
      "titulo": "Sanidad integral: Mente y espíritu",
      "descripcion": "Infografía sobre la armonía entre el cerebro y la dimensión espiritual.",
      "url": "https://drive.google.com/file/d/1DpTDzZ-z0HGIF9-RAyuWuLnizptCE5e2/view?usp=sharing"
    }
  ],
  "4": [
    {
      "tipo": "documento",
      "titulo": "Iglesia Hospital: Un Refugio de Gracia para el Alma Deshecha",
      "descripcion": "El modelo ministerial de la iglesia como sanatorio espiritual de gracia.",
      "url": "https://drive.google.com/file/d/16r4cjBHBSMtbiaebxge0lDu7WeyLalYs/view?usp=sharing"
    },
    {
      "tipo": "documento",
      "titulo": "Capacitación Bíblica Didáctica (Manual de Mayordomía y Liderazgo)",
      "descripcion": "Manual de liderazgo formativo, finanzas transparentes y multiplicación.",
      "url": "https://drive.google.com/file/d/1ueN_Wc3jmZ5XMXqZ8UEVPDPCpAfVYdWC/view?usp=sharing"
    },
    {
      "tipo": "audio",
      "titulo": "Sanar el cerebro para poder liderar",
      "descripcion": "Audio formativo sobre la salud emocional y la madurez neural del líder cristiano.",
      "url": "https://drive.google.com/file/d/1_j3CzYPxb61EumbtCU8orSF4jLNi9lBU/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "01 - El Porqué de las Células",
      "descripcion": "Video: Fundamentos y propósito primordial de los grupos pequeños en las casas.",
      "url": "https://drive.google.com/file/d/12wKtuo0t2nT1U-luBrXcmf5QxPhK-EOT/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "02 - Planeando la Célula 1",
      "descripcion": "Video: Preparación espiritual, operativa y organizativa de la reunión celular.",
      "url": "https://drive.google.com/file/d/15TbzdtD2zbEgVWAqH0hiNWeQlWVvtwju/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "03 - Planeando la Célula 2",
      "descripcion": "Video: Metodología, dinámicas y seguimiento práctico de la célula.",
      "url": "https://drive.google.com/file/d/10JEvecOlHIx75I-6RIJDwofu-6NbJK9i/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "04 - Fundamentos Bíblicos de la Célula",
      "descripcion": "Video: Raíces en el Nuevo Testamento y el ministerio en hogares de la iglesia primitiva.",
      "url": "https://drive.google.com/file/d/1skTVlD5iMUom3CfEJy2leLh7sH0Gy3Ca/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "05 - Los Integrantes de la Célula",
      "descripcion": "Video: Perfil, roles y formación de discípulos en los grupos pequeños.",
      "url": "https://drive.google.com/file/d/1SCss1u3nryp_rl0O_50h5E4ozu9dgUx-/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "06 - La Importancia de las Metas",
      "descripcion": "Video: Enfoque, visión y metas claras para la multiplicación celular.",
      "url": "https://drive.google.com/file/d/1dNNXI8i1GOgqan5FlnoKbJEh30suXXlm/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "07 - El Programa de la Célula",
      "descripcion": "Video: Estructura, tiempos y conducción paso a paso de la reunión semanal.",
      "url": "https://drive.google.com/file/d/1AGccPXB4rt8k6aGkpbU-HpaUFtIe63w_/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "08 - Las Características del Líder",
      "descripcion": "Video: Cualidades de carácter, madurez y corazón de pastor que requiere el líder.",
      "url": "https://drive.google.com/file/d/12qqMpnRJzv2MHQgidbsnKpxT0c-ASKqr/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "09 - Lo que se espera del Líder (Parte 1)",
      "descripcion": "Video: Responsabilidades, ejemplo de vida y visión pastoral del líder de célula.",
      "url": "https://drive.google.com/file/d/1K2_c73xGGqK8h2BVBqFenDyM8pNoUkbz/view?usp=sharing"
    },
    {
      "tipo": "video",
      "titulo": "10 - Lo que se espera del Líder (Parte 2)",
      "descripcion": "Video: Cuidado espiritual de los miembros, pastoreo personalizado y multiplicación.",
      "url": "https://drive.google.com/file/d/13VphPrqjB_fcfkCiNJJkxcGQTYI5cIi5/view?usp=sharing"
    }
  ]
};
