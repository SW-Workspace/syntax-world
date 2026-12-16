/* eslint-disable */
// Page motion: hero spotlights, scroll reveals, git-log playback, custom cursor (ported as-is)
export function initMotion(self) {
    const gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    ST.config({ ignoreMobileResize: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const level = "full";
    if (reduce || level === "off") return;
    const full = level === "full";
    self._cleanup = self._cleanup || [];

    self._ctx = gsap.context(() => {
      const ease = "power3.out";
      const q = s => gsap.utils.toArray(s);

      gsap.to("[data-scrollbar]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      gsap.from("[data-hero]", { y: 34, opacity: 0, duration: 1, ease, stagger: 0.1, delay: 0.5, clearProps: "transform" });

      q("[data-cycle]").forEach(el => {
        const tl = gsap.timeline({ repeat: -1, delay: 1.4 });
        for (let i = 1; i <= 4; i++) tl.to(el, { yPercent: -20 * i, duration: 0.75, ease: "expo.inOut" }, "+=1.7");
        tl.set(el, { yPercent: 0 });
      });

      const mq = q("[data-marquee]")[0];
      if (mq) {
        const tw = gsap.to(mq, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
        let boost = null;
        ST.create({ start: 0, end: "max", onUpdate: self => {
          const v = Math.min(Math.abs(self.getVelocity()) / 500, 4);
          if (boost) boost.kill();
          boost = gsap.timeline().to(tw, { timeScale: 1 + v, duration: 0.25 }).to(tw, { timeScale: 1, duration: 1.2 });
        } });
      }


      const bars = q("[data-codebar]");
      if (bars.length) gsap.timeline({ repeat: -1, repeatDelay: 1.2, scrollTrigger: { trigger: "#servicios", start: "top 80%", toggleActions: "play pause resume pause" } })
        .fromTo(bars, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.out", stagger: 0.14 })
        .to(bars, { scaleX: 0, duration: 0.35, ease: "power2.in", stagger: 0.05 }, "+=1.8");

      const fn = q("[data-flownode]"), ftr = q("[data-flowtrail]");
      if (fn.length === 3 && ftr.length === 2) {
        const glow = (el, c) => gsap.timeline()
          .to(el, { borderColor: c, boxShadow: "0 0 0 4px " + c.replace(")", ",.18)").replace("rgb", "rgba"), duration: 0.25, ease: "power2.out" })
          .to(el, { borderColor: el === fn[1] ? "rgba(169,139,255,.5)" : "rgba(255,255,255,.14)", boxShadow: "0 0 0 0px rgba(0,0,0,0)", duration: 0.6, ease: "power2.out" }, "+=0.3");
        gsap.timeline({ repeat: -1, repeatDelay: 0.8, scrollTrigger: { trigger: fn[0], start: "top 90%", toggleActions: "play pause resume pause" } })
          .add(glow(fn[0], "rgb(255,106,166)"))
          .fromTo(ftr[0], { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, 0.2)
          .add(glow(fn[1], "rgb(164,135,255)"), 0.85)
          .to(ftr[0], { scaleX: 0, transformOrigin: "right", duration: 0.4, ease: "power2.in" }, 0.95)
          .fromTo(ftr[1], { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, 1.15)
          .add(glow(fn[2], "rgb(79,232,232)"), 1.8)
          .to(ftr[1], { scaleX: 0, transformOrigin: "right", duration: 0.4, ease: "power2.in" }, 1.9);
      }

      const au = q("[data-audit]")[0], ab = q("[data-auditbar]")[0];
      if (au) {
        const o = { v: 41 };
        const paint = () => { au.textContent = Math.round(o.v); if (ab) ab.style.transform = "scaleX(" + (o.v / 100) + ")"; };
        gsap.timeline({ repeat: -1, repeatDelay: 1.5, scrollTrigger: { trigger: au, start: "top 90%", toggleActions: "play pause resume pause" } })
          .to(o, { v: 98, duration: 2, ease: "power2.inOut", onUpdate: paint })
          .to(o, { v: 41, duration: 0.8, ease: "power2.in", onUpdate: paint }, "+=2.5");
      }

      const bub = q("[data-bubble]");
      if (bub.length === 2) gsap.set(bub, { opacity: 0 });
      if (bub.length === 2) gsap.timeline({ repeat: -1, repeatDelay: 1, scrollTrigger: { trigger: "#servicios", start: "top 80%", toggleActions: "play pause resume pause" } })
        .set(bub, { opacity: 0, scale: 0.8, y: 8 })
        .to(bub[0], { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "back.out(2)", transformOrigin: "left bottom" })
        .to(bub[1], { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "back.out(2)", transformOrigin: "right bottom" }, "+=0.9")
        .to(bub, { opacity: 0, duration: 0.3 }, "+=2.4");

      const log = q("[data-gitlog]")[0];
      if (log) {
        // Terminal playback: type the command, then each commit lands in order (line grows to its node,
        // node pops with a ring, hash decodes, message wipes in), badge + live prompt close it out.
        const commits = Array.from(log.querySelectorAll("[data-commit]"));
        const line = log.querySelector("[data-gitline]");
        const cmd = log.querySelector("[data-cmd]"), caret = log.querySelector("[data-caret]");
        const badge = log.querySelector("[data-headbadge]"), prompt = log.querySelector("[data-prompt]");
        const cmdText = cmd ? cmd.textContent : "";
        const HEX = "0123456789abcdef";
        const frac = c => { const h = line.offsetHeight || 1; return Math.min(1, Math.max(0, (c.offsetTop + 10 - 8) / h)); };
        gsap.set(line, { scaleY: 0 });
        gsap.set(commits, { opacity: 0 });
        gsap.set(log.querySelectorAll("[data-dot]"), { scale: 0 });
        gsap.set(log.querySelectorAll("[data-msg]"), { opacity: 0, y: 8, clipPath: "inset(-10% 100% -10% 0)" });
        gsap.set([badge, prompt], { opacity: 0, y: 6 });
        if (cmd) cmd.textContent = "";
        const tl = gsap.timeline({ paused: true });
        if (cmd) {
          const ty = { n: 0 };
          tl.set(caret, { visibility: "visible" })
            .to(ty, { n: cmdText.length, duration: cmdText.length * 0.045, ease: "none", onUpdate: () => { cmd.textContent = cmdText.slice(0, Math.round(ty.n)); } })
            .to({}, { duration: 0.3 })
            .set(caret, { visibility: "hidden" });
        }
        commits.forEach((c, i) => {
          const dot = c.querySelector("[data-dot]");
          const hash = c.querySelector("[data-hash]"), msg = c.querySelector("[data-msg]");
          const real = hash ? hash.textContent : "";
          const sc = { p: 0 };
          const lbl = "c" + i;
          tl.addLabel(lbl, i === 0 ? "+=0.05" : "-=0.45");
          tl.to(line, { scaleY: () => frac(c), duration: 0.35, ease: "power2.inOut" }, lbl)
            .set(c, { opacity: 1 }, lbl + "+=0.22")
            .to(dot, { scale: 1, duration: 0.35, ease: "back.out(1.7)" }, lbl + "+=0.25")
            .to(sc, { p: 1, duration: 0.5, ease: "none", onUpdate: () => {
              if (!hash) return;
              const k = Math.floor(sc.p * real.length);
              let out = real.slice(0, k);
              for (let j = k; j < real.length; j++) out += HEX[(Math.random() * 16) | 0];
              hash.textContent = sc.p >= 1 ? real : out;
            } }, lbl + "+=0.25")
            .to(msg, { opacity: 1, y: 0, clipPath: "inset(-10% 0% -10% 0)", duration: 0.6, ease: "power3.out" }, lbl + "+=0.4");
        });
        tl.to(line, { scaleY: 1, duration: 0.3, ease: "power2.out" })
          .to(badge, { opacity: 1, y: 0, duration: 0.45, ease: "back.out(2)" }, "-=0.1")
          .to(prompt, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.25");
        ST.create({ trigger: log, start: "top 72%", once: true, onEnter: () => tl.play() });
      }

      const wrap = q("[data-hwrap]")[0], track = q("[data-htrack]")[0];
      if (wrap && track) {
        const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
        gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: wrap, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } });
        gsap.to("[data-hprog]", { scaleX: 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top top", end: () => "+=" + dist(), scrub: true, invalidateOnRefresh: true } });
      }

      q("[data-fill]").forEach(f => gsap.to(f, { backgroundPosition: "0% 0", ease: "none", scrollTrigger: { trigger: f, start: "top 80%", end: "bottom 45%", scrub: 0.6 } }));


      q("[data-hand]").forEach(el => {
        const hero = !!el.closest("#top");
        gsap.fromTo(el, { clipPath: "inset(-40% 100% -40% -5%)" }, { clipPath: "inset(-40% -5% -40% -5%)", duration: 1.2, ease: "power1.inOut", delay: hero ? 1.5 : 0.2, scrollTrigger: hero ? undefined : { trigger: el, start: "top 88%", once: true } });
      });

      q("[data-draw]").forEach(svg => {
        const hero = !!svg.closest("#top");
        const paths = Array.from(svg.querySelectorAll("path"));
        paths.forEach(p => { const L = p.getTotalLength() || 600; gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
        if (svg.dataset.scrub) gsap.to(paths, { strokeDashoffset: 0, ease: "none", stagger: 0.3, scrollTrigger: { trigger: svg, start: "top 85%", end: "top 45%", scrub: 0.6 } });
        else gsap.to(paths, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut", stagger: 0.3, delay: hero ? 1.2 : 0.5, scrollTrigger: hero ? undefined : { trigger: svg, start: "top 88%", once: true } });
      });


      // Subpages: [data-rise] elements and the children of [data-stagger] rise in as they scroll into view.
      const rise = q("[data-rise], [data-stagger] > *");
      if (rise.length) {
        gsap.set(rise, { opacity: 0, y: 28 });
        ST.batch(rise, { start: "top 92%", once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 0.7, ease, stagger: 0.08, overwrite: true }) });
      }

      // Team profiles: the name enters in the member's own way (rise, scramble or type), the photo tilts with the
      // pointer and the hero scene plays its steps on a loop (typing dots, progress bars, status pops).
      q("[data-name]").forEach(el => {
        const text = el.textContent, mode = el.dataset.name;
        el.setAttribute("aria-label", text);
        el.textContent = "";
        if (mode === "rise") {
          const chars = [];
          text.split(" ").forEach((w, i) => {
            if (i) el.append(" ");
            const word = document.createElement("span");
            word.style.cssText = "display:inline-block;white-space:nowrap";
            for (const ch of w) { const c = document.createElement("span"); c.textContent = ch; c.style.display = "inline-block"; word.append(c); chars.push(c); }
            el.append(word);
          });
          gsap.from(chars, { yPercent: 90, rotate: 12, opacity: 0, duration: 0.9, ease: "back.out(1.8)", stagger: 0.05, delay: 0.6 });
          return;
        }
        // The untyped / undecoded rest stays in the layout so nothing shifts.
        const done = document.createTextNode(""), rest = document.createElement("span");
        rest.style.opacity = mode === "type" ? "0" : "0.5";
        el.append(done);
        if (mode === "type") { const caret = document.createElement("span"); caret.className = "sp-name-caret"; el.append(caret); }
        el.append(rest);
        const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01#$%&";
        const o = { p: 0 };
        const paint = () => {
          const k = Math.round(o.p * text.length);
          done.data = text.slice(0, k);
          rest.textContent = mode === "type" ? text.slice(k) : text.slice(k).replace(/\S/g, () => AZ[(Math.random() * AZ.length) | 0]);
        };
        paint();
        gsap.to(o, { p: 1, duration: text.length * (mode === "type" ? 0.09 : 0.07), ease: "none", delay: 0.7, onUpdate: paint });
      });

      if (window.matchMedia("(pointer: fine)").matches) q("[data-tilt]").forEach(el => {
        gsap.set(el, { transformPerspective: 900 });
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" }), ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
        el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 10); rx(((e.clientY - r.top) / r.height - 0.5) * -10); });
        el.addEventListener("pointerleave", () => { rx(0); ry(0); });
      });

      q("[data-play]").forEach(box => {
        const steps = q(box.querySelectorAll("[data-step]")), bars = box.querySelectorAll("[data-bar]"), pops = box.querySelectorAll("[data-pop]");
        gsap.set(steps, { opacity: 0 });
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, delay: 1.2, scrollTrigger: { trigger: box, start: "top 95%", toggleActions: "play pause resume pause" } })
          .set(steps, { clearProps: "all" }).set(steps, { opacity: 0, y: 10 });
        if (bars.length) tl.set(bars, { scaleX: 0 });
        if (pops.length) tl.set(pops, { scale: 0 });
        steps.forEach(s => {
          tl.to(s, { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.8)" }, "+=0.35");
          if (s.dataset.step === "temp") { tl.to(s, { height: 0, paddingTop: 0, paddingBottom: 0, marginBottom: 0, opacity: 0, duration: 0.25 }, "+=1.1"); return; }
          s.querySelectorAll("[data-bar]").forEach(b => tl.to(b, { scaleX: 1, duration: 0.8, ease: "power2.inOut" }));
          s.querySelectorAll("[data-pop]").forEach(p => tl.to(p, { scale: 1, duration: 0.4, ease: "back.out(2.5)" }));
        });
        tl.to(steps, { opacity: 0, duration: 0.4 }, "+=2.8");
      });

      const big = q("[data-bigtext]")[0];
      if (big) gsap.fromTo(big, { xPercent: 0 }, { xPercent: -35, ease: "none", scrollTrigger: { trigger: "#contacto", start: "top bottom", end: "bottom top", scrub: 0.5 } });

    });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
  }

  // Two theatre spotlights on arms at the sides of the hero, aimed at "Software". Each throws a soft conic cone
  // from its lens that fades out past the word, with a pool of light where they meet and dust drifting in the beams.
export function initSpot(self) {
    const gsap = window.gsap;
    const $ = sel => document.querySelector(sel);
    const hero = $("#top"), word = $("[data-lit]"), pool = $("[data-spotpool]"), dustBox = $("[data-dust]");
    if (!hero || !word || !pool) return;
    const st = { reach: 1, glow: 1, swing: 0, ox: 0, oy: 0 };
    const rigs = [
      { side: -1, k: "l", rgb: "255,255,255", a: 0.24 },
      { side: 1, k: "r", rgb: "255,196,226", a: 0.2 }
    ];
    rigs.forEach(r => ["cone", "fixture", "rod", "clamp", "yoke", "flare"].forEach(n => { r[n] = $("[data-" + n + '="' + r.k + '"]'); }));
    if (rigs.some(r => !r.cone || !r.fixture || !r.rod || !r.yoke)) return;
    const header = $("header");
    rigs.forEach(r => { r.fix = r.fixture; });
    rigs.forEach(r => { r.glass = r.fix.querySelector("[data-lensglass]"); });
    const dust = [];
    if (dustBox) {
      for (let i = 0; i < 28; i++) {
        const d = document.createElement("span");
        const sz = 1 + Math.random() * 2;
        d.style.cssText = "position:absolute;left:0;top:0;width:" + sz + "px;height:" + sz + "px;border-radius:50%;background:#fff;opacity:0";
        dustBox.appendChild(d);
        dust.push({ el: d, b: i % 2, t: 0.2 + Math.random() * 0.72, s: Math.random() * 2 - 1, dx: 0, dy: 0, o: 0.25 + Math.random() * 0.5 });
      }
    }
    const PIV = { x: 40, y: 50 }, LENS = 96;
    let geo = null;
    const layout = () => {
      const H = hero.getBoundingClientRect();
      const Wr = (word.querySelector("[data-i]") || word).getBoundingClientRect();
      const tx = Wr.left - H.left + Wr.width / 2 + st.ox;
      const ty = Wr.top - H.top + Wr.height * 0.55 + st.oy - (Number(gsap.getProperty(word, "y")) || 0);
      const mob = H.width < 760, sc = mob ? 0.5 : H.width < 1100 ? 0.75 : 1;
      const spread = Math.min(Wr.width * 0.62, H.width * 0.46);
      geo = { beams: [] };
      const hh = header ? header.getBoundingClientRect().height : 64;
      const bTop = hh;
      rigs.forEach((r, i) => {
        const inset = mob ? 46 : Math.max(130, H.width * 0.13);
        const px = r.side < 0 ? inset : H.width - inset;
        const py = bTop + (mob ? 60 : 104) * (mob ? 1 : sc);
        const yTop = py - 52 * sc;
        gsap.set(r.yoke, { x: px - 13 * sc, y: py - 52 * sc, scale: sc, transformOrigin: "0 0" });
        gsap.set(r.rod, { x: px - 2.5 * sc, y: bTop + 2, width: 5 * sc, height: Math.max(0, yTop - bTop) + 6 });
        if (r.clamp) gsap.set(r.clamp, { x: px - 14 * sc, y: bTop, scale: sc, transformOrigin: "50% 0" });
        let ang = Math.atan2(ty - py, tx - px) * 180 / Math.PI;
        ang += r.side < 0 ? st.swing : -st.swing;
        const rad = ang * Math.PI / 180;
        gsap.set(r.fix, { x: px - PIV.x, y: py - PIV.y, rotation: ang, scaleX: sc, scaleY: r.side < 0 ? sc : -sc, transformOrigin: PIV.x + "px " + PIV.y + "px" });
        const sx = px + Math.cos(rad) * LENS * sc, sy = py + Math.sin(rad) * LENS * sc;
        gsap.set(r.flare, { x: sx, y: sy, scale: sc, opacity: st.glow * 0.5 });
        if (r.glass) r.glass.setAttribute("opacity", (0.25 + 0.75 * st.glow).toFixed(3));
        // aim point for the light follows the fixture during the swing
        const aimD = Math.hypot(tx - px, ty - py);
        const ax = px + Math.cos(rad) * aimD, ay = py + Math.sin(rad) * aimD;
        const dx = ax - sx, dy = ay - sy, dist = Math.hypot(dx, dy) || 1;
        const dir = Math.atan2(dx, -dy) * 180 / Math.PI;
        const half = Math.atan(spread / dist) * 180 / Math.PI;
        const rr = dist * 1.12 * st.reach;
        const c = r.rgb, a = r.a * st.glow;
        r.cone.style.background = "conic-gradient(from " + (dir - half).toFixed(2) + "deg at " + sx.toFixed(1) + "px " + sy.toFixed(1) + "px,"
          + "transparent 0deg,"
          + "rgba(" + c + "," + (a * 0.55).toFixed(3) + ") " + (half * 0.12).toFixed(2) + "deg,"
          + "rgba(" + c + "," + (a * 0.75).toFixed(3) + ") " + (half * 0.6).toFixed(2) + "deg,"
          + "rgba(" + c + "," + a.toFixed(3) + ") " + half.toFixed(2) + "deg,"
          + "rgba(" + c + "," + (a * 0.75).toFixed(3) + ") " + (half * 1.4).toFixed(2) + "deg,"
          + "rgba(" + c + "," + (a * 0.55).toFixed(3) + ") " + (half * 1.88).toFixed(2) + "deg,"
          + "transparent " + (half * 2).toFixed(2) + "deg)";
        const m = "radial-gradient(circle at " + sx.toFixed(1) + "px " + sy.toFixed(1) + "px,#000 0,#000 " + (rr * 0.55).toFixed(0) + "px,rgba(0,0,0,.6) " + (rr * 0.85).toFixed(0) + "px,transparent " + rr.toFixed(0) + "px)";
        r.cone.style.webkitMaskImage = m; r.cone.style.maskImage = m;
        geo.beams.push({ sx, sy, dx, dy, dist, half });
      });
      gsap.set(pool, { left: tx, top: ty + Wr.height * 0.15, width: spread * 2.5, height: Math.max(170, Wr.height * 2.3), xPercent: -50, yPercent: -50, x: 0, y: 0 });
      placeDust();
    };
    const placeDust = () => {
      if (!geo) return;
      dust.forEach(p => {
        const g = geo.beams[p.b];
        const ux = g.dx / g.dist, uy = g.dy / g.dist;
        const w = Math.tan(g.half * Math.PI / 180) * g.dist * p.t * 0.8;
        const x = g.sx + g.dx * p.t - uy * w * p.s + p.dx, y = g.sy + g.dy * p.t + ux * w * p.s + p.dy;
        p.el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
      });
    };
    self._spotLayout = layout;
    layout();
    const ro = () => requestAnimationFrame(layout);
    window.addEventListener("resize", ro);
    self._cleanup = self._cleanup || [];
    self._cleanup.push(() => window.removeEventListener("resize", ro));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    self._spotT = setTimeout(layout, 1700);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || ("full") === "off") { dust.forEach(p => { p.el.style.opacity = p.o * 0.6; }); return; }

    // Fixtures swing up from resting (pointing at the floor) to aim, then flicker on and throw the light.
    st.reach = 0; st.glow = 0; st.swing = 62; layout();
    gsap.set(pool, { opacity: 0, scale: 0.6 });
    gsap.set(word, { textShadow: "0 0 0px rgba(255,255,255,0)" });
    gsap.timeline({ delay: 0.15, onUpdate: layout })
      .to(st, { swing: 0, duration: 1.1, ease: "back.out(1.4)" })
      .to(st, { glow: 0.8, reach: 0.22, duration: 0.05 }, "-=0.15")
      .to(st, { glow: 0.05, duration: 0.08 })
      .to(st, { glow: 1, reach: 0.3, duration: 0.05 })
      .to(st, { glow: 0.2, duration: 0.1 })
      .to(st, { glow: 1, reach: 1, duration: 0.9, ease: "power2.out" })
      .to(pool, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, "-=0.35")
      .to(word, { textShadow: "0 0 40px rgba(255,255,255,.18)", duration: 0.6 }, "<");
    gsap.to(pool, { scale: 1.04, opacity: 0.85, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.5 });
    dust.forEach(p => {
      gsap.to(p.el, { opacity: p.o, duration: 1.5, delay: 1.9 + Math.random() * 1.5 });
      gsap.to(p, { dx: () => gsap.utils.random(-18, 18), dy: () => gsap.utils.random(-26, 10), duration: () => gsap.utils.random(5, 9), ease: "sine.inOut", repeat: -1, yoyo: true, repeatRefresh: true, onUpdate: placeDust });
      gsap.to(p.el, { opacity: p.o * 0.3, duration: gsap.utils.random(2, 4), ease: "sine.inOut", repeat: -1, yoyo: true, delay: 3.5 + Math.random() * 3 });
    });

    if (window.matchMedia("(pointer: fine)").matches) {
      const qx = gsap.quickTo(st, "ox", { duration: 1.4, ease: "power3", onUpdate: layout });
      const qy = gsap.quickTo(st, "oy", { duration: 1.4, ease: "power3", onUpdate: layout });
      const mv = e => {
        const H = hero.getBoundingClientRect();
        if (e.clientY > H.bottom || e.clientY < H.top) return;
        qx((e.clientX - (H.left + H.width / 2)) * 0.12);
        qy((e.clientY - (H.top + H.height * 0.4)) * 0.08);
      };
      window.addEventListener("pointermove", mv, { passive: true });
      self._cleanup.push(() => window.removeEventListener("pointermove", mv));
    }
    if (window.ScrollTrigger) gsap.to("[data-stage]", { opacity: 0.2, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
  }

export function initCursor(self) {
    const gsap = window.gsap;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const c = document.querySelector("[data-cur-ring]");
    if (!c) return;
    gsap.set(c, { xPercent: -50, yPercent: -50 });
    const size = v => gsap.to(c, { width: v, height: v, duration: 0.35, ease: "power3.out", overwrite: "auto" });
    const cx = gsap.quickTo(c, "x", { duration: 0.18, ease: "power3" }), cy = gsap.quickTo(c, "y", { duration: 0.18, ease: "power3" });
    let shown = false, mode = "";
    const move = e => {
      if (!shown) { shown = true; gsap.set(c, { x: e.clientX, y: e.clientY }); gsap.to(c, { opacity: 1, duration: 0.2 }); }
      cx(e.clientX); cy(e.clientY);
      const t = e.target && e.target.closest ? e.target : null;
      const m = t && t.closest("input, textarea") ? "text" : t && t.closest("a, button, summary, image-slot") ? "hot" : "";
      if (m !== mode) {
        mode = m;
        size(m === "hot" ? 48 : m === "text" ? 6 : 14);
      }
    };
    const down = () => gsap.to(c, { width: mode === "hot" ? 38 : 10, height: mode === "hot" ? 38 : 10, duration: 0.12, overwrite: "auto" });
    const up = () => gsap.to(c, { width: mode === "hot" ? 48 : mode === "text" ? 6 : 14, height: mode === "hot" ? 48 : mode === "text" ? 6 : 14, duration: 0.35, ease: "back.out(2.5)", overwrite: "auto" });
    const leave = () => { shown = false; gsap.to(c, { opacity: 0, duration: 0.2 }); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    self._cleanup = self._cleanup || [];
    self._cleanup.push(() => {
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up); document.documentElement.removeEventListener("pointerleave", leave);
    });
  }
