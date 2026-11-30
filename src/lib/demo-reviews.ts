// Fictional examples only. Replace with authorized, genuine feedback before
// presenting these as customer testimonials. Keep the demonstration label meanwhile.
export const demoReviews = [
  {
    name: 'Martina Pérez',
    comment:
      'La propuesta visual tiene el estilo que imaginaba. Todo se siente claro, cuidado y fácil de recorrer.',
  },
  {
    name: 'Nicolás Ramos',
    comment:
      'Me gustó poder conversar cada detalle y entender cómo iba tomando forma la web. Una experiencia muy cercana.',
  },
  {
    name: 'Camila Torres',
    comment:
      'Ahora la información está mucho más ordenada. Es sencillo encontrar los productos y consultar desde el celular.',
  },
  {
    name: 'Lucas Medina',
    comment:
      'Buscaba una presencia más profesional para mi emprendimiento. El diseño transmite justo esa idea.',
  },
  {
    name: 'Valentina Ríos',
    comment:
      'Los colores, las imágenes y los espacios funcionan muy bien juntos. Se nota el cuidado en los detalles.',
  },
  {
    name: 'Gabriel Acosta',
    comment:
      'Fue muy útil partir de lo que necesitaba el negocio y definir una solución simple, sin sumar cosas de más.',
  },
  {
    name: 'Julieta Silva',
    comment:
      'Quería una tienda que se sintiera propia y fuera cómoda de usar. La experiencia de compra quedó muy clara.',
  },
  {
    name: 'Tomás Herrera',
    comment:
      'Pude seguir el proceso y revisar las ideas antes de avanzar. Eso me dio mucha tranquilidad.',
  },
  {
    name: 'Florencia Gómez',
    comment:
      'Me encantó cómo se adaptó el diseño al teléfono. El contenido se lee bien y todo está donde lo esperás.',
  },
  {
    name: 'Matías Cabrera',
    comment:
      'El panel organiza la información de una forma mucho más práctica. Las pantallas se entienden enseguida.',
  },
  {
    name: 'Sofía Benítez',
    comment:
      'La web acompaña la identidad de mi marca sin sentirse genérica. Quedó limpia, moderna y con personalidad.',
  },
  {
    name: 'Diego Molina',
    comment:
      'La comunicación fue directa y las propuestas estuvieron bien explicadas. Siempre hubo espacio para ajustar detalles.',
  },
  {
    name: 'Lucía Fernández',
    comment:
      'Pudimos reunir lo importante en un solo lugar. Es una presentación del negocio que da gusto compartir.',
  },
  {
    name: 'Andrés Vega',
    comment:
      'Me gustó la combinación de diseño y funcionalidad. La navegación se siente natural tanto en computadora como en celular.',
  },
  {
    name: 'Paula Navarro',
    comment:
      'La idea inicial fue ganando forma paso a paso. El resultado refleja muy bien lo que quería mostrar.',
  },
].map((review, avatar) => ({ ...review, id: `demo-${avatar + 1}`, avatar }));
