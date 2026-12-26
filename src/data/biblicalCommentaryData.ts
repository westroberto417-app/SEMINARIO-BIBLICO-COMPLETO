export interface TerminoDiccionario {
  termino: string;
  raizOriginal?: string;
  definicion: string;
}

export interface VersiculoComplementario {
  cita: string;
  aporte: string;
}

export interface ProfundizacionBiblica {
  glosario: TerminoDiccionario[];
  comentario: {
    titulo: string;
    contexto: string;
    aplicacionDoctrinal: string;
  };
  versiculosComplementarios: VersiculoComplementario[];
  referenciaObra: string;
}

export const PROFUNDIZACION_BIBLICA: Record<string, ProfundizacionBiblica> = {
  '1-1': {
    glosario: [
      {
        termino: 'Mundo',
        raizOriginal: 'Griego: kósmos (G2889) — «orden, sistema»',
        definicion:
          'En 1 Juan 2:15 no se refiere al planeta ni a las personas (a quienes Dios ama, Juan 3:16), sino al sistema moral, cultural y espiritual organizado al margen de Dios, que moldea valores, deseos y prioridades.',
      },
      {
        termino: 'Concupiscencia',
        raizOriginal: 'Griego: epithymía (G1939) — «deseo intenso o desordenado»',
        definicion:
          'Impulso del corazón que busca satisfacer necesidades legítimas por caminos contrarios a la voluntad de Dios. Juan la resume en tres áreas: placer desordenado (carne), codicia visual (ojos) y orgullo de estatus (vanagloria de la vida).',
      },
      {
        termino: 'Discernimiento',
        raizOriginal: 'Griego: diákrisis (G1253) — «distinguir con claridad»',
        definicion:
          'Capacidad espiritual y racional, formada por la Escritura, para diferenciar entre lo verdadero y lo engañoso, y entre lo simplemente popular y lo que realmente edifica el alma.',
      },
    ],
    comentario: {
      titulo: 'El concepto bíblico de «mundo» como sistema',
      contexto:
        'Para quien se acerca por primera vez a la Biblia, la advertencia «no améis al mundo» puede sonar contradictoria frente a «de tal manera amó Dios al mundo». Los léxicos del Nuevo Testamento aclaran que el término griego kósmos tiene tres usos: la creación física (Hechos 17:24), la humanidad que Dios desea rescatar (Juan 3:16) y el entramado de ideas y presiones culturales opuestas al gobierno divino (1 Juan 2:15-17).',
      aplicacionDoctrinal:
        'El cristianismo bíblico no enseña a odiar la vida, la creación ni a las personas, sino a no dejar que un sistema basado en la apariencia y el consumo defina nuestra identidad. Como explica la exégesis clásica, el creyente está «en» el mundo para servir y amar, pero no pertenece «al» sistema de valores del mundo (Juan 17:15-16).',
    },
    versiculosComplementarios: [
      {
        cita: 'Juan 17:15-17',
        aporte: 'Jesús no pide sacarnos del mundo físico, sino guardarnos del mal mediante la verdad.',
      },
      {
        cita: 'Colosenses 2:8',
        aporte: 'Advierte contra filosofías vacías que cautivan la mente según tradiciones humanas.',
      },
      {
        cita: 'Romanos 12:2',
        aporte: 'Contrasta amoldarse al sistema presente con renovar el entendimiento.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voz «Mundo / Kósmos»); Comentario Bíblico Matthew Henry sobre 1 Juan 2:15-17.',
  },

  '1-2': {
    glosario: [
      {
        termino: 'Ciencia / Conocimiento',
        raizOriginal: 'Griego: gnósis (G1108) — «conocimiento adquirido»',
        definicion:
          'En 1 Timoteo 6:20, Pablo alude a sistemas especulativos que presumían de un «conocimiento superior» sin fundamento real. Hoy ayuda a distinguir entre el método científico observable y las afirmaciones filosóficas no demostradas.',
      },
      {
        termino: 'Cientificismo',
        definicion:
          'Postura filosófica (no un hallazgo científico) que afirma que únicamente existe aquello que puede medirse en un laboratorio. Se contradice a sí misma, porque esa misma afirmación no puede probarse en un laboratorio.',
      },
      {
        termino: 'Hipótesis vs. Ley científica',
        definicion:
          'Una hipótesis es una explicación provisional sujeta a prueba; una teoría integra datos y modelos revisables; una ley describe un patrón observable y repetible (como la gravedad). Confundir una hipótesis sobre orígenes con un hecho repetible genera dogmatismo.',
      },
    ],
    comentario: {
      titulo: 'El contexto original de «falsamente llamada ciencia»',
      contexto:
        'Cuando Pablo escribió a Timoteo en Éfeso, comenzaban a circular corrientes protognósticas que mezclaban especulación filosófica con relatos religiosos, prometiendo revelaciones elitistas. El término traducido «ciencia» en Reina-Valera 1960 es gnósis («conocimiento»). El apóstol no condena la investigación seria de la naturaleza, sino las teorías arrogantes que se presentan como verdades incuestionables y desvían de la fe.',
      aplicacionDoctrinal:
        'La fe bíblica distingue entre revelación general (lo que Dios muestra en la naturaleza, estudiado por la ciencia) y revelación especial (lo que Dios comunica en las Escrituras y en Cristo). Cuando ambas se interpretan con honestidad y humildad, no se destruyen mutuamente, porque tienen al mismo Autor.',
    },
    versiculosComplementarios: [
      {
        cita: 'Proverbios 25:2',
        aporte: 'Presenta la investigación y el escrutinio como una tarea honrosa.',
      },
      {
        cita: '1 Tesalonicenses 5:21',
        aporte: 'Llama a examinarlo todo con criterio y retener únicamente lo bueno.',
      },
      {
        cita: 'Romanos 1:20',
        aporte: 'Afirma que el orden visible de la creación da testimonio del poder eterno de Dios.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voz «Conocimiento / Gnosis»); Diccionario Expositivo Vine (1 Timoteo 6:20).',
  },

  '1-3': {
    glosario: [
      {
        termino: 'No os conforméis',
        raizOriginal: 'Griego: sysjematízo (G4964) — «adoptar un molde externo»',
        definicion:
          'Significa literalmente «no se dejen comprimir dentro del molde pasajero de esta época». Alude a imitar modas, actitudes y metas externas solo para encajar socialmente.',
      },
      {
        termino: 'Transformaos',
        raizOriginal: 'Griego: metamorfóo (G3339) — «cambio profundo desde adentro»',
        definicion:
          'De aquí proviene la palabra «metamorfosis». No es un maquillaje de conducta exterior, sino una renovación interna y progresiva del carácter, producida por el Espíritu Santo al renovar la mente.',
      },
      {
        termino: 'Siglo',
        raizOriginal: 'Griego: aión (G165) — «era, espíritu de la época»',
        definicion:
          'Describe la mentalidad dominante, las tendencias culturales y los ídolos propios de un período histórico determinado.',
      },
    ],
    comentario: {
      titulo: 'Molde externo frente a transformación interior',
      contexto:
        'En Romanos 12:2, Pablo usa dos verbos griegos en tiempo presente pasivo: uno prohíbe continuar dejándose moldear por la cultura dominante (sysjematízo), y el otro invita a dejarse transformar continuamente desde adentro (metamorfóo). La cultura popular no es neutra: transmite relatos sobre qué significa tener éxito, belleza, placer y valor personal.',
      aplicacionDoctrinal:
        'Para un lector principiante, esto significa que el Evangelio no busca aislar a la persona en un pasado rígido, sino darle una identidad tan firme en Dios que ya no necesite comprar, exhibir ni imitar tendencias destructivas para sentirse valiosa.',
    },
    versiculosComplementarios: [
      {
        cita: 'Lucas 12:15',
        aporte: 'La vida del ser humano no consiste en la abundancia de los bienes que posee.',
      },
      {
        cita: 'Filipenses 4:8',
        aporte: 'Establece un filtro claro para elegir qué contenidos alimentan nuestra mente.',
      },
      {
        cita: 'Eclesiastés 2:10-11',
        aporte: 'Salomón comprueba que el placer y el lujo sin Dios dejan vacío interior.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Conformar» y «Transformar»); Comentario Bíblico Matthew Henry sobre Romanos 12:2.',
  },

  '1-4': {
    glosario: [
      {
        termino: 'Reino de Dios',
        raizOriginal: 'Griego: basileía tou Theou — «soberanía o gobierno real de Dios»',
        definicion:
          'Más que un territorio geográfico o un partido político, expresa el reinado activo de Dios sobre corazones, relaciones y, finalmente, toda la creación. Es eterno, justo e incorruptible.',
      },
      {
        termino: 'Ideología',
        definicion:
          'Sistema cerrado de ideas políticas o sociales que intenta explicar todos los males humanos desde una sola causa (economía, raza, poder) y promete una «salvación» terrenal sin transformación moral del corazón.',
      },
      {
        termino: 'Ciudadanía celestial',
        raizOriginal: 'Griego: políteuma (G4175) — «comunidad cívica o patria»',
        definicion:
          'En Filipenses 3:20 indica que la lealtad suprema del creyente pertenece al Reino de Cristo, lo cual lo motiva a ser un ciudadano honesto y solidario en la tierra sin idolatrar al Estado.',
      },
    ],
    comentario: {
      titulo: 'La declaración de Jesús ante Pilato',
      contexto:
        'Cuando Jesús afirmó «Mi reino no es de este mundo» (Juan 18:36), no dijo que Su Reino sea irreal o indiferente a la injusticia, sino que su origen y sus métodos no provienen de la violencia ni de la ambición imperial. En el siglo I muchos esperaban un Mesías guerrillero que derrocara a Roma; Jesús mostró que ningún sistema político puede sanar por sí solo el pecado del corazón humano.',
      aplicacionDoctrinal:
        'Las Escrituras enseñan un equilibrio sano: orar por los gobernantes y buscar el bien de la ciudad (Jeremías 29:7; 1 Timoteo 2:1-2), respetando las leyes justas (Romanos 13), pero recordando que ninguna bandera ni líder humano sustituye a Dios ni merece devoción absoluta (Hechos 5:29).',
    },
    versiculosComplementarios: [
      {
        cita: 'Salmo 146:3',
        aporte: 'Advierte no depositar la esperanza última de salvación en gobernantes humanos.',
      },
      {
        cita: '1 Timoteo 2:1-2',
        aporte: 'Exhorta a orar por las autoridades para vivir en paz y dignidad.',
      },
      {
        cita: 'Jeremías 29:7',
        aporte: 'Llama al pueblo de Dios a procurar el bienestar y la paz del lugar donde habita.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voz «Reino de Dios»); Diccionario Bíblico Ilustrado Vila-Escuain.',
  },

  '1-5': {
    glosario: [
      {
        termino: 'Humildad',
        raizOriginal: 'Griego: tapeinofrosýne (G5012) — «mente sobria y modesta»',
        definicion:
          'En el mundo grecorromano era vista como debilidad, pero la Biblia la dignifica: no es despreciarse ni considerarse inútil, sino tener una visión realista de uno mismo delante de Dios y poner los dones al servicio del prójimo.',
      },
      {
        termino: 'Vanagloria',
        raizOriginal: 'Griego: kenodoxía (G2754) — «gloria vacía»',
        definicion:
          'Búsqueda obsesiva de aplauso, prestigio o admiración sin sustento real. Literalmente significa «opinión hueca» sobre la propia importancia.',
      },
      {
        termino: 'Relativismo moral',
        definicion:
          'Creencia de que no existen verdades morales objetivas y que cada individuo decide qué es bueno o malo según su conveniencia del momento. En Jueces 21:25 se describe como «cada uno hacía lo que bien le parecía».',
      },
    ],
    comentario: {
      titulo: 'El contraste bíblico entre egoísmo y verdadero amor',
      contexto:
        'Filipenses 2:3-8 presenta el mayor antídoto contra el narcisismo cultural: la actitud de Cristo, quien siendo Dios no se aferró a sus privilegios, sino que se humilló para servir. La filosofía individualista promete plenitud poniendo al «yo» en el trono, pero produce soledad, rivalidad y vínculos descartables.',
      aplicacionDoctrinal:
        'Estimar a los demás como «superiores» no significa anular los límites sanos ni tolerar abusos, sino tratar a toda persona con honra, escuchar con empatía y abandonar la competencia constante por ser el centro de atención.',
    },
    versiculosComplementarios: [
      {
        cita: '2 Timoteo 3:1-2',
        aporte: 'Anticipa tiempos marcados por personas «amadoras de sí mismas» y desagradecidas.',
      },
      {
        cita: 'Gálatas 5:13',
        aporte: 'La verdadera libertad no es pretexto para el egoísmo, sino oportunidad para servir en amor.',
      },
      {
        cita: 'Romanos 12:3',
        aporte: 'Exhorta a no tener más alto concepto de sí que el que se debe tener, sino pensar con cordura.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Humildad» y «Vanagloria»); Comentario Bíblico Matthew Henry sobre Filipenses 2.',
  },

  '1-6': {
    glosario: [
      {
        termino: 'Evangelio',
        raizOriginal: 'Griego: euanguélion (G2098) — «buena noticia»',
        definicion:
          'Originalmente anunciaba la victoria de un rey. En la Biblia es la buena noticia de que Dios ofrece perdón, reconciliación y vida eterna de forma gratuita por medio de Jesucristo.',
      },
      {
        termino: 'Simonía',
        definicion:
          'Término derivado de Simón el mago (Hechos 8:18-20), quien quiso comprar con dinero el poder del Espíritu Santo. Describe toda práctica que pretende comercializar bendiciones, cargos o dones espirituales.',
      },
      {
        termino: 'Mercadería espiritual',
        raizOriginal: 'Griego: emporeúomai (G1710) — «traficar, explotar»',
        definicion:
          'Usado en 2 Pedro 2:3 para denunciar a falsos maestros que, movidos por avaricia, manipulan con palabras fingidas a los creyentes para obtener lucro personal.',
      },
    ],
    comentario: {
      titulo: 'Por qué Jesús purificó el templo',
      contexto:
        'En Mateo 21:12-13, los cambistas y vendedores operaban en el atrio de los gentiles —el único espacio donde los extranjeros podían acercarse a orar— cobrando comisiones abusivas por monedas y animales para el sacrificio. Jesús no se enojó con la adoración verdadera, sino con un sistema religioso que convertía la búsqueda de Dios en un negocio excluyente.',
      aplicacionDoctrinal:
        'Distinguir entre el Evangelio genuino y la manipulación religiosa protege la fe de quien recién comienza. Una comunidad bíblica sana practica transparencia financiera, nunca vende milagros ni exige dinero a cambio del favor de Dios, y apunta siempre a Cristo y no al enriquecimiento de un líder.',
    },
    versiculosComplementarios: [
      {
        cita: 'Hechos 8:18-20',
        aporte: 'Pedro rechaza rotundamente la idea de que el don de Dios pueda comprarse con dinero.',
      },
      {
        cita: '2 Pedro 2:1-3',
        aporte: 'Advierte sobre maestros falsos que hacen mercadería de la fe por avaricia.',
      },
      {
        cita: 'Mateo 10:8',
        aporte: '«De gracia recibisteis, dad de gracia»: principio base del servicio cristiano.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voz «Templo» y «Evangelio»); Comentario Bíblico Matthew Henry sobre Mateo 21:12-16.',
  },

  '1-7': {
    glosario: [
      {
        termino: 'Adivinación / Agorero',
        raizOriginal: 'Hebreo: qésem (H7081) y meonén (H6049)',
        definicion:
          'Prácticas antiguas (y sus equivalentes modernos como tarot, horóscopo o lectura de manos) orientadas a descifrar el futuro o controlar circunstancias acudiendo a fuentes espirituales ajenas a Dios.',
      },
      {
        termino: 'Ocultismo',
        definicion:
          'Del latín occultus («escondido»). Conjunto de rituales, creencias y técnicas que buscan conocimiento secreto o poder sobrenatural fuera de la revelación de Dios.',
      },
      {
        termino: 'Idolatría funcional',
        definicion:
          'Depositar confianza, seguridad o dirección vital en objetos, astros, amuletos o espíritus en lugar de confiar en la providencia del Creador.',
      },
    ],
    comentario: {
      titulo: 'El trasfondo de Deuteronomio 18:9-14',
      contexto:
        'Antes de entrar en Canaán, Israel fue advertido contra las prácticas mágicas de los pueblos vecinos. Aquellos rituales no eran simples supersticiones inofensivas: buscaban manipular fuerzas espirituales y abrían la puerta al temor, la dependencia psicológica y la opresión espiritual. Dios prohibió tales prácticas precisamente porque prometió guiar a Su pueblo de manera directa, clara y amorosa mediante Su Palabra.',
      aplicacionDoctrinal:
        'Quien siente incertidumbre sobre el futuro no necesita acudir a horóscopos ni rituales oscuros. En Cristo hay protección, libertad real frente al temor y autoridad para renunciar a cualquier práctica ocultista pasada (Hechos 19:18-19).',
    },
    versiculosComplementarios: [
      {
        cita: 'Isaías 8:19-20',
        aporte: 'Pregunta por qué consultar a los muertos en lugar de acudir al Dios vivo y a Su Palabra.',
      },
      {
        cita: 'Hechos 19:18-19',
        aporte: 'Los nuevos creyentes de Éfeso quemaron voluntariamente sus libros de magia al conocer a Cristo.',
      },
      {
        cita: '1 Juan 4:4',
        aporte: 'Brinda paz y seguridad: mayor es el Espíritu que está en el creyente que el que está en el mundo.',
      },
    ],
    referenciaObra:
      'Diccionario Bíblico Ilustrado Vila-Escuain (voz «Adivinación»); Concordancia Strong (Deuteronomio 18:10).',
  },

  '1-8': {
    glosario: [
      {
        termino: 'Revelación general',
        definicion:
          'Conocimiento básico que Dios ofrece a toda la humanidad a través del orden del universo, la complejidad de la vida y la conciencia moral (Salmo 19:1-4; Romanos 1:20).',
      },
      {
        termino: 'Ajuste fino cosmológico',
        definicion:
          'Término usado en cosmología para describir cómo las constantes físicas del universo (gravedad, velocidad de expansión, carga eléctrica) tienen valores exactísimos; una variación mínima impediría la existencia de estrellas y vida.',
      },
      {
        termino: 'Gloria de Dios',
        raizOriginal: 'Hebreo: kabód (H3519) — «peso, esplendor, majestad»',
        definicion:
          'La manifestación visible del carácter, la grandeza y la excelencia del Creador. En el Salmo 19:1, el verbo «cuentan» sugiere una narración continua, día tras día.',
      },
    ],
    comentario: {
      titulo: 'Los dos libros de Dios en el Salmo 19',
      contexto:
        'Los comentaristas bíblicos destacan que el Salmo 19 se divide en dos mitades complementarias: los versículos 1 al 6 celebran la obra de Dios en el cielo y la naturaleza, mientras que los versículos 7 al 14 celebran la Palabra escrita de Dios (la Ley). La naturaleza revela que Dios existe, es sabio y poderoso; la Escritura revela quién es Él personalmente y cómo restaura el alma.',
      aplicacionDoctrinal:
        'Para alguien que duda si creer implica «apagar el cerebro», el Salmo 19 muestra lo contrario: contemplar la biología, la astronomía y la matemática despierta asombro racional hacia el Diseñador.',
    },
    versiculosComplementarios: [
      {
        cita: 'Salmo 139:14',
        aporte: 'Reconoce el diseño asombroso y deliberado del cuerpo humano.',
      },
      {
        cita: 'Hebreos 11:3',
        aporte: 'Afirma que el universo visible fue constituido por la palabra creadora de Dios.',
      },
      {
        cita: 'Nehemías 9:6',
        aporte: 'Confiesa a Dios no solo como Creador, sino como Sustentador de toda vida.',
      },
    ],
    referenciaObra:
      'Comentario Bíblico Matthew Henry sobre el Salmo 19; Nuevo Diccionario Bíblico Certeza (voz «Creación»).',
  },

  '2-1': {
    glosario: [
      {
        termino: 'Pecado',
        raizOriginal: 'Griego: hamartía (G266) — «errar el blanco»',
        definicion:
          'No es solo cometer un delito grave; literalmente describe a un arquero cuya flecha no da en el objetivo. Todo pensamiento, actitud o acción que se aparta del diseño perfecto y santo de Dios.',
      },
      {
        termino: 'Gracia',
        raizOriginal: 'Griego: járis (G5485) — «favor inmerecido»',
        definicion:
          'Bondad gratuita de Dios hacia quienes no la merecen ni pueden ganarla por méritos propios. La misericordia no nos da el castigo que merecemos; la gracia nos regala la vida y el perdón que no merecemos.',
      },
      {
        termino: 'Arrepentimiento',
        raizOriginal: 'Griego: metánoia (G3341) — «cambio profundo de mente y rumbo»',
        definicion:
          'Más que sentir culpa pasajera o llorar por las consecuencias de un error, es reconocer el pecado ante Dios y dar un giro real de dirección hacia Él.',
      },
    ],
    comentario: {
      titulo: 'El corazón de la redención en Juan 3:16',
      contexto:
        'En el diálogo con Nicodemo —un maestro religioso respetable pero espiritualmente necesitado—, Jesús explica que nadie entra en el Reino por linaje, rituales ni esfuerzos morales, sino por un «nuevo nacimiento» obrado por el Espíritu. La salvación bíblica es iniciativa del amor de Dios: el Padre envía, el Hijo paga el precio en la cruz (propiciación) y el Espíritu aplica esa vida nueva en quien cree.',
      aplicacionDoctrinal:
        'Creer (griego pisteúo) no equivale a aceptar un dato histórico frío, sino a confiar plenamente en la persona de Cristo, como alguien que se apoya con todo su peso en un puente seguro. Las buenas obras no compran la salvación; son el fruto agradecido de una vida ya salvada (Efesios 2:8-10).',
    },
    versiculosComplementarios: [
      {
        cita: 'Romanos 6:23',
        aporte: 'Contrasta la paga justa del pecado (muerte) con la dádiva gratuita de Dios (vida eterna).',
      },
      {
        cita: 'Efesios 2:8-9',
        aporte: 'Clarifica que la salvación es por gracia mediante la fe, no por méritos humanos.',
      },
      {
        cita: '2 Corintios 5:21',
        aporte: 'Explica el intercambio de la cruz: Cristo asumió nuestro pecado para hacernos justos ante Dios.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Gracia», «Pecado» y «Arrepentimiento»); Comentario Matthew Henry sobre Juan 3.',
  },

  '2-2': {
    glosario: [
      {
        termino: 'Paradigma',
        raizOriginal: 'Griego: parádeigma — «modelo o patrón de referencia»',
        definicion:
          'Conjunto de lentes mentales, creencias heredadas y supuestos inconscientes a través de los cuales interpretamos la realidad, a Dios y a nosotros mismos.',
      },
      {
        termino: 'Fortaleza mental',
        raizOriginal: 'Griego: ojýroma (G3794) — «castillo fortificado»',
        definicion:
          'En 2 Corintios 10:4-5, Pablo usa esta metáfora militar para referirse a argumentos, prejuicios y mentiras arraigadas en la mente que se levantan contra el conocimiento de Dios.',
      },
      {
        termino: 'Renovación del entendimiento',
        raizOriginal: 'Griego: anakáinosis tou noós — «hacer nuevo en calidad»',
        definicion:
          'Proceso continuo de reemplazar creencias erróneas (temor, fatalismo, culpa, materialismo) por la verdad revelada en las Escrituras.',
      },
    ],
    comentario: {
      titulo: 'Cómo se derriban los viejos esquemas mentales',
      contexto:
        'Muchas personas reciben a Cristo de corazón, pero siguen viviendo con los mismos miedos, resentimientos y reglas del mundo porque su manera de pensar no ha sido renovada. La metáfora de los «odres nuevos» (Mateo 9:17) ilustra que la vida nueva del Evangelio requiere una mentalidad flexible y renovada para no romperse por la rigidez del pasado.',
      aplicacionDoctrinal:
        'Cambiar paradigmas no ocurre de golpe por pura fuerza de voluntad: sucede al identificar la mentira que nos gobierna, contrastarla con la Palabra de Dios y practicar obediencia concreta día tras día.',
    },
    versiculosComplementarios: [
      {
        cita: '2 Corintios 10:4-5',
        aporte: 'Enseña a derribar argumentos falsos y llevar todo pensamiento a la obediencia a Cristo.',
      },
      {
        cita: 'Efesios 4:22-24',
        aporte: 'Describe el proceso de despojarse del «viejo hombre» y vestirse del nuevo.',
      },
      {
        cita: 'Juan 8:31-32',
        aporte: 'La libertad nace al permanecer en la palabra de Jesús, no solo al oírla una vez.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voz «Fortaleza» y «Renovación»); Nuevo Diccionario Bíblico Certeza.',
  },

  '2-3': {
    glosario: [
      {
        termino: 'Imagen de Dios (Imago Dei)',
        raizOriginal: 'Hebreo: tsélem Elohim (Génesis 1:26-27)',
        definicion:
          'Dignidad única otorgada al ser humano: capacidad moral, racional, creativa, espiritual y relacional para representar a Dios en la tierra y vivir en comunión con Él.',
      },
      {
        termino: 'Shalom (Paz / Bienestar)',
        raizOriginal: 'Hebreo: shalom (H7965) — «plenitud, integridad, armonía»',
        definicion:
          'En Jeremías 29:11, «pensamientos de paz» traduce shalom: no es solo ausencia de guerra, sino restauración total en la relación con Dios, con uno mismo, con los demás y con la creación.',
      },
      {
        termino: 'Redención',
        raizOriginal: 'Griego: apolýtrasis (G629) — «rescate mediante pago»',
        definicion:
          'Implica liberar a alguien de la esclavitud y devolverlo a su libertad y propósito original.',
      },
    ],
    comentario: {
      titulo: 'De la creación a la restauración: el arco de toda la Biblia',
      contexto:
        'Los estudiosos resumen la gran historia bíblica en cuatro actos: Creación (todo era bueno en extremo), Caída (el pecado rompió la comunión y trajo dolor), Redención (Cristo rescata a la humanidad) y Restauración (Dios renueva todas las cosas). Además, en Jeremías 29:11 la promesa de shalom fue dada a exiliados en Babilonia: significa que aun en medio de procesos largos o difíciles, el propósito de Dios sigue firme.',
      aplicacionDoctrinal:
        'La salvación no es solo un «boleto para escapar de la tierra», sino el inicio de la restauración de nuestra humanidad: volver a vivir con propósito, vocación, comunión y servicio en el Reino de Dios.',
    },
    versiculosComplementarios: [
      {
        cita: 'Génesis 1:27-28',
        aporte: 'Establece el diseño original de dignidad, propósito y cuidado de la creación.',
      },
      {
        cita: 'Romanos 8:28-29',
        aporte: 'Muestra la meta final del plan divino: formarnos a la imagen de Cristo.',
      },
      {
        cita: 'Hechos 3:21',
        aporte: 'Anuncia la «restauración de todas las cosas» prometida por los profetas.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voces «Imagen de Dios» y «Paz / Shalom»); Comentario Matthew Henry sobre Jeremías 29.',
  },

  '2-4': {
    glosario: [
      {
        termino: 'Inspiración',
        raizOriginal: 'Griego: theópneustos (G2315) — «exhalado por Dios»',
        definicion:
          'En 2 Timoteo 3:16 significa que las Escrituras tienen su origen en el aliento mismo de Dios. Él guio a los autores humanos (respetando su idioma, estilo y contexto) para que escribieran Su verdad fielmente.',
      },
      {
        termino: 'Arqueología bíblica',
        definicion:
          'Disciplina histórica que estudia restos materiales, inscripciones, monedas y ciudades del antiguo Cercano Oriente (como los Rollos del Mar Muerto, la estela de Tel Dan o el cilindro de Ciro) para iluminar y corroborar el contexto de la Biblia.',
      },
      {
        termino: 'Apologética',
        raizOriginal: 'Griego: apología (G627) — «defensa razonada»',
        definicion:
          'Presentación respetuosa, clara y documentada de las razones que sostienen la fe cristiana (1 Pedro 3:15).',
      },
    ],
    comentario: {
      titulo: 'Confiabilidad histórica y manuscrita de la Biblia',
      contexto:
        'A diferencia de los mitos situados «en un tiempo lejano», la Biblia ancla sus relatos en reyes, gobernadores, censos y geografías reales. El hallazgo de los Rollos del Mar Muerto en Qumrán (1947) demostró la asombrosa fidelidad con la que se copió el Antiguo Testamento durante más de mil años. Asimismo, el Nuevo Testamento cuenta con miles de manuscritos antiguos, muchos más que cualquier otra obra de la antigüedad clásica.',
      aplicacionDoctrinal:
        'La fe cristiana no es un salto al vacío contra la razón, sino una confianza bien fundada. La evidencia histórica no reemplaza la obra del Espíritu Santo en el corazón, pero elimina el prejuicio de que creer sea irracional.',
    },
    versiculosComplementarios: [
      {
        cita: 'Lucas 1:1-4',
        aporte: 'Lucas explica que investigó con diligencia a testigos oculares antes de escribir su Evangelio.',
      },
      {
        cita: '1 Pedro 3:15',
        aporte: 'Invita a presentar defensa de nuestra esperanza con mansedumbre y reverencia.',
      },
      {
        cita: '2 Pedro 1:16',
        aporte: 'Los apóstoles declaran que no siguieron fábulas ingeniosas, sino hechos presenciados.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voces «Arqueología» e «Inspiración»); Diccionario Expositivo Vine (theópneustos).',
  },

  '2-5': {
    glosario: [
      {
        termino: 'Canon bíblico',
        raizOriginal: 'Griego: kanón (G2583) — «caña de medir, regla o norma»',
        definicion:
          'Lista de los 66 libros reconocidos como inspirados por Dios (39 del Antiguo Testamento y 27 del Nuevo), que constituyen la regla suprema de fe y conducta.',
      },
      {
        termino: 'Exégesis vs. Eiségesis',
        definicion:
          'Exégesis es «extraer» el significado que el texto bíblico realmente tiene en su contexto; eiségesis es el error de «introducir» en el texto nuestras propias ideas o deseos aislándolo de su contexto.',
      },
      {
        termino: 'Meditar',
        raizOriginal: 'Hebreo: hagáh (H1897) — «reflexionar, murmurar en voz baja»',
        definicion:
          'En la Biblia no significa vaciar la mente, sino llenarla con la Palabra de Dios, repasándola con calma hasta aplicarla a la vida diaria (Salmo 1:2; Josué 1:8).',
      },
    ],
    comentario: {
      titulo: 'Lámpara para el paso inmediato y lumbrera para el camino',
      contexto:
        'En el Salmo 119:105, la «lámpara» antigua era una pequeña vasija de barro con aceite que solo iluminaba uno o dos pasos adelante en la oscuridad de la noche. Así guía Dios: muchas veces no revela los próximos diez años completos, pero Su Palabra siempre da luz suficiente para tomar la decisión correcta hoy y orientar la dirección general de la vida («lumbrera a mi camino»).',
      aplicacionDoctrinal:
        'Para sacar verdadero provecho de la Biblia conviene leerla siempre haciéndose tres preguntas sencillas: ¿Qué dice el texto en su contexto? ¿Qué enseña sobre Dios y sobre mí? ¿Qué paso práctico debo dar hoy?',
    },
    versiculosComplementarios: [
      {
        cita: 'Salmo 1:2-3',
        aporte: 'Compara a quien medita en la Palabra con un árbol plantado junto a corrientes de agua.',
      },
      {
        cita: 'Hebreos 4:12',
        aporte: 'Describe la Palabra como viva, eficaz y capaz de discernir las intenciones del corazón.',
      },
      {
        cita: 'Santiago 1:22',
        aporte: 'Exhorta a ser hacedores de la Palabra y no solamente oidores.',
      },
    ],
    referenciaObra:
      'Diccionario Bíblico Ilustrado Vila-Escuain (voz «Canon» y «Escrituras»); Comentario Matthew Henry sobre el Salmo 119.',
  },

  '2-6': {
    glosario: [
      {
        termino: 'Legalismo',
        definicion:
          'Actitud religiosa que intenta ganar la aprobación de Dios cumpliendo reglas externas o tradiciones humanas, y que juzga con dureza a quienes no siguen esas normas secundarias.',
      },
      {
        termino: 'Fariseísmo',
        definicion:
          'Aunque los fariseos nacieron buscando fidelidad a la Ley, en tiempos de Jesús muchos cayeron en la hipocresía: cuidar obsesivamente la apariencia exterior mientras descuidaban la justicia, la misericordia y la fe (Mateo 23:23).',
      },
      {
        termino: 'Gracia y verdad',
        raizOriginal: 'Griego: járis kai alétheia (Juan 1:14, 17)',
        definicion:
          'El equilibrio perfecto de Jesús: verdad sin gracia se vuelve crueldad y fanatismo; gracia sin verdad se vuelve permisividad sin transformación.',
      },
    ],
    comentario: {
      titulo: 'La confrontación de Jesús con la religiosidad sin amor',
      contexto:
        'Resulta llamativo al leer los Evangelios que Jesús fue sumamente tierno con los pecadores arrepentidos, pero muy firme con los líderes religiosos orgullosos. En Mateo 23:23 les reprocha diezmar especias diminutas (menta, eneldo, comino) mientras olvidaban «lo más importante de la ley: la justicia, la misericordia y la fe».',
      aplicacionDoctrinal:
        'Una espiritualidad cristiana sana se reconoce por sus frutos: humildad, compasión, libertad en Cristo, amor por la verdad y respeto por la dignidad ajena; nunca por el control, el miedo o la superioridad moral.',
    },
    versiculosComplementarios: [
      {
        cita: 'Juan 1:14, 17',
        aporte: 'Jesús vino «lleno de gracia y de verdad», el modelo de todo equilibrio espiritual.',
      },
      {
        cita: 'Mateo 11:28-30',
        aporte: 'A diferencia de las cargas religiosas opresivas, el yugo de Jesús da descanso al alma.',
      },
      {
        cita: 'Miqueas 6:8',
        aporte: 'Resume lo que Dios pide: hacer justicia, amar misericordia y humillarse ante Él.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voz «Fariseos»); Comentario Bíblico Matthew Henry sobre Mateo 23.',
  },

  '3-1': {
    glosario: [
      {
        termino: 'Ser integral (Espíritu, alma y cuerpo)',
        raizOriginal: 'Griego: pneúma, psyjé y sóma (1 Tesalonicenses 5:23)',
        definicion:
          'La Biblia concibe a la persona como una unidad inseparable: el espíritu (comunión con Dios), el alma (mente, emociones, memoria y voluntad) y el cuerpo (vida física). Lo que hiere una dimensión repercute en las demás.',
      },
      {
        termino: 'Sanidad / Salvación integral',
        raizOriginal: 'Griego: sózo (G4982) — «salvar, sanar, restaurar, preservar»',
        definicion:
          'En el Nuevo Testamento, el mismo verbo se usa tanto para perdonar pecados como para sanar enfermedades y restaurar vidas quebrantadas.',
      },
      {
        termino: 'Quebrantado de corazón',
        raizOriginal: 'Hebreo: shabár leb (Salmo 147:3)',
        definicion:
          'Describe a alguien emocionalmente fracturado por dolor, trauma, pérdida o rechazo. Dios se presenta como médico compasivo que «venda» cuidadosamente cada herida.',
      },
    ],
    comentario: {
      titulo: 'Por qué Dios también sana las heridas emocionales',
      contexto:
        'En el Salmo 147:3-4, el salmista une dos imágenes asombrosas: el mismo Dios que cuenta y nombra cada estrella del universo se inclina para vendar corazones heridos. En la fe bíblica, reconocer dolor emocional, tristeza o trauma no es falta de fe; los Salmos de lamento muestran a creyentes sinceros llevando sus heridas a Dios sin fingir.',
      aplicacionDoctrinal:
        'La sanidad integral suele ser un proceso que combina la obra sobrenatural de Dios (oración, perdón, renovación de la mente), la comunidad de fe y, cuando hace falta, el acompañamiento pastoral o profesional responsable.',
    },
    versiculosComplementarios: [
      {
        cita: '1 Tesalonicenses 5:23',
        aporte: 'Oración apostólica por el cuidado completo del espíritu, el alma y el cuerpo.',
      },
      {
        cita: 'Isaías 61:1-3',
        aporte: 'Anuncia la misión del Mesías de vendar a los quebrantados y dar consuelo a los afligidos.',
      },
      {
        cita: 'Salmo 34:18',
        aporte: 'Asegura la cercanía especial de Dios hacia quienes tienen el corazón herido.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Alma», «Espíritu» y «Sanar / Sózo»); Comentario Matthew Henry sobre el Salmo 147.',
  },

  '3-2': {
    glosario: [
      {
        termino: 'Hechura suya',
        raizOriginal: 'Griego: poíema (G4161) — «obra de arte, poema, creación artesanal»',
        definicion:
          'De aquí deriva nuestra palabra «poema». En Efesios 2:10 indica que cada creyente es una obra cuidadosamente diseñada por Dios, con valor intrínseco y propósito único.',
      },
      {
        termino: 'Autoestima bíblica vs. Soberbia',
        definicion:
          'La soberbia cree «valgo más que los demás por mis logros»; la baja autoestima cree «no valgo nada»; la autoestima bíblica afirma «valgo profundamente porque fui creado y amado por Dios, al igual que mi prójimo».',
      },
      {
        termino: 'Adopción espiritual',
        raizOriginal: 'Griego: huiothesía (G5206) — «colocar como hijo legítimo»',
        definicion:
          'En el derecho romano, el hijo adoptado recibía plenos derechos, apellido y herencia. En Cristo, nuestra identidad ya no depende del rechazo humano ni del pasado.',
      },
    ],
    comentario: {
      titulo: 'El fundamento seguro del valor personal',
      contexto:
        'La cultura moderna basa la autoestima en factores frágiles: apariencia física, dinero, seguidores o aplauso. Cuando alguno falla, la persona se derrumba. La Biblia ancla la dignidad humana en dos pilares inmutables: fuimos creados a imagen de Dios (Génesis 1:27) y rescatados a un precio infinito en la cruz (1 Pedro 1:18-19).',
      aplicacionDoctrinal:
        'Comprender que somos poíema de Dios sana tanto el complejo de inferioridad como la necesidad enfermiza de presumir, permitiéndonos aceptar errores con humildad y crecer sin miedo.',
    },
    versiculosComplementarios: [
      {
        cita: '1 Juan 3:1',
        aporte: 'Declara el asombroso amor del Padre al llamarnos verdaderamente hijos de Dios.',
      },
      {
        cita: 'Isaías 43:4',
        aporte: 'Expresa el valor precioso y honorable del pueblo amado por Dios.',
      },
      {
        cita: 'Gálatas 1:10',
        aporte: 'Libera de la esclavitud de vivir buscando la aprobación constante de la gente.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voz «Hechura / Poíema» y «Adopción»); Nuevo Diccionario Bíblico Certeza.',
  },

  '3-3': {
    glosario: [
      {
        termino: 'Temperamento',
        definicion:
          'Disposición biológica e innata con la que nacemos (ritmo de reacción, nivel de energía, sensibilidad). No es «pecado» ni «virtud» en sí mismo; tiene fortalezas y áreas vulnerables.',
      },
      {
        termino: 'Carácter',
        raizOriginal: 'Griego: dokimé (G1382) — «cualidad probada y aprobada»',
        definicion:
          'Se forja a lo largo de la vida mediante decisiones, disciplina, experiencias y la obra del Espíritu Santo. El temperamento se hereda; el carácter se educa y se santifica.',
      },
      {
        termino: 'Fruto del Espíritu',
        raizOriginal: 'Griego: karpós (G2590) — «fruto» (en singular)',
        definicion:
          'En Gálatas 5:22-23 está en singular porque las nueve cualidades (amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza) crecen juntas como un carácter equilibrado.',
      },
    ],
    comentario: {
      titulo: 'Dios no borra tu personalidad: la redime',
      contexto:
        'En la Biblia vemos temperamentos muy diversos usados por Dios: Pedro era impulsivo y extrovertido; Juan era reflexivo y afectuoso; Pablo era analítico y tenaz; Bernabé era consolador y pacificador. Dios nunca intentó fabricar clones uniformes, sino someter las debilidades de cada temperamento al señorío de Cristo.',
      aplicacionDoctrinal:
        'Conocer tu temperamento no sirve para justificarte («yo soy así y nadie me cambia»), sino para detectar tus puntos débiles y cooperar con el Espíritu Santo en el desarrollo del dominio propio.',
    },
    versiculosComplementarios: [
      {
        cita: 'Gálatas 5:22-23',
        aporte: 'Describe el carácter maduro que equilibra cualquier temperamento.',
      },
      {
        cita: 'Romanos 5:3-4',
        aporte: 'Muestra cómo la perseverancia en la prueba produce carácter aprobado.',
      },
      {
        cita: 'Salmo 139:13-16',
        aporte: 'Afirma que Dios diseñó nuestra singularidad antes de nacer.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voz «Prueba / Carácter» y «Fruto»); Comentario Matthew Henry sobre Gálatas 5.',
  },

  '3-4': {
    glosario: [
      {
        termino: 'Palabra edificante',
        raizOriginal: 'Griego: oikodomé (G3619) — «construcción de un edificio»',
        definicion:
          'En Efesios 4:29 significa hablar de tal modo que se construya, fortalezca y dé gracia al que escucha, evitando palabras corrompidas (literalmente «podridas» o hirientes).',
      },
      {
        termino: 'Diálogo interno',
        definicion:
          'Conversación constante que mantenemos en nuestra mente. Los salmistas la practicaban de modo consciente al recordarse la verdad de Dios en momentos de desánimo (Salmo 42:5).',
      },
      {
        termino: 'Confesión de fe',
        raizOriginal: 'Griego: homologuéo (G3670) — «decir lo mismo que Dios»',
        definicion:
          'No es magia verbal ni negar la realidad del dolor, sino alinear nuestras palabras con las promesas y la verdad real de la Escritura.',
      },
    ],
    comentario: {
      titulo: 'El alcance equilibrado de Proverbios 18:21',
      contexto:
        '«La muerte y la vida están en poder de la lengua» es una expresión de la literatura sapiencial hebrea que destaca el enorme impacto moral, emocional y relacional del habla. Un consejo sabio puede rescatar una vida; un chisme, una mentira o un insulto reiterado puede destruir matrimonios, reputaciones y autoestimas. Jesús añadió que «de la abundancia del corazón habla la boca» (Mateo 12:34).',
      aplicacionDoctrinal:
        'Evitemos dos extremos: restarle importancia a cómo hablamos («solo era una broma») o tratar las palabras como conjuros mágicos. Cambiar nuestro lenguaje empieza por sanar y llenar el corazón con la verdad de Dios.',
    },
    versiculosComplementarios: [
      {
        cita: 'Santiago 3:3-10',
        aporte: 'Compara la lengua con el timón de un barco: pequeña, pero orienta todo el rumbo.',
      },
      {
        cita: 'Efesios 4:29',
        aporte: 'Llama a que cada palabra sea buena para edificar y dar gracia a quien escucha.',
      },
      {
        cita: 'Salmo 42:5',
        aporte: 'Ejemplo bíblico de diálogo interno sano: hablarle verdad a la propia alma abatida.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Edificar» y «Confesar»); Comentario Matthew Henry sobre Proverbios 18 y Santiago 3.',
  },

  '3-5': {
    glosario: [
      {
        termino: 'Propósito / Consejo divino',
        raizOriginal: 'Hebreo: etsáh (H6098) — «plan deliberado, designio sabio»',
        definicion:
          'Expresa que la vida no es un accidente del azar; Dios diseña un propósito de bien, servicio y madurez que da coherencia a nuestras metas.',
      },
      {
        termino: 'Diligencia',
        raizOriginal: 'Hebreo: jarúts (H2742) — «esforzado, constante, resuelto»',
        definicion:
          'En Proverbios se contrapone tanto a la pereza como a la prisa impulsiva. Es avanzar con constancia, orden y responsabilidad.',
      },
      {
        termino: 'Providencia',
        definicion:
          'Cuidado y dirección soberana de Dios que endereza nuestros pasos, abre y cierra puertas, y corrige el rumbo cuando planificamos con humildad.',
      },
    ],
    comentario: {
      titulo: 'Responsabilidad humana y guía de Dios en Proverbios 16:9',
      contexto:
        'La sabiduría bíblica nunca opone la planificación a la fe. Proverbios 16:9 («el corazón del hombre piensa su camino; mas Jehová endereza sus pasos») une ambas realidades: al ser humano le corresponde pensar, evaluar costos (Lucas 14:28) y actuar con responsabilidad; a Dios le corresponde confirmar, ajustar o redirigir el paso final.',
      aplicacionDoctrinal:
        'Planificar sin consultar a Dios produce autosuficiencia (Santiago 4:13-15); esperar que Dios haga todo sin planificar ni esforzarse produce pasividad. La madurez cristiana ora con humildad, traza metas claras y mantiene las manos abiertas a la dirección divina.',
    },
    versiculosComplementarios: [
      {
        cita: 'Lucas 14:28',
        aporte: 'Jesús elogia sentarse primero a calcular el costo antes de emprender una obra.',
      },
      {
        cita: 'Proverbios 21:5',
        aporte: 'Los pensamientos del diligente llevan a la abundancia; la prisa desordenada, a la escasez.',
      },
      {
        cita: 'Santiago 4:13-15',
        aporte: 'Enseña a planificar con humildad reconociendo la soberanía de Dios («si el Señor quiere»).',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voz «Providencia» y «Sabiduría»); Comentario Matthew Henry sobre Proverbios 16.',
  },

  '3-6': {
    glosario: [
      {
        termino: 'Reconciliación',
        raizOriginal: 'Griego: katallagué (G2643) — «intercambio, restaurar amistad»',
        definicion:
          'Restablecimiento de la paz y la confianza entre dos partes distanciadas. Requiere verdad, humildad y disposición mutua al cambio.',
      },
      {
        termino: 'Perdón',
        raizOriginal: 'Griego: áfesis (G859) — «soltar, cancelar una deuda»',
        definicion:
          'Decisión de renunciar a la venganza y soltar la deuda moral ante Dios. Perdonar NO significa justificar el mal, negar el daño ni volver automáticamente a una relación abusiva sin arrepentimiento.',
      },
      {
        termino: 'Pacificador',
        raizOriginal: 'Griego: eirenopoiós (G1518) — «constructor activo de paz»',
        definicion:
          'A diferencia de quien evita el conflicto por miedo, el pacificador aborda los problemas con verdad y mansedumbre para lograr una paz real y duradera.',
      },
    ],
    comentario: {
      titulo: 'El realismo pastoral de Romanos 12:18',
      contexto:
        'Nótese las dos cláusulas de prudencia que Pablo incluye: «Si es posible» y «en cuanto dependa de vosotros, estad en paz con todos». La Biblia es profundamente realista: la paz relacional depende de dos personas. Nosotros somos responsables de nuestra actitud, nuestro tono, nuestra disposición a dialogar y perdonar, pero no podemos obligar al otro a querer la paz.',
      aplicacionDoctrinal:
        'El método bíblico de Mateo 18:15-17 sigue siendo oro puro: hablar primero en privado con respeto (sin chismes en redes ni a terceros), buscar mediación sabia si no hay acuerdo, y establecer límites firmes cuando persiste la hostilidad.',
    },
    versiculosComplementarios: [
      {
        cita: 'Mateo 18:15',
        aporte: 'Establece el diálogo directo y privado como primer paso para resolver ofensas.',
      },
      {
        cita: 'Proverbios 15:1',
        aporte: 'La respuesta amable calma el enojo; la palabra áspera enciende el conflicto.',
      },
      {
        cita: 'Santiago 1:19',
        aporte: 'Prontos para oír, tardos para hablar y tardos para airarse.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Perdón» y «Reconciliación»); Comentario Matthew Henry sobre Romanos 12:18.',
  },

  '3-7': {
    glosario: [
      {
        termino: 'Perseverancia / Paciencia activa',
        raizOriginal: 'Griego: hypomoné (G5281) — «permanecer firme bajo presión»',
        definicion:
          'Es el equivalente bíblico más cercano a la resiliencia. No es resignación pasiva, sino fortaleza valiente para seguir avanzando en medio de pruebas prolongadas.',
      },
      {
        termino: 'Contentamiento',
        raizOriginal: 'Griego: autárkeia (G841) — «suficiencia interior en Cristo»',
        definicion:
          'Paz estable del corazón que no depende de que todo salga perfecto afuera, sino de la presencia fiel de Dios en abundancia o escasez.',
      },
      {
        termino: 'Prueba vs. Tentación',
        definicion:
          'La tentación busca hacernos caer en pecado y no viene de Dios (Santiago 1:13); la prueba es una adversidad permitida que, enfrentada con fe, fortalece y purifica el carácter (1 Pedro 1:6-7).',
      },
    ],
    comentario: {
      titulo: 'El verdadero significado de Filipenses 4:13',
      contexto:
        '«Todo lo puedo en Cristo que me fortalece» es uno de los versículos más citados y, a veces, sacados de contexto. Pablo lo escribió estando preso en Roma, justo después de decir: «Sé vivir humildemente, y sé tener abundancia... así para estar saciado como para tener hambre» (vv. 11-12). No es una promesa de éxito instantáneo sin dolor, sino de fortaleza sobrenatural para atravesar cualquier crisis sin perder la fe ni el gozo.',
      aplicacionDoctrinal:
        'La resiliencia cristiana no consiste en fingir que nada duele, sino en apoyarse en Cristo en los días oscuros, sabiendo que el sufrimiento tiene fecha de caducidad y que Dios transforma la adversidad en madurez.',
    },
    versiculosComplementarios: [
      {
        cita: '2 Corintios 4:8-9',
        aporte: 'Atribulados mas no angustiados, derribados pero no destruidos.',
      },
      {
        cita: 'Santiago 1:2-4',
        aporte: 'La prueba de la fe desarrolla perseverancia y madurez integral.',
      },
      {
        cita: 'Isaías 43:2',
        aporte: 'Dios no promete ausencia de aguas ni fuego, sino Su compañía fiel al cruzarlos.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voz «Paciencia / Hypomoné»); Comentario Bíblico Matthew Henry sobre Filipenses 4:10-13.',
  },

  '3-8': {
    glosario: [
      {
        termino: 'Sabiduría',
        raizOriginal: 'Hebreo: jokmáh (H2451) — «destreza para vivir bien»',
        definicion:
          'En la Biblia no es solo acumular títulos o datos teóricos, sino la habilidad práctica y moral de aplicar el conocimiento con justicia, prudencia y temor de Dios.',
      },
      {
        termino: 'Entendimiento',
        raizOriginal: 'Hebreo: bináh (H998) — «capacidad de discernir entre cosas»',
        definicion:
          'Facultad mental entrenada para analizar causas, consecuencias y contextos antes de opinar o decidir.',
      },
      {
        termino: 'Mayordomía intelectual',
        definicion:
          'Responsabilidad de cultivar la mente que Dios nos dio —mediante lectura, estudio, arte y oficio— como una forma de amar a Dios (Mateo 22:37) y servir mejor a la sociedad.',
      },
    ],
    comentario: {
      titulo: 'Amar a Dios también con la mente',
      contexto:
        'A lo largo de la Escritura, Dios capacitó y usó a personas preparadas intelectual y culturalmente: Moisés fue instruido en la sabiduría de Egipto, Daniel sobresalió en ciencia y letras en Babilonia (Daniel 1:17), Lucas era médico e historiador cuidadoso, y Pablo dialogaba con filósofos griegos en Atenas (Hechos 17). La fe bíblica jamás promueve la ignorancia.',
      aplicacionDoctrinal:
        'El conocimiento sin amor envanece (1 Corintios 8:1), pero la fe sin estudio puede volverse ingenua o vulnerable al engaño. Unir devoción sincera con formación continua multiplica nuestro impacto positivo en la comunidad.',
    },
    versiculosComplementarios: [
      {
        cita: 'Mateo 22:37',
        aporte: 'El gran mandamiento incluye explícitamente amar a Dios «con toda tu mente».',
      },
      {
        cita: 'Proverbios 1:7',
        aporte: 'El principio de la sabiduría es la reverencia y el respeto hacia Dios.',
      },
      {
        cita: 'Daniel 1:17',
        aporte: 'Dios concedió conocimiento, inteligencia y excelencia académica a jóvenes fieles.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voz «Sabiduría»); Concordancia Strong (Proverbios 18:15).',
  },

  '3-9': {
    glosario: [
      {
        termino: 'Koinonía (Comunión)',
        raizOriginal: 'Griego: koinonía (G2842) — «participación compartida, compañerismo»',
        definicion:
          'Vínculo profundo de reciprocidad, cuidado y apoyo mutuo. Va mucho más allá de saludarse cortésmente: implica compartir la vida, alegrías y cargas.',
      },
      {
        termino: 'Empatía bíblica',
        raizOriginal: 'Griego: sympátheia (1 Pedro 3:8) — «sentir junto con otro»',
        definicion:
          'Capacidad de ponerse en el lugar del prójimo, alegrándose con los que se alegran y llorando con los que lloran (Romanos 12:15), sin juzgar ni minimizar su experiencia.',
      },
      {
        termino: 'Hospitalidad',
        raizOriginal: 'Griego: filoxenía (G5381) — «amor al extraño o forastero»',
        definicion:
          'Actitud abierta y acogedora hacia quienes son diferentes o recién llegan, reflejando la bienvenida que Dios nos dio en Cristo.',
      },
    ],
    comentario: {
      titulo: 'El modelo relacional de Jesús en los Evangelios',
      contexto:
        'Jesús demostró una inteligencia social extraordinaria: conversó con una mujer samaritana superando barreras étnicas y religiosas (Juan 4), comió con recaudadores de impuestos marginados, escuchó preguntas difíciles y adaptó sus parábolas al lenguaje de pescadores, agricultores y maestros. Nunca comprometió Su verdad, pero trató a cada persona con dignidad.',
      aplicacionDoctrinal:
        'Desarrollar habilidades sociales —escuchar sin interrumpir, respetar diferencias, poner límites con amabilidad y servir con sencillez— es una expresión práctica del mandamiento de amar al prójimo.',
    },
    versiculosComplementarios: [
      {
        cita: 'Romanos 12:15',
        aporte: 'Resume la empatía: gozarse con los que se gozan y llorar con los que lloran.',
      },
      {
        cita: 'Colosenses 4:6',
        aporte: 'Hablar siempre con gracia, sazonada con sal, sabiendo responder a cada persona.',
      },
      {
        cita: '1 Pedro 3:8',
        aporte: 'Llama a la compasión, el amor fraternal, la misericordia y la cordialidad.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Comunión / Koinonía» y «Hospitalidad»); Nuevo Diccionario Bíblico Certeza.',
  },

  '3-10': {
    glosario: [
      {
        termino: 'Dominio propio (Templanza)',
        raizOriginal: 'Griego: enkráteia (G1466) — «fuerza interior, autocontrol»',
        definicion:
          'Capacidad guiada por el Espíritu de gobernar impulsos, emociones y reacciones en lugar de dejarse arrastrar por la ira, el miedo o la ansiedad.',
      },
      {
        termino: 'Corazón',
        raizOriginal: 'Hebreo: leb (H3820) / Griego: kardía (G2588)',
        definicion:
          'En la antropología bíblica, el «corazón» no es solo el órgano físico ni el sentimentalismo, sino el centro integral de las emociones, pensamientos, deseos y decisiones.',
      },
      {
        termino: 'Mansedumbre',
        raizOriginal: 'Griego: praýtes (G4240) — «fuerza bajo control»',
        definicion:
          'No significa debilidad ni cobardía. En el griego antiguo se usaba para un caballo fuerte pero domado: describe a quien tiene energía y carácter, pero responde con serenidad y firmeza.',
      },
    ],
    comentario: {
      titulo: 'Las emociones son buenas señales, pero malas dueñas',
      contexto:
        'La Biblia nunca enseña a reprimir o negar las emociones. El mismo Jesús sintió compasión profunda (Mateo 9:36), lloró ante la tumba de Lázaro (Juan 11:35), expresó angustia en Getsemaní (Mateo 26:38) e indignación justa frente a la hipocresía. Lo que la Escritura enseña es a no permitir que una emoción gobierne nuestras decisiones pecaminosamente («airaos, pero no pequéis», Efesios 4:26).',
      aplicacionDoctrinal:
        'La inteligencia emocional a la luz de la Biblia consiste en reconocer qué sentimos, ponerle nombre delante de Dios, examinar qué pensamiento lo está alimentando y elegir una respuesta sabia y amorosa.',
    },
    versiculosComplementarios: [
      {
        cita: 'Proverbios 4:23',
        aporte: '«Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida».',
      },
      {
        cita: 'Proverbios 16:32',
        aporte: 'Más vale quien domina su espíritu que quien conquista una ciudad.',
      },
      {
        cita: 'Efesios 4:26-27',
        aporte: 'Distingue entre sentir enojo y pecar o guardar rencor.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Corazón», «Templanza» y «Mansedumbre»); Comentario Matthew Henry sobre Proverbios 4.',
  },

  '4-1': {
    glosario: [
      {
        termino: 'Biblia',
        raizOriginal: 'Griego: ta biblía — «los libros» (biblioteca)',
        definicion:
          'Más que un solo libro, es una biblioteca de 66 libros escritos a lo largo de unos 1.500 años por alrededor de 40 autores en tres idiomas (hebreo, arameo y griego), unidos por un mismo mensaje redentor.',
      },
      {
        termino: 'Testamento / Pacto',
        raizOriginal: 'Hebreo: berít (H1285) / Griego: diathéke (G1242)',
        definicion:
          'Significa «alianza» o «pacto». El Antiguo Testamento (39 libros) registra la historia y las promesas previas a Cristo; el Nuevo Testamento (27 libros) registra el cumplimiento del nuevo pacto en Jesús y el nacimiento de la Iglesia.',
      },
      {
        termino: 'Géneros literarios',
        definicion:
          'La Biblia contiene historia (Génesis, Hechos), ley (Levítico), poesía y sabiduría (Salmos, Proverbios), profecía (Isaías), biografía teológica (Evangelios), cartas (Epístolas) y literatura apocalíptica (Apocalipsis). Reconocer el género evita interpretaciones literales erróneas de metáforas.',
      },
    ],
    comentario: {
      titulo: 'Cómo está organizada la biblioteca bíblica',
      contexto:
        'Quien abre la Biblia por primera vez a veces cree que está ordenada estrictamente por fecha, pero en realidad está agrupada por secciones temáticas: en el Antiguo Testamento tenemos Pentateuco (5), Históricos (12), Poéticos y Sapienciales (5), Profetas Mayores (5) y Profetas Menores (12, llamados así por su extensión, no por menor importancia). En el Nuevo: Evangelios (4), Historia (Hechos), Epístolas Paulinas (13), Epístolas Generales (8) y Profecía (Apocalipsis).',
      aplicacionDoctrinal:
        'Conocer esta estructura elimina la intimidación al leer. Por ejemplo, para comenzar a leer la Biblia suele recomendarse empezar por el Evangelio de Marcos o Juan, seguir con Hechos y combinar con Salmos o Proverbios.',
    },
    versiculosComplementarios: [
      {
        cita: 'Lucas 24:27, 44',
        aporte: 'Jesús muestra que la Ley, los Profetas y los Salmos convergen en Su persona.',
      },
      {
        cita: 'Romanos 15:4',
        aporte: 'Las Escrituras antiguas fueron escritas para nuestra enseñanza, paciencia y esperanza.',
      },
      {
        cita: '2 Timoteo 2:15',
        aporte: 'Exhorta a «trazar bien» (interpretar con rigor y fidelidad) la palabra de verdad.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voz «Biblia» y «Pacto»); Diccionario Bíblico Ilustrado Vila-Escuain.',
  },

  '4-2': {
    glosario: [
      {
        termino: 'Patriarcas',
        raizOriginal: 'Griego: patriárjes (G3966) — «padre fundador de un linaje»',
        definicion:
          'Padres de la fe de Israel: Abraham, Isaac y Jacob (junto a sus doce hijos). Con Abraham Dios estableció el pacto de bendecir a todas las familias de la tierra (Génesis 12:1-3).',
      },
      {
        termino: 'Profeta',
        raizOriginal: 'Hebreo: nabí (H5030) — «vocero, llamado por Dios»',
        definicion:
          'Su función principal no era solo predecir el futuro, sino proclamar la palabra de Dios en su presente: llamar al arrepentimiento, denunciar la injusticia y sostener la esperanza mesiánica.',
      },
      {
        termino: 'Mesías / Cristo',
        raizOriginal: 'Hebreo: mashíaj / Griego: Jristós — «el Ungido»',
        definicion:
          'No es el apellido de Jesús, sino Su título real: el Salvador prometido que cumple los tres oficios ungidos del Antiguo Testamento: Profeta, Sacerdote y Rey.',
      },
    ],
    comentario: {
      titulo: 'La honestidad de las biografías bíblicas',
      contexto:
        'Un detalle que llama la atención de historiadores y comentaristas es que la Biblia nunca idealiza ni oculta los fallos de sus héroes: Abraham dudó, Jacob engañó, Moisés perdió la paciencia, David pecó gravemente y Pedro negó a Jesús. Eso confirma la sinceridad del texto y demuestra que el verdadero héroe de cada historia es la fidelidad de Dios, no la perfección humana.',
      aplicacionDoctrinal:
        'Todas las vidas del Antiguo Testamento preparan el escenario para Jesús, el único personaje sin pecado, en quien se cumplen las promesas hechas a Abraham y las profecías de salvación.',
    },
    versiculosComplementarios: [
      {
        cita: 'Hebreos 1:1-2',
        aporte: 'Dios habló antes por los profetas, y en estos postreros días nos ha hablado por el Hijo.',
      },
      {
        cita: 'Génesis 12:2-3',
        aporte: 'La promesa universal hecha a Abraham que alcanza cumplimiento en Cristo.',
      },
      {
        cita: 'Hebreos 12:1-2',
        aporte: 'Los testigos de la fe nos animan a fijar los ojos en Jesús, autor y consumador de la fe.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voces «Patriarca», «Profeta» y «Mesías»); Comentario Matthew Henry sobre Hebreos 11.',
  },

  '4-3': {
    glosario: [
      {
        termino: 'Apóstol',
        raizOriginal: 'Griego: apóstolos (G652) — «enviado con comisión oficial»',
        definicion:
          'Quien es comisionado personalmente para representar a quien lo envía. En sentido fundacional se refiere a los doce y a Pablo, testigos oculares del Cristo resucitado cuya enseñanza quedó registrada en el Nuevo Testamento.',
      },
      {
        termino: 'Epístola',
        raizOriginal: 'Griego: epistolé (G1992) — «carta enviada»',
        definicion:
          'Cartas pastorales y teológicas dirigidas a iglesias o líderes concretos (como Roma, Corinto, Éfeso o Timoteo) para aplicar el Evangelio a dudas, conflictos y desafíos reales.',
      },
      {
        termino: 'Doctrina de los apóstoles',
        raizOriginal: 'Griego: didajé (G1322) — «enseñanza recibida y transmitida»',
        definicion:
          'El conjunto de verdades fundamentales sobre la persona de Cristo, la salvación y la vida cristiana que hoy preservamos en el Nuevo Testamento (Hechos 2:42).',
      },
    ],
    comentario: {
      titulo: 'Qué significa ser edificados sobre el fundamento apostólico',
      contexto:
        'En Efesios 2:20, la Iglesia se compara con un edificio cuyo cimiento son «los apóstoles y profetas, siendo la principal piedra del ángulo Jesucristo mismo». Un cimiento se coloca una sola vez para sostener toda la construcción posterior. Por eso, toda enseñanza cristiana actual debe medirse y someterse a la doctrina apostólica escrita en las Escrituras.',
      aplicacionDoctrinal:
        'Comprender el trasfondo de cada epístola (quién la escribió, a qué iglesia y qué problema resolvía) permite aplicar principios eternos sin sacar frases aisladas de contexto.',
    },
    versiculosComplementarios: [
      {
        cita: 'Hechos 2:42',
        aporte: 'La primera iglesia perseveraba en la doctrina apostólica, la comunión, el pan y la oración.',
      },
      {
        cita: 'Gálatas 1:8',
        aporte: 'Incluso un mensaje extraordinario debe evaluarse frente al Evangelio apostólico original.',
      },
      {
        cita: 'Judas 1:3',
        aporte: 'Exhorta a defender la fe entregada una vez por todas a los santos.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Apóstol» y «Doctrina»); Nuevo Diccionario Bíblico Certeza.',
  },

  '4-4': {
    glosario: [
      {
        termino: 'Apocalipsis',
        raizOriginal: 'Griego: apokálypsis (G602) — «revelación, quitar el velo»',
        definicion:
          'En el habla popular suele usarse como sinónimo de catástrofe, pero su sentido bíblico real es «revelación de Jesucristo» (1:1): descorrer el telón para mostrar que Dios sigue en el trono.',
      },
      {
        termino: 'Género apocalíptico',
        definicion:
          'Estilo literario bíblico (presente en Daniel, Ezequiel y Apocalipsis) rico en símbolos, números (como el 7 para plenitud) y visiones, diseñado para consolar y fortalecer a creyentes perseguidos.',
      },
      {
        termino: 'Escatología',
        raizOriginal: 'Griego: ésjatos — «último» + lógos — «estudio»',
        definicion:
          'Rama de la teología bíblica que estudia las promesas sobre el regreso de Cristo, la resurrección, el juicio justo y la renovación final de cielos y tierra.',
      },
    ],
    comentario: {
      titulo: 'Leer Apocalipsis con esperanza y equilibrio, no con miedo',
      contexto:
        'Juan escribió Apocalipsis desterrado en la isla de Patmos, hacia finales del siglo I, cuando las siete iglesias de Asia Menor enfrentaban presión social y persecución imperial. Los comentaristas destacan que existen diversas escuelas de interpretación entre cristianos fieles (respecto a detalles simbólicos y tiempos), pero todas coinciden en lo esencial: Cristo volverá visiblemente, el mal será vencido con justicia y Dios enjugará toda lágrima.',
      aplicacionDoctrinal:
        'Estudiar profecía no sirve para fijar fechas exactas (cosa que Jesús prohibió, Mateo 24:36) ni para sembrar pánico, sino para vivir con santidad, fidelidad cotidiana y esperanza firme.',
    },
    versiculosComplementarios: [
      {
        cita: 'Apocalipsis 21:3-5',
        aporte: 'La meta gloriosa del libro: Dios morará con Su pueblo y hará nuevas todas las cosas.',
      },
      {
        cita: 'Mateo 24:36',
        aporte: 'Recuerda que nadie conoce el día ni la hora del regreso de Cristo.',
      },
      {
        cita: '2 Pedro 3:11-13',
        aporte: 'La esperanza del fin impulsa a una vida santa, piadosa y justa hoy.',
      },
    ],
    referenciaObra:
      'Nuevo Diccionario Bíblico Certeza (voz «Apocalipsis» y «Escatología»); Comentario Matthew Henry sobre Apocalipsis 1 y 21.',
  },

  '4-5': {
    glosario: [
      {
        termino: 'Ministerio',
        raizOriginal: 'Griego: diakonía (G1248) — «servicio práctico»',
        definicion:
          'No es un título de jerarquía ni un escenario para lucirse; literalmente significa «servir a la mesa» o atender necesidades concretas en el nombre de Cristo.',
      },
      {
        termino: 'Don espiritual (Carisma)',
        raizOriginal: 'Griego: járisma (G5486) — «regalo de gracia»',
        definicion:
          'Capacidad especial concedida por el Espíritu Santo a cada creyente —no por mérito ni para beneficio propio— sino para edificar a toda la comunidad (1 Corintios 12:7).',
      },
      {
        termino: 'Vocación / Llamado',
        raizOriginal: 'Griego: klésis (G2821) — «invitación divina»',
        definicion:
          'Todo creyente tiene un llamado general (seguir a Cristo y amar al prójimo) y un llamado específico (la forma concreta en que sus dones, historia y contexto sirven al Reino).',
      },
    ],
    comentario: {
      titulo: 'El sacerdocio de todos los creyentes',
      contexto:
        'En Efesios 4:11-12, los ministerios de liderazgo (apóstoles, profetas, evangelistas, pastores y maestros) no están llamados a hacer todo el trabajo mientras la iglesia observa como público, sino a «perfeccionar [equipar] a los santos para la obra del ministerio». En el Nuevo Testamento no existe una división entre «cristianos de primera» (en el púlpito) y «de segunda» (en la banca).',
      aplicacionDoctrinal:
        'Descubrir el llamado ministerial suele ocurrir sirviendo en lo pequeño y cotidiano: allí se confirman la pasión interior, el fruto visible y el reconocimiento sano de la comunidad de fe.',
    },
    versiculosComplementarios: [
      {
        cita: '1 Pedro 4:10',
        aporte: 'Cada uno ponga al servicio de los demás el don que ha recibido como buen administrador.',
      },
      {
        cita: '1 Corintios 12:4-7',
        aporte: 'Hay diversidad de dones y servicios, pero un mismo Espíritu para provecho común.',
      },
      {
        cita: 'Romanos 12:6-8',
        aporte: 'Muestra dones prácticos cotidianos: servicio, enseñanza, exhortación, generosidad y misericordia.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Ministerio / Diakonía» y «Don / Járisma»); Comentario Matthew Henry sobre Efesios 4.',
  },

  '4-6': {
    glosario: [
      {
        termino: 'Anciano / Presbítero / Obispo',
        raizOriginal: 'Griego: presbýteros (madurez) y epískopos (supervisor)',
        definicion:
          'En el Nuevo Testamento describen distintos aspectos del mismo liderazgo pastoral: madurez espiritual (anciano), cuidado y supervisión (obispo) y alimento/protección del rebaño (pastor).',
      },
      {
        termino: 'Irreprensible',
        raizOriginal: 'Griego: anepílemptos (G423) — «sin motivo fundado de reproche»',
        definicion:
          'No exige perfección absoluta sin fallos, sino una vida íntegra, transparente y coherente que no dé lugar a escándalos ni doble vida (1 Timoteo 3:2).',
      },
      {
        termino: 'Liderazgo de servicio',
        raizOriginal: 'Griego: diákonos (servidor) vs. katakyrieúo (dominar)',
        definicion:
          'En 1 Pedro 5:3 se prohíbe ejercer «señorío» (autoritarismo o abuso de poder) sobre la congregación; la verdadera autoridad espiritual nace del ejemplo y el cuidado amoroso.',
      },
    ],
    comentario: {
      titulo: 'El carácter pesa más que el carisma',
      contexto:
        'Al revisar las listas de requisitos para líderes en 1 Timoteo 3 y Tito 1, los estudiosos observan un hecho revelador: casi todos los requisitos tienen que ver con el carácter moral, la salud emocional y la vida familiar (sobrio, prudente, amable, hospitalario, no avaro, no violento, fiel en su casa), y solo uno con una habilidad técnica («apto para enseñar»).',
      aplicacionDoctrinal:
        'El carisma puede atraer multitudes, pero solo el carácter íntegro y la rendición de cuentas sostienen un ministerio sano a lo largo de los años y protegen a las personas de abusos espirituales.',
    },
    versiculosComplementarios: [
      {
        cita: '1 Timoteo 3:1-7',
        aporte: 'Lista apostólica de requisitos de carácter e integridad familiar para el liderazgo.',
      },
      {
        cita: 'Juan 13:13-15',
        aporte: 'Jesús lava los pies de Sus discípulos como ejemplo permanente de autoridad servicial.',
      },
      {
        cita: 'Mateo 20:25-28',
        aporte: 'Contrasta el dominio de los gobernantes del mundo con el servicio del Reino.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Obispo», «Anciano» e «Irreprensible»); Comentario Matthew Henry sobre 1 Pedro 5.',
  },

  '4-7': {
    glosario: [
      {
        termino: 'Iglesia',
        raizOriginal: 'Griego: ekklesía (G1577) — «asamblea de los llamados fuera»',
        definicion:
          'En la Biblia nunca designa un templo de ladrillos, sino a la comunidad viva de personas redimidas por Cristo que se reúnen para adorar, aprender, cuidarse y servir.',
      },
      {
        termino: 'Cuerpo de Cristo',
        definicion:
          'Metáfora paulina (1 Corintios 12) que subraya la interdependencia: Cristo es la Cabeza y cada creyente es un miembro indispensable; nadie puede vivir una fe plena completamente aislado.',
      },
      {
        termino: 'Restauración fraterna',
        raizOriginal: 'Griego: katartízo (G2675) — «acomodar un hueso dislocado, remendar redes»',
        definicion:
          'En Gálatas 6:1 describe cómo debe tratar la iglesia a quien tropieza: con espíritu de mansedumbre y cuidado quirúrgico para sanar, no para humillar ni descartar.',
      },
    ],
    comentario: {
      titulo: 'Sobre qué roca edifica Cristo Su Iglesia',
      contexto:
        'En Mateo 16:16-18, Jesús responde a la confesión de Pedro («Tú eres el Cristo, el Hijo del Dios viviente») declarando que edificará Su ekklesía y que ni siquiera el poder de la muerte («las puertas del Hades») la destruirá. El fundamento es Cristo mismo y la confesión apostólica de quién es Él. La iglesia local es imperfecta porque está formada por personas en proceso de sanidad, pero sigue siendo el entorno elegido por Dios para el crecimiento.',
      aplicacionDoctrinal:
        'Una comunidad sana combina gracia para recibir al herido, verdad para ayudarlo a cambiar y límites claros para proteger a los vulnerables.',
    },
    versiculosComplementarios: [
      {
        cita: 'Gálatas 6:1-2',
        aporte: 'Llama a restaurar con mansedumbre y sobrellevar unos las cargas de los otros.',
      },
      {
        cita: 'Hebreos 10:24-25',
        aporte: 'Exhorta a no dejar de congregarse para estimularnos al amor y a las buenas obras.',
      },
      {
        cita: 'Mateo 9:12-13',
        aporte: 'Jesús vino a llamar y sanar a los enfermos, priorizando la misericordia.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Iglesia / Ekklesía» y «Restaurar / Katartízo»); Nuevo Diccionario Bíblico Certeza.',
  },

  '4-8': {
    glosario: [
      {
        termino: 'Mayordomía',
        raizOriginal: 'Griego: oikonomía (G3622) — «administración fiel de una casa»',
        definicion:
          'Principio según el cual Dios es el dueño último de todo (Salmo 24:1) y nosotros somos administradores responsables de nuestros bienes, tiempo y recursos.',
      },
      {
        termino: 'Dador alegre',
        raizOriginal: 'Griego: hilarós (G2431) — «gozoso, dispuesto, sin presión»',
        definicion:
          'En 2 Corintios 9:7 describe la generosidad voluntaria que brota de la gratitud, en oposición total a dar por culpa, miedo, manipulación o coacción.',
      },
      {
        termino: 'Ofrenda y diezmo',
        definicion:
          'En el Antiguo Testamento, el diezmo sostenía el culto, a los levitas y a los necesitados (Deuteronomio 14). En el Nuevo Testamento se acentúa la generosidad proporcional, periódica, alegre y voluntaria (1 Corintios 16:2; 2 Corintios 8–9).',
      },
    ],
    comentario: {
      titulo: 'Integridad y transparencia en las finanzas eclesiales',
      contexto:
        'En 2 Corintios 8:20-21, al recolectar una ofrenda solidaria para los creyentes pobres de Jerusalén, el propio apóstol Pablo insistió en viajar acompañado por hermanos aprobados por las iglesias para «evitar que nadie nos censure en cuanto a esta ofrenda... procurando hacer las cosas honradamente, no solo delante del Señor sino también delante de los hombres».',
      aplicacionDoctrinal:
        'Una iglesia financieramente sana enseña la generosidad como acto de adoración y gratitud —nunca como pago para comprar favores divinos— y administra cada recurso con presupuestos claros, rendición de cuentas y ayuda real a los necesitados.',
    },
    versiculosComplementarios: [
      {
        cita: '2 Corintios 8:20-21',
        aporte: 'Modelo bíblico de transparencia y rendición de cuentas en la administración de ofrendas.',
      },
      {
        cita: '1 Corintios 16:2',
        aporte: 'Enseña a apartar con orden, según haya prosperado cada uno.',
      },
      {
        cita: 'Proverbios 21:20',
        aporte: 'Valora el ahorro y la administración prudente frente al despilfarro.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voces «Mayordomía» y «Alegre / Hilarós»); Comentario Matthew Henry sobre 2 Corintios 8–9.',
  },

  '4-9': {
    glosario: [
      {
        termino: 'Discípulo',
        raizOriginal: 'Griego: mathetés (G3101) — «aprendiz, seguidor activo»',
        definicion:
          'No es solo un simpatizante ni alguien que asiste a un evento, sino un aprendiz comprometido que camina con Jesús, aprende Su enseñanza e imita Su estilo de vida.',
      },
      {
        termino: 'Gran Comisión',
        definicion:
          'Nombre dado al mandato final de Jesús en Mateo 28:18-20. En el texto griego, el único verbo imperativo principal es «haced discípulos»; ir, bautizar y enseñar son los medios para lograrlo.',
      },
      {
        termino: 'Evangelismo relacional',
        definicion:
          'Compartir las buenas noticias de Cristo con respeto, testimonio coherente y amor genuino en los vínculos cotidianos, sin imposición ni agresividad.',
      },
    ],
    comentario: {
      titulo: 'La multiplicación espiritual según 2 Timoteo 2:2',
      contexto:
        'En 2 Timoteo 2:2 aparecen cuatro generaciones espirituales en un solo versículo: Pablo enseña a Timoteo, Timoteo capacita a personas fieles, y estas a su vez enseñan a otros. Asimismo, en Hechos 2:46 la iglesia primitiva equilibraba la celebración grande («en el templo») con el cuidado cercano («por las casas»), logrando crecimiento tanto en número como en profundidad.',
      aplicacionDoctrinal:
        'La formación cristiana no termina al concluir un curso o al recibir un certificado: culmina cuando lo aprendido transforma nuestro carácter y nos capacita para acompañar con paciencia y amor a otros en su camino de fe.',
    },
    versiculosComplementarios: [
      {
        cita: '2 Timoteo 2:2',
        aporte: 'El principio bíblico de transmisión generacional de la enseñanza.',
      },
      {
        cita: 'Hechos 2:46-47',
        aporte: 'Combina la reunión congregacional en el templo con la comunión cercana en las casas.',
      },
      {
        cita: 'Colosenses 1:28',
        aporte: 'La meta de toda enseñanza cristiana: presentar a cada persona madura en Cristo.',
      },
    ],
    referenciaObra:
      'Diccionario Expositivo Vine (voz «Discípulo / Mathetés»); Comentario Bíblico Matthew Henry sobre Mateo 28:18-20.',
  },
};
