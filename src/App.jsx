import { Fragment, useEffect, useMemo, useState } from 'react';
import heroImage from './assets/hero-cocina.jpg';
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

const HARINA_GUIDE = [
  {
    title: 'Para TARTA SALADA — base que se estira y no se rompe',
    text: 'Harina de mandioca Sin TACC 50% + harina de arroz Sin TACC 50%. Por qué: la mandioca da elasticidad, el arroz da firmeza. Ejemplo: tarta de verdura, tarta de pollo.',
  },
  {
    title: 'Para EMPANADAS saladas',
    text: 'Harina de mandioca Sin TACC 60% + harina de arroz Sin TACC 40%. Por qué: se estira sin romperse y se cierra bien.',
  },
  {
    title: 'Para MILANESAS / REBOZADO',
    text: 'Maicena Sin TACC sola. Por qué: queda crocante, se consigue en todos lados y no hay riesgo de confundirla con pan rallado común con gluten.',
  },
  {
    title: 'Para PAN / PANQUEQUES salados',
    text: 'Harina de arroz Sin TACC + maicena Sin TACC. Por qué: el arroz da miga, la maicena suaviza.',
  },
  {
    title: 'Para BIZCOCHUELO / TORTA DULCE esponjosa',
    text: 'Harina de arroz Sin TACC 70% + maicena Sin TACC 30% + polvo para hornear Sin TACC. Por qué: sube liviano y queda esponjoso.',
  },
  {
    title: 'Para BUDÍN / MUFFIN húmedo',
    text: 'Harina de almendras Sin TACC 50% + harina de arroz Sin TACC 50%. Por qué: las almendras dan humedad y el arroz sostiene la miga.',
  },
  {
    title: 'Para GALLETITAS / COOKIES',
    text: 'Harina de arroz Sin TACC + maicena Sin TACC, o avena Sin TACC certificada para galletitas de avena. Por qué: quedan crocantes y no se desarman.',
  },
  {
    title: 'Para BASE DE TARTA DULCE / LEMON PIE',
    text: 'Harina de arroz Sin TACC + maicena Sin TACC + manteca. Por qué: queda quebradiza como masa sablee.',
  },
  {
    title: 'Para CRUMBLE / GRANOLA',
    text: 'Avena Sin TACC certificada sola (en crumble, con harina de almendras). Por qué: da crocancia.',
  },
  {
    title: 'Para ESPESAR salsas, crema pastelera, flan',
    text: 'Maicena Sin TACC sola. Por qué: espesa sin sabor y deja todo liso.',
  },
  {
    title: 'Para ÑOQUIS',
    text: 'Harina de mandioca Sin TACC + papa. Por qué: la mandioca da elasticidad y los ñoquis no se desarman.',
  },
];

const CATEGORY_STYLES = {
  BEBIDA: { background: '#20332e', color: '#82bca9', label: 'BEBIDA' },
  SALADO: { background: '#253423', color: '#a4cf80', label: 'SALADO' },
  DULCE: { background: '#3b2a21', color: '#de8c60', label: 'DULCE' },
  'DULCE DESAYUNO': { background: '#382f1e', color: '#e5b85e', label: 'DULCE DESAYUNO' },
  'BONUS DULCE': { background: '#382528', color: '#de8b8b', label: 'BONUS DULCE' },
};

const SECTION_ACCENTS = {
  salado: '#a4cf80',
  dulce: '#de8c60',
  desayuno: '#e5b85e',
  bonus: '#de8b8b',
  bebidas: '#82bca9',
};

const NAV_SHORT_LABELS = {
  salado: 'Saladas',
  dulce: 'Dulces',
  desayuno: 'Desayuno',
  bonus: 'Bonus',
  bebidas: 'Bebidas',
};

const BREADCRUMB_TEXT =
  'Sí, existe en Argentina, marcas certificadas como rebozador Sin TACC. Pero en este recetario usamos MAICENA para rebozar porque: 1) se consigue en todos lados, 2) es más barata, 3) no hay riesgo de confusión con el pan rallado común con gluten. Si vos ya tenés rebozador Sin TACC certificado, lo podés usar igual en la misma cantidad.';

const SCROLL_TARGETS = {
  menu: 'capitulo-menu',
  guia: 'capitulo-guia',
  salado: 'capitulo-recetas',
  dulce: 'capitulo-recetas',
  desayuno: 'capitulo-recetas',
  bonus: 'capitulo-recetas',
  bebidas: 'capitulo-recetas',
};

