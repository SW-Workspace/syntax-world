"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { T, SLOTS, BOOKING_URL } from "@/lib/chat-strings";
import { initMotion, initSpot, initCursor } from "@/lib/motion";

type Lang = "es" | "en";
type Msg = { id: number; bot: boolean; user: boolean; text: string };
type Opt = { label: string; off: boolean; go: () => void };

const SERVICE_ACTIONS: Record<string, number> = {
  bookAudit: 0, bookWeb: 1, bookAuto: 2, bookData: 3, bookLearn: 4, bookDesign: 5, bookSocial: 6,
};

function Mark({ id, size }: { id: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ display: "block", flex: "none" }}>
      <defs>
        <linearGradient id={id} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF3D8A" /><stop offset=".52" stopColor="#7C4DFF" /><stop offset="1" stopColor="#22E0E0" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d={MARK_D} />
    </svg>
  );
}
export const MARK_D = "M59.0 32.0C59.0 46.91168975830078 46.91168975830078 59.0 32.0 59.0C21.161989212036133 59.0 11.815446853637695 52.614261627197266 7.517594814300537 43.400001525878906H41.79999923706055C43.56731033325195 43.400001525878906 45.0 41.96731185913086 45.0 40.20000076293945C45.0 38.43268966674805 43.56731033325195 37.0 41.79999923706055 37.0H5.462056636810303C5.158662796020508 35.37968063354492 5.0 33.70836639404297 5.0 32.0C5.0 17.08831214904785 17.08831214904785 5.0 32.0 5.0C42.8380126953125 5.0 52.18455505371094 11.385740280151367 56.48240661621094 20.600000381469727H22.200000762939453C20.432689666748047 20.600000381469727 19.0 22.03268814086914 19.0 23.799999237060547C19.0 25.567310333251953 20.432689666748047 27.0 22.200000762939453 27.0H58.53794479370117C58.841339111328125 28.62032127380371 59.0 30.2916316986084 59.0 32.0Z";

type State = {
  lang: Lang; chatOpen: boolean; teaser: boolean; msgs: Msg[]; typing: boolean; step: string;
  opts: Opt[]; b: any; fName: string; fEmail: string; formError: boolean; done: any;
};

