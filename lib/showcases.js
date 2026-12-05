// The three "selector" projects besides Apps para Windows: digital platforms,
// spaces and products, and visual identity. Each one is a list of pieces that
// components/Showcase.js turns into a selector + a full page per piece.

const BEHANCE = 'https://www.behance.net/yeisongamba97';
const DRIBBBLE = 'https://dribbble.com/camilog97';

const gallery = (isEn) => (path, n, captions) =>
    captions.map((c, i) => ({ src: `${path}-${String(i + 1).padStart(2, '0')}.webp`, caption: isEn ? c[1] : c[0] }));

// ---------------------------------------------------------------- platforms
export const getPlataformas = (isEn) => {
    const L = (es, en) => (isEn ? en : es);
    return {
        accent: 'uxui',
        slug: 'plataformas-digitales',
        category: L('DISEÑO UX / UI Y DESARROLLO WEB', 'UX/UI DESIGN AND WEB DEVELOPMENT'),
        title: L('Diseño y desarrollo de plataformas digitales', 'Design and development of digital platforms'),
        badge: L('5 proyectos', '5 projects'),
        year: '2022 – 2025',
        image: '/images/ux-plataforma-panel-rendimiento.jpg',
        images: [],
        pickerLabel: L('Plataformas', 'Platforms'),
        highlights: [
            { value: '5', label: L('plataformas y conceptos de interfaz', 'platforms and interface concepts') },
            { value: L('1.600+', '1,600+'), label: L('referencias en un cotizador en tiempo real', 'references in a real-time quoting tool') },
            { value: '−50%', label: L('errores de cotización y despacho', 'quoting and dispatch errors') }
        ],
        description: L(
            'Plataformas web y apps que diseño y desarrollo: portales de gestión para empresas, sitios con herramientas para el visitante, tiendas y conceptos de experiencia de usuario. Elige una para ver sus pantallas y cómo funciona.',
            'Web platforms and apps I design and build: management portals for companies, websites with tools for the visitor, stores and user-experience concepts. Pick one to see its screens and how it works.'
        ),
        items: [
            {
                id: 'brio-light',
                name: 'Brio Light',
                cover: '/images/plataformas/covers/brio.webp',
                device: 'browser',
                url: L('portal de gestión · Brio Light', 'management portal · Brio Light'),
                theme: ['#1b2a41', '#324a6d'],
                kind: L('Portal de gestión comercial', 'Business management portal'),
                summary: L('Lista de precios y cotizador en tiempo real', 'Real-time price list and quoting tool'),
                video: {
                    src: '/videos/briolight.mp4',
                    poster: '/videos/briolight-portada.jpg',
                    caption: L('Portal de gestión Brio Light: lista de precios, cotizador, historial, seguimiento de pedidos y administración', 'Brio Light management portal: price list, quoting tool, quote history, order tracking and administration')
                },
                shots: [
                    { src: '/images/ux-plataforma-panel-rendimiento.jpg', caption: L('Panel de resumen de rendimiento: productos, cotizaciones y ventas de un vistazo', 'Performance overview panel: products, quotes and sales at a glance') }
                ],
                highlights: [
                    { value: L('1.600+', '1,600+'), label: L('referencias en el cotizador', 'references in the quoting tool') },
                    { value: '−50%', label: L('errores de cotización y despacho', 'quoting and dispatch errors') }
                ],
                description: L(
                    'Portal web para Brio Light que reemplazó las actualizaciones de precios cada 2 o 3 meses por una lista siempre al día, con un cotizador automático, sistema de usuarios y seguimiento de pedidos.',
                    'Web portal for Brio Light that replaced price updates every 2-3 months with an always up-to-date list, an automatic quoting tool, a user system and order tracking.'
                ),
                detailsTitle: L('Brio Light: qué incluye', 'Brio Light: what it includes'),
                details: [
                    L('Lista de precios siempre al día, consultada en tiempo real', 'Always up-to-date price list, queried in real time'),
                    L('Cotizador con modo edición y exportación a PDF', 'Quoting tool with edit mode and PDF export'),
                    L('Historial de cotizaciones y seguimiento de pedidos', 'Quote history and order tracking'),
                    L('Área de administración con inventario en Excel', 'Admin area with Excel inventory'),
                    L('Diseño de paneles administrativos y sistema multiusuario', 'Admin panel design and a multi-user system')
                ],
                technologies: ['HTML y JavaScript', 'Vercel / Firestore', L('Diseño de interfaces', 'Interface design')]
            },
            {
                id: 'nexora',
                name: 'Nexora',
                cover: '/images/plataformas/covers/nexora.webp',
                device: 'browser',
                url: 'nexorasoluciones.dpdns.org',
                theme: ['#0b3d2a', '#3f8f5f'],
                kind: L('Sitio web con herramientas para el visitante', 'Website with tools for the visitor'),
                summary: L('Sistemas de gestión comercial para Colombia', 'Business management systems for Colombia'),
                status: L('En línea', 'Live'),
                published: true,
                shots: [
                    { src: '/images/plataformas/nexora-home.webp', caption: L('Inicio: propuesta de valor, precio de entrada y una vista ilustrativa del panel', 'Home: value proposition, entry price and an illustrative view of the dashboard') },
                    { src: '/images/plataformas/nexora-cotizador.webp', caption: L('Cotizador gratis: configura tu empresa y genera cotizaciones en PDF', 'Free quoting tool: set up your company and generate PDF quotes') },
                    { src: '/images/plataformas/nexora-diagnostico.webp', caption: L('Diagnóstico rápido de 6 pasos para recomendar una solución', 'Quick 6-step diagnosis to recommend a solution') }
                ],
                highlights: [
                    { value: '20 / 50', label: L('productos y cotizaciones gratis en el cotizador', 'free products and quotes in the quoting tool') },
                    { value: '2 min', label: L('de diagnóstico para recibir una propuesta', 'diagnosis to get a proposal') }
                ],
                description: L(
                    'Sitio de Nexora, una empresa que crea sistemas de gestión comercial para negocios en Colombia. Presenta soluciones, sectores y planes, y ofrece dos herramientas para el visitante: un cotizador gratis que genera cotizaciones en PDF con el logo y los colores de su empresa, y un diagnóstico de dos minutos que sugiere una solución.',
                    'Website for Nexora, a company that builds business management systems for companies in Colombia. It presents solutions, sectors and plans, and offers two tools for the visitor: a free quoting tool that generates PDF quotes with the company logo and colors, and a two-minute diagnosis that suggests a solution.'
                ),
                detailsTitle: L('Nexora: qué incluye', 'Nexora: what it includes'),
                details: [
                    L('Inicio con una vista ilustrativa del panel: ventas del mes, cotizaciones y stock', 'Home with an illustrative dashboard view: monthly sales, quotes and stock'),
                    L('Cotizador gratis en línea: hasta 20 productos y 50 cotizaciones, PDF con tu logo y envío por WhatsApp', 'Free online quoting tool: up to 20 products and 50 quotes, PDF with your logo and WhatsApp sharing'),
                    L('Diagnóstico de 6 pasos que sugiere un plan y envía la propuesta por WhatsApp', '6-step diagnosis that suggests a plan and sends the proposal by WhatsApp'),
                    L('Secciones de soluciones, sectores, planes y cómo trabajamos', 'Sections for solutions, sectors, plans and how we work'),
                    L('Botón de asesor comercial en todas las páginas', 'Sales advisor button on every page')
                ],
                technologies: [L('Diseño de interfaces', 'Interface design'), L('Desarrollo web', 'Web development')],
                links: [{ label: L('Visitar Nexora', 'Visit Nexora'), href: 'https://nexorasoluciones.dpdns.org/', primary: true }]
            },
            {
                id: 'ruta-campesina',
                name: 'Ruta Campesina',
                cover: '/images/plataformas/covers/ruta.webp',
                device: 'browser',
                url: 'rutacampesina',
                theme: ['#2f5d3a', '#b5832f'],
                kind: L('Marketplace campesino y cajas por suscripción', 'Farmers marketplace and subscription boxes'),
                summary: L('Del campo a la mesa, sin intermediarios', 'From the farm to the table, no middlemen'),
                shots: [
                    { src: '/images/plataformas/ruta-marketplace.webp', caption: L('Marketplace campesino: filtros por categoría, etiqueta de temporada y carrito', 'Farmers marketplace: category filters, seasonal tag and cart') },
                    { src: '/images/plataformas/ruta-suscripciones.webp', caption: L('Cajas campesinas: tres planes con entrega semanal o quincenal', 'Farm boxes: three plans with weekly or biweekly delivery') },
                    { src: '/images/plataformas/ruta-equipo.webp', caption: L('Red de productores: familias, departamentos y productores destacados', 'Producer network: families, regions and featured producers') }
                ],
                highlights: [
                    { value: '3', label: L('planes de suscripción: Básico, Familiar y Premium', 'subscription plans: Basic, Family and Premium') },
                    { value: '4', label: L('secciones: marketplace, equipo, suscripciones y mercado itinerante', 'sections: marketplace, team, subscriptions and traveling market') }
                ],
                description: L(
                    'Plataforma que conecta a familias y asociaciones campesinas con los hogares: un marketplace de productos frescos por categoría, cajas campesinas por suscripción, la red de productores y un mercado itinerante con ruta, horarios y paradas.',
                    'Platform that connects farming families and associations with households: a marketplace of fresh products by category, subscription farm boxes, the producer network and a traveling market with route, schedule and stops.'
                ),
                detailsTitle: L('Ruta Campesina: qué incluye', 'Ruta Campesina: what it includes'),
                details: [
                    L('Marketplace con filtros por categoría, etiqueta de "De temporada" y carrito de compras', 'Marketplace with category filters, a "Seasonal" tag and a shopping cart'),
                    L('Suscripciones con tres planes y entrega semanal o quincenal', 'Subscriptions with three plans and weekly or biweekly delivery'),
                    L('Página de la red de productores con familias, departamentos y productores destacados', 'Producer network page with families, regions and featured producers'),
                    L('Mercado itinerante: ruta del día, horarios, paradas y reserva para recoger', 'Traveling market: route of the day, schedule, stops and pick-up booking')
                ],
                technologies: ['Next.js', 'React', L('Diseño de interfaces', 'Interface design')]
            },
            {
                id: 'fitcircle',
                name: 'FitCircle',
                cover: '/images/plataformas/covers/fitcircle.webp',
                device: 'phone',
                theme: ['#0a0a0a', '#46590a'],
                kind: L('Concepto de app móvil', 'Mobile app concept'),
                summary: L('Entrena en círculos con tus amigos', 'Train in circles with your friends'),
                shots: [
                    { src: '/images/plataformas/fitcircle-inicio.webp', caption: L('Plan del día: cronograma de sesiones y amigos activos ahora', 'Plan of the day: session schedule and friends active now') },
                    { src: '/images/plataformas/fitcircle-mapa.webp', caption: L('Mapa: rodadas y caminatas cerca, con filtros y lista', 'Map: nearby rides and walks, with filters and list') },
                    { src: '/images/plataformas/fitcircle-circulos.webp', caption: L('Círculos: grupos de entrenamiento con chat y estado', 'Circles: training groups with chat and status') },
                    { src: '/images/plataformas/fitcircle-perfil.webp', caption: L('Perfil: ranking, racha y vitrina de logros', 'Profile: ranking, streak and achievements') }
                ],
                highlights: [
                    { value: '4', label: L('secciones: inicio, mapa, círculos y perfil', 'sections: home, map, circles and profile') }
                ],
                description: L(
                    'Concepto de app móvil para organizar entrenamientos con amigos: agenda del día con sesiones privadas o de escuadrón, mapa de actividades, círculos de entrenamiento con chat y un perfil con estadísticas y logros. Interfaz oscura con acento verde lima y tipografía técnica.',
                    'Mobile app concept to organize workouts with friends: a daily agenda with private or squad sessions, an activity map, training circles with chat and a profile with stats and achievements. Dark interface with a lime accent and technical typography.'
                ),
                detailsTitle: L('FitCircle: qué incluye', 'FitCircle: what it includes'),
                details: [
                    L('Plan del día con duración e intensidad de cada sesión, y botón para sincronizar la agenda', 'Plan of the day with each session\'s duration and intensity, and a button to sync the agenda'),
                    L('Mapa con filtros por caminatas, rodadas y torneos, y tarjetas para unirse', 'Map with filters for walks, rides and tournaments, and cards to join'),
                    L('Círculos con chat activo, número de miembros y archivo de sesiones', 'Circles with active chat, member count and session archive'),
                    L('Perfil con ranking, racha, tiempo, distancia, sesiones y vitrina de logros', 'Profile with ranking, streak, time, distance, sessions and achievements')
                ],
                technologies: [L('Diseño de interfaces móviles', 'Mobile interface design'), L('Prototipado digital', 'Digital prototyping')]
            },
            {
                id: 'conceptos-ux',
                name: L('Conceptos UX / UI', 'UX / UI concepts'),
                cover: '/images/plataformas/covers/ux.webp',
                device: 'frame',
                kind: L('Ejercicios de diseño en Behance', 'Design exercises on Behance'),
                summary: L('App para Tarsier Studios, tienda CodeStyle y más', 'App for Tarsier Studios, CodeStyle store and more'),
                shots: [
                    { src: '/images/plataformas/ux-tarsier-1.webp', caption: L('Tarsier Studios: pantalla de inicio y menú de la app móvil de una desarrolladora de videojuegos', 'Tarsier Studios: splash screen and menu of a game studio\'s mobile app') },
                    { src: '/images/plataformas/ux-tarsier-2.webp', caption: L('Tarsier Studios: la app en varias pantallas', 'Tarsier Studios: the app across several screens') },
                    { src: '/images/plataformas/ux-tarsier-3.webp', caption: L('Tarsier Studios: sistema de pantallas de la app', 'Tarsier Studios: the app\'s screen system') },
                    { src: '/images/plataformas/ux-codestyle-1.webp', caption: L('CodeStyle: lista de productos y pago en una tienda en línea', 'CodeStyle: product list and checkout in an online store') },
                    { src: '/images/plataformas/ux-codestyle-2.webp', caption: L('CodeStyle: catálogo de productos con edición y carrito', 'CodeStyle: product catalog with editing and cart') },
                    { src: '/images/plataformas/ux-creat3d-web-1.webp', caption: L('Diseño web de Creat3D: página de inicio', 'Creat3D web design: home page') },
                    { src: '/images/plataformas/ux-creat3d-web-2.webp', caption: L('Diseño web de Creat3D: sección "sobre nosotros"', 'Creat3D web design: "about us" section') },
                    { src: '/images/ux-app-vendedores-ambulantes.webp', caption: L('Concepto de app móvil: pantalla de inicio, catálogo y menú de navegación', 'Mobile app concept: splash screen, catalog and navigation menu') },
                    { src: '/images/ux-dashboard-biofabricas.webp', caption: L('Concepto de panel para biofábricas', 'Dashboard concept for biofactories') }
                ],
                description: L(
                    'Ejercicios de diseño de interfaces que publiqué en Behance: una app móvil para una desarrolladora de videojuegos, una tienda en línea, el sitio de un estudio de diseño y conceptos de paneles y apps.',
                    'Interface design exercises I published on Behance: a mobile app for a game developer, an online store, a design studio website and dashboard and app concepts.'
                ),
                detailsTitle: L('Conceptos UX / UI: qué incluye', 'UX / UI concepts: what they include'),
                details: [
                    L('Diseño de experiencia de usuario (UX) y de interfaces (UI) para web y móvil', 'User experience (UX) and interface (UI) design for web and mobile'),
                    L('Prototipado y presentación de cada concepto en mockups', 'Prototyping and presentation of each concept in mockups'),
                    L('Paneles administrativos y sistemas multiusuario', 'Admin panels and multi-user systems')
                ],
                technologies: ['Figma', L('Diseño de interfaces', 'Interface design'), L('Prototipado digital', 'Digital prototyping')],
                links: [
                    { label: L('Tarsier Studios en Behance', 'Tarsier Studios on Behance'), href: 'https://www.behance.net/gallery/175190789/Tarsier-Studios-Concept-app', primary: true },
                    { label: L('CodeStyle en Behance', 'CodeStyle on Behance'), href: 'https://www.behance.net/gallery/162871493/Codestyle-Diseno-UXUI' },
                    { label: L('Diseño web en Behance', 'Web design on Behance'), href: 'https://www.behance.net/gallery/163161633/Diseno-web' }
                ]
            }
        ]
    };
};

