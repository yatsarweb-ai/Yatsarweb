export const serviceDetails = [
  {
    slug: 'paginas-web-a-medida',
    number: '01',
    title: 'Páginas web a medida',
    tagline: 'Una web con identidad propia',
    summary:
      'Diseñamos sitios web profesionales que transmiten confianza, potencian tu marca y convierten visitas en oportunidades de negocio.',
    image: '/services/paginas-web.png',
    imageAlt:
      'Diseño y desarrollo de un sitio web en un espacio de trabajo de Yatsar',
    description: [
      'Tu web es un lugar para presentar lo que hacés con claridad y darle a tu marca una presencia propia. Diseñamos una experiencia que conecta tu identidad con las personas a las que querés llegar.',
      'Organizamos el contenido, definimos la navegación y desarrollamos cada pantalla para que conocer tu negocio y contactarte sea simple, desde una computadora o un celular.',
      'El alcance se define con vos: las secciones, el contenido y las herramientas que necesita tu proyecto, con una propuesta y una cotización privadas.',
    ],
    features: [
      'Diseño adaptado a tu identidad',
      'Experiencia responsive',
      'Secciones y navegación a medida',
      'Enlaces de contacto y WhatsApp',
      'SEO técnico básico',
      'Optimización de imágenes y carga',
    ],
  },
  {
    slug: 'tiendas-online',
    number: '02',
    title: 'Tiendas online',
    tagline: 'Una experiencia pensada para vender',
    summary:
      'Creamos experiencias de compra digitales, personalizadas, intuitivas y preparadas para vender.',
    image: '/services/tiendas-online.png',
    imageAlt: 'Preparación de pedidos de una tienda de indumentaria',
    description: [
      'Transformamos tu catálogo en una experiencia de compra clara y coherente con tu marca. Desde descubrir un producto hasta completar un pedido, cada paso tiene que ser fácil de entender.',
      'Definimos la plataforma y las integraciones según tu operación. Trabajamos la presentación de productos, las categorías y el recorrido de compra para que puedas gestionar tu tienda con comodidad.',
      'Los medios de pago, los envíos y las herramientas de administración se acuerdan según las necesidades del negocio y se detallan en una cotización privada.',
    ],
    features: [
      'Diseño de tienda responsive',
      'Catálogo y categorías de productos',
      'Fichas de producto',
      'Carrito y recorrido de compra',
      'Configuración de pagos y envíos según alcance',
      'Herramientas para administrar tu tienda',
    ],
  },
  {
    slug: 'software-a-medida',
    number: '03',
    title: 'Software a medida',
    tagline: 'Herramientas que se adaptan a tu negocio',
    summary:
      'Desarrollamos sistemas ERP, CRM, paneles administrativos y herramientas adaptadas a las necesidades reales de tu negocio.',
    image: '/services/software.png',
    imageAlt: 'Equipo revisando información de gestión en una tablet',
    description: [
      'Cuando las herramientas existentes no acompañan tu forma de trabajar, una solución propia permite organizar los procesos alrededor de tu negocio.',
      'Primero entendemos qué información necesitás, quién la usa y qué tareas querés resolver. A partir de ese relevamiento definimos los módulos, los permisos y las pantallas de tu sistema.',
      'Construimos una propuesta por etapas, con funcionalidades y prioridades claras. El alcance de las integraciones, la puesta en marcha y el mantenimiento se define en la cotización privada.',
    ],
    features: [
      'Relevamiento de necesidades',
      'Módulos y flujos personalizados',
      'Paneles administrativos',
      'Roles y permisos de acceso',
      'Gestión de datos y reportes según alcance',
      'Integraciones acordadas con tus sistemas',
    ],
  },
  {
    slug: 'automatizacion-de-procesos',
    number: '04',
    title: 'Automatización y digitalización de procesos',
    tagline: 'Menos tareas repetitivas, más foco',
    summary:
      'Conectamos herramientas, reducimos tareas manuales y optimizamos las operaciones de tu empresa.',
    image: '/services/automatizacion.png',
    imageAlt: 'Equipo planificando y organizando procesos de trabajo',
    description: [
      'Revisamos cómo circula la información en tu negocio para identificar tareas repetitivas, pasos manuales y herramientas que podrían trabajar mejor juntas.',
      'Diseñamos flujos que conectan tus sistemas y ordenan el trabajo diario. Cada automatización responde a una necesidad concreta, con reglas claras y visibilidad sobre lo que sucede.',
      'Priorizamos los procesos que tiene sentido automatizar y definimos las integraciones y sus límites antes de desarrollar. La propuesta y la cotización se preparan de forma privada para tu operación.',
    ],
    features: [
      'Análisis de los procesos actuales',
      'Flujos de trabajo personalizados',
      'Conexión entre herramientas y APIs',
      'Digitalización de tareas manuales',
      'Notificaciones y seguimiento según alcance',
      'Documentación de los flujos implementados',
    ],
  },
] as const;

export type ServiceDetail = (typeof serviceDetails)[number];