export default function App() {
  const [view, setView] = useState('menu');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollRequest, setScrollRequest] = useState(null);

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
    setMenuOpen(false);
    setScrollRequest({ view: nextView, token: Date.now() });
  };

  useEffect(() => {
    if (!scrollRequest) return;
    const target = document.getElementById(SCROLL_TARGETS[scrollRequest.view] ?? 'capitulo-menu');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [scrollRequest, view]);

  const goHome = () => {
    setView('menu');
    setQuery('');
    setExpandedId(null);
    setMenuOpen(false);
    setScrollRequest(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const navItems = [
    { key: 'menu', label: 'Menú' },
    { key: 'guia', label: 'Guía de harinas', short: 'Guía' },
    ...sections.map((section) => ({
      key: section.key,
      label: section.label,
      short: NAV_SHORT_LABELS[section.key],
    })),
  ];

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={goHome} aria-label="Ir al inicio">
            <span className="brand-seal" aria-hidden="true">Sg</span>
            <span>
              <span className="brand-name">Sin Gluten, Sin Vueltas</span>
              <span className="brand-sub">Recetario casero · 75 recetas</span>
            </span>
          </button>

          <nav className="nav-links" aria-label="Navegación principal">
            {navItems.map((item) => (
              <button
                key={item.key}
                className="nav-link"
                onClick={() => navigate(item.key)}
                aria-current={view === item.key ? 'page' : undefined}
              >
                {item.short || item.label}
              </button>
            ))}
          </nav>

          <span className="nav-issue">hecho para cocinar de verdad</span>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-menu" aria-label="Navegación móvil">
            {navItems.map((item) => (
              <button
                key={item.key}
                className="nav-link"
                onClick={() => navigate(item.key)}
                aria-current={view === item.key ? 'page' : undefined}
              >
                {item.label}
              </button>
            ))}
            <p className="mobile-menu-note">75 recetas caseras · siempre con logo Sin TACC</p>
          </nav>
        )}
      </header>

      <section className="hero" aria-label="Presentación del recetario">
        <div className="hero-frame">
          <div className="hero-layout">
            <div className="hero-copy">
              <span className="eyebrow">Cuaderno de cocina · Edición sin TACC</span>
              <div className="hero-rule" />
              <h1 className="hero-title">
                Comer rico, <em>sin gluten</em>, sin vueltas.
              </h1>
              <p className="hero-lead">
                75 recetas caseras para todos los días, hechas con harinas sueltas y sin depender de una
                premezcla. Ingredientes simples, medidas claras y el paso a paso de siempre.
              </p>
              <div className="hero-meta">
                <span>75 recetas</span>
                <span>5 secciones</span>
                <span>Harinas sueltas</span>
              </div>
              <p className="hero-note">de la mesa de casa a la tuya</p>
            </div>
            <figure className="hero-figure">
              <img
                src={heroImage}
                alt="Mesa de cocina con ingredientes frescos, verduras y preparaciones caseras"
              />
              <figcaption className="hero-caption">
                <span>Cocina casera · Ingredientes naturales</span>
                <span>Sin premezclas obligatorias</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <main className="content">
        {view === 'menu' && (
          <>
            <section className="chapter" aria-labelledby="capitulo-harinas">
              <div className="chapter-head">
                <span className="chapter-num">I</span>
                <h2 className="chapter-title" id="capitulo-harinas">
                  Qué harina usar para cada cosa
                </h2>
              </div>
              <p className="chapter-kicker">
                Guía para aprender, sin depender de la premezcla · Antes de cocinar
              </p>
              <div className="sheet sheet-olive">
                <p className="guideline-text">
                  La premezcla Sin TACC es solo una mezcla ya hecha de harina de arroz + harina de mandioca +
                  maicena, con polvo para hornear. Sirve, pero si siempre usás “premezcla” no aprendés qué hace
                  cada harina. Acá aprendemos a usar cada harina sola, con su cantidad y su motivo: es más
                  casero, más barato y entendés por qué cada receta sale bien. En cada receta vas a ver la
                  combinación exacta; si querés, podés usar premezcla Sin TACC en la misma cantidad, pero acá
                  aprendés con harinas sueltas.
                </p>
                <p className="sheet-quote">
                  Regla de oro: todas las harinas tienen que decir Sin TACC con logo oficial. Avena común NO se
                  usa nunca: solo avena Sin TACC certificada.
                </p>
                <div className="guideline-list">
                  {HARINA_GUIDE.map(({ title, text }) => (
                    <div className="guideline-row" key={title}>
                      <span className="guideline-label">{title}</span>
                      <p className="guideline-text">
                        <strong>{text.split('. Por qué:')[0]}.</strong>
                        {text.includes('. Por qué:') ? ` Por qué:${text.split('. Por qué:')[1]}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="sheet-quote">
                  Ejemplo rápido: si una receta dice “200 g de harinas”, para bizcochuelo son 140 g de arroz +
                  60 g de maicena; para tarta salada, 100 g de mandioca + 100 g de arroz. Siempre con las
                  cantidades de esa receta.
                </p>
              </div>
            </section>

            <section className="chapter" aria-labelledby="capitulo-permitidas">
              <div className="chapter-head">
                <span className="chapter-num">II</span>
                <h2 className="chapter-title" id="capitulo-permitidas">
                  Guía de harinas permitidas sin gluten
                </h2>
              </div>
              <p className="chapter-kicker">Primero, lo importante · Revisá esta lista antes de cocinar</p>
              <div className="sheet sheet-clay">
                <p className="guideline-text">
                  En cada receta usá solo harinas de esta lista, siempre con logo Sin TACC.
                </p>
                <p className="sheet-quote">
                  <strong>¿Existe el pan rallado Sin TACC?</strong> {BREADCRUMB_TEXT}
                </p>
                <div className="flour-grid">
                  {allowedFlours.map(([name, description]) => (
                    <div className="flour-item" key={name}>
                      <strong>
                        <Check size={17} /> {name}
                      </strong>
                      <p>{description}</p>
                    </div>
                  ))}
                </div>
                <div className="forbidden">
                  <p className="forbidden-title">
                    <WheatOff size={18} /> Prohibidas — no se usan en ninguna receta
                  </p>
                  <div className="forbidden-tags">
                    {forbiddenFlours.map((name) => (
                      <span className="forbidden-tag" key={name}>
                        {name}
                      </span>
                    ))}
                  </div>
                  <p className="guideline-text" style={{ marginTop: 12 }}>
                    Si un paquete no dice Sin TACC ni muestra el logo oficial, no lo uses aunque parezca
                    parecido.
                  </p>
                </div>
                <button onClick={() => navigate('guia')} className="ink-btn" style={{ marginTop: 20 }}>
                  Ver guía anti-contaminación <BookOpen size={16} />
                </button>
              </div>
            </section>

            <section className="chapter" aria-labelledby="capitulo-menu">
              <div className="chapter-head">
                <span className="chapter-num">III</span>
                <h2 className="chapter-title" id="capitulo-menu">
                  ¿Qué querés cocinar hoy?
                </h2>
              </div>
              <p className="chapter-kicker">El menú · Elegí una sección y abrí sus recetas</p>
              <div className="section-grid">
                {sections.map((section) => (
                  <button
                    key={section.key}
                    onClick={() => navigate(section.key)}
                    className="section-card"
                    style={{ '--accent': SECTION_ACCENTS[section.key] }}
                  >
                    <span className="section-range">{section.range}</span>
                    <h3>{section.label}</h3>
                    <p>{section.sub}</p>
                    <span className="section-cta">
                      Ver las {section.key === 'salado' ? 30 : 15} recetas →
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="sheet sheet-olive" style={{ marginTop: 42 }}>
              <p className="detail-label">Nota del cuaderno</p>
              <h2 className="chapter-title" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', marginTop: 8 }}>
                Cocinar sin gluten también puede ser fácil.
              </h2>
              <p className="chapter-kicker">
                Empezá por una receta corta, seguí el paso a paso y confiá en el proceso. Lo rico está en lo
                simple.
              </p>
            </section>
          </>
        )}

        {view === 'guia' && (
          <section className="chapter" aria-labelledby="capitulo-guia">
            <div className="chapter-head">
              <span className="chapter-num">IV</span>
              <h2 className="chapter-title" id="capitulo-guia">
                Guía anti-contaminación
              </h2>
            </div>
            <p className="chapter-kicker">Antes de cocinar, 5 reglas que cuidan todo</p>
            <div className="guide-layout">
              <div className="sheet sheet-olive">
                <p className="forbidden-title" style={{ color: 'var(--olive-dark)' }}>
                  <ShieldCheck size={19} /> Cinco reglas de cocina segura
                </p>
                <p className="sheet-quote">
                  <strong>¿Existe el pan rallado Sin TACC?</strong> {BREADCRUMB_TEXT}
                </p>
                <div className="rule-list">
                  {antiContaminationRules.map(([title, description], index) => (
                    <div className="rule-item" key={title}>
                      <span className="rule-num">{index + 1}</span>
                      <p>
                        <strong>{title}</strong>
                        {description}
                      </p>
                    </div>
                  ))}
                </div>
                <button onClick={() => navigate('menu')} className="text-btn" style={{ marginTop: 24 }}>
                  <ArrowLeft size={15} /> Volver al menú
                </button>
              </div>
              <div className="sheet">
                <h3 className="chapter-title" style={{ fontSize: 'clamp(1.4rem, 3vw, 1.9rem)' }}>
                  Harinas: permitidas y prohibidas
                </h3>
                <p className="detail-label" style={{ marginTop: 20 }}>
                  Permitidas · con logo Sin TACC
                </p>
                <div className="flour-grid" style={{ marginTop: 12 }}>
                  {allowedFlours.map(([name, description]) => (
                    <div className="flour-item" key={name}>
                      <strong>
                        <Check size={16} /> {name}
                      </strong>
                      <p>{description}</p>
                    </div>
                  ))}
                </div>
                <div className="forbidden">
                  <p className="forbidden-title">
                    <WheatOff size={17} /> Prohibidas
                  </p>
                  <div className="forbidden-tags">
                    {forbiddenFlours.map((name) => (
                      <span className="forbidden-tag" key={name}>
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {category && (
          <>
            <div id="capitulo-recetas" className="chapter-head" style={{ marginTop: 26 }}>
              <span className="chapter-num">
                {sections.find((s) => s.key === view)?.range.split(' ')[0] ?? '✦'}
              </span>
              <h2 className="chapter-title">{heading}</h2>
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginTop: 12,
              }}
            >
              <button onClick={() => navigate('menu')} className="text-btn">
                <ArrowLeft size={15} /> Volver al menú
              </button>
              <p className="chapter-kicker" style={{ margin: 0 }}>
                {visibleRecipes.length} de {category === 'SALADO' ? 30 : 15} recetas · Tocá una receta para
                ver ingredientes y pasos
              </p>
              <span
                style={{
                  padding: '5px 11px',
                  border: '1px solid var(--line-strong)',
                  background: CATEGORY_STYLES[category].background,
                  color: CATEGORY_STYLES[category].color,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                {category}
              </span>
            </div>

            <label className="search-field">
              <Search size={20} style={{ flex: 'none', color: 'var(--clay)' }} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscá en esta sección: pizza, flan, brownie…"
              />
            </label>

            {category === 'DULCE DESAYUNO' && (
              <p className="notice">
                D1 a D15 · Todas las harinas son Sin Gluten / Sin TACC con logo oficial. Ninguna receta lleva
                harina de trigo, cebada, centeno ni avena común.
              </p>
            )}
            {category === 'BEBIDA' && (
              <p className="notice">
                B1 a B15 · BEBIDAS REFRESCANTES - 15 PLUS · De frutas y semillas, fáciles de hacer. Activá la
                chía en líquido antes de mezclar y molí el lino justo antes de licuar.
              </p>
            )}

            {visibleRecipes.length === 0 ? (
              <div className="sheet" style={{ marginTop: 22, textAlign: 'center' }}>
                <h3 className="chapter-title">No encontramos esa receta en esta sección</h3>
                <p className="chapter-kicker">Probá con otra palabra.</p>
                <button
                  onClick={() => setQuery('')}
                  className="ink-btn"
                  style={{ marginTop: 18 }}
                >
                  Mostrar las {category === 'SALADO' ? 30 : 15} recetas
                </button>
              </div>
            ) : (
              <div className="recipe-grid">
                {visibleRecipes.map((recipe) => {
                  const isExpanded = expandedId === recipe.id;
                  const categoryStyle = CATEGORY_STYLES[recipe.cat] ?? CATEGORY_STYLES.SALADO;
                  return (
                    <Fragment key={recipe.id}>
                      {recipe.id === secondBatchId && (
                        <div className="batch-divider">
                          <span className="detail-label">Saladas · Segunda tanda</span>
                          <h3>SALADAS PARTE 2 - 15 MÁS</h3>
                          <p>Recetas 16 a 30, con preparación más explicativa paso a paso.</p>
                        </div>
                      )}
                      <article className={`recipe-card ${recipe.cat === 'BEBIDA' ? 'is-bebida' : ''}`}>
                        <div className="recipe-media">
                          <span
                            className="recipe-badge cat"
                            style={{ background: categoryStyle.background, color: categoryStyle.color }}
                          >
                            {categoryStyle.label}
                          </span>
                          {recipe.image ? (
                            <img src={recipe.image} alt={recipe.name} loading="lazy" decoding="async" />
                          ) : (
                            <div className="recipe-no-photo">
                              <ChefHat size={30} style={{ color: 'var(--olive)' }} />
                              <p style={{ margin: 0, fontWeight: 700, fontSize: 14 }}>{recipe.name}</p>
                              <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>
                                Foto no incluida en esta edición liviana
                              </p>
                            </div>
                          )}
                        </div>
                        <div className="recipe-body">
                          <h3 className="recipe-title">{recipe.name}</h3>
                          {recipe.benefit && <span className="recipe-benefit">✦ {recipe.benefit}</span>}
                          <div className="recipe-facts">
                            <span className="recipe-fact">
                              <Clock3 size={14} /> {recipe.time}
                            </span>
                            <span className="recipe-fact">
                              <Users size={14} /> {recipe.servings}
                            </span>
                            <span className="recipe-fact">
                              <Sparkles size={14} /> Muy fácil
                            </span>
                          </div>
                          <button
                            onClick={() => setExpandedId(isExpanded ? null : recipe.id)}
                            aria-expanded={isExpanded}
                            className="recipe-toggle"
                          >
                            {isExpanded ? 'Cerrar receta' : 'Ver ingredientes y pasos'}
                            <ChevronDown
                              size={17}
                              style={{
                                transition: 'transform 0.18s ease',
                                transform: isExpanded ? 'rotate(180deg)' : 'none',
                              }}
                            />
                          </button>
                          {isExpanded && (
                            <div className="recipe-details">
                              <div>
                                <p className="detail-label">Ingredientes</p>
                                <ul className="detail-list">
                                  {recipe.ingredients.map((ingredient) => (
                                    <li key={ingredient}>
                                      <Check size={15} /> {ingredient}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              {recipe.flours && (
                                <div className="detail-flours">
                                  <p className="detail-label">Harinas que podés usar</p>
                                  <ul className="detail-list">
                                    {recipe.flours.map((flour) => (
                                      <li key={flour}>
                                        <Check size={15} /> {flour}
                                      </li>
                                    ))}
                                  </ul>
                                  <p className="guideline-text" style={{ marginTop: 10, fontSize: 12 }}>
                                    Todas las opciones son Sin Gluten / Sin TACC con logo oficial. Nunca uses
                                    harina de trigo, cebada, centeno ni avena común.
                                  </p>
                                </div>
                              )}
                              <div>
                                <p className="detail-label">Paso a paso</p>
                                <ol className="step-list">
                                  {recipe.steps.map((step, index) => (
                                    <li key={step}>
                                      <span className="step-num">{index + 1}</span>
                                      <span>{step}</span>
                                    </li>
                                  ))}
                                </ol>
                              </div>
                              {recipe.tip && (
                                <div className="detail-note">
                                  <strong>
                                    <ChefHat size={15} /> Para que salga bien
                                  </strong>
                                  <p>{recipe.tip}</p>
                                </div>
                              )}
                              <p className="detail-footnote">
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

        <footer className="site-footer">
          <p style={{ margin: 0, display: 'flex', gap: 9, maxWidth: 620 }}>
            <Heart size={17} style={{ flex: 'none', marginTop: 3, color: 'var(--clay)' }} />
            <span>
              Recetario casero. Si tenés celiaquía diagnosticada, consultá con tu médico o nutricionista.
              Siempre verificá logo Sin TACC.
            </span>
          </p>
          <p style={{ margin: 0 }}>
            <strong>Sin Gluten, Sin Vueltas</strong> · 75 recetas
          </p>
        </footer>
      </main>
    </div>
  );
}