// ------------------------------------------------------- spaces and products
export const getEspacios = (isEn) => {
    const L = (es, en) => (isEn ? en : es);
    const g = gallery(isEn);
    const bh = (id, slug) => [{ label: L('Ver el proyecto en Behance', 'See the project on Behance'), href: `https://www.behance.net/gallery/${id}/${slug}`, primary: true }];
    const basics = [
        L('Localización y concepto del proyecto', 'Location and project concept'),
        L('Moodboard de materiales, texturas y colores', 'Moodboard of materials, textures and colors'),
        L('Plantas, cortes y detalles técnicos', 'Floor plans, sections and technical details'),
        L('Renders fotorrealistas de cada espacio', 'Photorealistic renders of each space')
    ];
    return {
        accent: 'industrial',
        slug: 'diseno-industrial',
        category: L('DISEÑO INDUSTRIAL / DISEÑO DE INTERIORES', 'INDUSTRIAL DESIGN / INTERIOR DESIGN'),
        title: L('Diseño y desarrollo de espacios y productos', 'Design and development of spaces and products'),
        badge: L('6 proyectos', '6 projects'),
        year: '2021 – 2025',
        image: '/images/industrial-remodelacion-departamento.webp',
        images: [],
        pickerLabel: L('Proyectos de espacios y productos', 'Spaces and products projects'),
        highlights: [
            { value: '50+', label: L('renders fotorrealistas', 'photorealistic renders') },
            { value: '+25%', label: L('tasa de aprobación de proyectos', 'project approval rate') },
            { value: '12+', label: L('modelos 3D CAD', '3D CAD models') }
        ],
        description: L(
            'Proyectos de diseño industrial y de interiores enfocados en funcionalidad, estética y aprovechamiento del espacio: apartamentos, una clínica, viviendas, un glamping y el revestimiento de una torre. Cada uno lleva localización, moodboard, planos técnicos y renders. Elige uno para verlo completo y abrirlo en Behance.',
            'Industrial and interior design projects focused on function, aesthetics and use of space: apartments, a clinic, houses, a glamping site and the cladding of a tower. Each one includes location, moodboard, technical drawings and renders. Pick one to see it in full and open it on Behance.'
        ),
        links: [{ label: L('Ver mi perfil en Behance', 'See my Behance profile'), href: BEHANCE, primary: true }],
        technologies: [L('Diseño 3D', '3D design'), L('Renderizado', 'Rendering'), 'CAD', L('Modelado paramétrico', 'Parametric modeling'), L('Prototipado', 'Prototyping')],
        items: [
            {
                id: 'bosques-de-ponderosa',
                name: 'Bosques de Ponderosa',
                cover: '/images/espacios/covers/bosques.webp',
                device: 'frame',
                kind: L('Remodelación de apartamento · Tunja, Boyacá', 'Apartment remodeling · Tunja, Boyacá'),
                summary: L('Apartamento de 60 m² en obra gris, convertido en hogar', '60 m² apartment from bare shell to a home'),
                video: {
                    src: '/videos/bosques.mp4',
                    poster: '/videos/bosques-portada.jpg',
                    caption: L('Bosques de Ponderosa: recorrido animado del apartamento remodelado', 'Bosques de Ponderosa: animated walkthrough of the remodeled apartment')
                },
                shots: g('/images/espacios/bosques', 5, [
                    ['Portada del proyecto', 'Project cover'],
                    ['Sala y comedor con cielo raso en drywall e iluminación indirecta', 'Living and dining room with a drywall ceiling and indirect lighting'],
                    ['Comedor y cocina abierta', 'Dining room and open kitchen'],
                    ['Cocina: mesón central en mármol negro y muebles en tonos cálidos', 'Kitchen: central black marble counter and warm-toned cabinets'],
                    ['Planta del apartamento', 'Apartment floor plan']
                ]),
                description: L(
                    'Apartamento de 60 m² que comenzó en obra gris y se convirtió en un hogar cálido y funcional, con una paleta de maderas y tonos tierra, iluminación indirecta y un mesón central en mármol negro en la cocina.',
                    '60 m² apartment that started as a bare shell and became a warm, functional home, with a palette of woods and earth tones, indirect lighting and a central black marble counter in the kitchen.'
                ),
                detailsTitle: L('Bosques de Ponderosa: qué incluye', 'Bosques de Ponderosa: what it includes'),
                details: [...basics, L('Video con recorrido animado del apartamento', 'Video with an animated walkthrough of the apartment')],
                links: bh('227683467', 'Bosques-de-ponderosa')
            },
            {
                id: 'oikos-monteverde',
                name: 'Oikos Monteverde',
                cover: '/images/espacios/covers/oikos.webp',
                device: 'frame',
                kind: L('Diseño de interior de apartamento · Tunja, Boyacá', 'Apartment interior design · Tunja, Boyacá'),
                summary: L('Apartamento de 58 m² en grises, maderas y texturas', '58 m² apartment in greys, woods and textures'),
                shots: g('/images/espacios/oikos', 5, [
                    ['Portada: sala y comedor con panelería en madera', 'Cover: living and dining room with wood paneling'],
                    ['Zonas sociales: sala, TV y comedor', 'Social areas: living room, TV and dining room'],
                    ['Sala con espejo ovalado y lámparas colgantes', 'Living room with an oval mirror and pendant lamps'],
                    ['Comedor con mesón y sillas de barra', 'Dining area with a counter and bar stools'],
                    ['Planta amoblada del apartamento', 'Furnished floor plan of the apartment']
                ]),
                description: L(
                    'Adecuación de un apartamento de 58 m² que estaba en obra gris, con un estilo moderno: paleta de grises que aporta elegancia y serenidad, maderas que dan calidez y textura, y un espejo ovalado como detalle central de la sala.',
                    'Fit-out of a 58 m² apartment that was a bare shell, in a modern style: a grey palette that brings elegance and calm, woods that add warmth and texture, and an oval mirror as the living room\'s focal detail.'
                ),
                detailsTitle: L('Oikos Monteverde: qué incluye', 'Oikos Monteverde: what it includes'),
                details: basics,
                links: bh('227683443', 'Oikos-diseno-de-interior')
            },
            {
                id: 'psicosensum',
                name: 'Psicosensum',
                cover: '/images/espacios/covers/psicosensum.webp',
                device: 'frame',
                kind: L('Clínica psicológica · Tunja, Boyacá', 'Psychology clinic · Tunja, Boyacá'),
                summary: L('Recepción y consultorios con los colores de la marca', 'Reception and offices in the brand colors'),
                shots: g('/images/espacios/psicosensum', 6, [
                    ['Portada: la recepción de la clínica', 'Cover: the clinic reception'],
                    ['Moodboard con los colores y materiales del proyecto', 'Moodboard with the project\'s colors and materials'],
                    ['Recepción: mostrador en madera y paneles verticales', 'Reception: wood counter and vertical panels'],
                    ['Consultorio 1: ambiente sereno con tonos claros', 'Office 1: calm room in light tones'],
                    ['Consultorio 2: tonos cálidos y estampado de hojas', 'Office 2: warm tones and a leaf pattern'],
                    ['Planos de la clínica', 'Clinic floor plans']
                ]),
                description: L(
                    'Diseño interior de una clínica psicológica pensado para fomentar el bienestar y la colaboración: una recepción que refleja la identidad de la marca, y consultorios con ambientes serenos y cómodos para pacientes y profesionales.',
                    'Interior design of a psychology clinic meant to foster well-being and collaboration: a reception that reflects the brand identity, and calm, comfortable offices for patients and professionals.'
                ),
                detailsTitle: L('Psicosensum: qué incluye', 'Psicosensum: what it includes'),
                details: [
                    L('Concepto y moodboard alineados con la marca', 'Concept and moodboard aligned with the brand'),
                    L('Planos de distribución con recepción y consultorios', 'Layout plans with reception and offices'),
                    L('Diseño de la recepción y de dos consultorios', 'Design of the reception and two offices'),
                    L('Renders y cortes de cada espacio', 'Renders and sections of each space')
                ],
                links: bh('227683485', 'Psicosensum')
            },
            {
                id: 'estelar',
                name: 'Estelar',
                cover: '/images/espacios/covers/estelar.webp',
                device: 'frame',
                kind: L('Glamping · Anapoima, Cundinamarca', 'Glamping · Anapoima, Cundinamarca'),
                summary: L('Un refugio angular de madera, vidrio y piedra', 'An angular shelter of wood, glass and stone'),
                shots: g('/images/espacios/estelar', 5, [
                    ['Portada: el glamping al atardecer con su piscina', 'Cover: the glamping at dusk with its pool'],
                    ['Fachada: estructura angular en madera oscura, vidrio y piedra', 'Facade: angular dark-wood structure, glass and stone'],
                    ['Moodboard: piedra, madera, helechos y tonos tierra', 'Moodboard: stone, wood, ferns and earth tones'],
                    ['Primer piso: distribución y terraza con piscina', 'First floor: layout and terrace with pool'],
                    ['Cortes del proyecto', 'Project sections']
                ]),
                description: L(
                    'Propuesta arquitectónica de lujo en un entorno natural, con una estructura angular de madera oscura, grandes ventanales de vidrio y piedra local que se integra al paisaje, más una piscina con borde infinito.',
                    'Luxury architectural proposal in a natural setting, with an angular dark-wood structure, large glass windows and local stone that blends into the landscape, plus an infinity-edge pool.'
                ),
                detailsTitle: L('Estelar: qué incluye', 'Estelar: what it includes'),
                details: [
                    ...basics,
                    L('Diseño de la cubierta, que da forma al volumen de la estructura', 'Roof design, which shapes the volume of the structure')
                ],
                links: bh('227683513', 'Estelar')
            },
            {
                id: 'monarq',
                name: 'Monarq',
                cover: '/images/espacios/covers/monarq.webp',
                device: 'frame',
                kind: L('Vivienda unifamiliar · Moniquirá, Boyacá', 'Single-family house · Moniquirá, Boyacá'),
                summary: L('Una casa abierta al paisaje rural', 'A house open to the rural landscape'),
                shots: g('/images/espacios/monarq', 5, [
                    ['Portada: la vivienda entre el paisaje de Moniquirá', 'Cover: the house in the Moniquirá landscape'],
                    ['Fachada principal con el acceso y el camino', 'Main facade with the entrance and driveway'],
                    ['Vista de la vivienda al atardecer', 'View of the house at dusk'],
                    ['Moodboard de materiales: mármol, ladrillo y plantas', 'Materials moodboard: marble, brick and plants'],
                    ['Primer piso: zonas sociales y privadas', 'First floor: social and private areas']
                ]),
                description: L(
                    'Vivienda unifamiliar de diseño abierto que conecta los espacios internos con el paisaje: las zonas sociales y privadas están separadas, y cada área se orienta para aprovechar las mejores vistas del terreno.',
                    'Single-family house with an open design that connects interior spaces with the landscape: social and private areas are kept apart, and each area faces the best views of the plot.'
                ),
                detailsTitle: L('Monarq: qué incluye', 'Monarq: what it includes'),
                details: [
                    ...basics,
                    L('Diseño de cubiertas y fachadas', 'Roof and facade design')
                ],
                links: bh('227791061', 'Monark')
            },
            {
                id: 'calzavara-tower',
                name: 'Calzavara Tower',
                cover: '/images/espacios/covers/calzavara.webp',
                device: 'frame',
                kind: L('Revestimiento de una torre de telecomunicaciones', 'Cladding for a telecommunications tower'),
                summary: L('Celosía, paneles y pantallas LED en una torre', 'Lattice, panels and LED screens on a tower'),
                shots: g('/images/espacios/calzavara', 6, [
                    ['Portada: Calzavara Tower, diseño del revestimiento', 'Cover: Calzavara Tower cladding design'],
                    ['Celosía anodizada en aluminio negro con estructura en acero', 'Black anodized aluminum lattice on a steel structure'],
                    ['Paneles plásticos con estructura en acero', 'Plastic panels on a steel structure'],
                    ['Panel publicitario con pantallas LED', 'Advertising panel with LED screens'],
                    ['Estructura de la torre', 'Tower structure'],
                    ['Planta triangular de la torre', 'Triangular floor plan of the tower']
                ]),
                description: L(
                    'Diseño del revestimiento de una torre de telecomunicaciones para que deje de ser solo infraestructura y se vuelva una pieza arquitectónica: celosía anodizada en aluminio negro, paneles plásticos con estructura en acero y un panel publicitario con pantallas LED.',
                    'Cladding design for a telecommunications tower so it stops being just infrastructure and becomes an architectural piece: black anodized aluminum lattice, plastic panels on a steel structure and an advertising panel with LED screens.'
                ),
                detailsTitle: L('Calzavara Tower: qué incluye', 'Calzavara Tower: what it includes'),
                details: [
                    L('Concepto y principios de diseño: simplicidad, adaptabilidad y sostenibilidad', 'Concept and design principles: simplicity, adaptability and sustainability'),
                    L('Tres elementos de revestimiento: celosía, paneles y pantallas LED', 'Three cladding elements: lattice, panels and LED screens'),
                    L('Estructura y planta triangular de la torre', 'Tower structure and triangular floor plan'),
                    L('Renders de la torre desde distintos ángulos', 'Renders of the tower from different angles')
                ],
                links: bh('227791405', 'calzavara')
            }
        ]
    };
};

