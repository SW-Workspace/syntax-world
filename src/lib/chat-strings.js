// Copy for the booking assistant (es / en)
export const T = {
  es: {
    launcher: "Agendar con syntax-ai",
    hi: "Hola, soy syntax-ai. Te ayudo a agendar una llamada con el equipo o a resolver dudas rápidas. ¿Qué necesitas?",
    o_book: "Agendar una llamada", o_serv: "¿Qué hacen?", o_price: "¿Cuánto cuesta?", o_learn: "Quiero aprender", o_human: "Hablar con una persona", o_back: "Volver al inicio", o_learnbook: "Agendar 30 min gratis",
    serv: "Te ayudamos con:\n· Webs, apps móviles y de escritorio\n· Automatización, bots e IA\n· Análisis de datos\n· Auditorías de código, velocidad y seguridad\n· Clases y asesorías\n· Diseño UI/UX y community management",
    price: "Los proyectos empiezan desde 300 USD. Después de la primera llamada (gratis) te damos un precio cerrado y por escrito.",
    learn: "Damos clases y asesorías 1 a 1 sobre tu propio proyecto, a tu ritmo. Agenda 30 min gratis y armamos un plan para ti.",
    human: "Claro. Escríbele directo a quien prefieras: Said (mathiassaid7@gmail.com), Santiago (parra.santiago2008@gmail.com) o Aram (arammusset7@gmail.com). Te responde el mismo día.",
    askServ: "Perfecto. ¿Sobre qué quieres hablar?",
    askDay: "¿Qué día te viene bien?",
    askCal: "Elige el día y la hora que te vengan bien. Te llega la invitación con el enlace de Google Meet al instante.",
    askTime: "Estos horarios están libres (tu hora local):",
    askContact: "Último paso: ¿a qué nombre y correo enviamos la invitación?",
    done: "Listo, {name}. Te esperamos el {day} a las {time}. La invitación de Google Calendar va camino a {email}.",
    services: ["Web o app", "Automatización o bots", "IA y datos", "Auditoría", "Clases o asesoría", "Diseño UI/UX", "Redes sociales"],
    phName: "Tu nombre", phEmail: "tu@correo.com", confirm: "Confirmar cita", invalid: "Revisa el nombre y el correo.",
    title: "Llamada con Syntax World", minutes: "30 min · Google Meet"
  },
  en: {
    launcher: "Book with syntax-ai",
    hi: "Hi, I'm syntax-ai. I can book a call with the team or answer quick questions. What do you need?",
    o_book: "Book a call", o_serv: "What do you do?", o_price: "How much?", o_learn: "I want to learn", o_human: "Talk to a person", o_back: "Back to start", o_learnbook: "Book 30 free minutes",
    serv: "We can help with:\n· Websites, mobile and desktop apps\n· Automation, bots and AI\n· Data analysis\n· Code, speed and security audits\n· Classes and consulting\n· UI/UX design and community management",
    price: "Projects start from 300 USD. After the first (free) call you get a fixed price in writing.",
    learn: "We do 1-on-1 classes and consulting on your own project, at your pace. Book 30 free minutes and we'll put a plan together.",
    human: "Sure. Email whoever you prefer directly: Said (mathiassaid7@gmail.com), Santiago (parra.santiago2008@gmail.com) or Aram (arammusset7@gmail.com). You'll hear back the same day.",
    askServ: "Great. What would you like to talk about?",
    askDay: "Which day works for you?",
    askCal: "Pick the day and time that suit you. The invite with the Google Meet link lands in your inbox right away.",
    askTime: "These slots are open (your local time):",
    askContact: "Last step: what name and email should we send the invite to?",
    done: "Done, {name}. See you {day} at {time}. The Google Calendar invite is on its way to {email}.",
    services: ["Website or app", "Automation or bots", "AI & data", "Audit", "Classes or consulting", "UI/UX design", "Social media"],
    phName: "Your name", phEmail: "you@email.com", confirm: "Confirm call", invalid: "Check your name and email.",
    title: "Call with Syntax World", minutes: "30 min · Google Meet"
  }
};
// Google Calendar appointment schedule embed URL (Calendar → Create → Appointment schedule → Share → Website embed → inline).
// Set, the chat shows it after the service step: real availability, Meet link and invites. Empty: the chat's own day/time picker.
export const BOOKING_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2GotscAWoWTF0Iih8Hvi8qyObFrtIY8H_BxAaX3qbC-IOPLE8FUI4pyMMznW-y2eDaTDqWCWKP?gv=true";
export const SLOTS = ["10:00", "11:30", "15:00", "17:30"];

