import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, Mail } from "lucide-react";
import { CATS, MARQUEE, PROCESS, PROJECTS, img, type Category, type Project } from "./data";

const Dot = () => <span className="inline-block w-8 h-px bg-(--color-accent)" aria-hidden />;

export default function App() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = useMemo(() => PROJECTS.filter(p => filter === "All" || p.cat === filter), [filter]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = open ? "hidden" : "";
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <div>
      <header className="fixed top-4 inset-x-4 md:inset-x-12 z-30 flex items-center justify-between pl-6 pr-3 py-2.5 rounded-full bg-(--color-card)/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0_0_0/0.08)]">
        <a href="#top" className="dm text-xl md:text-2xl flex items-center gap-2 whitespace-nowrap">Aastha <Dot /></a>
        <nav className="flex gap-1 text-xs md:text-sm">
          {[["Work", "#work"], ["Process", "#process"], ["About", "#about"], ["Contact", "#contact"]].map(([l, h]) => (
            <a key={l} href={h} className="px-2.5 md:px-4 py-2 rounded-full hover:bg-(--color-ink) hover:text-white transition focus-visible:ring-2 ring-(--color-accent)">{l}</a>
          ))}
        </nav>
      </header>

      <main>
        <section id="top" className="relative pt-32 pb-12 px-4 md:px-12 min-h-screen flex flex-col justify-end dots">
          <p className="mono flex items-center gap-3 mb-5"><Dot /> Fashion designer — India — Open to work</p>
          <h1 className="dm text-[clamp(4rem,15vw,13rem)] leading-[0.82]">
            Aastha<br /><em className="text-(--color-accent)">Rawat</em>
          </h1>
          <div className="mt-10 grid md:grid-cols-12 gap-4">
            <div className="md:col-span-5 rounded-[2rem] bg-(--color-card) p-7 ring-1 ring-(--color-ink)/10 shadow-[0_10px_40px_rgb(90_60_10/0.10)]">
              <p className="mono opacity-60">( About )</p>
              <p className="mt-3 text-xl leading-snug">Moodboards to production-ready tech packs: collections, prints and brand creative that balance mood and make.</p>
              <div className="mt-6 flex gap-3 flex-wrap">
                <a href="#work" className="px-6 py-3.5 rounded-full bg-(--color-ink) text-white hover:bg-(--color-accent) transition focus-visible:ring-2 ring-offset-2 ring-(--color-accent)">View work</a>
                <a href="#contact" className="px-6 py-3.5 rounded-full border border-(--color-ink)/30 hover:bg-(--color-ink) hover:text-white transition">Hire me</a>
              </div>
            </div>
            {["yinyang.jpg", "moodboard.jpg", "sale.jpg"].map((f, i) => (
              <motion.div key={f} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i, duration: 0.6 }}
                className={`rounded-[2rem] overflow-hidden bg-(--color-card) ring-1 ring-(--color-ink)/10 shadow-[0_10px_40px_rgb(90_60_10/0.10)] ${i === 0 ? "md:col-span-3" : "md:col-span-2"}`}>
                <img src={img(f)} alt="" className="w-full h-full object-cover min-h-48" />
              </motion.div>
            ))}
          </div>
        </section>

        <div className="overflow-hidden bg-(--color-ink) text-white py-5">
          <div className="marquee flex w-max whitespace-nowrap dm text-4xl italic">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => <span key={i} className="px-8">{m} <span className="text-(--color-gold)">✦</span></span>)}
          </div>
        </div>

        <section id="work" className="px-4 md:px-12 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10 pt-6 border-t border-(--color-ink)/40">
            <div>
              <p className="mono opacity-60">( 01 — Selected work )</p>
              <h2 className="dm text-6xl md:text-8xl mt-2">Selected <em className="text-(--color-accent)">work</em></h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["All", ...CATS] as const).map(c => (
                <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
                  className={`mono px-5 py-3 rounded-full transition focus-visible:ring-2 ring-(--color-accent) ${filter === c ? "bg-(--color-ink) text-white" : "bg-(--color-card) hover:bg-(--color-ink)/10"}`}>{c}</button>
              ))}
            </div>
          </div>
          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-5">
            <AnimatePresence>
              {list.map((p, i) => (
                <motion.button layout key={p.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setOpen(p)}
                  className="group block w-full text-left mb-5 break-inside-avoid rounded-[2rem] bg-(--color-card) p-3 ring-1 ring-(--color-ink)/10 shadow-[0_10px_40px_rgb(90_60_10/0.10)] hover:shadow-[0_20px_60px_rgb(0_0_0/0.14)] hover:-translate-y-1 transition duration-300 focus-visible:ring-2 ring-(--color-accent)">
                  <div className="overflow-hidden rounded-[1.4rem] bg-(--color-canvas)">
                    <img src={img(p.img)} alt={p.title} loading="lazy" className="w-full transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex justify-between items-center px-3 pt-4 pb-2 gap-3">
                    <div>
                      <p className="mono opacity-50">{String(i + 1).padStart(2, "0")} / {p.cat}</p>
                      <h3 className="text-lg font-medium mt-1">{p.title}</h3>
                    </div>
                    <span className="shrink-0 w-11 h-11 rounded-full bg-(--color-canvas) flex items-center justify-center group-hover:bg-(--color-accent) group-hover:text-white transition"><ArrowUpRight size={18} /></span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="process" className="mx-3 md:mx-6 rounded-[2.5rem] px-6 md:px-12 py-20 bg-(--color-ink) text-white dots-dark">
          <p className="mono opacity-60">( 02 — Process )</p>
          <h2 className="dm text-6xl md:text-8xl mt-2 mb-12">Mood <em className="text-(--color-gold)">to</em> Market</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {PROCESS.map(([n, t, d]) => (
              <div key={n} className="rounded-[2rem] bg-white/8 border border-white/10 p-7 backdrop-blur">
                <span className="dm text-5xl italic text-(--color-gold) border-b border-white/20 pb-3 block">{n}</span>
                <h3 className="text-2xl mt-8 font-medium">{t}</h3>
                <p className="mt-3 opacity-70">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="px-4 md:px-12 py-24 grid md:grid-cols-12 gap-5">
          <div className="md:col-span-4 rounded-[2rem] overflow-hidden bg-(--color-card) p-3 ring-1 ring-(--color-ink)/10 shadow-[0_10px_40px_rgb(90_60_10/0.10)]">
            <img src={img("avatar.jpg")} alt="Aastha Rawat" className="w-full aspect-square object-cover rounded-[1.4rem]" />
          </div>
          <div className="md:col-span-8 rounded-[2rem] bg-(--color-card) p-8 md:p-12 ring-1 ring-(--color-ink)/10 shadow-[0_10px_40px_rgb(90_60_10/0.10)]">
            <p className="mono opacity-60">( 03 — About )</p>
            <h2 className="dm text-5xl md:text-7xl mt-2">Hello, I’m <em className="text-(--color-accent)">Aastha.</em></h2>
            <p className="mt-6 text-xl max-w-2xl opacity-80">I’m a fashion designer working across the whole pipeline: concept and moodboards, illustration, print and weave development, technical flats and brand creative. I look for the tension between opposites and turn it into wearable collections.</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Photoshop", "Illustrator", "Tech packs", "Draping", "Colour stories", "Social creative"].map(s => (
                <li key={s} className="mono px-4 py-2.5 rounded-full bg-(--color-canvas)">{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="mx-3 md:mx-6 mb-3 rounded-[2.5rem] px-6 py-24 text-center bg-(--color-gold) text-(--color-ink)">
          <p className="mono">( 04 — Contact ) — Available for freelance &amp; full-time</p>
          <h2 className="dm text-[clamp(3rem,11vw,10rem)] leading-[0.9] mt-5">Let’s <em>talk.</em></h2>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <a href="mailto:hello@example.com" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-(--color-card) text-(--color-ink) hover:scale-105 transition focus-visible:ring-2 ring-offset-2 ring-(--color-ink)"><Mail size={18} /> hello@example.com</a>
            <a href="https://www.behance.net/aastharawat" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white hover:bg-(--color-card) hover:text-(--color-ink) transition">Behance <ArrowUpRight size={18} /></a>
          </div>
        </section>
      </main>

      <footer className="mono px-6 md:px-12 py-6 opacity-60 flex justify-between"><span>© {new Date().getFullYear()} Aastha Rawat</span><a href="#top">Top ↑</a></footer>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end p-3" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
            <motion.div initial={{ x: 80 }} animate={{ x: 0 }} exit={{ x: 80 }} onClick={e => e.stopPropagation()}
              className="w-full md:w-[620px] h-full overflow-y-auto rounded-[2rem] bg-(--color-canvas) p-6 md:p-10">
              <button onClick={() => setOpen(null)} aria-label="Close" className="ml-auto flex items-center justify-center w-11 h-11 rounded-full bg-(--color-card) hover:bg-(--color-ink) hover:text-white transition"><X size={20} /></button>
              <p className="mono text-(--color-accent) mt-2">{open.cat} — {open.year}</p>
              <h3 className="dm text-4xl md:text-5xl mt-2">{open.title}</h3>
              <p className="mt-4 text-lg opacity-80">{open.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">{open.tools.map(t => <span key={t} className="mono px-3 py-2 rounded-full bg-(--color-card)">{t}</span>)}</div>
              <div className="mt-8 space-y-4">
                {[open.img, ...(open.extra ?? [])].map(f => <img key={f} src={img(f)} alt={open.title} className="w-full rounded-[1.5rem]" />)}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
