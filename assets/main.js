/*
 * Vibe Coding Educativo – textos en cinco idiomas, menú y botón de tema
 * SPDX-License-Identifier: GPL-3.0-only
 * Copyright (c) 2025-2026 Juan José de Haro
 *
 * Cada elemento traducible lleva data-lang="clave" (su contenido) o
 * data-lang-attr="atributo:clave;atributo:clave" (sus atributos).
 * Los enlaces e imágenes que existen en cada idioma llevan data-href-lang o
 * data-src-lang con {lang} en el lugar del idioma.
 */

// Enlace a la declaración de privacidad de GitHub, en el idioma más cercano
const PRIVACIDAD_GITHUB = {
  es: 'https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement',
  en: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
};

function enlace(url, texto) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${texto}</a>`;
}

const BOT = 'https://t.me/IAEducativa_bot';

const translations = {
  es: {
    skip: 'Ir al contenido',
    navLabel: 'Secciones',
    groupName: 'Vibe Coding Educativo',
    navWhatIs: 'Qué es',
    navRepo: 'Repositorio',
    navWeek: 'Cada semana',
    navBot: 'Bot',
    navGuides: 'Guías',
    navCommunity: 'Comunidad',
    langLabel: 'Idioma',
    menuOpen: 'Abre el menú',
    menuClose: 'Cierra el menú',
    themeToDark: 'Cambia al tema oscuro',
    themeToLight: 'Cambia al tema claro',
    heroEyebrow: 'Comunidad de docentes en Telegram',
    heroTitle: 'Programa con propósito y vibe',
    heroSubtitle:
      'Docentes que crean aplicaciones educativas conversando con la inteligencia artificial, sin necesidad de saber programar. Aquí compartimos lo que hacemos, resolvemos dudas y aprendemos en comunidad.',
    joinTelegram: 'Únete al grupo',
    viewResources: 'Explora los recursos',
    logoAlt: 'Escudo de Vibe Coding Educativo: una pantalla sonriente con auriculares',
    startImgAlt: 'Portada de la guía, con un camino de cuatro pasos según la experiencia de cada persona',
    startBadge: 'Para empezar',
    startDesc:
      'Una guía práctica, por pasos, para crear una aplicación educativa desde el primer día, aunque nunca lo hayas hecho. Incluye prompts para copiar, doce ideas que puedes probar, dónde publicar y qué hacer si algo falla. Se revisa cada semana.',
    startButton: 'Crea tu primera aplicación',
    guideImgAlt: 'Infografía con las diez recomendaciones de la guía',
    guideBadge: 'Guía de la comunidad',
    guideTitle: 'Vibe coding responsable',
    guideDesc:
      'Diez recomendaciones para publicar de forma responsable y ética los materiales creados con IA: licencias, datos del alumnado, accesibilidad y transparencia sobre cómo se han hecho. Incluye instrucciones para que la IA las siga y una rúbrica para evaluar cualquier recurso.',
    guideButton: 'Lee la guía',
    whatIsTitle: '¿Qué es el vibe coding educativo?',
    whatIsSubtitle:
      'Programar conversando: describes la herramienta que necesitas y la IA escribe el código.',
    whatIsContent:
      '<p><strong>Vibe Coding Educativo</strong> es un grupo y una forma de trabajar centrada en crear aplicaciones para la enseñanza mediante <em>vibe coding</em>: programar con <strong>lenguaje natural</strong>, con la ayuda de modelos de inteligencia artificial.</p><p>Es un espacio para compartir aplicaciones, resolver dudas técnicas y profundizar en el uso didáctico de esta forma de programar. No hace falta saber programar: si tienes una idea para una herramienta educativa, aquí puedes aprender a hacerla realidad.</p><blockquote>«Es hacer programas a través de la IA. Le dices lo que quieres y lo hace.» <cite>Juanjo de Haro</cite></blockquote>',
    step1Title: 'Describe la idea',
    step1Desc: 'Cuéntale a la IA, con tus palabras, qué necesitas para tu clase.',
    step2Title: 'La IA la programa',
    step2Desc: 'Genera la aplicación: una página web que funciona en el navegador.',
    step3Title: 'Prueba y mejora',
    step3Desc: 'Pruébala, pide cambios y repite hasta que haga lo que querías.',
    step4Title: 'Compártela',
    step4Desc: 'Publícala con licencia abierta y añádela al repositorio de la comunidad.',
    repoTitle: 'Repositorio de recursos educativos',
    repoSubtitle:
      'Las aplicaciones y materiales que ha creado la comunidad, con licencia abierta y su semáforo de privacidad.',
    repoImgAlt: "El repositorio: buscador, filtros y fichas de recursos con su autoría y su descripción",
    repoListTitle: 'El repositorio',
    repoListDesc:
      'Busca por nivel, materia o tipo de recurso, filtra los resultados y guarda tus favoritos.',
    repoListButton: 'Abre el repositorio',
    campusImgAlt:
      'Entrada del campus: un arco verde con el escudo del grupo, calles con edificios de colores y un cartel para elegir el idioma',
    newBadge: 'Nuevo',
    campusTitle: 'El campus en 3D',
    campusDesc:
      'Los mismos recursos en un campus que se recorre andando, con un edificio por tema y un cuadro por aplicación. Verás también a las personas que lo visitan a la vez que tú.',
    campusButton: 'Entra en el campus',
    addResourceNote: `¿Has hecho un recurso? Envía su enlace al ${enlace(BOT, 'Bot de IA Educativa')}: lo lee, prepara su ficha y lo publica en el repositorio.`,
    weekTitle: 'Cada semana, en el Diario de IA Educativa',
    weekDesc:
      'Lo más destacado de la semana del grupo, con un pódcast y un vídeo hechos a partir de las conversaciones. El diario recoge, además, lo que se comparte cada día en las comunidades de IA educativa.',
    weekButton: 'Mira la última semana',
    diaryButton: 'Abre el diario',
    oldNewsletters: 'Boletines anteriores, hasta noviembre de 2026',
    botEyebrow: 'Para quienes forman parte del grupo',
    botTitle: 'Pregunta al Bot de IA Educativa',
    botDesc:
      'Un asistente de Telegram que te responde por privado, por escrito o con notas de voz, en castellano, català, galego, euskara o inglés.',
    botButton: 'Abre el bot',
    bot1: 'Encuentra lo que se ha dicho en el grupo, con el enlace a cada mensaje.',
    bot2: 'Busca recursos del repositorio por tema, nivel o materia.',
    bot3: 'Te ayuda a preparar una clase, una actividad o una rúbrica con lo compartido en los grupos.',
    bot4: 'Añade tus recursos al repositorio y te deja cambiarlos con /misrecursos.',
    guidesTitle: 'Guías para empezar',
    guidesSubtitle: 'Artículos para dar los primeros pasos y profundizar.',
    g1Title: 'Crear herramientas educativas con IA: guía para docentes',
    g1Desc:
      'Juegos, fichas interactivas o cuestionarios con Gemini, ChatGPT, Claude o Qwen, sin saber programar, y cómo compartirlos.',
    g2Title: 'La elección de herramientas para el vibe coding educativo',
    g2Desc:
      'Qué herramienta usar según lo que quieras hacer, de los chatbots a la terminal, y cuánto cuesta cada una.',
    g3Title: 'Cómo activar la IA en recursos educativos',
    g3Desc:
      'Integrar chatbots de IA en tus materiales digitales, como Moodle, eXeLearning o Google Sites.',
    communityTitle: 'Una comunidad abierta y colaborativa',
    communitySubtitle:
      'Conectamos con otras personas apasionadas por la tecnología y la educación.',
    card1Title: 'Grupo de Telegram',
    card1Desc:
      'El corazón de la comunidad. Únete para compartir tus proyectos, resolver dudas y aprender de las demás personas.',
    card1Link: 'Únete al grupo',
    card2Title: 'ChatGPT-IA-edu',
    card2Desc:
      'La comunidad hermana, sobre el uso educativo de la IA en un sentido más amplio. En ella encontrarás otros grupos de interés sobre IA educativa.',
    card2Link: 'Visita la comunidad',
    card3Title: 'Conocimiento abierto',
    card3Desc:
      'Nos adherimos a sus principios, para que la tecnología y la educación sean accesibles para todo el mundo.',
    card3Link: 'Lee los principios',
    footerTitle: 'Participa, comparte, aprende y programa con propósito y vibe.',
    joinConversation: 'Únete a la conversación',
    contentLicense: 'Contenidos:',
    codeLicense: 'Código:',
    privacy: 'Privacidad',
    version: 'Versión',
    aiNote: 'Hecha con la ayuda de Claude (Anthropic) en diciembre de 2026.',
    privPageTitle: 'Privacidad · Vibe Coding Educativo',
    privTitle: 'Privacidad',
    privP1:
      'Esta web no recoge ningún dato de quien la visita: no usa cookies, analítica ni contadores de visitas, y no carga tipografías ni programas de otras empresas.',
    privP2:
      'Solo guarda en tu navegador el idioma que eliges, para enseñarte la web en ese idioma la próxima vez. El tema claro u oscuro que elijas con el botón dura mientras tengas abierta la pestaña. Nada de eso sale de tu dispositivo.',
    privP3: `La web está alojada en GitHub Pages, igual que las otras webs de la comunidad de las que toma algunas imágenes. Como cualquier servidor, GitHub recibe datos técnicos de la conexión, como la dirección IP; lo que hace con ellos lo explica en su ${enlace(PRIVACIDAD_GITHUB.es, 'declaración de privacidad')}.`,
    privP4:
      'Los enlaces llevan a otros sitios, como Telegram, el diario o el blog, que tienen sus propias condiciones.',
    privUpdated: 'Actualizado en diciembre de 2026.',
    backHome: 'Volver a la portada',
  },
  ca: {
    skip: 'Vés al contingut',
    navLabel: 'Seccions',
    groupName: 'Vibe Coding Educatiu',
    navWhatIs: 'Què és',
    navRepo: 'Repositori',
    navWeek: 'Cada setmana',
    navBot: 'Bot',
    navGuides: 'Guies',
    navCommunity: 'Comunitat',
    langLabel: 'Idioma',
    menuOpen: 'Obre el menú',
    menuClose: 'Tanca el menú',
    themeToDark: 'Canvia al tema fosc',
    themeToLight: 'Canvia al tema clar',
    heroEyebrow: 'Comunitat de docents a Telegram',
    heroTitle: 'Programa amb propòsit i vibe',
    heroSubtitle:
      'Docents que creen aplicacions educatives conversant amb la intel·ligència artificial, sense necessitat de saber programar. Aquí compartim el que fem, resolem dubtes i aprenem en comunitat.',
    joinTelegram: 'Uneix-te al grup',
    viewResources: 'Explora els recursos',
    logoAlt: 'Escut de Vibe Coding Educatiu: una pantalla somrient amb auriculars',
    startImgAlt: "Portada de la guia, amb un camí de quatre passos segons l'experiència de cada persona",
    startBadge: 'Per començar',
    startDesc:
      'Una guia pràctica, per passos, per crear una aplicació educativa des del primer dia, encara que no ho hagis fet mai. Inclou prompts per copiar, dotze idees que pots provar, on publicar i què fer si alguna cosa falla. Es revisa cada setmana.',
    startButton: 'Crea la teva primera aplicació',
    guideImgAlt: 'Infografia amb les deu recomanacions de la guia',
    guideBadge: 'Guia de la comunitat',
    guideTitle: 'Vibe coding responsable',
    guideDesc:
      "Deu recomanacions per publicar de manera responsable i ètica els materials creats amb IA: llicències, dades de l'alumnat, accessibilitat i transparència sobre com s'han fet. Inclou instruccions perquè la IA les segueixi i una rúbrica per avaluar qualsevol recurs.",
    guideButton: 'Llegeix la guia',
    whatIsTitle: 'Què és el vibe coding educatiu?',
    whatIsSubtitle:
      "Programar conversant: descrius l'eina que necessites i la IA n'escriu el codi.",
    whatIsContent:
      "<p><strong>Vibe Coding Educatiu</strong> és un grup i una manera de treballar centrada a crear aplicacions per a l'ensenyament mitjançant <em>vibe coding</em>: programar amb <strong>llenguatge natural</strong>, amb l'ajuda de models d'intel·ligència artificial.</p><p>És un espai per compartir aplicacions, resoldre dubtes tècnics i aprofundir en l'ús didàctic d'aquesta manera de programar. No cal saber programar: si tens una idea per a una eina educativa, aquí pots aprendre a fer-la realitat.</p><blockquote>«És fer programes a través de la IA. Li dius el que vols i ho fa.» <cite>Juanjo de Haro</cite></blockquote>",
    step1Title: 'Descriu la idea',
    step1Desc: 'Explica a la IA, amb les teves paraules, què necessites per a la teva classe.',
    step2Title: 'La IA la programa',
    step2Desc: "Genera l'aplicació: una pàgina web que funciona al navegador.",
    step3Title: 'Prova-la i millora-la',
    step3Desc: 'Prova-la, demana canvis i repeteix fins que faci el que volies.',
    step4Title: 'Comparteix-la',
    step4Desc: 'Publica-la amb llicència oberta i afegeix-la al repositori de la comunitat.',
    repoTitle: 'Repositori de recursos educatius',
    repoSubtitle:
      'Les aplicacions i els materials que ha creat la comunitat, amb llicència oberta i el seu semàfor de privacitat.',
    repoImgAlt: "El repositori: cercador, filtres i fitxes de recursos amb l'autoria i la descripció",
    repoListTitle: 'El repositori',
    repoListDesc:
      'Cerca per nivell, matèria o tipus de recurs, filtra els resultats i desa els teus preferits.',
    repoListButton: 'Obre el repositori',
    campusImgAlt:
      "Entrada del campus: un arc verd amb l'escut del grup, carrers amb edificis de colors i un cartell per triar l'idioma",
    newBadge: 'Nou',
    campusTitle: 'El campus en 3D',
    campusDesc:
      'Els mateixos recursos en un campus que es recorre a peu, amb un edifici per tema i un quadre per aplicació. També hi veuràs les persones que el visiten alhora que tu.',
    campusButton: 'Entra al campus',
    addResourceNote: `Has fet un recurs? Envia'n l'enllaç al ${enlace(BOT, 'Bot de IA Educativa')}: el llegeix, en prepara la fitxa i el publica al repositori.`,
    weekTitle: 'Cada setmana, al Diario de IA Educativa',
    weekDesc:
      "El més destacat de la setmana del grup, amb un pòdcast i un vídeo fets a partir de les converses. El diari recull, a més, el que es comparteix cada dia a les comunitats d'IA educativa.",
    weekButton: "Mira l'última setmana",
    diaryButton: 'Obre el diari',
    oldNewsletters: 'Butlletins anteriors, fins al novembre de 2026',
    botEyebrow: 'Per a qui forma part del grup',
    botTitle: 'Pregunta al Bot de IA Educativa',
    botDesc:
      'Un assistent de Telegram que et respon en privat, per escrit o amb notes de veu, en castellà, català, gallec, basc o anglès.',
    botButton: 'Obre el bot',
    bot1: "Troba el que s'ha dit al grup, amb l'enllaç a cada missatge.",
    bot2: 'Cerca recursos del repositori per tema, nivell o matèria.',
    bot3: "T'ajuda a preparar una classe, una activitat o una rúbrica amb el que s'ha compartit als grups.",
    bot4: 'Afegeix els teus recursos al repositori i et deixa canviar-los amb /misrecursos.',
    guidesTitle: 'Guies per començar',
    guidesSubtitle: "Articles, en castellà, per fer els primers passos i aprofundir-hi.",
    g1Title: 'Crear eines educatives amb IA: guia per a docents',
    g1Desc:
      'Jocs, fitxes interactives o qüestionaris amb Gemini, ChatGPT, Claude o Qwen, sense saber programar, i com compartir-los.',
    g2Title: "L'elecció d'eines per al vibe coding educatiu",
    g2Desc:
      'Quina eina fer servir segons el que vulguis fer, dels xatbots a la terminal, i quant costa cadascuna.',
    g3Title: 'Com activar la IA en recursos educatius',
    g3Desc:
      "Integrar xatbots d'IA als teus materials digitals, com Moodle, eXeLearning o Google Sites.",
    communityTitle: 'Una comunitat oberta i col·laborativa',
    communitySubtitle:
      "Connectem amb altres persones apassionades per la tecnologia i l'educació.",
    card1Title: 'Grup de Telegram',
    card1Desc:
      "El cor de la comunitat. Uneix-t'hi per compartir els teus projectes, resoldre dubtes i aprendre de les altres persones.",
    card1Link: 'Uneix-te al grup',
    card2Title: 'ChatGPT-IA-edu',
    card2Desc:
      "La comunitat germana, sobre l'ús educatiu de la IA en un sentit més ampli. Hi trobaràs altres grups d'interès sobre IA educativa.",
    card2Link: 'Visita la comunitat',
    card3Title: 'Coneixement obert',
    card3Desc:
      "Ens adherim als seus principis, perquè la tecnologia i l'educació siguin accessibles per a tothom.",
    card3Link: 'Llegeix els principis',
    footerTitle: 'Participa, comparteix, aprèn i programa amb propòsit i vibe.',
    joinConversation: "Uneix-te a la conversa",
    contentLicense: 'Continguts:',
    codeLicense: 'Codi:',
    privacy: 'Privacitat',
    version: 'Versió',
    aiNote: "Feta amb l'ajuda de Claude (Anthropic) el desembre de 2026.",
    privPageTitle: 'Privacitat · Vibe Coding Educatiu',
    privTitle: 'Privacitat',
    privP1:
      "Aquest web no recull cap dada de qui el visita: no fa servir galetes, analítica ni comptadors de visites, i no carrega tipografies ni programes d'altres empreses.",
    privP2:
      "Només desa al teu navegador l'idioma que tries, per mostrar-te el web en aquest idioma la propera vegada. El tema clar o fosc que triïs amb el botó dura mentre tinguis la pestanya oberta. Res d'això surt del teu dispositiu.",
    privP3: `El web està allotjat a GitHub Pages, igual que els altres webs de la comunitat dels quals agafa algunes imatges. Com qualsevol servidor, GitHub rep dades tècniques de la connexió, com l'adreça IP; què en fa ho explica a la seva ${enlace(PRIVACIDAD_GITHUB.es, 'declaració de privacitat')} (en castellà).`,
    privP4:
      'Els enllaços porten a altres llocs, com Telegram, el diari o el blog, que tenen les seves pròpies condicions.',
    privUpdated: 'Actualitzat el desembre de 2026.',
    backHome: 'Torna a la portada',
  },
  gl: {
    skip: 'Ir ao contido',
    navLabel: 'Seccións',
    groupName: 'Vibe Coding Educativo',
    navWhatIs: 'Que é',
    navRepo: 'Repositorio',
    navWeek: 'Cada semana',
    navBot: 'Bot',
    navGuides: 'Guías',
    navCommunity: 'Comunidade',
    langLabel: 'Idioma',
    menuOpen: 'Abre o menú',
    menuClose: 'Pecha o menú',
    themeToDark: 'Cambia ao tema escuro',
    themeToLight: 'Cambia ao tema claro',
    heroEyebrow: 'Comunidade de docentes en Telegram',
    heroTitle: 'Programa con propósito e vibe',
    heroSubtitle:
      'Docentes que crean aplicacións educativas conversando coa intelixencia artificial, sen necesidade de saber programar. Aquí compartimos o que facemos, resolvemos dúbidas e aprendemos en comunidade.',
    joinTelegram: 'Únete ao grupo',
    viewResources: 'Explora os recursos',
    logoAlt: 'Escudo de Vibe Coding Educativo: unha pantalla sorrinte con auriculares',
    startImgAlt: 'Portada da guía, cun camiño de catro pasos segundo a experiencia de cada persoa',
    startBadge: 'Para comezar',
    startDesc:
      'Unha guía práctica, por pasos, para crear unha aplicación educativa desde o primeiro día, aínda que nunca o fixeses. Inclúe prompts para copiar, doce ideas que podes probar, onde publicar e que facer se algo falla. Revísase cada semana.',
    startButton: 'Crea a túa primeira aplicación',
    guideImgAlt: 'Infografía coas dez recomendacións da guía',
    guideBadge: 'Guía da comunidade',
    guideTitle: 'Vibe coding responsable',
    guideDesc:
      'Dez recomendacións para publicar de forma responsable e ética os materiais creados con IA: licenzas, datos do alumnado, accesibilidade e transparencia sobre como se fixeron. Inclúe instrucións para que a IA as siga e unha rúbrica para avaliar calquera recurso.',
    guideButton: 'Le a guía',
    whatIsTitle: 'Que é o vibe coding educativo?',
    whatIsSubtitle:
      'Programar conversando: describes a ferramenta que necesitas e a IA escribe o código.',
    whatIsContent:
      '<p><strong>Vibe Coding Educativo</strong> é un grupo e unha forma de traballar centrada en crear aplicacións para o ensino mediante <em>vibe coding</em>: programar con <strong>linguaxe natural</strong>, coa axuda de modelos de intelixencia artificial.</p><p>É un espazo para compartir aplicacións, resolver dúbidas técnicas e profundar no uso didáctico desta forma de programar. Non fai falla saber programar: se tes unha idea para unha ferramenta educativa, aquí podes aprender a facela realidade.</p><blockquote>«É facer programas a través da IA. Dislle o que queres e faino.» <cite>Juanjo de Haro</cite></blockquote>',
    step1Title: 'Describe a idea',
    step1Desc: 'Cóntalle á IA, coas túas palabras, que necesitas para a túa clase.',
    step2Title: 'A IA prográmaa',
    step2Desc: 'Xera a aplicación: unha páxina web que funciona no navegador.',
    step3Title: 'Proba e mellora',
    step3Desc: 'Próbaa, pide cambios e repite ata que faga o que querías.',
    step4Title: 'Compártea',
    step4Desc: 'Publícaa con licenza aberta e engádea ao repositorio da comunidade.',
    repoTitle: 'Repositorio de recursos educativos',
    repoSubtitle:
      'As aplicacións e materiais que creou a comunidade, con licenza aberta e o seu semáforo de privacidade.',
    repoImgAlt: "O repositorio: buscador, filtros e fichas de recursos coa súa autoría e a súa descrición",
    repoListTitle: 'O repositorio',
    repoListDesc:
      'Busca por nivel, materia ou tipo de recurso, filtra os resultados e garda os teus favoritos.',
    repoListButton: 'Abre o repositorio',
    campusImgAlt:
      'Entrada do campus: un arco verde co escudo do grupo, rúas con edificios de cores e un cartel para escoller o idioma',
    newBadge: 'Novo',
    campusTitle: 'O campus en 3D',
    campusDesc:
      'Os mesmos recursos nun campus que se percorre camiñando, cun edificio por tema e un cadro por aplicación. Verás tamén as persoas que o visitan ao mesmo tempo ca ti.',
    campusButton: 'Entra no campus',
    addResourceNote: `Fixeches un recurso? Envía a súa ligazón ao ${enlace(BOT, 'Bot de IA Educativa')}: le o recurso, prepara a súa ficha e publícao no repositorio.`,
    weekTitle: 'Cada semana, no Diario de IA Educativa',
    weekDesc:
      'O máis destacado da semana do grupo, cun pódcast e un vídeo feitos a partir das conversas. O diario recolle, ademais, o que se comparte cada día nas comunidades de IA educativa.',
    weekButton: 'Mira a última semana',
    diaryButton: 'Abre o diario',
    oldNewsletters: 'Boletíns anteriores, ata novembro de 2026',
    botEyebrow: 'Para quen forma parte do grupo',
    botTitle: 'Pregúntalle ao Bot de IA Educativa',
    botDesc:
      'Un asistente de Telegram que che responde en privado, por escrito ou con notas de voz, en castelán, catalán, galego, éuscaro ou inglés.',
    botButton: 'Abre o bot',
    bot1: 'Atopa o que se dixo no grupo, coa ligazón a cada mensaxe.',
    bot2: 'Busca recursos do repositorio por tema, nivel ou materia.',
    bot3: 'Axúdache a preparar unha clase, unha actividade ou unha rúbrica co compartido nos grupos.',
    bot4: 'Engade os teus recursos ao repositorio e déixache cambialos con /misrecursos.',
    guidesTitle: 'Guías para comezar',
    guidesSubtitle: 'Artigos, en castelán, para dar os primeiros pasos e profundar.',
    g1Title: 'Crear ferramentas educativas con IA: guía para docentes',
    g1Desc:
      'Xogos, fichas interactivas ou cuestionarios con Gemini, ChatGPT, Claude ou Qwen, sen saber programar, e como compartilos.',
    g2Title: 'A elección de ferramentas para o vibe coding educativo',
    g2Desc:
      'Que ferramenta usar segundo o que queiras facer, dos chatbots ao terminal, e canto custa cada unha.',
    g3Title: 'Como activar a IA en recursos educativos',
    g3Desc:
      'Integrar chatbots de IA nos teus materiais dixitais, como Moodle, eXeLearning ou Google Sites.',
    communityTitle: 'Unha comunidade aberta e colaborativa',
    communitySubtitle:
      'Conectamos con outras persoas apaixonadas pola tecnoloxía e a educación.',
    card1Title: 'Grupo de Telegram',
    card1Desc:
      'O corazón da comunidade. Únete para compartir os teus proxectos, resolver dúbidas e aprender das demais persoas.',
    card1Link: 'Únete ao grupo',
    card2Title: 'ChatGPT-IA-edu',
    card2Desc:
      'A comunidade irmá, sobre o uso educativo da IA nun sentido máis amplo. Nela atoparás outros grupos de interese sobre IA educativa.',
    card2Link: 'Visita a comunidade',
    card3Title: 'Coñecemento aberto',
    card3Desc:
      'Adherímonos aos seus principios, para que a tecnoloxía e a educación sexan accesibles para todo o mundo.',
    card3Link: 'Le os principios',
    footerTitle: 'Participa, comparte, aprende e programa con propósito e vibe.',
    joinConversation: 'Únete á conversa',
    contentLicense: 'Contidos:',
    codeLicense: 'Código:',
    privacy: 'Privacidade',
    version: 'Versión',
    aiNote: 'Feita coa axuda de Claude (Anthropic) en decembro de 2026.',
    privPageTitle: 'Privacidade · Vibe Coding Educativo',
    privTitle: 'Privacidade',
    privP1:
      'Esta web non recolle ningún dato de quen a visita: non usa cookies, analítica nin contadores de visitas, e non carga tipografías nin programas doutras empresas.',
    privP2:
      'Só garda no teu navegador o idioma que escolles, para amosarche a web nese idioma a próxima vez. O tema claro ou escuro que escollas co botón dura mentres teñas aberta a lapela. Nada diso sae do teu dispositivo.',
    privP3: `A web está aloxada en GitHub Pages, igual que as outras webs da comunidade das que colle algunhas imaxes. Como calquera servidor, GitHub recibe datos técnicos da conexión, como o enderezo IP; o que fai con eles explícao na súa ${enlace(PRIVACIDAD_GITHUB.es, 'declaración de privacidade')} (en castelán).`,
    privP4:
      'As ligazóns levan a outros sitios, como Telegram, o diario ou o blog, que teñen as súas propias condicións.',
    privUpdated: 'Actualizado en decembro de 2026.',
    backHome: 'Volver á portada',
  },
  eu: {
    skip: 'Joan edukira',
    navLabel: 'Atalak',
    groupName: 'Vibe Coding Hezitzailea',
    navWhatIs: 'Zer da',
    navRepo: 'Biltegia',
    navWeek: 'Astero',
    navBot: 'Bota',
    navGuides: 'Gidak',
    navCommunity: 'Komunitatea',
    langLabel: 'Hizkuntza',
    menuOpen: 'Ireki menua',
    menuClose: 'Itxi menua',
    themeToDark: 'Aldatu gai ilunera',
    themeToLight: 'Aldatu gai argira',
    heroEyebrow: 'Irakasleen komunitatea Telegramen',
    heroTitle: 'Programatu helburu eta viberekin',
    heroSubtitle:
      'Adimen artifizialarekin solasean hezkuntza-aplikazioak sortzen dituzten irakasleak, programatzen jakin beharrik gabe. Hemen egiten duguna partekatzen dugu, zalantzak argitzen ditugu eta komunitatean ikasten dugu.',
    joinTelegram: 'Batu taldera',
    viewResources: 'Arakatu baliabideak',
    logoAlt: 'Vibe Coding Hezitzailearen armarria: entzungailuak dituen pantaila irribarretsu bat',
    startImgAlt: 'Gidaren azala, bakoitzaren esperientziaren araberako lau urratseko bide batekin',
    startBadge: 'Hasteko',
    startDesc:
      'Gida praktikoa, urratsez urrats, hezkuntza-aplikazio bat lehen egunetik sortzeko, inoiz egin ez baduzu ere. Kopiatzeko promptak, probatu ditzakezun hamabi ideia, non argitaratu eta zerbait gaizki badoa zer egin biltzen ditu. Astero berrikusten da.',
    startButton: 'Sortu zure lehen aplikazioa',
    guideImgAlt: 'Gidaren hamar gomendioak biltzen dituen infografia',
    guideBadge: 'Komunitatearen gida',
    guideTitle: 'Vibe coding responsable',
    guideDesc:
      'IArekin sortutako materialak modu arduratsu eta etikoan argitaratzeko hamar gomendio: lizentziak, ikasleen datuak, irisgarritasuna eta nola egin ziren argi azaltzea. IAk jarrai ditzan jarraibideak eta edozein baliabide ebaluatzeko errubrika bat ditu.',
    guideButton: 'Irakurri gida',
    whatIsTitle: 'Zer da vibe coding hezitzailea?',
    whatIsSubtitle:
      'Solasean programatzea: behar duzun tresna deskribatzen duzu, eta IAk idazten du kodea.',
    whatIsContent:
      '<p><strong>Vibe Coding Hezitzailea</strong> irakaskuntzarako aplikazioak <em>vibe coding</em> bidez sortzera bideratutako talde bat eta lan egiteko modu bat da: <strong>hizkuntza naturalarekin</strong> programatzea, adimen artifizialeko ereduen laguntzaz.</p><p>Aplikazioak partekatzeko, zalantza teknikoak argitzeko eta programatzeko modu honen erabilera didaktikoan sakontzeko gunea da. Ez da beharrezkoa programatzen jakitea: tresna hezitzaile baterako ideia bat baduzu, hemen errealitate bihurtzen ikas dezakezu.</p><blockquote>«Programak IAren bidez egitea da. Zer nahi duzun esaten diozu eta berak egiten du.» <cite>Juanjo de Haro</cite></blockquote>',
    step1Title: 'Deskribatu ideia',
    step1Desc: 'Kontatu IAri, zure hitzekin, zer behar duzun zure klaserako.',
    step2Title: 'IAk programatzen du',
    step2Desc: 'Aplikazioa sortzen du: nabigatzailean dabilen web-orri bat.',
    step3Title: 'Probatu eta hobetu',
    step3Desc: 'Probatu, eskatu aldaketak eta errepikatu nahi zenuena egin arte.',
    step4Title: 'Partekatu',
    step4Desc: 'Argitaratu lizentzia irekiarekin eta gehitu komunitatearen biltegira.',
    repoTitle: 'Hezkuntza-baliabideen biltegia',
    repoSubtitle:
      'Komunitateak sortutako aplikazioak eta materialak, lizentzia irekiarekin eta beren pribatutasun-semaforoarekin.',
    repoImgAlt: "Biltegia: bilatzailea, iragazkiak eta baliabideen fitxak, egilearekin eta deskribapenarekin",
    repoListTitle: 'Biltegia',
    repoListDesc:
      'Bilatu mailaren, irakasgaiaren edo baliabide motaren arabera, iragazi emaitzak eta gorde gogokoenak.',
    repoListButton: 'Ireki biltegia',
    campusImgAlt:
      'Campuseko sarrera: taldearen armarria duen arku berde bat, koloretako eraikinak dituzten kaleak eta hizkuntza aukeratzeko kartel bat',
    newBadge: 'Berria',
    campusTitle: 'Campusa 3Dn',
    campusDesc:
      'Baliabide berak, oinez ibiltzen den campus batean: eraikin bat gai bakoitzeko eta koadro bat aplikazio bakoitzeko. Zurekin batera bisitatzen ari diren pertsonak ere ikusiko dituzu.',
    campusButton: 'Sartu campusean',
    addResourceNote: `Baliabide bat egin duzu? Bidali haren esteka ${enlace(BOT, 'Bot de IA Educativa')}-ri: irakurri egiten du, fitxa prestatzen du eta biltegian argitaratzen du.`,
    weekTitle: 'Astero, Diario de IA Educativa-n',
    weekDesc:
      'Taldearen asteko nabarmenena, elkarrizketetatik abiatuta egindako podcast eta bideo batekin. Egunkariak, gainera, hezkuntza-IAko komunitateetan egunero partekatzen dena jasotzen du.',
    weekButton: 'Ikusi azken astea',
    diaryButton: 'Ireki egunkaria',
    oldNewsletters: 'Aurreko buletinak, 2026ko azaroa arte',
    botEyebrow: 'Taldeko kideentzat',
    botTitle: 'Galdetu Bot de IA Educativa-ri',
    botDesc:
      'Telegrameko laguntzaile bat, pribatuan erantzuten dizuna, idatziz edo ahots-oharrekin, gaztelaniaz, katalanez, galizieraz, euskaraz edo ingelesez.',
    botButton: 'Ireki bota',
    bot1: 'Taldean esandakoa aurkitzen du, mezu bakoitzaren estekarekin.',
    bot2: 'Biltegiko baliabideak bilatzen ditu gaiaren, mailaren edo irakasgaiaren arabera.',
    bot3: 'Klase, jarduera edo errubrika bat prestatzen laguntzen dizu, taldeetan partekatutakoarekin.',
    bot4: 'Zure baliabideak biltegira gehitzen ditu, eta /misrecursos-ekin aldatzen uzten dizu.',
    guidesTitle: 'Hasteko gidak',
    guidesSubtitle: 'Artikuluak, gaztelaniaz, lehen urratsak egiteko eta sakontzeko.',
    g1Title: 'Hezkuntza-tresnak IArekin sortzea: irakasleentzako gida',
    g1Desc:
      'Jokoak, fitxa interaktiboak edo galdetegiak Gemini, ChatGPT, Claude edo Qwen-ekin, programatzen jakin gabe, eta nola partekatu.',
    g2Title: 'Vibe coding hezitzailerako tresnak aukeratzea',
    g2Desc:
      'Zer tresna erabili egin nahi duzunaren arabera, txatbotetatik terminalera, eta zenbat balio duen bakoitzak.',
    g3Title: 'Nola aktibatu IA hezkuntza-baliabideetan',
    g3Desc:
      'IAko txatbotak zure material digitaletan integratzea, hala nola Moodle, eXeLearning edo Google Sites.',
    communityTitle: 'Komunitate ireki eta kolaboratiboa',
    communitySubtitle:
      'Teknologia eta hezkuntza maite dituzten beste pertsona batzuekin konektatzen gara.',
    card1Title: 'Telegram taldea',
    card1Desc:
      'Komunitatearen bihotza. Batu zure proiektuak partekatzeko, zalantzak argitzeko eta besteengandik ikasteko.',
    card1Link: 'Batu taldera',
    card2Title: 'ChatGPT-IA-edu',
    card2Desc:
      'Komunitate anaia, IAren erabilera hezitzaileari buruzkoa zentzu zabalagoan. Bertan hezkuntzako IAri buruzko beste interes-talde batzuk aurkituko dituzu.',
    card2Link: 'Bisitatu komunitatea',
    card3Title: 'Ezagutza irekia',
    card3Desc:
      'Haren printzipioekin bat egiten dugu, teknologia eta hezkuntza guztiontzat eskuragarri egon daitezen.',
    card3Link: 'Irakurri printzipioak',
    footerTitle: 'Parte hartu, partekatu, ikasi eta programatu helburu eta viberekin.',
    joinConversation: 'Sartu elkarrizketan',
    contentLicense: 'Edukiak:',
    codeLicense: 'Kodea:',
    privacy: 'Pribatutasuna',
    version: 'Bertsioa',
    aiNote: 'Claude-ren (Anthropic) laguntzarekin egina, 2026ko abenduan.',
    privPageTitle: 'Pribatutasuna · Vibe Coding Hezitzailea',
    privTitle: 'Pribatutasuna',
    privP1:
      'Webgune honek ez du bisitatzen duenaren daturik jasotzen: ez du cookierik, analitikarik edo bisita-kontagailurik erabiltzen, eta ez du beste enpresen letra-tipo edo programarik kargatzen.',
    privP2:
      'Aukeratzen duzun hizkuntza baino ez du gordetzen zure nabigatzailean, hurrengoan webgunea hizkuntza horretan erakusteko. Botoiarekin aukeratzen duzun gai argia edo iluna fitxa irekita duzun bitartean baino ez da gordetzen. Horietako ezer ez da zure gailutik ateratzen.',
    privP3: `Webgunea GitHub Pages-en dago ostatatuta, irudi batzuk hartzen dituen komunitateko beste webguneak bezala. Edozein zerbitzarik bezala, GitHubek konexioaren datu teknikoak jasotzen ditu, hala nola IP helbidea; haiekin zer egiten duen bere ${enlace(PRIVACIDAD_GITHUB.es, 'pribatutasun-adierazpenean')} azaltzen du (gaztelaniaz).`,
    privP4:
      'Estekek beste gune batzuetara eramaten dute, hala nola Telegramera, egunkarira edo blogera, eta horiek beren baldintzak dituzte.',
    privUpdated: '2026ko abenduan eguneratua.',
    backHome: 'Itzuli hasierara',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Sections',
    groupName: 'Educational Vibe Coding',
    navWhatIs: 'What it is',
    navRepo: 'Repository',
    navWeek: 'Every week',
    navBot: 'Bot',
    navGuides: 'Guides',
    navCommunity: 'Community',
    langLabel: 'Language',
    menuOpen: 'Open the menu',
    menuClose: 'Close the menu',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    heroEyebrow: 'A community of teachers on Telegram',
    heroTitle: 'Code with purpose and vibe',
    heroSubtitle:
      'Teachers who create educational apps by talking with artificial intelligence, with no need to know how to code. Here we share what we make, solve doubts and learn as a community.',
    joinTelegram: 'Join the group',
    viewResources: 'Explore the resources',
    logoAlt: 'Educational Vibe Coding badge: a smiling screen wearing headphones',
    startImgAlt: "Home page of the guide, with a path of four steps according to each person's experience",
    startBadge: 'Getting started',
    startDesc:
      'A practical, step-by-step guide to creating an educational app from day one, even if you have never done it before. It includes prompts to copy, twelve ideas you can try, where to publish and what to do if something goes wrong. It is reviewed every week.',
    startButton: 'Create your first app',
    guideImgAlt: "Infographic with the guide's ten recommendations",
    guideBadge: 'Community guide',
    guideTitle: 'Responsible vibe coding',
    guideDesc:
      "Ten recommendations for publishing materials created with AI responsibly and ethically: licences, students' data, accessibility and transparency about how they were made. It includes instructions for the AI to follow them and a rubric to evaluate any resource.",
    guideButton: 'Read the guide',
    whatIsTitle: 'What is educational vibe coding?',
    whatIsSubtitle:
      'Coding by conversation: you describe the tool you need and the AI writes the code.',
    whatIsContent:
      '<p><strong>Educational Vibe Coding</strong> is a group and a way of working focused on creating applications for teaching through <em>vibe coding</em>: programming in <strong>natural language</strong>, with the help of artificial intelligence models.</p><p>It is a space to share applications, solve technical questions and explore the teaching uses of this way of programming. You don\'t need to know how to code: if you have an idea for an educational tool, here you can learn to make it real.</p><blockquote>“It\'s about making programs through AI. You tell it what you want, and it does it.” <cite>Juanjo de Haro</cite></blockquote>',
    step1Title: 'Describe the idea',
    step1Desc: 'Tell the AI, in your own words, what you need for your class.',
    step2Title: 'The AI codes it',
    step2Desc: 'It generates the app: a web page that runs in the browser.',
    step3Title: 'Test and improve',
    step3Desc: 'Try it, ask for changes and repeat until it does what you wanted.',
    step4Title: 'Share it',
    step4Desc: 'Publish it under an open licence and add it to the community repository.',
    repoTitle: 'Repository of educational resources',
    repoSubtitle:
      'The apps and materials created by the community, under open licences and with their privacy traffic light.',
    repoImgAlt: "The repository: search box, filters and resource cards with their authors and descriptions",
    repoListTitle: 'The repository',
    repoListDesc:
      'Search by level, subject or type of resource, filter the results and save your favourites.',
    repoListButton: 'Open the repository',
    campusImgAlt:
      "Campus entrance: a green arch with the group's badge, streets with colourful buildings and a sign to choose the language",
    newBadge: 'New',
    campusTitle: 'The 3D campus',
    campusDesc:
      "The same resources in a campus you can walk around, with a building per topic and a frame per app. You'll also see the people visiting it at the same time as you.",
    campusButton: 'Enter the campus',
    addResourceNote: `Made a resource? Send its link to the ${enlace(BOT, 'Bot de IA Educativa')}: it reads it, prepares its record and publishes it in the repository.`,
    weekTitle: 'Every week, in the Diario de IA Educativa',
    weekDesc:
      "The highlights of the group's week, with a podcast and a video made from the conversations. The diary also gathers what is shared every day in the educational AI communities.",
    weekButton: 'See the latest week',
    diaryButton: 'Open the diary',
    oldNewsletters: 'Previous newsletters, up to November 2026',
    botEyebrow: 'For group members',
    botTitle: 'Ask the Bot de IA Educativa',
    botDesc:
      'A Telegram assistant that answers you privately, in writing or with voice notes, in Spanish, Catalan, Galician, Basque or English.',
    botButton: 'Open the bot',
    bot1: 'Finds what has been said in the group, with a link to each message.',
    bot2: "Searches the repository's resources by topic, level or subject.",
    bot3: 'Helps you prepare a lesson, an activity or a rubric with what has been shared in the groups.',
    bot4: 'Adds your resources to the repository and lets you change them with /misrecursos.',
    guidesTitle: 'Guides to get started',
    guidesSubtitle: 'Articles, in Spanish, to take the first steps and go deeper.',
    g1Title: 'Creating educational tools with AI: a guide for teachers',
    g1Desc:
      'Games, interactive worksheets or quizzes with Gemini, ChatGPT, Claude or Qwen, without coding, and how to share them.',
    g2Title: 'Choosing tools for educational vibe coding',
    g2Desc:
      'Which tool to use depending on what you want to do, from chatbots to the terminal, and what each one costs.',
    g3Title: 'How to activate AI in educational resources',
    g3Desc:
      'Integrating AI chatbots into your digital materials, such as Moodle, eXeLearning or Google Sites.',
    communityTitle: 'An open and collaborative community',
    communitySubtitle: 'We connect with other people passionate about technology and education.',
    card1Title: 'Telegram group',
    card1Desc:
      'The heart of the community. Join to share your projects, solve doubts and learn from others.',
    card1Link: 'Join the group',
    card2Title: 'ChatGPT-IA-edu',
    card2Desc:
      "Our sister community, on the educational use of AI in a broader sense. There you'll find other interest groups on educational AI.",
    card2Link: 'Visit the community',
    card3Title: 'Open knowledge',
    card3Desc:
      'We adhere to its principles, so that technology and education are accessible to everyone.',
    card3Link: 'Read the principles',
    footerTitle: 'Participate, share, learn, and code with purpose and vibe.',
    joinConversation: 'Join the conversation',
    contentLicense: 'Content:',
    codeLicense: 'Code:',
    privacy: 'Privacy',
    version: 'Version',
    aiNote: 'Made with the help of Claude (Anthropic) in December 2026.',
    privPageTitle: 'Privacy · Educational Vibe Coding',
    privTitle: 'Privacy',
    privP1:
      'This website collects no data about its visitors: it uses no cookies, analytics or visit counters, and it loads no fonts or programs from other companies.',
    privP2:
      'It only stores the language you choose in your browser, to show you the site in that language next time. The light or dark theme you choose with the button lasts while the tab stays open. None of this leaves your device.',
    privP3: `The website is hosted on GitHub Pages, like the other community websites it takes some images from. Like any server, GitHub receives technical connection data, such as the IP address; what it does with it is explained in its ${enlace(PRIVACIDAD_GITHUB.en, 'privacy statement')}.`,
    privP4:
      'Links take you to other sites, such as Telegram, the diary or the blog, which have their own terms.',
    privUpdated: 'Updated in December 2026.',
    backHome: 'Back to the home page',
  },
};

