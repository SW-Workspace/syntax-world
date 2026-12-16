import type { ReactNode } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/site";

// Blog posts. Add a new one at the top of its language. `author` is a team slug; `alt` is the slug of the
// same post in the other language (only if it was translated), used for hreflang and the language switch.
// `summary` is the short, direct answer shown first: it is what search engines and AI assistants quote.
export type Post = { slug: string; title: string; description: string; summary: string[]; date: string; updated?: string; author: string; alt?: string; body: ReactNode };

export const POSTS: Record<Lang, Post[]> = {
  es: [
    {
      slug: "bot-de-whatsapp-para-negocios",
      title: "Bot de WhatsApp para tu negocio: qué puede automatizar (y qué no)",
      description: "Qué tareas puede hacer un bot de WhatsApp en un negocio, cuándo no conviene, qué necesitas para empezar y cómo evitar que te bloqueen el número.",
      summary: [
        "Un bot de WhatsApp puede responder preguntas frecuentes, agendar citas, tomar pedidos y calificar clientes las 24 horas.",
        "Quejas, negociaciones y ventas complejas deben seguir en manos de una persona: el cliente siempre tiene que poder llegar a alguien en uno o dos pasos.",
        "Usa la plataforma oficial de WhatsApp Business (API de Meta); las herramientas no oficiales pueden hacer que bloqueen tu número.",
        "Empieza automatizando las cinco preguntas que más se repiten y amplía a partir de ahí.",
      ],
      date: "2026-12-16",
      author: "said-ruiz",
      body: (
        <>
          <p>Si tu negocio recibe los mismos mensajes todos los días (horarios, precios, «¿tienen disponible?»), un bot de WhatsApp puede responderlos al instante, a cualquier hora, y dejarte a ti solo las conversaciones que de verdad necesitan a una persona.</p>
          <p>Pero no todo conviene automatizarlo. Aquí va lo que sí, lo que no y lo que necesitas para empezar sin meterte en problemas.</p>

          <h2>Qué puede hacer un bot de WhatsApp</h2>
          <ul>
            <li><strong>Responder preguntas frecuentes:</strong> horarios, ubicación, precios, métodos de pago, tiempos de envío.</li>
            <li><strong>Agendar citas</strong> y mandar recordatorios para que la gente no falte.</li>
            <li><strong>Tomar pedidos o reservas</strong> con los datos ya ordenados, sin ir copiando de un chat a una libreta.</li>
            <li><strong>Calificar clientes potenciales:</strong> preguntar qué necesitan y pasarlos a ventas con todo el contexto.</li>
            <li><strong>Informar el estado de un pedido</strong> consultando directamente tu sistema.</li>
            <li><strong>Pasar la conversación a una persona</strong> cuando hace falta, sin que el cliente tenga que repetir todo.</li>
          </ul>

          <h2>Lo que un bot no debería hacer</h2>
          <p>Quejas delicadas, negociaciones o ventas con muchas variables siguen siendo trabajo de personas. Un bot que no deja hablar con alguien de carne y hueso espanta clientes más rápido de lo que los atiende.</p>
          <p>La regla que usamos siempre: <strong>el cliente debe poder llegar a una persona en uno o dos pasos.</strong></p>

          <h2>Bot de menú o bot con inteligencia artificial</h2>
          <p>Hay dos grandes tipos, y muchas veces la mejor opción es mezclarlos:</p>
          <ul>
            <li><strong>Bot de menú (reglas):</strong> el cliente elige entre opciones. Es predecible, barato de mantener y perfecto para reservas o pedidos.</li>
            <li><strong>Bot con IA:</strong> entiende lo que el cliente escribe con sus propias palabras. Se siente más natural, pero necesita límites claros: responder solo con la información de tu negocio y no inventar precios ni promesas.</li>
          </ul>

          <h2>Lo que necesitas para empezar</h2>
          <ul>
            <li><strong>Un número para el bot.</strong> Lo ideal es uno dedicado al negocio.</li>
            <li><strong>La plataforma oficial de WhatsApp Business (la API de Meta)</strong>, ya sea directamente con Meta o a través de un proveedor, y una cuenta de Meta Business.</li>
            <li><strong>La información que el bot debe saber:</strong> preguntas frecuentes, precios, horarios y políticas.</li>
            <li><strong>Dónde van a parar los datos:</strong> una hoja de cálculo, tu CRM, tu correo o tu calendario.</li>
          </ul>
          <p>Sobre el costo: Meta cobra por los mensajes de plantilla que envía el negocio, según el tipo de mensaje y el país. Responder a un cliente que te escribió hace poco suele costar mucho menos o nada. Revisa la tabla de precios vigente de Meta antes de hacer números, porque cambia de vez en cuando.</p>

          <h2>Cuidado con los atajos</h2>
          <p>Hay herramientas que automatizan WhatsApp «normal» conectándose como si fueran WhatsApp Web. Son baratas y rápidas, pero van contra las condiciones de WhatsApp y <strong>pueden hacer que bloqueen tu número</strong>. Si ese número es el de tu negocio, el ahorro sale muy caro.</p>

          <h2>¿Por dónde empezar?</h2>
          <p>Revisa los chats de la última semana y apunta las cinco preguntas que más se repiten. Empieza automatizando solo eso, mide cuántas conversaciones resuelve el bot sin ayuda y amplía a partir de ahí.</p>
          <p>En Syntax World <Link href="/servicios/bots-automatizacion-e-ia">hacemos bots para WhatsApp, Discord y Telegram</Link>, y los conectamos con lo que ya usas. Si quieres saber qué se podría automatizar en tu caso, te lo decimos en una llamada gratis de 30 minutos.</p>
        </>
      ),
    },
    {
      slug: "cuanto-cuesta-una-pagina-web",
      alt: "how-much-does-a-website-cost",
      title: "¿Cuánto cuesta una página web a medida? Lo que de verdad cambia el precio",
      description: "Qué influye en el precio de una página web a medida, los costos que no siempre aparecen en el presupuesto y qué preguntar antes de contratar.",
      summary: [
        "El precio de una web a medida depende sobre todo de qué tiene que hacer (reservas, pagos, área de clientes), del diseño, del número de páginas, de las integraciones y de los idiomas.",
        "Pregunta siempre por los costos que no suelen aparecer: dominio, hosting, licencias, comisiones y mantenimiento.",
        "Pide un precio cerrado y por escrito, avances que puedas probar cada semana y el dominio a tu nombre.",
        "En Syntax World los proyectos empiezan desde 300 USD, con precio cerrado tras una llamada gratis de 30 minutos.",
      ],
      date: "2026-12-16",
      author: "said-ruiz",
      body: (
        <>
          <p>La respuesta corta es «depende», pero no depende de cualquier cosa. Hay unas pocas decisiones que mueven el precio de una web, y si las conoces antes de pedir presupuesto vas a poder comparar propuestas con criterio, y no solo por la cifra final.</p>

          <h2>Lo que más mueve el precio</h2>
          <h3>1. Qué tiene que hacer la web</h3>
          <p>Una web informativa (quiénes son, qué ofrecen, cómo contactarlos) no tiene nada que ver con una que acepta reservas, cobra pagos, tiene un área de clientes o un panel para editar el contenido. Cada funcionalidad es trabajo de diseño, de programación y de pruebas.</p>

          <h3>2. Diseño a medida o plantilla</h3>
          <p>Una plantilla es más barata y rápida, pero tu web se va a parecer a muchas otras. Un diseño a medida se piensa para tu marca y para lo que tu cliente necesita encontrar, y suele convertir mejor.</p>

          <h3>3. Cuántas páginas y quién pone el contenido</h3>
          <p>No es lo mismo una sola página que veinte. Y si los textos y las fotos no existen todavía, alguien tiene que escribirlos o producirlos.</p>

          <h3>4. Integraciones</h3>
          <p>WhatsApp, pasarelas de pago, Google Calendar, tu CRM, automatizaciones que mandan correos solas… Cada conexión con otro sistema suma trabajo, aunque también suele ahorrarte horas cada semana.</p>

          <h3>5. Idiomas</h3>
          <p>Cada idioma extra significa más contenido que traducir, revisar y mantener.</p>

          <h3>6. Lo que pasa después del lanzamiento</h3>
          <p>Dominio, hosting, actualizaciones, copias de seguridad y cambios futuros. Conviene saber desde el principio quién se encarga de cada cosa.</p>

          <h2>Costos que a veces no aparecen en el presupuesto</h2>
          <ul>
            <li><strong>Dominio:</strong> se renueva cada año.</li>
            <li><strong>Hosting:</strong> según el tipo de web puede ser gratuito o tener un costo mensual.</li>
            <li><strong>Licencias:</strong> plantillas premium, plugins o servicios de pago.</li>
            <li><strong>Comisiones:</strong> las pasarelas de pago cobran un porcentaje por venta.</li>
            <li><strong>Mantenimiento:</strong> cambios y actualizaciones después de la entrega.</li>
          </ul>

          <h2>Preguntas que deberías hacer antes de contratar</h2>
          <ul>
            <li>¿El precio es cerrado y está por escrito? ¿Qué pasa si cambia el alcance?</li>
            <li>¿Qué incluye exactamente y qué no?</li>
            <li>¿Cuándo es la entrega y cada cuánto voy a ver avances?</li>
            <li>¿A nombre de quién quedan el dominio y las cuentas? (La respuesta correcta es: a tu nombre.)</li>
            <li>¿Con quién voy a hablar durante el proyecto?</li>
            <li>¿Qué pasa si algo falla después del lanzamiento?</li>
          </ul>

          <h2>Señales de alerta</h2>
          <ul>
            <li>Te dan un precio sin haber entendido tu negocio.</li>
            <li>No hay nada por escrito.</li>
            <li>Pasan semanas sin que puedas ver ni probar nada.</li>
            <li>El dominio queda a nombre de la agencia.</li>
          </ul>

          <h2>Cómo lo hacemos en Syntax World</h2>
          <p>Empezamos con una llamada gratis de 30 minutos en la que nos cuentas qué necesitas. Después recibes el alcance, el plazo y un <strong>precio cerrado por escrito</strong>; nuestros proyectos empiezan desde 300 USD. Cada semana te mandamos un enlace para que veas y pruebes el avance, y nos encargamos de todo: código, despliegue y dominio. <Link href="/servicios/desarrollo-web-y-apps">Así es nuestro servicio de desarrollo web y de apps</Link>.</p>
        </>
      ),
    },
  ],
  en: [
    {
      slug: "how-much-does-a-website-cost",
      alt: "cuanto-cuesta-una-pagina-web",
      title: "How much does a custom website cost? What actually changes the price",
      description: "What drives the price of a custom website, the costs that don't always show up in the quote, and what to ask before you hire someone.",
      summary: [
        "The price of a custom website depends mostly on what it has to do (bookings, payments, client area), the design, the number of pages, integrations and languages.",
        "Always ask about costs that rarely show up in the quote: domain, hosting, licences, fees and maintenance.",
        "Ask for a fixed price in writing, progress you can try every week and the domain registered to you.",
        "At Syntax World, projects start from 300 USD, with a fixed price after a free 30-minute call.",
      ],
      date: "2026-12-16",
      author: "said-ruiz",
      body: (
        <>
          <p>The short answer is “it depends”, but it doesn’t depend on just anything. A handful of decisions drive the price of a website, and if you know them before asking for quotes you’ll be able to compare proposals properly, not just by the final number.</p>

          <h2>What moves the price the most</h2>
          <h3>1. What the website has to do</h3>
          <p>An informational site (who you are, what you offer, how to reach you) is nothing like one that takes bookings, accepts payments, has a client area or an admin panel to edit content. Every feature means design, development and testing work.</p>

          <h3>2. Custom design or a template</h3>
          <p>A template is cheaper and faster, but your site will look like many others. A custom design is built around your brand and what your customers need to find, and it usually converts better.</p>

          <h3>3. How many pages, and who provides the content</h3>
          <p>One page is not twenty. And if the copy and photos don’t exist yet, someone has to write or produce them.</p>

          <h3>4. Integrations</h3>
          <p>WhatsApp, payment gateways, Google Calendar, your CRM, automations that send emails on their own… Every connection to another system adds work, though it often saves you hours every week.</p>

          <h3>5. Languages</h3>
          <p>Every extra language means more content to translate, review and maintain.</p>

          <h3>6. What happens after launch</h3>
          <p>Domain, hosting, updates, backups and future changes. It pays to know from day one who takes care of each.</p>

          <h2>Costs that don’t always show up in the quote</h2>
          <ul>
            <li><strong>Domain:</strong> renewed every year.</li>
            <li><strong>Hosting:</strong> depending on the site, free or a monthly fee.</li>
            <li><strong>Licences:</strong> premium templates, plugins or paid services.</li>
            <li><strong>Fees:</strong> payment gateways take a percentage of each sale.</li>
            <li><strong>Maintenance:</strong> changes and updates after delivery.</li>
          </ul>

          <h2>Questions to ask before you hire</h2>
          <ul>
            <li>Is the price fixed and in writing? What happens if the scope changes?</li>
            <li>What exactly is included, and what isn’t?</li>
            <li>When is delivery, and how often will I see progress?</li>
            <li>Whose name are the domain and accounts under? (The right answer: yours.)</li>
            <li>Who will I be talking to during the project?</li>
            <li>What happens if something breaks after launch?</li>
          </ul>

          <h2>Red flags</h2>
          <ul>
            <li>You get a price before they understand your business.</li>
            <li>Nothing is in writing.</li>
            <li>Weeks go by without anything you can see or try.</li>
            <li>The domain is registered to the agency.</li>
          </ul>

          <h2>How we do it at Syntax World</h2>
          <p>We start with a free 30-minute call where you tell us what you need. Then you get the scope, the timeline and a <strong>fixed price in writing</strong>; our projects start from 300 USD. Every week we send you a link so you can see and try the progress, and we handle everything: code, deployment and domain. <Link href="/en/services/web-and-app-development">Here’s how our web and app development service works</Link>.</p>
        </>
      ),
    },
  ],
};
