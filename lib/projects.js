export const getProjects = (language) => {
    const isEn = language === 'en';
    return [
        {
            accent: 'software',
            slug: 'padbox',
            category: isEn ? 'WINDOWS APPS / SOFTWARE DEVELOPMENT' : 'APPS PARA WINDOWS / DESARROLLO DE SOFTWARE',
            title: isEn
                ? 'Windows apps: PadBox, Pegalo, PDFholic and KROMA'
                : 'Apps para Windows: PadBox, Pegalo, PDFholic y KROMA',
            badge: isEn ? 'On the Microsoft Store' : 'En Microsoft Store',
            year: '2026',
            image: '/images/padbox-escritorio.webp',
            images: ['/images/padbox-escritorio.webp', '/images/padbox-musica.webp', '/images/padbox-oficina.webp', '/images/padbox-drum-pad.webp'],
            video: {
                src: '/padbox/padbox-promo.mp4',
                poster: '/padbox/padbox-promo-portada.jpg',
                caption: isEn ? 'PadBox in 30 seconds: motion graphics with music made from the app’s own sounds' : 'PadBox en 30 segundos: motion graphics con música hecha con los sonidos de la app'
            },
            captions: isEn
                ? ['PadBox on the desktop: Office mode with Windows shortcuts on 16 pads', 'Music mode: instruments, rhythms and loops', 'Office mode: shortcuts for Windows, OBS, Photoshop and the browser', 'Drum-pad mode with original synthesized sounds']
                : ['PadBox en el escritorio: modo Oficina con atajos de Windows en 16 pads', 'Modo Música: instrumentos, ritmos y bucles', 'Modo Oficina: atajos de Windows, OBS, Photoshop y navegador', 'Modo drum pad con sonidos originales sintetizados'],
            highlights: isEn ? [
                { value: '4', label: 'desktop apps for Windows' },
                { value: '3', label: 'published on the Microsoft Store' },
                { value: '13', label: 'music presets in PadBox' }
            ] : [
                { value: '4', label: 'apps de escritorio para Windows' },
                { value: '3', label: 'publicadas en Microsoft Store' },
                { value: '13', label: 'presets musicales en PadBox' }
            ],
            description: isEn
                ? 'Desktop software I design and build end to end, from the interaction model and visual design to the code. PadBox, published on the Microsoft Store, turns any MIDI pad controller into a musical instrument and a shortcut panel, with its own audio engine and RGB lighting control. Pegalo is a smart clipboard manager, PDFholic is a PDF editor that works offline and KROMA is a tool for producing ad pieces with AI.'
                : 'Software de escritorio que diseño y desarrollo de principio a fin, desde el modelo de interacción y el diseño visual hasta el código. PadBox, publicada en Microsoft Store, convierte cualquier controlador MIDI de pads en un instrumento musical y en un panel de atajos, con un motor de audio propio y control de las luces RGB. Pegalo es un gestor inteligente de portapapeles, PDFholic es un editor de PDF que funciona sin conexión y KROMA es una herramienta para producir piezas publicitarias con IA.',
            detailsTitle: isEn ? 'PadBox: what it does' : 'PadBox: qué hace',
            details: isEn ? [
                'Two modes on one pad: Music (rhythms, instruments, loops) and Office (Windows, OBS, Photoshop and browser shortcuts)',
                'Thirteen music presets with looped rhythms, instruments, keys and drum kits',
                'Drum-pad style mode with original synthesized sounds and loops that start in sync',
                'Drag-and-drop custom sounds (mp3, wav) onto any pad',
                'Tested on the M-VAVE SMC-PAD Pocket, with untested profiles for other M-VAVE, Akai and Novation models and pad detection for other MIDI controllers',
                'Pad colors on the device matched to each preset and grouped by function'
            ] : [
                'Dos modos en un solo pad: Música (ritmos, instrumentos, bucles) y Oficina (atajos de Windows, OBS, Photoshop y navegador)',
                'Trece presets musicales con ritmos en bucle, instrumentos, tonalidades y baterías',
                'Modo estilo drum pad con sonidos originales sintetizados y bucles que entran sincronizados',
                'Sonidos propios (mp3, wav) arrastrándolos sobre cualquier pad',
                'Probado con el M-VAVE SMC-PAD Pocket, con perfiles sin probar para otros modelos de M-VAVE, Akai y Novation y detección de pads para otros controladores MIDI',
                'Colores de los pads en el aparato según el preset y agrupados por función'
            ],
            technologies: ['C# / .NET', 'Windows Forms', 'MIDI y SysEx', isEn ? 'Audio synthesis' : 'Síntesis de audio', 'UX/UI'],
            links: [
                { label: isEn ? 'Get it on the Microsoft Store' : 'Consíguelo en Microsoft Store', href: 'https://apps.microsoft.com/detail/9N7H11FB7SL7?cid=portafolio', primary: true },
                { label: isEn ? 'Download page' : 'Página de descarga', href: 'https://yekam97.github.io/padbox/' },
                { label: isEn ? 'Source code on GitHub' : 'Código en GitHub', href: 'https://github.com/yekam97/PadBox' }
            ],
            apps: [
                {
                    name: 'Pegalo',
                    image: isEn ? '/images/pegalo-panel-en.webp' : '/images/pegalo-panel-es.webp',
                    kind: isEn ? 'Smart clipboard manager for Windows 11' : 'Gestor inteligente de portapapeles para Windows 11',
                    status: isEn ? 'On the Microsoft Store' : 'En Microsoft Store',
                    description: isEn
                        ? 'Everything you copy or drag is saved, encrypted on your PC and ready to paste with Ctrl+Shift+V. It keeps every format of each copy, including editable Illustrator and Photoshop vectors, and it works offline.'
                        : 'Todo lo que copias o arrastras queda guardado, cifrado en tu equipo y listo para pegar con Ctrl+Shift+V. Conserva todos los formatos de cada copia, incluidos los vectores editables de Illustrator y Photoshop, y funciona sin conexión.',
                    points: isEn
                        ? ['Quick panel with instant search and filters by type, app and date', 'Collections by project or client, tags and local OCR to find text inside screenshots', 'Floating drop zone, paste without formatting and passwords never stored']
                        : ['Panel rápido con búsqueda instantánea y filtros por tipo, aplicación y fecha', 'Colecciones por proyecto o cliente, etiquetas y OCR local para encontrar texto dentro de capturas', 'Zona flotante para arrastrar, pegar sin formato y claves que nunca se guardan'],
                    technologies: ['C# / .NET 8', 'WinUI 3', 'SQLite', 'AES-256', 'UX/UI'],
                    links: [{ label: isEn ? 'Get it on the Microsoft Store' : 'Consíguela en Microsoft Store', href: 'https://apps.microsoft.com/detail/9NLFXJS4D47K?cid=portafolio' }]
                },
                {
                    name: 'PDFholic',
                    image: isEn ? '/images/pdfholic-inicio-en.webp' : '/images/pdfholic-inicio-es.webp',
                    kind: isEn ? 'Private, offline PDF editor for Windows' : 'Editor de PDF privado y sin conexión para Windows',
                    status: isEn ? 'On the Microsoft Store' : 'En Microsoft Store',
                    description: isEn
                        ? 'Edit, compress, convert, sign and protect PDFs without uploading them anywhere: everything happens on your PC. It is free, with no ads, accounts or watermarks.'
                        : 'Edita, comprime, convierte, firma y protege tus PDF sin subirlos a ningún sitio: todo ocurre en tu equipo. Es gratis, sin anuncios, cuentas ni marcas de agua.',
                    points: isEn
                        ? ['Page editor with text, images, hand signature, notes and real redaction', 'PDF to Word and Word to PDF, merge, split, compress and OCR for scans', 'Recipes, batches and watched folders that process every new PDF on their own']
                        : ['Editor de páginas con texto, imágenes, firma a mano, notas y censura real', 'PDF a Word y Word a PDF, unir, dividir, comprimir y OCR para escaneos', 'Recetas, lotes y carpetas vigiladas que procesan solos cada PDF nuevo'],
                    technologies: ['C# / .NET 8', 'WinUI 3', 'OCR', 'AES-256', 'UX/UI'],
                    links: [{ label: isEn ? 'Get it on the Microsoft Store' : 'Consíguela en Microsoft Store', href: 'https://apps.microsoft.com/detail/9N3CWJZ5Z9LL?cid=portafolio' }]
                },
                {
                    name: 'KROMA',
                    image: '/images/kroma-icono.webp',
                    kind: isEn ? 'AI tool for agencies and creative teams' : 'Herramienta con IA para agencias y equipos creativos',
                    status: isEn ? 'In development' : 'En desarrollo',
                    description: isEn
                        ? 'Desktop app (formerly Studio AI) to produce ad pieces for several brands with each brand’s data kept apart. It combines AI text and image generation, a verifier that reads each result and a monthly plan with cost control.'
                        : 'App de escritorio (antes Studio AI) para producir piezas publicitarias de varias marcas con los datos de cada una separados. Combina generación de texto e imagen con IA, un verificador que lee cada resultado y un plan del mes con control de gasto.',
                    points: isEn
                        ? ['Text with Claude Code and images with the provider you pick: Gemini, OpenAI, FLUX or local ComfyUI', 'Text-first flow: you review the copy before any image is paid for', 'Brand library, client approval sheet in PDF, video rendered locally and monthly budget']
                        : ['Texto con Claude Code e imágenes con el proveedor que elijas: Gemini, OpenAI, FLUX o ComfyUI local', 'Primero el texto: revisas lo escrito antes de pagar cualquier imagen', 'Biblioteca de marca, hoja de aprobación del cliente en PDF, video renderizado en local y presupuesto mensual'],
                    technologies: ['Electron', 'React', 'TypeScript', isEn ? 'AI APIs' : 'APIs de IA', 'FFmpeg']
                }
            ]
        },
        {
            accent: 'industrial',
            slug: 'diseno-industrial',
            category: isEn ? 'INDUSTRIAL DESIGN / INTERIOR DESIGN' : 'DISEÑO INDUSTRIAL / DISEÑO DE INTERIORES',
            title: isEn
                ? 'Design and development of spaces and products'
                : 'Diseño y desarrollo de espacios y productos',
            year: '2021 – 2025',
            image: '/images/industrial-remodelacion-departamento.webp',
            images: ['/images/industrial-remodelacion-departamento.webp', '/images/industrial-locales-creat3d.webp', '/images/industrial-cabaña-mazamitla.webp'],
            video: {
                src: '/videos/bosques.mp4',
                poster: '/videos/bosques-portada.jpg',
                caption: isEn ? 'Bosques de Ponderosa (Tunja – Boyacá): animated walkthrough of the remodeled apartment' : 'Bosques de Ponderosa (Tunja – Boyacá): recorrido animado del apartamento remodelado'
            },
            captions: isEn
                ? ['Apartment remodeling: Bosques de Ponderosa', 'Psicosensum psychology clinic, Tunja – Boyacá: reception design', 'MOARQ single-family house, Moniquirá – Boyacá: technical package']
                : ['Remodelación de apartamento: Bosques de Ponderosa', 'Clínica psicológica Psicosensum, Tunja – Boyacá: diseño de la recepción', 'Vivienda unifamiliar MOARQ, Moniquirá – Boyacá: parte técnica'],
            highlights: isEn ? [
                { value: '50+', label: 'photorealistic renders' },
                { value: '+25%', label: 'project approval rate' },
                { value: '12+', label: '3D CAD models' }
            ] : [
                { value: '50+', label: 'renders fotorrealistas' },
                { value: '+25%', label: 'tasa de aprobación de proyectos' },
                { value: '12+', label: 'modelos 3D CAD' }
            ],
            description: isEn
                ? 'Development of industrial design and interior design projects focused on functionality, aesthetics and space optimization. Creation of customized solutions for commercial, residential spaces and furniture, integrating 3D modeling, visualization and conceptual development.'
                : 'Desarrollo de proyectos de diseño industrial y diseño interior enfocados en funcionalidad, estética y optimización de espacios. Creación de soluciones personalizadas para espacios comerciales, residenciales y mobiliario, integrando modelado 3D, visualización y desarrollo conceptual.',
            details: isEn ? [
                'Furniture design and functional elements',
                'Interior space remodeling and distribution',
                'Design concept development for commercial spaces',
                'Project modeling and visualization for clients',
                'Prototyping and product development',
                'Photorealistic renders and visual resources for architectural projects',
                'Modular grain silo prototypes, with structural analysis and 3D CAD models',
                'Advertising inflatables and pneumatic structures adapted to manufacturing requirements'
            ] : [
                'Diseño de mobiliario y elementos funcionales',
                'Remodelación y distribución de espacios interiores',
                'Desarrollo de conceptos de diseño para espacios comerciales',
                'Modelado y visualización de proyectos para clientes',
                'Prototipado y desarrollo de productos',
                'Renders fotorrealistas y recursos visuales para proyectos de arquitectura',
                'Prototipos de silos modulares para granos, con análisis estructural y modelos 3D CAD',
                'Inflables publicitarios y estructuras neumáticas adaptados a requerimientos de fabricación'
            ],
            technologies: ['Diseño 3D', 'Renderizado', 'CAD', 'Modelado paramétrico', isEn ? 'Prototyping' : 'Prototipado']
        },
        {
            accent: 'uxui',
            slug: 'plataformas-digitales',
            category: isEn ? 'UX/UI DESIGN AND WEB DEVELOPMENT' : 'DISEÑO UX / UI Y DESARROLLO WEB',
            title: isEn
                ? 'Design and development of digital platforms'
                : 'Diseño y desarrollo de plataformas digitales',
            year: '2022 – 2025',
            image: '/images/ux-plataforma-panel-rendimiento.jpg',
            images: ['/images/ux-plataforma-panel-rendimiento.jpg', '/images/ux-app-vendedores-ambulantes.webp', '/images/ux-dashboard-biofabricas.webp'],
            video: {
                src: '/videos/briolight.mp4',
                poster: '/videos/briolight-portada.jpg',
                caption: isEn ? 'Brio Light management portal: price list, quoting tool, quote history, order tracking and administration' : 'Portal de gestión Brio Light: lista de precios, cotizador, historial, seguimiento de pedidos y administración'
            },
            captions: isEn
                ? ['Performance overview panel: products, quotes and sales at a glance', 'Mobile app concept: splash screen, catalog and navigation menu', 'Online store concept (CodeStyle): product page and cart']
                : ['Panel de resumen de rendimiento: productos, cotizaciones y ventas de un vistazo', 'Concepto de app móvil: pantalla de inicio, catálogo y menú de navegación', 'Concepto de tienda en línea (CodeStyle): ficha de producto y carrito'],
            highlights: isEn ? [
                { value: '1,600+', label: 'references in a real-time quoting tool' },
                { value: '−50%', label: 'quoting and dispatch errors' },
                { value: '3', label: 'clicks to reach graduate services' }
            ] : [
                { value: '1.600+', label: 'referencias en un cotizador en tiempo real' },
                { value: '−50%', label: 'errores de cotización y despacho' },
                { value: '3', label: 'clics para llegar a los trámites de egresados' }
            ],
            description: isEn
                ? 'Interface design and development of web applications focused on user experience, functionality and accessibility. Participation in conceptualization, visual design, information architecture and development of digital platforms for companies and technology projects.'
                : 'Diseño de interfaces y desarrollo de aplicaciones web enfocadas en experiencia de usuario, funcionalidad y accesibilidad. Participación en la conceptualización, diseño visual, arquitectura de información y desarrollo de plataformas digitales para empresas y proyectos tecnológicos.',
            details: isEn ? [
                'User experience (UX) design',
                'Interface (UI) design for web applications',
                'Development and customization of web platforms',
                'Design of admin panels and multi-user systems',
                'Prototyping and user experience testing',
                'Brio Light management portal: always-up-to-date price list, quoting tool with edit mode and PDF export, quote history, order tracking and an admin area with Excel inventory',
                'Web platform with automatic quoting tool, user system and real-time price list, replacing updates every 2-3 months',
                'Institutional website with its architecture and content organized across 5+ service areas',
                '6+ digital solutions (UX/UI) developed within interdisciplinary teams'
            ] : [
                'Diseño de experiencia de usuario (UX)',
                'Diseño de interfaces (UI) para aplicaciones web',
                'Desarrollo y personalización de plataformas web',
                'Diseño de paneles administrativos y sistemas multiusuario',
                'Prototipado y pruebas de experiencia de usuario',
                'Portal de gestión Brio Light: lista de precios siempre al día, cotizador con modo edición y PDF, historial de cotizaciones, seguimiento de pedidos y administración con inventario en Excel',
                'Plataforma web con cotizador automático, sistema de usuarios y lista de precios en tiempo real, en lugar de actualizaciones cada 2-3 meses',
                'Sitio web institucional con su arquitectura y contenidos organizados para más de 5 áreas de servicio',
                'Más de 6 soluciones digitales (UX/UI) desarrolladas en equipos interdisciplinarios'
            ],
            technologies: ['Figma', 'Diseño de interfaces', 'Desarrollo web', 'Prototipado digital', 'HTML y JavaScript', 'Vercel / Firestore', 'Wix']
        },
        {
            accent: 'branding',
            slug: 'identidad-visual',
            category: isEn ? 'GRAPHIC DESIGN AND BRANDING' : 'DISEÑO GRÁFICO Y BRANDING',
            title: isEn
                ? 'Development of visual identity and graphic communication'
                : 'Desarrollo de identidad visual y comunicación gráfica',
            year: '2021 – 2025',
            image: '/images/Gemini_Generated_Image_gpudthgpudthgpud.webp',
            images: ['/images/Gemini_Generated_Image_gpudthgpudthgpud.webp', '/images/grafico-identidad-visual.webp', '/images/grafico-estrategia-contenido.webp', '/images/grafico-creat3d-branding.webp'],
            video: {
                src: '/videos/mascokits.mp4',
                poster: '/videos/mascokits-portada.jpg',
                caption: isEn ? 'Mascokits: animated logotype reveal' : 'Mascokits: animación de la aparición del logotipo'
            },
            captions: isEn
                ? ['Mascokits: packaging and brand application', 'Mascokits: logotype', 'Brand exploration: hexagonal mark and line variations', 'Creat3D Design and Architecture: portfolio']
                : ['Mascokits: empaque y aplicación de marca', 'Mascokits: logotipo', 'Exploración de marca: isotipo hexagonal y variaciones de línea', 'Creat3D Diseño y Arquitectura: portafolio'],
            highlights: isEn ? [
                { value: '4+', label: 'new service lines with their own identity' },
                { value: '30+', label: 'key graphic pieces' },
                { value: '8+', label: 'visual communication strategies' }
            ] : [
                { value: '4+', label: 'nuevas líneas de servicio con identidad propia' },
                { value: '30+', label: 'piezas gráficas clave' },
                { value: '8+', label: 'estrategias de comunicación visual' }
            ],
            description: isEn
                ? 'Creation of visual identities and graphic pieces for companies, startups and institutional projects. Development of brand guidelines, logo design and production of graphic material for digital and print media.'
                : 'Creación de identidades visuales y piezas gráficas para empresas, emprendimientos y proyectos institucionales. Desarrollo de manuales de marca, diseño de logotipos y producción de material gráfico para medios digitales e impresos.',
            details: isEn ? [
                'Logo design and visual identity',
                'Creation of brand guidelines',
                'Design of graphic pieces for social media',
                'Design of advertising and institutional material',
                'Adaptation of visual identity to different formats',
                'Visual storytelling to strengthen brand messaging',
                'Packaging structure and graphics, lowering material costs and speeding up assembly',
                'Corporate presentations and brand material for internal and external clients'
            ] : [
                'Diseño de logotipos e identidad visual',
                'Creación de manuales de marca',
                'Diseño de piezas gráficas para redes sociales',
                'Diseño de material publicitario e institucional',
                'Adaptación de identidad visual a diferentes formatos',
                'Storytelling visual para fortalecer el mensaje de marca',
                'Diseño de la estructura y gráfica de empaques, disminuyendo costos de material y agilizando el ensamble',
                'Presentaciones corporativas y material de marca para clientes internos y externos'
            ],
            technologies: ['Illustrator', 'Photoshop', 'Diseño editorial', 'Branding', isEn ? 'Packaging design' : 'Diseño de empaques']
        },
        {
            accent: 'mentoring',
            slug: 'mentorias',
            category: isEn ? 'MENTORING, TRAINING AND WORKSHOPS' : 'MENTORÍAS, FORMACIÓN Y TALLERES',
            title: isEn
                ? 'Training in entrepreneurship, technology and creativity'
                : 'Capacitación en emprendimiento, tecnología y creatividad',
            year: '2022 – 2025',
            image: '/images/pexels-pavel-danilyuk-6340630.webp',
            images: ['/images/pexels-pavel-danilyuk-6340630.webp'],
            video: {
                src: '/videos/capacitacion.mp4',
                poster: '/videos/capacitacion-portada.jpg',
                caption: isEn ? 'Training in entrepreneurship, technology and creativity, 2022 – 2025: the results in 20 seconds' : 'Capacitación en emprendimiento, tecnología y creatividad, 2022 – 2025: los resultados en 20 segundos'
            },
            highlights: isEn ? [
                { value: '30+', label: 'workshops and mentoring sessions' },
                { value: '50+', label: 'entrepreneurs supported' },
                { value: '120+', label: 'people trained in VR and immersive content' }
            ] : [
                { value: '30+', label: 'talleres y mentorías' },
                { value: '50+', label: 'emprendedores acompañados' },
                { value: '120+', label: 'personas capacitadas en RV y contenido inmersivo' }
            ],
            description: isEn
                ? 'Design and development of workshops and mentoring processes oriented to entrepreneurship, innovation and digital tools. Training in project creation methodologies, digital content, immersive technologies and business idea development.'
                : 'Diseño y desarrollo de talleres y procesos de mentoría orientados a emprendimiento, innovación y herramientas digitales. Formación en metodologías de creación de proyectos, contenido digital, tecnologías inmersivas y desarrollo de ideas de negocio.',
            details: isEn ? [
                'Mentoring for entrepreneurs and business model development',
                'Workshops on digital content creation and technology',
                'Training in innovation and design methodologies',
                'Training in design tools, 360° video and virtual reality',
                'Support for projects in early stages',
                'Design Thinking, Lean Startup and Canvas applied to 40+ business ideas',
                '15+ practical workshops on 360° video, virtual tours and livestreaming',
                'Coordination of interdisciplinary teams within regional business development programs'
            ] : [
                'Mentorías para emprendedores y desarrollo de modelos de negocio',
                'Talleres de creación de contenido digital y tecnología',
                'Capacitación en metodologías de innovación y diseño',
                'Formación en herramientas de diseño, video 360° y realidad virtual',
                'Acompañamiento a proyectos en etapas tempranas',
                'Design Thinking, Lean Startup y Canvas aplicados a más de 40 ideas de negocio',
                'Más de 15 talleres prácticos sobre video 360°, recorridos virtuales y transmisiones en vivo',
                'Coordinación de equipos interdisciplinarios en programas regionales de desarrollo empresarial'
            ],
            technologies: ['Metodologías de innovación', 'Herramientas de diseño digital', 'Producción audiovisual', 'Realidad virtual y contenido inmersivo']
        }
    ];
};

export const PROJECT_SLUGS = ['padbox', 'diseno-industrial', 'plataformas-digitales', 'identidad-visual', 'mentorias'];