let idiomaActual = 'es';

function texto(clave) {
  return (translations[idiomaActual] || translations.es)[clave];
}

// Rótulo del botón de tema: dice lo que hace pulsarlo
function rotularBotonTema() {
  const boton = document.getElementById('btn-tema');
  if (!boton || !window.vceTema) return;
  const oscuro = window.vceTema.actual() === 'dark';
  const rotulo = texto(oscuro ? 'themeToLight' : 'themeToDark');
  boton.setAttribute('aria-label', rotulo);
  boton.title = rotulo;
  boton.querySelector('use').setAttribute('href', oscuro ? '#i-sun' : '#i-moon');
}

function rotularBotonMenu() {
  const boton = document.getElementById('btn-menu');
  if (!boton) return;
  const abierto = boton.getAttribute('aria-expanded') === 'true';
  const rotulo = texto(abierto ? 'menuClose' : 'menuOpen');
  boton.setAttribute('aria-label', rotulo);
  boton.title = rotulo;
  boton.querySelector('use').setAttribute('href', abierto ? '#i-x' : '#i-menu');
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  idiomaActual = lang;
  document.documentElement.lang = lang;
  const cadenas = translations[lang];
  document.querySelectorAll('[data-lang]').forEach((el) => {
    const valor = cadenas[el.dataset.lang];
    if (valor !== undefined) el.innerHTML = valor;
  });
  document.querySelectorAll('[data-lang-attr]').forEach((el) => {
    el.dataset.langAttr.split(';').forEach((par) => {
      const [atributo, clave] = par.split(':');
      if (cadenas[clave] !== undefined) el.setAttribute(atributo, cadenas[clave]);
    });
  });
  // Solo se cambian si son otros: volver a poner la misma imagen corta su carga
  document.querySelectorAll('[data-href-lang]').forEach((el) => {
    const url = el.dataset.hrefLang.replace('{lang}', lang);
    if (el.getAttribute('href') !== url) el.setAttribute('href', url);
  });
  document.querySelectorAll('[data-src-lang]').forEach((el) => {
    const url = el.dataset.srcLang.replace('{lang}', lang);
    if (el.getAttribute('src') !== url) el.setAttribute('src', url);
  });
  // El selector enseña el idioma elegido: el nombre entero y, en el móvil, su código
  const selector = document.getElementById('idioma');
  if (selector) {
    selector.value = lang;
    const nombre = document.querySelector('.idioma-nombre');
    const codigo = document.querySelector('.idioma-codigo');
    if (nombre) nombre.textContent = selector.options[selector.selectedIndex].text;
    if (codigo) codigo.textContent = lang;
  }
  rotularBotonTema();
  rotularBotonMenu();
  try {
    localStorage.setItem('vibeLang', lang);
  } catch (e) { /* sin almacenamiento: el idioma vale para esta visita */ }
}