// ------------------------------------------------------------ visual identity
export const getIdentidad = (isEn) => {
    const L = (es, en) => (isEn ? en : es);
    const dr = [{ label: L('Ver más en Dribbble', 'See more on Dribbble'), href: DRIBBBLE, primary: true }];
    return {
        accent: 'branding',
        slug: 'identidad-visual',
        category: L('DISEÑO GRÁFICO Y BRANDING', 'GRAPHIC DESIGN AND BRANDING'),
        title: L('Desarrollo de identidad visual y comunicación gráfica', 'Development of visual identity and graphic communication'),
        badge: L('6 marcas', '6 brands'),
        year: '2021 – 2025',
        image: '/images/Gemini_Generated_Image_gpudthgpudthgpud.webp',
        images: [],
        pickerLabel: L('Marcas', 'Brands'),
        highlights: [
            { value: '4+', label: L('nuevas líneas de servicio con identidad propia', 'new service lines with their own identity') },
            { value: '30+', label: L('piezas gráficas clave', 'key graphic pieces') },
            { value: '8+', label: L('estrategias de comunicación visual', 'visual communication strategies') }
        ],
        description: L(
            'Identidades visuales y piezas gráficas para empresas, emprendimientos y proyectos institucionales: logotipos, manuales de marca, empaques y material para medios digitales e impresos. Elige una marca para verla y abrir mi perfil en Dribbble.',
            'Visual identities and graphic pieces for companies, startups and institutional projects: logos, brand guidelines, packaging and material for digital and print media. Pick a brand to see it and open my Dribbble profile.'
        ),
        links: [{ label: L('Ver mi perfil en Dribbble', 'See my Dribbble profile'), href: DRIBBBLE, primary: true }],
        technologies: ['Illustrator', 'Photoshop', L('Diseño editorial', 'Editorial design'), 'Branding', L('Diseño de empaques', 'Packaging design')],
        items: [
            {
                id: 'mascokits',
                name: 'Mascokits',
                cover: '/images/identidad/covers/mascokits.webp',
                device: 'frame',
                kind: L('Logotipo, animación y empaque', 'Logo, animation and packaging'),
                summary: L('Marca y empaque para kits de mascotas', 'Brand and packaging for pet kits'),
                video: {
                    src: '/videos/mascokits.mp4',
                    poster: '/videos/mascokits-portada.jpg',
                    caption: L('Mascokits: animación de la aparición del logotipo', 'Mascokits: animated logotype reveal')
                },
                shots: [
                    { src: '/images/Gemini_Generated_Image_gpudthgpudthgpud.webp', caption: L('Mascokits: empaque y aplicación de marca', 'Mascokits: packaging and brand application') },
                    { src: '/images/grafico-identidad-visual.webp', caption: L('Mascokits: logotipo', 'Mascokits: logotype') },
                    { src: '/images/identidad/mascokits-variantes.webp', caption: L('Mascokits: variantes del logotipo en verde, violeta y sobre fondo de color', 'Mascokits: logotype variants in green, violet and on a color background') }
                ],
                description: L(
                    'Identidad de Mascokits: logotipo con sus variantes de color, una animación de su aparición y el diseño de la estructura y la gráfica del empaque, que bajó los costos de material y agilizó el ensamble.',
                    'Mascokits identity: a logotype with its color variants, an animated reveal and the design of the packaging structure and graphics, which lowered material costs and sped up assembly.'
                ),
                detailsTitle: L('Mascokits: qué incluye', 'Mascokits: what it includes'),
                details: [
                    L('Logotipo y variantes de color', 'Logotype and color variants'),
                    L('Animación del logotipo', 'Logotype animation'),
                    L('Estructura y gráfica del empaque, con menos material y ensamble más rápido', 'Packaging structure and graphics, with less material and faster assembly')
                ],
                links: dr
            },
            {
                id: 'tus-cajas',
                name: 'Tus Cajas',
                cover: '/images/identidad/covers/tuscajas.webp',
                device: 'frame',
                kind: L('Isotipo y exploración de marca', 'Brand mark and exploration'),
                summary: L('Un hexágono con forma de caja y corazón', 'A box-shaped hexagon with a heart'),
                shots: [
                    { src: '/images/identidad/tuscajas-isotipo.webp', caption: L('Tus Cajas: isotipo y su construcción a partir de formas hexagonales', 'Tus Cajas: brand mark and how it is built from hexagonal shapes') },
                    { src: '/images/grafico-estrategia-contenido.webp', caption: L('Exploración de marca: isotipo hexagonal y variaciones de línea', 'Brand exploration: hexagonal mark and line variations') }
                ],
                description: L(
                    'Isotipo para Tus Cajas pensado para atraer la atención de los compradores: un hexágono que hace referencia a una caja, con un corazón al centro, construido a partir de varias formas hexagonales.',
                    'Brand mark for Tus Cajas designed to catch buyers\' attention: a hexagon that refers to a box, with a heart at the center, built from several hexagonal shapes.'
                ),
                detailsTitle: L('Tus Cajas: qué incluye', 'Tus Cajas: what it includes'),
                details: [
                    L('Isotipo y explicación de su construcción', 'Brand mark and an explanation of how it is built'),
                    L('Variaciones de línea y de color', 'Line and color variations')
                ],
                links: dr
            },
            {
                id: 'creat3d',
                name: 'Creat3D',
                cover: '/images/identidad/covers/creat3d.webp',
                device: 'frame',
                kind: L('Identidad y portafolio de un estudio de diseño y arquitectura', 'Identity and portfolio of a design and architecture studio'),
                summary: L('Marca y portafolio de Diseño y Arquitectura', 'Brand and portfolio for Design and Architecture'),
                shots: [
                    { src: '/images/identidad/creat3d-portafolio.webp', caption: L('Creat3D: portada del portafolio con el logotipo del estudio', 'Creat3D: portfolio cover with the studio logo') },
                    { src: '/images/grafico-creat3d-branding.webp', caption: L('Creat3D Diseño y Arquitectura: portafolio', 'Creat3D Design and Architecture: portfolio') }
                ],
                description: L(
                    'Identidad y portafolio de Creat3D, un estudio de diseño y arquitectura: el logotipo, su aplicación en la presentación corporativa y la portada del portafolio que muestra el trabajo del estudio.',
                    'Identity and portfolio of Creat3D, a design and architecture studio: the logo, its use in the corporate presentation and the portfolio cover showing the studio\'s work.'
                ),
                detailsTitle: L('Creat3D: qué incluye', 'Creat3D: what it includes'),
                details: [
                    L('Logotipo del estudio y su aplicación', 'Studio logo and its application'),
                    L('Portafolio y presentaciones corporativas', 'Portfolio and corporate presentations')
                ],
                links: dr
            },
            {
                id: 'novus',
                name: 'Novus',
                cover: '/images/identidad/covers/novus.webp',
                device: 'frame',
                kind: L('Logotipo · Novus Creadores', 'Logo · Novus Creadores'),
                summary: L('Tipografía moderna con líneas limpias', 'Modern typography with clean lines'),
                shots: [
                    { src: '/images/identidad/novus-logotipo.webp', caption: L('Novus: el logotipo, con tipografía sans-serif y líneas limpias', 'Novus: the logo, in a sans-serif typeface with clean lines') }
                ],
                description: L(
                    'Logotipo para Novus Creadores: el nombre en una tipografía moderna y elegante, con líneas limpias que transmiten profesionalismo y una identidad innovadora.',
                    'Logo for Novus Creadores: the name in a modern, elegant typeface, with clean lines that convey professionalism and an innovative identity.'
                ),
                detailsTitle: L('Novus: qué incluye', 'Novus: what it includes'),
                details: [
                    L('Logotipo con su explicación de diseño', 'Logo with its design rationale')
                ],
                links: dr
            },
            {
                id: 'psicosensum-marca',
                name: 'Psicosensum',
                cover: '/images/identidad/covers/psicosensum.webp',
                device: 'frame',
                kind: L('Manual de marca', 'Brand guidelines'),
                summary: L('Manual de marca con el búho como emblema', 'Brand guidelines with the owl emblem'),
                shots: [
                    { src: '/images/identidad/psicosensum-manual.webp', caption: L('Psicosensum: portada del manual de marca', 'Psicosensum: cover of the brand guidelines') }
                ],
                description: L(
                    'Manual de marca de Psicosensum, la clínica psicológica cuyo espacio también diseñé: reúne el emblema del búho y las reglas para usar la marca.',
                    'Brand guidelines for Psicosensum, the psychology clinic whose space I also designed: they gather the owl emblem and the rules for using the brand.'
                ),
                detailsTitle: L('Psicosensum: qué incluye', 'Psicosensum: what it includes'),
                details: [
                    L('Manual de marca con el emblema y su uso', 'Brand guidelines with the emblem and its use'),
                    L('Coherencia con el diseño interior de la clínica', 'Consistency with the clinic\'s interior design')
                ],
                links: dr
            },
            {
                id: 'alimentos-julis',
                name: 'Alimentos Julis',
                cover: '/images/identidad/covers/julis.webp',
                device: 'frame',
                kind: L('Logotipo', 'Logo'),
                summary: L('Marca de alimentos con color cálido', 'Food brand in a warm color'),
                shots: [
                    { src: '/images/identidad/julis-logo.webp', caption: L('Alimentos Julis: logotipo en blanco sobre fondo naranja', 'Alimentos Julis: white logo on an orange background') }
                ],
                description: L(
                    'Logotipo para Alimentos Julis: un nombre en tipografía gruesa y redondeada sobre un naranja cálido, con una hoja integrada en la letra "O".',
                    'Logo for Alimentos Julis: a name in a bold, rounded typeface on a warm orange, with a leaf built into the letter "O".'
                ),
                detailsTitle: L('Alimentos Julis: qué incluye', 'Alimentos Julis: what it includes'),
                details: [
                    L('Logotipo y su versión en negativo sobre color', 'Logo and its reversed version on color')
                ],
                links: dr
            }
        ]
    };
};
