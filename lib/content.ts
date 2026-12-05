export type Project = {
  slug: string
  title: string
  description: string
  tag: string
  role: string
  tools: string[]
  year: string
  video?: string
  image?: string
  link?: string
  isYoutube?: boolean
  isBehance?: boolean
  behanceEmbed?: string
}

export type BehanceItem = {
  id: string
  title: string
  cover: string
}

const cover = (file: string) => `https://mir-s3-cdn-cf.behance.net/projects/808/${file}`

export type Service = {
  slug: string
  title: string
  description: string
  image: string
  video?: string
  bgColor: string
  accent: string
  titleFg: string
  cta: string
  projectSlugs: string[]
  /** Más trabajos en Behance (grilla al final de la sección). */
  more?: BehanceItem[]
}

export const projects: Project[] = [
  {
    slug: "mafalda",
    title: "Dealidad 360 — Mafalda",
    description:
      "Animación cut-out 2D de personajes en Moho Pro para una muestra inmersiva basada en la obra de Quino. Mapping y proyección 360°, con cuidado de no romper el trazo original.",
    tag: "Cut-out 2D",
    role: "Animador de personajes",
    tools: ["Moho Pro", "After Effects", "Premiere Pro"],
    year: "Actual",
    video: "/previews/videos/mafalda.mp4",
    link: "https://www.behance.net/luisanimador",
  },
  {
    slug: "manotazo",
    title: "Manotazo",
    description:
      "Plano de acting 2D: un personaje, un gag, un manotazo. Timing de comedia y posing leídos en un encuadre cerrado de noche.",
    tag: "Animación 2D",
    role: "Animador 2D",
    tools: ["Moho Pro"],
    year: "2025",
    video: "/previews/videos/animacion-2d/GOMEZ-MANOTAZO-CAN2AP-NOCHE.mp4",
  },
  {
    slug: "motion-explainer",
    title: "Motion Explainer",
    description:
      "Explainer cut-out 2D. Personajes y escenarios diseñados para explicar un concepto sin que el movimiento se coma la lectura.",
    tag: "Cut-out / Explainer",
    role: "Animador 2D / Motion Designer",
    tools: ["After Effects", "Illustrator", "Photoshop"],
    year: "2024",
    video: "/previews/videos/motion-explainer.mp4",
    link: "https://www.behance.net/gallery/227310537/Motion-splainer_cut-out",
  },
  {
    slug: "coloso",
    title: "Coloso mueve planetas",
    description:
      "Animación 3D de personaje en Cinema 4D: un coloso que desplaza planetas. Blocking, timing y acting leídos en viewport.",
    tag: "Animación 3D",
    role: "Animador 3D",
    tools: ["Cinema 4D"],
    year: "2025",
    video: "/previews/videos/coloso-mueve-planetas.mp4",
  },
  {
    slug: "dioramas",
    title: "Dioramas — Proyecto Transmedia",
    description:
      "Dioramas 3D animados sobre la memoria material de los barrios de clase trabajadora de Formosa en los 90. Recorrido inmersivo en VR o web, con relatos sonoros en loop.",
    tag: "3D / VR / Transmedia",
    role: "Animador 3D / Director",
    tools: ["Blender", "Unity / VR", "After Effects", "Diseño Sonoro"],
    year: "2024",
    video: "/previews/videos/dioramas.mp4",
    link: "https://www.behance.net/luisanimador",
  },
  {
    slug: "hornstromp",
    title: "Hornstromp Games",
    description:
      "Animación 3D, rigging y SFX para un canal de YouTube con +4M de suscriptores. Contenido viral sobre franquicias como Poppy Playtime, The Amazing Digital Circus y Among Us.",
    tag: "Animación 3D & SFX",
    role: "Animador 3D / Rigging / Artista SFX",
    tools: ["Blender", "After Effects", "Audition", "Illustrator"],
    year: "2021 — Presente",
    video:
      "/previews/videos/hornstromp.mp4",
    link: "https://www.youtube.com/watch?v=RFeovX89H30",
    isYoutube: true,
  },
  {
    slug: "ogilvy-bimbo",
    title: "Ogilvy — Bimbo",
    description:
      "Motion para campañas de Pan Bimbo y Artesano: redes y piezas de marca, como Liquid Designer en Ogilvy.",
    tag: "Motion Graphics",
    role: "Liquid Designer",
    tools: ["After Effects", "Illustrator", "Premiere Pro"],
    year: "2023",
    link: "https://www.behance.net/gallery/172360949/Motion-para-content",
    behanceEmbed: "172360949",
    isBehance: true,
  },
  {
    slug: "8-agency",
    title: "8 Agency — Campañas",
    description:
      "Motion 2D, gráficos en movimiento y edición para publicidad. Archivos pesados en Premiere, color y post, con plazos cortos.",
    tag: "Motion & Edición",
    role: "Motion Designer",
    tools: ["After Effects", "Premiere Pro", "Photoshop"],
    year: "2023",
    link: "https://www.behance.net/gallery/192083029/Motion-para-RRSS",
    behanceEmbed: "192083029",
    isBehance: true,
  },
  {
    slug: "flocsy",
    title: "Flocsy — Clientes USA",
    description:
      "Animación 2D y motion para cuentas de Estados Unidos. Trabajo bajo NDA, con entregas prolijas y repetibles.",
    tag: "Motion Design",
    role: "Motion Designer",
    tools: ["After Effects", "Illustrator", "Cinema 4D"],
    year: "Actual",
    link: "https://www.behance.net/gallery/248001365/RRSS-varios",
    behanceEmbed: "248001365",
    isBehance: true,
  },
  {
    slug: "openshow-fuxia",
    title: "Openshow Fuxia",
    description:
      "Apertura 3D para un show en vivo. Gráficos tridimensionales en clave fucsia, pensados para pegar en el arranque del evento.",
    tag: "Motion 3D",
    role: "Animador 3D / Motion Designer",
    tools: ["Blender", "After Effects"],
    year: "2026",
    video: "/previews/videos/motion3d-openshow.mp4",
    link: "https://www.behance.net/luisanimador",
  },
  {
    slug: "vertical-fuxia",
    title: "Vertical Fuxia",
    description:
      "Motion 3D en formato vertical para pantallas y redes. Cámara y gráficos en clave fucsia, compuestos para mobile.",
    tag: "Motion 3D",
    role: "Animador 3D / Motion Designer",
    tools: ["Blender", "After Effects"],
    year: "2026",
    video: "/previews/videos/motion3d-vertical.mp4",
    link: "https://www.behance.net/luisanimador",
  },
  {
    slug: "secuencia-07",
    title: "Astronauta",
    description:
      "Corte, ritmo y color de una secuencia: un astronauta, de la mesa de edición a la entrega.",
    tag: "Edición & Color",
    role: "Editor / Colorista",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    year: "2024",
    video: "/previews/services/postproduccion-secuencia-07.mp4",
  },
  {
    slug: "pulcro",
    title: "Cortometraje Pulcro",
    description:
      "Guion, dirección y producción de cortometraje: de la idea a la post. Dirección de actores y fotografía.",
    tag: "Dirección",
    role: "Director / Guionista / Productor",
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    year: "2023",
    link: "https://www.behance.net/gallery/186196651/guion-direccion-y-produccion-de-cortometraje-pulcro",
    behanceEmbed: "186196651",
    isBehance: true,
  },
  {
    slug: "yielding",
    title: "Yielding — Divulgación científica",
    description:
      "Dirección de animación para un canal de YouTube en España. Equipo de 4 ilustradores y 3 animadores, tutoriales educativos.",
    tag: "Dirección de Animación",
    role: "Director de Animación",
    tools: ["After Effects", "Illustrator", "Photoshop"],
    year: "2022 — 2023",
    link: "https://www.behance.net/gallery/113623731/Tutorial-de-divulgacion-cientifica",
    behanceEmbed: "113623731",
    isBehance: true,
  },
  {
    slug: "taller-blender",
    title: "Workshop Blender — Multiversos",
    description:
      "Reel del workshop \"Modelado 3D desde cero\" que dicto en el festival Multiversos: modelado, texturizado, luces y render de un personaje propio.",
    tag: "Animación 3D / Promo",
    role: "Tallerista / Animador 3D / Editor",
    tools: ["Blender", "After Effects", "Premiere Pro"],
    year: "2026",
    video: "/previews/videos/taller-blender-multiversos.mp4",
  },
  {
    slug: "rumbo",
    title: "Rumbo — Spot 3D",
    description:
      "Spot para una marca ficticia de ahorro: tarjeta, celular y una van con palmeras que suma dólares hacia el viaje.",
    tag: "Motion 3D",
    role: "Motion Designer",
    tools: ["Blender", "After Effects"],
    year: "2026",
    video: "/previews/videos/rumbo-motion3d.mp4",
  },
  {
    slug: "santo-inferno",
    title: "Santo Inferno — Spot animado",
    description:
      "Spot 2D para una salsa picante: un ají diablo que cocina, prueba y prende fuego la escena. Animación de personaje, efectos de fuego y cierre de producto.",
    tag: "Animación 2D / Publicidad",
    role: "Animador 2D",
    tools: ["After Effects"],
    year: "2025",
    video: "/previews/videos/santo-inferno.mp4",
  },
  {
    slug: "glitch",
    title: "Glitch — Animación de personaje",
    description:
      "Shots de un personaje que corre, salta portales y aspira enemigos en un bosque mágico. Animación 2D, acting y composición de cada plano.",
    tag: "Animación 2D / Personaje",
    role: "Animador 2D",
    tools: ["After Effects"],
    year: "2026",
    video: "/previews/videos/glitch.mp4",
  },
  {
    slug: "el-tesoro",
    title: "El tesoro — Cortometraje",
    description:
      "Cortometraje animado propio: dos exploradores entran a una pirámide en busca de un tesoro. Guion, storyboard, animatic y desarrollo visual.",
    tag: "Dirección / Animación 2D",
    role: "Director / Animador",
    tools: ["Storyboard", "After Effects"],
    year: "2024",
    video: "/previews/videos/el-tesoro.mp4",
  },
  {
    slug: "baby-mogul",
    title: "Baby Mogul — Serie infantil",
    description:
      "Capítulo de serie educativa para YouTube: un búho le enseña a un nene a usar el dinero. Animación de personajes cut-out y escenas.",
    tag: "Animación 2D / Serie",
    role: "Animador 2D",
    tools: ["After Effects"],
    year: "2025",
    video: "/previews/videos/baby-mogul.mp4",
  },
  {
    slug: "reel-frame-by-frame",
    title: "Reel frame by frame",
    description:
      "Selección de animación cuadro a cuadro: bocetos, clean-up, acting facial y ciclos.",
    tag: "Animación 2D / Frame by frame",
    role: "Animador 2D",
    tools: ["Adobe Animate"],
    year: "2025",
    video: "/previews/videos/reel-frame-by-frame.mp4",
  },
  {
    slug: "amabar",
    title: "Amabar — Ciclo de nado",
    description:
      "Ciclo de nado de un personaje bajo el agua, con pelo y capa en overlap y fondo en parallax.",
    tag: "Animación 2D / Ciclo",
    role: "Animador 2D",
    tools: ["After Effects"],
    year: "2025",
    video: "/previews/videos/amabar.mp4",
  },
  {
    slug: "tomato",
    title: "Tomato — Principios de animación",
    description:
      "Ejercicio de principios de animación en estilo cartoon de los años 30: caminata, anticipación y un final inesperado.",
    tag: "Animación 2D / Cartoon",
    role: "Animador 2D",
    tools: ["Adobe Animate"],
    year: "2023",
    video: "/previews/videos/tomato.mp4",
  },
  {
    slug: "eclipse-astronautas",
    title: "Eclipse lunar — Astronautas",
    description:
      "Secuencia de astronautas flotando en gravedad cero sobre una nebulosa, para el proyecto Eclipse lunar.",
    tag: "Animación 3D / Composición",
    role: "Animador / Compositor",
    tools: ["After Effects"],
    year: "2025",
    video: "/previews/videos/eclipse-astronautas.mp4",
  },
  {
    slug: "color-gato",
    title: "Corrección de color — Gato",
    description:
      "Corrección y gradeo de color sobre un mismo plano: original, breakdown de referencias y cuatro looks distintos.",
    tag: "Postproducción / Color",
    role: "Colorista",
    tools: ["DaVinci Resolve"],
    year: "2024",
    video: "/previews/videos/correccion-color-gato.mp4",
  },
  {
    slug: "concept-exterior",
    title: "Concept art — Fondo exterior",
    description:
      "Fondo para animación: una casa en el monte entre niebla y ramas secas, con la luz saliendo por las ventanas.",
    tag: "Ilustración / Concept art",
    role: "Ilustrador",
    tools: ["Photoshop"],
    year: "2023",
    image: cover("84a574189722263.Y3JvcCw0NDg0LDM1MDcsMjMzLDA.jpg"),
    link: "https://www.behance.net/gallery/189722263/Concept-Fondo-Animacion-Extetior",
  },
  {
    slug: "concept-interior",
    title: "Concept art — Fondo interior",
    description: "Fondo de interior pensado para animación: espacio, luz y puesta en escena para los personajes.",
    tag: "Ilustración / Concept art",
    role: "Ilustrador",
    tools: ["Photoshop"],
    year: "2023",
    image: cover("366cb5189722759.Y3JvcCw0NDg0LDM1MDcsMjMzLDA.jpg"),
    link: "https://www.behance.net/gallery/189722759/Concept-Art-fondo-para-animacion-interior",
  },
  {
    slug: "character-design",
    title: "Character design",
    description: "Diseño de personajes: expresiones, rasgos y estilo propio, con foco en la lectura del personaje.",
    tag: "Ilustración / Personajes",
    role: "Ilustrador",
    tools: ["Photoshop"],
    year: "2023",
    image: cover("8ac060182571245.652ff8b2155e0.jpg"),
    link: "https://www.behance.net/gallery/182571245/Character-desing",
  },
  {
    slug: "characters-varios",
    title: "Personajes varios",
    description: "Selección de personajes ilustrados para distintos proyectos de animación y marca.",
    tag: "Ilustración / Personajes",
    role: "Ilustrador",
    tools: ["Illustrator", "Photoshop"],
    year: "2021",
    image: cover("b9381a110478929.Y3JvcCwzNDM3LDI2ODgsMCwxMTk.jpg"),
    link: "https://www.behance.net/gallery/110478929/Characters-(varios)",
  },
]