function getInitialLanguage() {
  let guardado = null;
  try {
    guardado = localStorage.getItem('vibeLang');
  } catch (e) { /* sin almacenamiento */ }
  if (guardado && translations[guardado]) return guardado;
  const delNavegador = (navigator.language || 'es').split('-')[0];
  return translations[delNavegador] ? delNavegador : 'es';
}

document.addEventListener('DOMContentLoaded', () => {
  const selector = document.getElementById('idioma');
  const botonTema = document.getElementById('btn-tema');
  const botonMenu = document.getElementById('btn-menu');
  const menu = document.getElementById('menu');

  const inicial = getInitialLanguage();
  if (selector) {
    selector.value = inicial;
    selector.addEventListener('change', (e) => setLanguage(e.target.value));
  }
  setLanguage(inicial);

  if (botonTema && window.vceTema) {
    botonTema.addEventListener('click', () => window.vceTema.alternar());
  }
  document.addEventListener('vce:tema', rotularBotonTema);

  // Menú del móvil: se abre bajo la cabecera y se cierra al elegir una sección
  if (botonMenu && menu) {
    const cerrar = () => {
      botonMenu.setAttribute('aria-expanded', 'false');
      menu.classList.remove('abierto');
      rotularBotonMenu();
    };
    botonMenu.addEventListener('click', () => {
      const abrir = botonMenu.getAttribute('aria-expanded') !== 'true';
      botonMenu.setAttribute('aria-expanded', String(abrir));
      menu.classList.toggle('abierto', abrir);
      rotularBotonMenu();
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrar));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') cerrar();
    });
  }
});
