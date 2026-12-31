// Copy for the booking assistant (es / en)
export const T = {
  es: {
    launcher: "Agendar con syntax-ai",
    hi: "Hola, soy syntax-ai. Te ayudo a reservar tu revisión básica de seguridad (30 min, gratis) o a resolver dudas rápidas. ¿Qué necesitas?",
    o_review: "Revisión de seguridad gratis", o_book: "Agendar una llamada", o_serv: "¿Qué hacen?", o_price: "¿Cuánto cuesta?", o_learn: "Quiero aprender", o_human: "Hablar con una persona", o_back: "Volver al inicio", o_learnbook: "Agendar 30 min gratis",
    serv: "Te ayudamos con:\n· Revisión básica de seguridad: 30 min en vivo, gratis\n· Auditoría completa de productos hechos con IA, con arreglos\n· Webs, apps móviles y de escritorio\n· Automatización, bots e IA\n· Análisis de datos, diseño UI/UX y redes sociales\n· Clases y asesorías",
    price: "La revisión básica de seguridad es gratis: 30 min en vivo. La auditoría completa y los proyectos a medida empiezan desde 300 USD, con precio cerrado y por escrito en 48 h. Y si la auditoría no encuentra nada que arreglar, no pagas.",
    learn: "Damos clases y asesorías 1 a 1 sobre tu propio proyecto, a tu ritmo. Agenda 30 min gratis y armamos un plan para ti.",
    human: "Claro. Escríbele directo a quien prefieras: Said (mathiassaid7@gmail.com), Santiago (parra.santiago2008@gmail.com) o Aram (arammusset7@gmail.com). Te responde el mismo día.",
    askServ: "Perfecto. ¿Sobre qué quieres hablar?",
    askDay: "¿Qué día te viene bien?",
    askCal: "Elige el día y la hora que te vengan bien. Te llega la invitación con el enlace de Google Meet al instante.",
    askTime: "Estos horarios están libres (tu hora local):",
    askContact: "Último paso: ¿a qué nombre y correo enviamos la invitación?",
    done: "Listo, {name}. Te esperamos el {day} a las {time}. La invitación de Google Calendar va camino a {email}.",
    services: ["Revisión de seguridad", "Web o app", "Automatización o bots", "IA y datos", "Clases o asesoría", "Diseño UI/UX", "Redes sociales"],
    phName: "Tu nombre", phEmail: "tu@correo.com", confirm: "Confirmar cita", invalid: "Revisa el nombre y el correo.",
    title: "Llamada con Syntax World", minutes: "30 min · Google Meet"
  },
  en: {
    launcher: "Book with syntax-ai",
    hi: "Hi, I'm syntax-ai. I can book your basic security review (30 min, free) or answer quick questions. What do you need?",
    o_review: "Free security review", o_book: "Book a call", o_serv: "What do you do?", o_price: "How much?", o_learn: "I want to learn", o_human: "Talk to a person", o_back: "Back to start", o_learnbook: "Book 30 free minutes",
    serv: "We can help with:\n· Basic security review: 30 min, live and free\n· Full audit of AI-built products, fixes included\n· Websites, mobile and desktop apps\n· Automation, bots and AI\n· Data analysis, UI/UX design and social media\n· Classes and consulting",
    price: "The basic security review is free: 30 min, live. The full audit and custom projects start from 300 USD, with a fixed price in writing within 48 h. And if the audit finds nothing to fix, you don't pay.",
    learn: "We do 1-on-1 classes and consulting on your own project, at your pace. Book 30 free minutes and we'll put a plan together.",
    human: "Sure. Email whoever you prefer directly: Said (mathiassaid7@gmail.com), Santiago (parra.santiago2008@gmail.com) or Aram (arammusset7@gmail.com). You'll hear back the same day.",
    askServ: "Great. What would you like to talk about?",
    askDay: "Which day works for you?",
    askCal: "Pick the day and time that suit you. The invite with the Google Meet link lands in your inbox right away.",
    askTime: "These slots are open (your local time):",
    askContact: "Last step: what name and email should we send the invite to?",
    done: "Done, {name}. See you {day} at {time}. The Google Calendar invite is on its way to {email}.",
    services: ["Security review", "Website or app", "Automation or bots", "AI & data", "Classes or consulting", "UI/UX design", "Social media"],
    phName: "Your name", phEmail: "you@email.com", confirm: "Confirm call", invalid: "Check your name and email.",
    title: "Call with Syntax World", minutes: "30 min · Google Meet"
  }
};
// Google Calendar appointment schedule embed URL (Calendar → Create → Appointment schedule → Share → Website embed → inline).
// Set, the chat shows it after the service step: real availability, Meet link and invites. Empty: the chat's own day/time picker.
export const BOOKING_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2GotscAWoWTF0Iih8Hvi8qyObFrtIY8H_BxAaX3qbC-IOPLE8FUI4pyMMznW-y2eDaTDqWCWKP?gv=true";
export const SLOTS = ["10:00", "11:30", "15:00", "17:30"];