export const services: Service[] = [
  {
    slug: "animacion-2d",
    title: "Animación 2D",
    description:
      "Personajes, cut-out y frame by frame. El movimiento tiene que leerse: acting, timing y un plus en cada plano.",
    image: "/services/animacion-2d.png",
    video: "/videos/portadas/animacion-2d.mp4",
    bgColor: "bg-[#FF6B7A]",
    accent: "#FF6B7A",
    titleFg: "#110f0c",
    cta: "¿Un proyecto de animación 2D?",
    projectSlugs: ["santo-inferno", "glitch", "mafalda", "el-tesoro", "baby-mogul", "reel-frame-by-frame", "manotazo", "amabar", "tomato", "motion-explainer"],
    more: [
      { id: "227053503", title: "Pickleball — cut out", cover: cover("428d83227053503.Y3JvcCwxMTI2LDg4MCwwLDA.png") },
      { id: "252720253", title: "2D Animation", cover: cover("d716af252720253.Y3JvcCwxNjAwLDEyNTIsMjQ1LDc1.png") },
      { id: "183765565", title: "Cut out character animation", cover: cover("7bda42183765565.Y3JvcCwxMTkxLDkzMSwyNDEsMA.png") },
      { id: "159756597", title: "Ilustración y animación cut out", cover: cover("559791159756597.63a4c94183a8f.jpg") },
      { id: "193896659", title: "Game opener 2D", cover: cover("736cbe193896659.Y3JvcCwxNDkwLDExNjUsMCwxMzY.png") },
      { id: "227052569", title: "Mafalda — cut out (Moho)", cover: cover("de4a4e227052569.Y3JvcCwxMTE2LDg3MiwwLDQ0.png") },
      { id: "177888477", title: "Run cycle", cover: cover("839bea177888477.Y3JvcCwxMDgwLDg0NCwwLDExNw.gif") },
      { id: "178963991", title: "Animatic — Papelitos de amistad", cover: cover("3dfbe9178963991.65137a5fdbd4a.jpg") },
      { id: "179303583", title: "Cut out animation 2D", cover: cover("1a52bc179303583.Y3JvcCwxOTEyLDE0OTYsNzUsMA.png") },
      { id: "184217933", title: "Moho animation", cover: cover("4207a8184217933.654d5f9320a5e.jpg") },
      { id: "139597097", title: "Animación cut out", cover: cover("b663a3139597097.Y3JvcCw1NTcsNDM2LDI4Miw5Nw.png") },
      { id: "178493051", title: "Explainer video", cover: cover("6ccac2178493051.Y3JvcCwxODkyLDE0ODAsMzc5LDA.png") },
      { id: "183764515", title: "Video explainer", cover: cover("3466da183764515.Y3JvcCw2MDIsNDcxLDMwNSwyMzU.png") },
      { id: "157754573", title: "Spot 2D", cover: cover("675716157754573.Y3JvcCw4NDYsNjYxLDAsMjAz.png") },
      { id: "178951549", title: "Small cute cat", cover: cover("f004fc178951549.Y3JvcCwxOTE1LDE0OTgsMzgzLDA.png") },
      { id: "238519405", title: "Reel frame by frame 2025", cover: cover("a801ba238519405.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png") },
      { id: "185361709", title: "Frame by frame animation", cover: cover("0ee03f185361709.6569e4719c22b.jpg") },
      { id: "184711431", title: "Hand animation", cover: cover("9e1fb1184711431.Y3JvcCwxMTcwLDkxNSwwLDExNQ.png") },
      { id: "185830719", title: "Cel animation", cover: cover("69612d185830719.656a48e0cef6a.jpg") },
      { id: "115180669", title: "Frame to frame reel", cover: cover("5cecf2115180669.Y3JvcCw5NzMsNzYxLDMzMCwxMDE.png") },
      { id: "116097269", title: "Frame to frame — Among Us", cover: cover("8ddbde116097269.Y3JvcCw4NDcsNjYzLDUwMSwzMTI.jpg") },
      { id: "252642025", title: "Stickman 2D", cover: cover("04e8f7252642025.Y3JvcCwxMDczLDg0MCwyNDcsMA.png") },
      { id: "250277533", title: "Pixel art animation", cover: cover("6d4f3d250277533.Y3JvcCwxMDI0LDgwMCwwLDExMQ.gif") },
    ],
  },
  {
    slug: "animacion-3d",
    title: "Animación 3D",
    description:
      "Modelado, rigging y animación en Cinema 4D y Blender. Personajes, dioramas y contenido para YouTube, VR e instalaciones.",
    image: "/services/animacion-3d.png",
    video: "/videos/portadas/animacion-3d.mp4",
    bgColor: "bg-[#6366F1]",
    accent: "#6366F1",
    titleFg: "#f3efe3",
    cta: "¿Un proyecto de animación 3D?",
    projectSlugs: ["coloso", "rumbo", "dioramas", "hornstromp", "taller-blender", "eclipse-astronautas"],
    more: [
      { id: "186195807", title: "Dioramas (wip)", cover: cover("2e0cc3186195807.Y3JvcCw4ODgsNjk0LDI1NCw3MA.png") },
      { id: "191764709", title: "Sombrero mágico", cover: cover("678291191764709.Y3JvcCwxMjEzLDk0OCwwLDQ4.jpeg") },
      { id: "191856487", title: "Digital Circus — animación", cover: cover("63a68b191856487.65d2fedb8e87a.jpg") },
      { id: "248405619", title: "VR modelado", cover: cover("52cdad248405619.Y3JvcCwyNTEwLDE5NjQsMjU0LDA.png") },
      { id: "175897367", title: "Astroboy 3D", cover: cover("dab848175897367.Y3JvcCwxMjY3LDk5MSw0NywxMjU.png") },
      { id: "157753941", title: "Spot 3D", cover: cover("6d3745157753941.Y3JvcCwxNDkwLDExNjUsMCww.png") },
      { id: "166933287", title: "Axe stylized", cover: cover("e4adab166933287.Y3JvcCwxMjI5LDk2MSw4MjQsMTAz.png") },
      { id: "164646287", title: "Cup coffee", cover: cover("3370bc164646287.Y3JvcCwxNTUyLDEyMTMsMCw1Mw.png") },
      { id: "192209919", title: "3D intro NGT", cover: cover("043b23192209919.Y3JvcCwxODgxLDE0NzIsMjc5LDA.png") },
      { id: "173540065", title: "Mujer bailando", cover: cover("c78e30173540065.Y3JvcCwxMzQ3LDEwNTQsMCww.png") },
      { id: "110479541", title: "Animación 3D, rigging y render 2D", cover: cover("3414de110479541.Y3JvcCw5NDUsNzM5LDAsMTAy.png") },
      { id: "110310077", title: "Cubito caminando", cover: cover("e2e327110310077.Y3JvcCw0NzEsMzY4LDE3NiwyMjc.png") },
      { id: "186195715", title: "Intro 3D", cover: cover("6d4417186195715.Y3JvcCwxMzU1LDEwNjAsMTQ3LDI1NQ.png") },
      { id: "158164967", title: "3D intro", cover: cover("e2d947158164967.Y3JvcCwxNjQ4LDEyODksMCwxMTA.png") },
    ],
  },
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    description:
      "Gráficos en movimiento para marca, publicidad y redes. Piezas que tienen que pegar rápido y sostener una identidad.",
    image: "/services/motion-graphics.png",
    video: "/videos/portadas/motion-graphics.mp4",
    bgColor: "bg-[#2F81F7]",
    accent: "#2F81F7",
    titleFg: "#f3efe3",
    cta: "¿Un proyecto de motion?",
    projectSlugs: ["ogilvy-bimbo", "8-agency", "flocsy", "openshow-fuxia", "vertical-fuxia", "rumbo"],
    more: [
      { id: "254091135", title: "Gráfica y animación de pantallas", cover: cover("19d3f7254091135.Y3JvcCwxNzQ4LDEzNjcsMCwyMjQ.png") },
      { id: "255349391", title: "Promo fiesta", cover: cover("ec48f0255349391.Y3JvcCwxMzA5LDEwMjQsMTEzLDA.png") },
      { id: "257224775", title: "RRSS Rumbo", cover: cover("8e1397257224775.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png") },
      { id: "252358653", title: "RRSS Pannini", cover: cover("b0c216252358653.Y3JvcCw4NDcsNjYyLDAsMjIw.png") },
      { id: "189624781", title: "Motion para RRSS", cover: cover("5c3266189624781.Y3JvcCwxODk5LDE0ODYsMTkyLDA.png") },
      { id: "189625351", title: "Motion para RRSS II", cover: cover("6c07fc189625351.Y3JvcCwxODEyLDE0MTgsNTAyLDA.png") },
      { id: "189624145", title: "Motion para RRSS III", cover: cover("af3c94189624145.Y3JvcCwxOTAyLDE0ODgsMjMsMA.png") },
      { id: "186196273", title: "Reel y feed Lollapalooza", cover: cover("ab649b186196273.Y3JvcCwxNjY0LDEzMDEsMCww.png") },
      { id: "193895403", title: "Reel RRSS", cover: cover("1acece193895403.Y3JvcCwxMDU2LDgyNSwwLDgz.png") },
      { id: "205726757", title: "YouTube reel", cover: cover("6d6e9d205726757.Y3JvcCw3NzcsNjA4LDIzLDg0Ng.png") },
      { id: "186195909", title: "Reel promocional", cover: cover("91c94a186195909.Y3JvcCw4MzAsNjQ5LDAsNTM.png") },
      { id: "205383499", title: "Inlines Google (4 gifs)", cover: cover("3da2bf205383499.Y3JvcCwxMjI0LDk1OCw2MCww.png") },
      { id: "116942469", title: "Intro de marca — cripto", cover: cover("2fd3f5116942469.Y3JvcCw3ODIsNjExLDM5OCwxNjQ.png") },
      { id: "139685613", title: "Advertising campaign", cover: cover("a560ae139685613.Y3JvcCwxMTA3LDg2NiwxMTUsMA.png") },
      { id: "157747815", title: "Publicidad", cover: cover("889966157747815.Y3JvcCwxNDMyLDExMjAsMCwxOTE.png") },
      { id: "157745869", title: "Promo Devians", cover: cover("b1dbfd157745869.Y3JvcCw4NjUsNjc3LDI1LDI5Nw.jpeg") },
      { id: "110420403", title: "Diseño y animación de logotipo", cover: cover("9bb846110420403.Y3JvcCw5ODUsNzcwLDAsMTA3.jpg") },
      { id: "110474789", title: "Logotipos animados", cover: cover("bb7abe110474789.Y3JvcCwyNDgwLDE5MzksMCw3ODU.jpg") },
    ],
  },
  {
    slug: "postproduccion",
    title: "Postproducción",
    description:
      "Edición, color y VFX. De la mesa de corte a la entrega, con archivos pesados y fechas que no se mueven.",
    image: "/services/vfx-sfx.png",
    video: "/previews/videos/gato-color-portada.mp4",
    bgColor: "bg-[#FFC224]",
    accent: "#FFC224",
    titleFg: "#110f0c",
    cta: "¿Un proyecto de postproducción?",
    projectSlugs: ["color-gato", "secuencia-07", "pulcro", "8-agency"],
    more: [
      { id: "110446541", title: "Colibrí — integración VFX", cover: cover("891f9e110446541.Y3JvcCwxMTIwLDg3NiwwLDMz.png") },
      { id: "186192959", title: "VFX correction", cover: cover("c2fe4f186192959.Y3JvcCwxODQ4LDE0NDUsMCwxOA.png") },
      { id: "178422015", title: "El matadero — trailer", cover: cover("97f87c178422015.Y3JvcCwxODQ2LDE0NDQsMzcwLDA.png") },
      { id: "178416831", title: "Teaser corto", cover: cover("a3f771178416831.Y3JvcCwxODMwLDE0MzIsMzc2LDA.png") },
      { id: "192004663", title: "SFX — Digital Circus (serie)", cover: cover("bfa42d192004663.Y3JvcCwxNjQ5LDEyODksNDgxLDkz.png") },
      { id: "192004013", title: "SFX Digital Circus", cover: cover("985deb192004013.Y3JvcCwxNTk3LDEyNDksNDc0LDA.png") },
      { id: "189623179", title: "SFX — serie Hornstromp", cover: cover("2ad57b189623179.Y3JvcCwxODk0LDE0ODIsMzc5LDA.png") },
      { id: "186195065", title: "Diseño sonoro", cover: cover("b1913e186195065.Y3JvcCwxODk3LDE0ODQsMTMxLDA.png") },
      { id: "186193645", title: "Diseño sonoro para animación 3D", cover: cover("fcd51f186193645.Y3JvcCwxNDc0LDExNTIsMCwxNjQ.png") },
    ],
  },
  {
    slug: "direccion-arte",
    title: "Dirección de Arte",
    description:
      "Liderazgo creativo: look, equipo y criterio. Desde divulgación científica hasta un cortometraje de principio a fin.",
    image: "/services/direccion-arte.png",
    video: "/videos/portadas/direccion-arte.mp4",
    bgColor: "bg-[#10B981]",
    accent: "#10B981",
    titleFg: "#110f0c",
    cta: "¿Un proyecto de dirección de arte?",
    projectSlugs: ["yielding", "pulcro", "dioramas"],
    more: [
      { id: "110949565", title: "Cortometraje El Nacimiento", cover: cover("450380110949565.Y3JvcCwxMjM1LDk2NSwzLDA.png") },
      { id: "178963991", title: "Papelitos de amistad (cortometraje)", cover: cover("3dfbe9178963991.65137a5fdbd4a.jpg") },
      { id: "252405189", title: "Manual de marca y usos", cover: cover("33f1e6252405189.Y3JvcCwxMzI4LDEwMzksNjksMA.png") },
      { id: "110420651", title: "Logotipo festival de danza", cover: cover("868752110420651.Y3JvcCwyMjQyLDE3NTMsMjQ5LDA.png") },
      { id: "110474125", title: "Logotipos — diseño", cover: cover("a4b296110474125.Y3JvcCwxNDAwLDEwOTUsMCw2.png") },
      { id: "252406329", title: "Ropa", cover: cover("2b0b2d252406329.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png") },
      { id: "110473113", title: "Flyers", cover: cover("ed3aee110473113.Y3JvcCwxNDAwLDEwOTUsMCww.jpg") },
    ],
  },
  {
    slug: "ilustracion",
    title: "Ilustración",
    description:
      "Concept art, fondos para animación y diseño de personajes. Del boceto al model sheet listo para animar.",
    image: cover("84a574189722263.Y3JvcCw0NDg0LDM1MDcsMjMzLDA.jpg"),
    bgColor: "bg-[#F97316]",
    accent: "#F97316",
    titleFg: "#110f0c",
    cta: "¿Un proyecto de ilustración?",
    projectSlugs: ["concept-exterior", "concept-interior", "character-design", "characters-varios"],
    more: [
      { id: "182289787", title: "Model sheet — Pandora", cover: cover("b0e4bd182289787.Y3JvcCwxNjM4LDEyODEsMjM5LDQ4Ng.png") },
      { id: "182290141", title: "Model sheet — Augie Steenbeck", cover: cover("e52dcf182290141.Y3JvcCwxMDYxLDgzMCw1NjcsOTQ.png") },
      { id: "182290267", title: "Model sheet — June Douglas", cover: cover("170590182290267.Y3JvcCwxNTg0LDEyMzksMTM3LDMyOQ.png") },
      { id: "110098345", title: "Miss Valentine", cover: cover("0ae617110098345.Y3JvcCw4NjIsNjc1LDE2OCww.png") },
      { id: "148170189", title: "Time lapse de una pieza de arte", cover: cover("73438a148170189.Y3JvcCwxMjM5LDk2OSwwLDM4Mw.png") },
      { id: "71864615", title: "Gato", cover: cover("08e16b71864615.5bd36d5d5a736.jpg") },
    ],
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}

export function getServiceProjects(slug: string) {
  const service = getService(slug)
  if (!service) return []

  return service.projectSlugs
    .map((projectSlug) => projects.find((project) => project.slug === projectSlug))
    .filter((project): project is Project => Boolean(project))
}

export function getOtherServices(slug: string) {
  return services.filter((service) => service.slug !== slug)
}
