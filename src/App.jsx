import { Fragment, useEffect, useMemo, useState } from 'react';
import recipes, {
  sections,
  allowedFlours,
  forbiddenFlours,
  antiContaminationRules,
} from './data/recipes';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChefHat,
  ChevronDown,
  Clock3,
  Heart,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  WheatOff,
} from './components/Icons';

function getCategoryStyle(category) {
  if (category === 'BEBIDA') return { background: '#d6f0fa', color: '#0f5f7d', label: 'BEBIDA' };
  if (category === 'SALADO') return { background: '#dcefe2', color: '#1f5a42', label: 'SALADO' };
  if (category === 'DULCE') return { background: '#ffe0ea', color: '#8a2f4d', label: 'DULCE' };
  if (category === 'DULCE DESAYUNO') return { background: '#ffd6e7', color: '#8a2f4d', label: 'DULCE DESAYUNO' };
  return { background: '#ffeec2', color: '#7a5510', label: 'BONUS DULCE' };
}

export default function App() {
  const [view, setView] = useState('menu');
  const [query, setQuery] = useState('');
  const [notes, setNotes] = useState([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteText, setNoteText] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch('actions', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'records.list', args: { collection: 'mis-notas' } }),
        });
        const payload = await response.json();
        if (response.ok && !payload.error && Array.isArray(payload.data?.records)) {
          setNotes(
            payload.data.records.map((record) => ({
              id: record.id,
              title: String(record.value?.title || ''),
              text: String(record.value?.text || ''),
            })),
          );
        }
      } catch {}
    })();
  }, []);

  const saveNote = async () => {
    if (!noteTitle.trim() || !noteText.trim()) {
      setStatusMessage('Escribí un título y una nota para guardarla.');
      return;
    }
    setSavingNote(true);
    setStatusMessage('');
    try {
      const idempotencyKey = `nota-${Date.now()}-${noteTitle.trim().length}`;
      const response = await fetch('actions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'records.create',
          args: {
            collection: 'mis-notas',
            value: { title: noteTitle.trim(), text: noteText.trim() },
            idempotency_key: idempotencyKey,
          },
        }),
      });
      const payload = await response.json();
      if (!response.ok || payload.error) throw Error(payload.error || 'No se pudo guardar la nota.');
      const data = payload.data;
      setNotes((current) => [
        { id: data.id, title: data.value.title, text: data.value.text },
        ...current,
      ]);
      setNoteTitle('');
      setNoteText('');
      setStatusMessage('Nota guardada.');
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'No se pudo guardar la nota.');
    } finally {
      setSavingNote(false);
    }
  };

  const deleteNote = async (id) => {
    try {
      const response = await fetch('actions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'records.delete', args: { collection: 'mis-notas', id } }),
      });
      const payload = await response.json();
      if (!response.ok || payload.error) throw Error(payload.error || 'No se pudo borrar.');
      setNotes((current) => current.filter((note) => note.id !== id));
      setStatusMessage('Nota borrada.');
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'No se pudo borrar la nota.');
    }
  };

  const category =
    view === 'salado'
      ? 'SALADO'
      : view === 'dulce'
        ? 'DULCE'
        : view === 'desayuno'
          ? 'DULCE DESAYUNO'
          : view === 'bonus'
            ? 'BONUS DULCE'
            : view === 'bebidas'
              ? 'BEBIDA'
              : null;

  const visibleRecipes = useMemo(
    () =>
      category
        ? recipes.filter(
            (recipe) =>
              recipe.cat === category && recipe.name.toLowerCase().includes(query.trim().toLowerCase()),
          )
        : [],
    [category, query],
  );

  const secondBatchId =
    category === 'SALADO' ? visibleRecipes.find((recipe) => (recipe.num ?? recipe.id) > 15)?.id : undefined;

  const navigate = (nextView) => {
    setView(nextView);
    setQuery('');
    setExpandedId(null);
    window.scrollTo({ top: 0 });
  };

  const heading =
    view === 'salado'
      ? 'Saladas'
      : view === 'dulce'
        ? 'Dulces simples'
        : view === 'desayuno'
          ? 'Dulces para desayuno y merienda'
          : view === 'bonus'
            ? 'Bonus dulce de tentación'
            : view === 'bebidas'
              ? 'Bebidas refrescantes • 15 plus'
              : '';

  return (
    <div
      data-safe-area-inset-root
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}
      className="min-h-screen bg-[var(--cream)] text-[var(--ink)] overflow-x-clip"
    >
      <header className="bg-[var(--green)] text-white">
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-6 sm:px-6 sm:pt-8">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em]">
            <span className="rounded-full bg-white/20 px-3 py-1.5">Recetario casero</span>
            <span className="rounded-full bg-[var(--orange)] px-3 py-1.5">75 recetas • Versión liviana</span>
          </div>
          <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.4rem,9vw,4.4rem)] leading-[0.95] font-black">
            Sin Gluten,
            <br />
            <span className="text-[#ffd58f]">Sin Vueltas.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[15px] sm:text-base leading-relaxed text-white/90">
            Versión liviana para el celular: elegí una sección y solo se cargan esas 15 recetas. Las fotos cargan cuando bajás hasta cada receta.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-[#245944]">
            📱 Fotos livianas • Sin videos • Sin fondos pesados
          </p>
        </div>
      </header>

      <nav
        data-safe-area-sticky-top
        style={{ top: 'var(--safe-area-inset-top)' }}
        className="sticky z-20 border-b border-[var(--line)] bg-[var(--cream)]/95 backdrop-blur"
      >
        <div className="mx-auto max-w-6xl px-3 py-3 sm:px-6">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => navigate('menu')}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-extrabold ${view === 'menu' ? 'bg-[var(--ink)] text-white' : 'bg-white border border-[var(--line)]'}`}
            >
              Menú
            </button>
            <button
              onClick={() => navigate('guia')}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-extrabold ${view === 'guia' ? 'bg-[var(--ink)] text-white' : 'bg-white border border-[var(--line)]'}`}
            >
              Guía de harinas
            </button>
            {sections.map((section) => (
              <button
                key={section.key}
                onClick={() => navigate(section.key)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-extrabold ${view === section.key ? 'text-white' : 'bg-white border border-[var(--line)]'}`}
                style={view === section.key ? { background: section.color } : {}}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {view === 'menu' && (
          <>
            <section
              aria-label="Qué harina usar para cada cosa"
              className="rounded-[26px] border-2 border-[var(--green)] bg-[var(--paper)] p-5 sm:p-7 card-shadow"
            >
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--green)]">
                Guía grande • Antes de cocinar • Aprendé sin depender de la premezcla
              </p>
              <h2 className="font-display text-[clamp(1.7rem,6vw,2.5rem)] leading-tight mt-2">
                QUÉ HARINA USAR PARA CADA COSA — Guía para aprender, sin depender de la premezcla
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                La premezcla Sin TACC es solo una mezcla ya hecha de harina de arroz + harina de mandioca + maicena, con polvo para hornear. Sirve, pero si siempre usás “premezcla” no aprendés qué hace cada harina. Acá aprendemos a usar cada harina sola, con su cantidad y su motivo: es más casero, más barato y entendés por qué cada receta sale bien. En cada receta vas a ver la combinación exacta; si querés, podés usar premezcla Sin TACC en la misma cantidad, pero acá aprendés con harinas sueltas.
              </p>
              <p className="mt-3 rounded-2xl bg-[#fff7e8] border border-[var(--orange)] p-4 text-sm leading-relaxed font-bold">
                Regla de oro: todas las harinas tienen que decir Sin TACC con logo oficial. Avena común NO se usa nunca: solo avena Sin TACC certificada.
              </p>
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl bg-[var(--green-soft)] p-4">
                  <p className="font-black">Para TARTA SALADA — base que se estira y no se rompe</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Harina de mandioca Sin TACC 50% + harina de arroz Sin TACC 50%.</strong> Por qué: la mandioca da elasticidad, el arroz da firmeza. Ejemplo: tarta de verdura, tarta de pollo.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-[var(--line)] p-4">
                  <p className="font-black">Para EMPANADAS saladas</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Harina de mandioca Sin TACC 60% + harina de arroz Sin TACC 40%.</strong> Por qué: se estira sin romperse y se cierra bien.
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--green-soft)] p-4">
                  <p className="font-black">Para MILANESAS / REBOZADO</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Maicena Sin TACC sola.</strong> Por qué: queda crocante, se consigue en todos lados y no hay riesgo de confundirla con pan rallado común con gluten.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-[var(--line)] p-4">
                  <p className="font-black">Para PAN / PANQUEQUES salados</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Harina de arroz Sin TACC + maicena Sin TACC.</strong> Por qué: el arroz da miga, la maicena suaviza.
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--green-soft)] p-4">
                  <p className="font-black">Para BIZCOCHUELO / TORTA DULCE esponjosa</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Harina de arroz Sin TACC 70% + maicena Sin TACC 30% + polvo para hornear Sin TACC.</strong> Por qué: sube liviano y queda esponjoso.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-[var(--line)] p-4">
                  <p className="font-black">Para BUDÍN / MUFFIN húmedo</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Harina de almendras Sin TACC 50% + harina de arroz Sin TACC 50%.</strong> Por qué: las almendras dan humedad y el arroz sostiene la miga.
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--green-soft)] p-4">
                  <p className="font-black">Para GALLETITAS / COOKIES</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Harina de arroz Sin TACC + maicena Sin TACC</strong>, o avena Sin TACC certificada para galletitas de avena. Por qué: quedan crocantes y no se desarman.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-[var(--line)] p-4">
                  <p className="font-black">Para BASE DE TARTA DULCE / LEMON PIE</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Harina de arroz Sin TACC + maicena Sin TACC + manteca.</strong> Por qué: queda quebradiza como masa sablee.
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--green-soft)] p-4">
                  <p className="font-black">Para CRUMBLE / GRANOLA</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Avena Sin TACC certificada sola</strong> (en crumble, con harina de almendras). Por qué: da crocancia.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-[var(--line)] p-4">
                  <p className="font-black">Para ESPESAR salsas, crema pastelera, flan</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Maicena Sin TACC sola.</strong> Por qué: espesa sin sabor y deja todo liso.
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--green-soft)] p-4">
                  <p className="font-black">Para ÑOQUIS</p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <strong>Harina de mandioca Sin TACC + papa.</strong> Por qué: la mandioca da elasticidad y los ñoquis no se desarman.
                  </p>
                </div>
              </div>
              <p className="mt-5 rounded-2xl bg-[#fff0c9] p-4 text-sm leading-relaxed font-bold">
                Ejemplo rápido: si una receta dice “200 g de harinas”, para bizcochuelo son 140 g de arroz + 60 g de maicena; para tarta salada, 100 g de mandioca + 100 g de arroz. Siempre con las cantidades de esa receta.
              </p>
            </section>

            <section className="rounded-[26px] bg-[var(--paper)] border border-[var(--line)] p-5 sm:p-7 card-shadow mt-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--orange)]">Primero, lo importante</p>
              <h2 className="font-display text-[clamp(1.7rem,6vw,2.5rem)] leading-tight mt-2">
                Guía de harinas permitidas sin gluten
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Antes de cocinar, revisá esta lista. En cada receta usá solo harinas de esta lista, siempre con logo Sin TACC.
              </p>
              <div className="mt-4 rounded-2xl border-2 border-[var(--orange)] bg-[#fff7e8] p-4">
                <p className="font-black">¿Existe el pan rallado Sin TACC?</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                  Sí, existe en Argentina, marcas certificadas como rebozador Sin TACC. Pero en este recetario usamos <strong className="text-[var(--ink)]">MAICENA</strong> para rebozar porque: 1) se consigue en todos lados, 2) es más barata, 3) no hay riesgo de confusión con el pan rallado común con gluten. Si vos ya tenés rebozador Sin TACC certificado, lo podés usar igual en la misma cantidad.
                </p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {allowedFlours.map(([name, description]) => (
                  <div key={name} className="rounded-2xl bg-[var(--green-soft)] p-4">
                    <p className="font-extrabold flex gap-2">
                      <Check size={18} className="shrink-0 text-[var(--green)]" /> {name}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border-2 border-[#e9a0a0] bg-[#fff1f1] p-4">
                <p className="font-black text-[#8a2f2f] flex items-center gap-2">
                  <WheatOff size={19} /> PROHIBIDAS — no se usan en ninguna receta
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {forbiddenFlours.map((name) => (
                    <span key={name} className="rounded-full bg-white px-3 py-1.5 text-sm font-extrabold line-through decoration-red-400">
                      {name}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#6e3f3f]">
                  Si un paquete no dice Sin TACC ni muestra el logo oficial, no lo uses aunque parezca parecido.
                </p>
              </div>
              <button
                onClick={() => navigate('guia')}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--green)] px-5 py-3 text-sm font-extrabold text-white"
              >
                Ver guía anti-contaminación <BookOpen size={17} />
              </button>
            </section>

            <section className="mt-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--orange)]">El menú</p>
              <h2 className="font-display text-[clamp(1.7rem,6vw,2.5rem)] leading-tight mt-1">¿Qué querés cocinar hoy?</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Tocá una sección. Solo se cargan esas 15 recetas.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {sections.map((section) => (
                  <button
                    key={section.key}
                    onClick={() => navigate(section.key)}
                    className="rounded-[24px] bg-white border border-[var(--line)] p-5 text-left card-shadow"
                  >
                    <span className="inline-block rounded-full px-3 py-1.5 text-xs font-black text-white" style={{ background: section.color }}>
                      {section.range}
                    </span>
                    <span className="font-display block text-[28px] leading-none mt-3">{section.label}</span>
                    <span className="block mt-2 text-sm leading-relaxed text-[var(--muted)]">{section.sub}</span>
                    <span className="mt-4 inline-block rounded-full px-4 py-2 text-sm font-extrabold text-white" style={{ background: section.color }}>
                      Ver las {section.key === 'salado' ? 30 : 15} recetas →
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-6 rounded-[26px] bg-[var(--green)] text-white p-5 sm:p-7">
              <h2 className="font-display text-2xl sm:text-3xl">Cocinar sin gluten también puede ser fácil.</h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-white/85">
                Empezá por una receta corta, seguí el paso a paso y confiá en el proceso. Lo rico está en lo simple.
              </p>
            </section>
          </>
        )}

        {view === 'guia' && (
          <section className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-[26px] bg-[var(--paper)] p-5 sm:p-7 border border-[var(--line)] card-shadow">
              <div className="flex items-center gap-2 text-[var(--green)] font-black">
                <ShieldCheck /> GUÍA ANTI-CONTAMINACIÓN
              </div>
              <h2 className="font-display text-3xl mt-3 leading-tight">Antes de cocinar, 5 reglas que cuidan todo.</h2>
              <div className="mt-5 rounded-2xl border-2 border-[var(--orange)] bg-[#fff7e8] p-4">
                <p className="font-black text-[var(--ink)]">¿Existe el pan rallado Sin TACC?</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Sí, existe en Argentina, marcas certificadas como rebozador Sin TACC. Pero en este recetario usamos <strong className="text-[var(--ink)]">MAICENA</strong> para rebozar porque: 1) se consigue en todos lados, 2) es más barata, 3) no hay riesgo de confusión con el pan rallado común con gluten. Si vos ya tenés rebozador Sin TACC certificado, lo podés usar igual en la misma cantidad.
                </p>
              </div>
              <div className="mt-5 space-y-4">
                {antiContaminationRules.map(([title, description], index) => (
                  <div key={title} className="flex gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--green-soft)] font-black text-[var(--green)]">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-extrabold">{title}</p>
                      <p className="text-sm leading-relaxed text-[var(--muted)]">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => navigate('menu')}
                className="mt-6 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-extrabold text-white"
              >
                Volver al menú
              </button>
            </div>
            <div className="rounded-[26px] bg-white p-5 sm:p-6 border border-[var(--line)]">
              <h3 className="font-display text-2xl flex items-center gap-2">
                <WheatOff size={22} /> Harinas: permitidas y prohibidas
              </h3>
              <div className="mt-4 space-y-3">
                <p className="text-sm font-black text-[var(--green)]">PERMITIDAS (con logo Sin TACC)</p>
                {allowedFlours.map(([name, description]) => (
                  <div key={name} className="rounded-xl bg-[var(--green-soft)] p-3">
                    <p className="text-sm font-extrabold">{name}</p>
                    <p className="text-sm text-[var(--muted)]">{description}</p>
                  </div>
                ))}
                <p className="text-sm font-black text-[#8a2f2f] pt-1">PROHIBIDAS</p>
                {forbiddenFlours.map((name) => (
                  <div key={name} className="rounded-xl bg-[#fff1f1] p-3">
                    <p className="text-sm font-extrabold line-through decoration-red-400">{name}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {category && (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <button
                  onClick={() => navigate('menu')}
                  className="inline-flex items-center gap-1 text-sm font-extrabold text-[var(--green)]"
                >
                  <ArrowLeft size={16} /> Volver al menú
                </button>
                <h2 className="font-display text-[clamp(1.8rem,6vw,3rem)] leading-none mt-2">{heading}</h2>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {visibleRecipes.length} de {category === 'SALADO' ? 30 : 15} recetas • Tocá una receta para ver ingredientes y pasos.
                </p>
              </div>
              <span
                className="shrink-0 rounded-full px-3 py-1.5 text-xs font-black text-white"
                style={{ background: getCategoryStyle(category).color }}
              >
                {category}
              </span>
            </div>

            <label className="mt-4 flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-white px-4 py-3 shadow-sm">
              <Search size={20} className="shrink-0 text-[var(--orange)]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscá en esta sección: pizza, flan, brownie…"
                className="w-full bg-transparent text-[15px] font-bold outline-none placeholder:text-zinc-400"
              />
            </label>

            {category === 'DULCE DESAYUNO' && (
              <p className="mt-3 rounded-2xl bg-[#fff0f6] border-2 border-[#f2a6c2] p-4 text-sm font-bold leading-relaxed">
                D1 a D15 • Todas las harinas son Sin Gluten / Sin TACC con logo oficial. Ninguna receta lleva harina de trigo, cebada, centeno ni avena común.
              </p>
            )}
            {category === 'BEBIDA' && (
              <p className="mt-3 rounded-2xl bg-[#eaf7fd] border-2 border-[#a8dcf0] p-4 text-sm font-bold leading-relaxed">
                B1 a B15 • BEBIDAS REFRESCANTES - 15 PLUS • De frutas y semillas, fáciles de hacer. Activá la chía en líquido antes de mezclar y molí el lino justo antes de licuar.
              </p>
            )}

            {visibleRecipes.length === 0 ? (
              <div className="mt-6 rounded-3xl bg-white p-8 text-center border border-[var(--line)]">
                <p className="font-display text-2xl">No encontramos esa receta en esta sección</p>
                <p className="mt-2 text-[var(--muted)]">Probá con otra palabra.</p>
                <button
                  onClick={() => setQuery('')}
                  className="mt-4 rounded-full bg-[var(--green)] px-5 py-3 text-white font-extrabold"
                >
                  Mostrar las {category === 'SALADO' ? 30 : 15} recetas
                </button>
              </div>
            ) : (
              <div className="recipe-grid mt-6">
                {visibleRecipes.map((recipe) => {
                  const isExpanded = expandedId === recipe.id;
                  const categoryStyle = getCategoryStyle(recipe.cat);
                  return (
                    <Fragment key={recipe.id}>
                      {recipe.id === secondBatchId && (
                        <div className="col-span-full mt-2 rounded-[22px] bg-[var(--green-soft)] p-4 sm:p-5">
                          <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--green)]">Saladas • Segunda tanda</p>
                          <h3 className="font-display text-[clamp(1.5rem,5vw,2.1rem)] leading-tight mt-1">
                            SALADAS PARTE 2 - 15 MÁS
                          </h3>
                          <p className="mt-1 text-sm text-[var(--muted)]">
                            Recetas 16 a 30, con preparación más explicativa paso a paso.
                          </p>
                        </div>
                      )}
                      <article
                        className={`overflow-hidden rounded-[26px] border card-shadow flex flex-col ${recipe.cat === 'BEBIDA' ? 'border-[#a8dcf0] bg-[#eef9fd]' : 'border-[var(--line)] bg-[var(--paper)]'}`}
                      >
                        <div className="relative">
                          <span className="absolute left-3 top-3 z-10 rounded-full bg-white px-3 py-1.5 text-xs font-black shadow">
                            N° {recipe.code ?? recipe.num ?? recipe.id}
                          </span>
                          <span
                            className="absolute right-3 top-3 z-10 rounded-full px-3 py-1.5 text-xs font-black"
                            style={{ background: categoryStyle.background, color: categoryStyle.color }}
                          >
                            {categoryStyle.label}
                          </span>
                          {recipe.image ? (
                            <img
                              src={recipe.image}
                              alt={recipe.name}
                              loading="lazy"
                              decoding="async"
                              className={recipe.cat === 'BEBIDA' ? 'aspect-[3/4] w-full object-cover' : 'aspect-[4/3] w-full object-cover'}
                            />
                          ) : (
                            <div className="aspect-[4/3] w-full flex flex-col items-center justify-center px-6 text-center bg-[var(--cream-2)]">
                              <span className="text-5xl">🍽️</span>
                              <p className="mt-3 max-w-[260px] text-sm font-black leading-tight">{recipe.name}</p>
                              <p className="mt-1 text-xs font-bold opacity-70">Foto no incluida en esta edición liviana</p>
                            </div>
                          )}
                        </div>
                        <div className="p-4 sm:p-5 flex flex-col flex-1">
                          <h3 className="font-display text-[22px] leading-tight">{recipe.name}</h3>
                          {recipe.benefit && (
                            <p className="mt-3 inline-flex w-fit max-w-full items-center gap-1.5 rounded-full bg-[#d6f0fa] px-3 py-1.5 text-xs font-black text-[#0f5f7d] [overflow-wrap:anywhere]">
                              ✦ {recipe.benefit}
                            </p>
                          )}
                          <div className="mt-3 flex flex-wrap gap-2 text-xs font-extrabold">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--orange-soft)] px-2.5 py-1.5">
                              <Clock3 size={14} /> {recipe.time}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--green-soft)] px-2.5 py-1.5">
                              <Users size={14} /> {recipe.servings}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--cream-2)] px-2.5 py-1.5">
                              <Sparkles size={14} /> Muy fácil
                            </span>
                          </div>
                          <button
                            onClick={() => setExpandedId(isExpanded ? null : recipe.id)}
                            aria-expanded={isExpanded}
                            className="mt-4 flex w-full items-center justify-between rounded-xl bg-[var(--ink)] px-4 py-3 text-sm font-extrabold text-white"
                          >
                            {isExpanded ? 'Cerrar receta' : 'Ver ingredientes y pasos'}
                            <ChevronDown size={18} className={`transition ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                          {isExpanded && (
                            <div className="mt-5 space-y-5">
                              <div>
                                <p className="font-black text-[var(--green)]">Ingredientes</p>
                                <ul className="mt-2 space-y-1.5">
                                  {recipe.ingredients.map((ingredient) => (
                                    <li key={ingredient} className="flex gap-2 text-sm leading-relaxed">
                                      <Check size={16} className="mt-0.5 shrink-0 text-[var(--orange)]" />
                                      {ingredient}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              {recipe.flours && (
                                <div className="rounded-2xl border-2 border-[#f2a6c2] bg-[#fff0f6] p-4">
                                  <p className="font-black text-[#8a2f4d]">Harinas que podés usar</p>
                                  <ul className="mt-2 space-y-1.5">
                                    {recipe.flours.map((flour) => (
                                      <li key={flour} className="flex gap-2 text-sm leading-relaxed">
                                        <Check size={16} className="mt-0.5 shrink-0 text-[#e85d8f]" />
                                        {flour}
                                      </li>
                                    ))}
                                  </ul>
                                  <p className="mt-2 text-xs font-bold leading-relaxed text-[#6e3f3f]">
                                    Todas las opciones son Sin Gluten / Sin TACC con logo oficial. Nunca uses harina de trigo, cebada, centeno ni avena común.
                                  </p>
                                </div>
                              )}
                              <div>
                                <p className="font-black text-[var(--green)]">Paso a paso</p>
                                <ol className="mt-2 space-y-2.5">
                                  {recipe.steps.map((step, index) => (
                                    <li key={step} className="flex gap-2.5 text-sm leading-relaxed">
                                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--orange)] text-xs font-black text-white">
                                        {index + 1}
                                      </span>
                                      {step}
                                    </li>
                                  ))}
                                </ol>
                              </div>
                              <div className="rounded-2xl bg-[#fff0c9] p-4">
                                <p className="flex gap-1.5 font-black text-sm">
                                  <ChefHat size={18} /> Para que salga bien
                                </p>
                                <p className="mt-1 text-sm leading-relaxed">{recipe.tip}</p>
                              </div>
                              <p className="rounded-2xl bg-[var(--green-soft)] p-3 text-xs font-bold leading-relaxed">
                                Verificá que todos los ingredientes digan Sin TACC / logo oficial.
                              </p>
                            </div>
                          )}
                        </div>
                      </article>
                    </Fragment>
                  );
                })}
              </div>
            )}
          </>
        )}

        <footer className="mt-10 border-t border-[var(--line)] pt-6 pb-10 text-center">
          <div className="mx-auto flex max-w-3xl items-start gap-2 text-sm leading-relaxed text-[var(--muted)]">
            <Heart size={18} className="mt-0.5 shrink-0 text-[var(--orange)]" />
            <p>
              Recetario casero. Si tenés celiaquía diagnosticada, consultá con tu médico o nutricionista. Siempre verificá logo Sin TACC.
            </p>
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest opacity-60">Sin Gluten, Sin Vueltas • 75 recetas</p>
        </footer>
      </main>
    </div>
  );
}