export default class SiteClient extends React.Component<{ initialLang: Lang }, State> {
  state: State = { lang: this.props.initialLang, chatOpen: false, teaser: false, msgs: [], typing: false, step: "start",
    opts: [], b: {}, fName: "", fEmail: "", formError: false, done: null };
  listRef = React.createRef<HTMLDivElement>();
  _id = 0;
  _timers: ReturnType<typeof setTimeout>[] = [];
  _cleanup: (() => void)[] = [];
  _ctx: any = null;
  _spotLayout: any = null;
  _spotT: any = null;
  _teaserT: any = null;
  _teaserHide: any = null;
  _onClick = (e: MouseEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-action]");
    if (!el) return;
    const a = el.dataset.action!;
    if (a === "toggleLang") { e.preventDefault(); this.setLang(this.state.lang === "es" ? "en" : "es"); }
    else if (a === "openBooking") { e.preventDefault(); this.openChat(true); }
    else if (a in SERVICE_ACTIONS) { e.preventDefault(); this.bookService(SERVICE_ACTIONS[a]); }
  };

  componentDidMount() {
    document.addEventListener("click", this._onClick);
    this._teaserT = setTimeout(() => {
      if (this.state.chatOpen) return;
      this.setState({ teaser: true });
      this._teaserHide = setTimeout(() => this.setState({ teaser: false }), 9000);
    }, 9000);
    gsap.registerPlugin(ScrollTrigger);
    (window as any).gsap = gsap;
    (window as any).ScrollTrigger = ScrollTrigger;
    try { initCursor(this); } catch (e: any) { console.warn("cursor", e?.message); }
    try { initSpot(this); } catch (e: any) { console.warn("spot", e?.message); }
    try { initMotion(this); } catch (e: any) { console.warn("motion", e?.message); }
  }

  componentDidUpdate(_: any, ps: State) {
    if (ps.lang !== this.state.lang) {
      if (this._spotLayout) requestAnimationFrame(this._spotLayout);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    if (ps.msgs !== this.state.msgs || ps.typing !== this.state.typing || ps.done !== this.state.done) {
      const el = this.listRef.current;
      if (el) requestAnimationFrame(() => { el.scrollTop = el.scrollHeight; });
    }
  }

  componentWillUnmount() {
    document.removeEventListener("click", this._onClick);
    clearTimeout(this._teaserT); clearTimeout(this._teaserHide); clearTimeout(this._spotT);
    this._timers.forEach(clearTimeout);
    this._cleanup.forEach(f => f());
    if (this._ctx) this._ctx.revert();
  }

  // Each URL serves a single language (better for search engines), so switching loads the other page.
  setLang(lang: Lang) {
    this.track("Cambiar idioma", { idioma: lang });
    location.assign((lang === "en" ? "/en" : "/") + location.hash);
  }

  // ---------- chat ----------
  later(fn: () => void, ms: number) { this._timers.push(setTimeout(fn, ms)); }
  push(msg: Omit<Msg, "id">) { this.setState(p => ({ msgs: [...p.msgs, { id: ++this._id, ...msg }] })); }
  bot(text: string, opts?: Opt[], step?: string) {
    this.setState({ typing: true, opts: [] });
    this.later(() => {
      this.setState(p => ({ typing: false, step: step || p.step, opts: opts || [], msgs: [...p.msgs, { id: ++this._id, bot: true, user: false, text }] }));
    }, 550 + Math.min(text.length * 6, 700));
  }
  user(text: string) { this.push({ user: true, bot: false, text }); }
  opt(label: string, fn: () => void, off?: boolean): Opt { return { label, off: !!off, go: () => { if (off) return; this.user(label); fn(); } }; }
  L() { return (T as any)[this.state.lang]; }

  menu() {
    const L = this.L();
    return [
      this.opt(L.o_review, () => { this.setState(p => ({ b: { ...p.b, service: (T as any)[p.lang].services[0] } })); this.askDay(); }),
      this.opt(L.o_book, () => this.askService()),
      this.opt(L.o_serv, () => this.bot(this.L().serv, this.afterInfo())),
      this.opt(L.o_price, () => this.bot(this.L().price, this.afterInfo())),
      this.opt(L.o_learn, () => this.bot(this.L().learn, [
        this.opt(this.L().o_learnbook, () => { this.setState(p => ({ b: { ...p.b, service: (T as any)[p.lang].services[4] } })); this.askDay(); }),
        this.opt(this.L().o_back, () => this.start(true)),
      ])),
      this.opt(L.o_human, () => this.bot(this.L().human, this.afterInfo())),
    ];
  }
  afterInfo() { const L = this.L(); return [this.opt(L.o_book, () => this.askService()), this.opt(L.o_back, () => this.start(true))]; }
  start(again: boolean) {
    this.setState({ step: "start", done: null });
    this.bot(again ? (this.state.lang === "es" ? "¿En qué más te ayudo?" : "What else can I help with?") : this.L().hi, this.menu(), "start");
  }
  askService() {
    const L = this.L();
    this.setState({ done: null });
    this.bot(L.askServ, L.services.map((sv: string) => this.opt(sv, () => { this.setState(p => ({ b: { ...p.b, service: sv } })); this.askDay(); })), "service");
  }
  askDay() {
    const L = this.L();
    // With Google Calendar connected, its booking page takes over: real availability, Meet link and invites.
    if (BOOKING_URL) { this.track("Abrir calendario", { servicio: this.state.b.service || "" }); return this.bot(L.askCal, [this.opt(L.o_back, () => this.start(true))], "cal"); }
    const days: Date[] = [];
    const d = new Date(); d.setHours(0, 0, 0, 0);
    while (days.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d)); }
    const loc = this.state.lang === "es" ? "es-ES" : "en-US";
    this.bot(L.askDay, days.map(day => {
      const label = day.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short" });
      return this.opt(label, () => { this.setState(p => ({ b: { ...p.b, date: day, dayLabel: label } })); this.askTime(day); });
    }), "day");
  }
  askTime(day: Date) {
    const L = this.L(); const seed = day.getDate();
    this.bot(L.askTime, SLOTS.map((t: string, i: number) => {
      const taken = (seed + i) % 4 === 0;
      return this.opt(taken ? t + (this.state.lang === "es" ? " · ocupado" : " · taken") : t, () => { this.setState(p => ({ b: { ...p.b, time: t } })); this.askContact(); }, taken);
    }), "time");
  }
  askContact() { this.bot(this.L().askContact, [], "contact"); }
  submitForm() {
    const name = this.state.fName.trim(), email = this.state.fEmail.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { this.setState({ formError: true }); return; }
    const L = this.L(); const b = this.state.b;
    this.user(name + " · " + email);
    const [hh, mm] = b.time.split(":").map(Number);
    const st = new Date(b.date); st.setHours(hh, mm, 0, 0);
    const en = new Date(st.getTime() + 30 * 60000);
    const f = (x: Date) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const gcal = "https://calendar.google.com/calendar/render?action=TEMPLATE"
      + "&text=" + encodeURIComponent(L.title + " · " + b.service)
      + "&dates=" + f(st) + "/" + f(en)
      + "&details=" + encodeURIComponent((this.state.lang === "es" ? "Llamada de 30 min con Syntax World sobre " : "30-min call with Syntax World about ") + b.service + ".\n" + name + " · " + email)
      + "&add=" + encodeURIComponent("syntaxworld36@gmail.com," + email);
    const text = L.done.replace("{name}", name.split(" ")[0]).replace("{day}", b.dayLabel).replace("{time}", b.time).replace("{email}", email);
    this.setState({ step: "done", fName: "", fEmail: "" });
    this.bot(text, [this.opt(L.o_back, () => this.start(true))], "done");
    this.track("Llamada agendada", { servicio: b.service || "" });
    this.later(() => this.setState({ done: { service: b.service, dayLabel: b.dayLabel, time: b.time, gcal } }), 1300);
  }
  track(name: string, data?: Record<string, string>) {
    try { const va = (window as any).va; if (va) va("event", data ? { name, data } : { name }); } catch { /* noop */ }
  }
  openChat(booking: boolean) {
    this.track(booking ? "Abrir agenda" : "Abrir chat");
    const fresh = this.state.msgs.length === 0;
    this.setState({ chatOpen: true, teaser: false });
    if (booking && this.state.step !== "contact") {
      if (fresh) this.push({ bot: true, user: false, text: this.L().hi });
      this.user(this.L().o_book);
      this.askService();
    } else if (fresh) this.start(false);
  }
  bookService(i: number) {
    const L = this.L(); const sv = L.services[i];
    this.track("Servicio elegido", { servicio: (T as any).es.services[i] });
    this._timers.forEach(clearTimeout); this._timers = [];
    const fresh = this.state.msgs.length === 0;
    this.setState(p => ({ chatOpen: true, teaser: false, typing: false, step: "service", done: null, b: { ...p.b, service: sv } }));
    if (fresh) this.push({ bot: true, user: false, text: L.hi });
    this.user(sv);
    this.askDay();
  }
  resetChat() {
    this._timers.forEach(clearTimeout); this._timers = [];
    this.setState({ msgs: [], typing: false, step: "start", opts: [], b: {}, done: null, formError: false });
    this.later(() => this.start(false), 50);
  }
  toggleChat() { if (this.state.chatOpen) this.setState({ chatOpen: false }); else this.openChat(false); }

  render() {
    const s = this.state; const L = this.L();
    const showOpts = !s.typing && s.step !== "contact" && s.opts.length > 0;
    const showForm = !s.typing && s.step === "contact";
    return (
      <div className="sw-chat" data-l={s.lang}>
        {s.teaser && !s.chatOpen && (
          <div className="sw-teaser">
            <button type="button" className="sw-teaser-txt" onClick={() => this.bookService(0)}>
              <span data-i="1" style={{ justifyItems: "start", textAlign: "left" }}><span data-t="es">¿Hecho con IA? Revisamos su seguridad gratis en 30 min.</span><span data-t="en">Built with AI? We review its security free in 30 min.</span></span>
            </button>
            <button type="button" className="sw-icon-btn" aria-label={s.lang === "es" ? "Cerrar aviso" : "Dismiss"} onClick={() => this.setState({ teaser: false })}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        )}

        <button type="button" className="sw-launcher" aria-expanded={s.chatOpen} onClick={() => this.toggleChat()}>
          <span aria-hidden="true" className="sw-launcher-ic">
            {s.chatOpen
              ? <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 5.5l4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              : <Mark id="swMkL" size={18} />}
          </span>
          {s.lang === "es" ? "Agendar con syntax-ai" : "Book with syntax-ai"}
        </button>

        <div role="dialog" aria-label="syntax-ai" aria-hidden={!s.chatOpen} className={"sw-panel" + (s.chatOpen ? " is-open" : "") + (s.step === "cal" ? " is-cal" : "")}>
          <div className="sw-head">
            <span aria-hidden="true" className="sw-avatar"><Mark id="swMkC" size={20} /><span className="sw-online" /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="sw-title">syntax-ai</div>
              <div className="sw-sub">{s.lang === "es" ? "Agenda directo en Google Calendar" : "Books straight into Google Calendar"}</div>
            </div>
            <button type="button" className="sw-icon-btn lg" onClick={() => this.resetChat()} aria-label={s.lang === "es" ? "Reiniciar conversación" : "Restart conversation"}>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M2.5 2.5v3h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" className="sw-icon-btn lg" onClick={() => this.toggleChat()} aria-label={s.lang === "es" ? "Cerrar chat" : "Close chat"}>
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>

          <div ref={this.listRef} data-chatlist="1" aria-live="polite" className="sw-list">
            {s.msgs.map(m => <div key={m.id} className={m.bot ? "sw-msg bot" : "sw-msg user"}>{m.text}</div>)}
            {s.typing && <div className="sw-msg bot sw-typing"><span /><span /><span /></div>}
            {s.step === "cal" && !s.typing && <iframe className="sw-cal" src={BOOKING_URL + "&hl=" + s.lang} title={s.lang === "es" ? "Elige día y hora" : "Pick a day and time"} />}
            {!!s.done && !s.typing && (
              <div className="sw-done">
                <div className="sw-done-k">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.4" /><path d="M5 8.2l2 2 4-4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {s.lang === "es" ? "Cita confirmada" : "Call booked"}
                </div>
                <div className="sw-done-t">{L.title + " · " + s.done.service}</div>
                <div className="sw-done-w">{s.done.dayLabel + " · " + s.done.time + " · " + L.minutes}</div>
                <a href={s.done.gcal} target="_blank" rel="noopener" className="sw-btn-solid">{s.lang === "es" ? "Añadir a Google Calendar" : "Add to Google Calendar"}</a>
              </div>
            )}
          </div>

          <div className="sw-foot">
            {showForm && (
              <div className="sw-form">
                <label>{L.phName}<input type="text" autoComplete="name" value={s.fName} onChange={e => this.setState({ fName: e.target.value, formError: false })} /></label>
                <label>Email<input type="email" autoComplete="email" placeholder={L.phEmail} value={s.fEmail} onChange={e => this.setState({ fEmail: e.target.value, formError: false })} /></label>
                {s.formError && <div role="alert" className="sw-err">{L.invalid}</div>}
                <button type="button" className="sw-btn-solid" onClick={() => this.submitForm()}>{L.confirm}</button>
              </div>
            )}
            {showOpts && (
              <div className="sw-opts">
                {s.opts.map((o, i) => <button key={i} type="button" data-chip="1" disabled={o.off} onClick={o.go}>{o.label}</button>)}
              </div>
            )}
            <div className="sw-note">{s.lang === "es" ? "Llamada de 30 min · Google Meet · Gratis" : "30-min call · Google Meet · Free"}</div>
          </div>
        </div>
      </div>
    );
  }
}
