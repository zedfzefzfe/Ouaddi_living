// Page « Rideaux sur mesure » — landing de la campagne Google Search rideaux.
// Construite avec le design de la page d'accueil : Nav, Footer, WhatsAppFloat réutilisés,
// et les mêmes motifs de sections (Hero, Intro, carrousel Collections, Collection Signature,
// Réalisations, Contact). Dépend de data.jsx, primitives.jsx, icons.jsx, Nav.jsx, Footer.jsx,
// WhatsAppFloat.jsx (chargés avant ce fichier).

/* ─── Données ─────────────────────────────────────────────────────────── */

// Largeur réelle de chaque photo (pour le srcset). Versions « -sm » en 640 px.
const RD_W = {
  "plis-wave-grande-hauteur": 736, "chambre-voilage-occultant": 736, "salle-a-manger-led": 960,
  "voilage-baie-vitree": 736, "salon-led-rideaux": 960, "voilage-salon-chaleureux": 900,
  "salon-voilage-clair": 1000, "rideaux-baie-terrasse": 1200, "voilage-wave-mur": 736,
  "chambre-rideaux-occultants": 736, "salle-a-manger-corniche-led": 1080, "voilage-blanc-wave": 683,
  "nuancier-voilages": 736, "voilages-naturels": 736, "salon-voilages-wave-led": 900,
};
const RD_IMG = (name) => `uploads/rideaux/${name}.webp`;
const RD_IMG_SET = (name) => `uploads/rideaux/${name}-sm.webp 640w, uploads/rideaux/${name}.webp ${RD_W[name] || 1200}w`;

const RD_NAV = [
  { label: "Accueil",       href: "./" },
  { label: "Nos rideaux",   href: "#rideaux" },
  { label: "Tissus",        href: "#tissus" },
  { label: "Réalisations",  href: "#realisations" },
  { label: "Devis",         href: "#devis" },
  { label: "Questions",     href: "#questions" },
];

// Photo de fond du hero : une seule image fixe (salle à manger, corniche éclairée)
const RD_HERO = { name: "salle-a-manger-corniche-led", alt: "Voilages à plis wave sous une corniche éclairée, autour d'une salle à manger" };

// Carrousel (motif « Collections » de la page d'accueil)
const RD_CAROUSEL = [
  { id: "voilages",   title: "Voilages",            desc: "Lumière filtrée · Intimité",       img: "voilage-blanc-wave" },
  { id: "occultants", title: "Rideaux occultants",  desc: "Chambres · Obscurité",             img: "chambre-rideaux-occultants" },
  { id: "double",     title: "Double rideaux",      desc: "Voilage + rideau · Jour & nuit",   img: "chambre-voilage-occultant" },
  { id: "wave",       title: "Plis wave",           desc: "Ondulations régulières",           img: "voilage-wave-mur" },
  { id: "hauteur",    title: "Grande hauteur",      desc: "Du plafond jusqu'au sol",          img: "plis-wave-grande-hauteur" },
  { id: "led",        title: "Corniches lumineuses", desc: "Rail encastré · Éclairage LED",   img: "salon-led-rideaux" },
  { id: "baies",      title: "Baies vitrées",       desc: "Largeurs sur mesure",              img: "voilage-baie-vitree" },
  { id: "salons",     title: "Salons",              desc: "Voilages chaleureux",              img: "voilage-salon-chaleureux" },
];

// Types détaillés
const RD_TYPES = [
  { n: "01", title: "Voilages", img: "salon-voilages-wave-led",
    text: "Des tissus légers qui filtrent le jour sans l'éteindre. Ils apportent intimité et douceur à la pièce." },
  { n: "02", title: "Rideaux occultants", img: "chambre-rideaux-occultants",
    text: "Des tissus plus denses pour couper la lumière, idéals pour les chambres et les grandes baies." },
  { n: "03", title: "Double rideaux", img: "chambre-voilage-occultant",
    text: "Un voilage associé à un rideau plus opaque : la lumière le jour, l'intimité le soir." },
  { n: "04", title: "Plis wave", img: "plis-wave-grande-hauteur",
    text: "Des ondulations souples et régulières sur tout le rail, jusqu'à 270 cm de hauteur standard." },
];

// Galerie « Nos réalisations » : photos de chantiers Ouaddi (confirmé par Houda le 16/12).
const RD_FOLIO = [
  { id: "salle-a-manger-corniche-led", title: "Salle à manger",       tag: "Voilages · corniche lumineuse", span: "portrait" },
  { id: "salon-led-rideaux",           title: "Salon",                tag: "Rideaux · éclairage LED",       span: "landscape" },
  { id: "rideaux-baie-terrasse",       title: "Baie sur terrasse",    tag: "Rideaux à plis wave",           span: "portrait" },
  { id: "chambre-voilage-occultant",   title: "Chambre",              tag: "Voilage & rideau occultant",    span: "portrait" },
  { id: "salle-a-manger-led",          title: "Coin repas",           tag: "Rideaux · rail lumineux",       span: "landscape" },
  { id: "voilage-baie-vitree",         title: "Baie vitrée",          tag: "Voilage",                       span: "portrait" },
  { id: "plis-wave-grande-hauteur",    title: "Grand mur de fenêtres", tag: "Plis wave",                    span: "portrait" },
  { id: "chambre-rideaux-occultants",  title: "Chambre",              tag: "Rideaux occultants",            span: "portrait" },
  { id: "voilage-salon-chaleureux",    title: "Salon",                tag: "Voilage",                       span: "portrait" },
  { id: "salon-voilage-clair",         title: "Salon",                tag: "Voilage clair",                 span: "portrait" },
  { id: "voilage-wave-mur",            title: "Séjour",               tag: "Voilage à plis wave",           span: "portrait" },
  { id: "voilage-blanc-wave",          title: "Séjour",               tag: "Voilage blanc",                 span: "portrait" },
];

// Tissus. Vidéo d'une réalisation Ouaddi (voilages double hauteur) ; pour la changer, remplacer les fichiers ici.
const RD_TISSUS_VIDEO = { src: "uploads/rideaux/voilages-double-hauteur.mp4", poster: "uploads/rideaux/voilages-double-hauteur-poster.jpg" };
const RD_TISSUS = [
  { name: "Une large palette de teintes", use: "Du blanc au gris anthracite, en passant par les tons sable, taupe et colorés : nous vous aidons à choisir la teinte qui s'accorde à votre intérieur.", img: "nuancier-voilages" },
  { name: "Des voilages naturels",        use: "Des voilages à l'aspect naturel et texturé, qui laissent passer une lumière douce et préservent votre intimité.", img: "voilages-naturels" },
];

// Questions fréquentes / objections.
// confirm: true = réponse prudente à faire valider par Ouaddi Living.
// hidden: true  = question prête mais non affichée tant que la réponse n'est pas confirmée.
const RD_FAQ = [
  { q: "La pose est-elle comprise ?",
    a: "Oui. Nous livrons et installons vos rideaux chez vous, pour un rendu prêt à vivre dès notre départ." },
  { q: "Venez-vous prendre les mesures ?",
    a: "Oui, les dimensions sont vérifiées avant la confection, pour un tombé régulier du rail jusqu'au sol. Les conditions du déplacement vous sont précisées avec votre devis.",
    confirm: true },
  { q: "Quel est le délai entre la commande et la pose ?",
    a: "Le délai dépend du tissu choisi et du nombre de fenêtres. Nous vous le confirmons avec le devis, avant toute commande.",
    confirm: true },
  { q: "Comment choisir le bon tissu ?",
    a: "Nous vous conseillons selon la lumière, l'orientation et l'usage de chaque pièce : voilage pour filtrer le jour, rideaux occultants pour les chambres, double rideaux pour avoir les deux. Vous choisissez parmi nos tissus et finitions avant la confection.",
    confirm: true },
  { q: "Les rideaux occultants coupent-ils vraiment la lumière ?",
    a: "Les rideaux occultants sont confectionnés dans des tissus denses qui bloquent la lumière du jour, idéals pour les chambres. Associés à un voilage, ils vous laissent le choix entre lumière filtrée le jour et obscurité le soir." },
  { q: "Mes fenêtres sont très hautes, est-ce possible ?",
    a: "Oui. La hauteur standard va jusqu'à 270 cm pour les modèles wave ; pour les séjours en double hauteur, nous étudions votre projet sur mesure.",
    confirm: true },
  { q: "Intervenez-vous à Rabat ?",
    a: "Oui. Nous intervenons à Casablanca et ses environs, Bouskoura et Dar Bouazza, ainsi qu'à Rabat." },
  { q: "Vos rideaux sont-ils garantis ?",
    a: "À compléter par Ouaddi Living.", hidden: true, confirm: true },
  { q: "Proposez-vous des rideaux motorisés ?",
    a: "À compléter par Ouaddi Living.", hidden: true, confirm: true },
  { q: "Quel est le prix de rideaux sur mesure ?",
    a: "Chaque projet est unique : le tarif dépend du tissu choisi, des finitions et des dimensions de vos fenêtres. Après un premier échange, nous vous remettons un devis personnalisé et détaillé, confection, livraison et pose comprises." },
];

const RD_PROJECTS = ["Villa", "Appartement", "Salon", "Autre"];
const RD_CITIES = ["Casablanca", "Rabat", "Bouskoura", "Dar Bouazza", "Autre ville"];

// Suivi Google Ads : coller ici l'identifiant de conversion (ex. "AW-123456789/AbCdEfGh")
// une fois l'action de conversion créée. Vide = aucun envoi de conversion.
const RD_ADS = { conversionSendTo: "AW-16629474444/B0cyCM_5_s0dEIzxnLNF" };

// Envoi des demandes de devis par email (EmailJS, service Gmail « Contact Us »).
// La clé publique EmailJS est faite pour être visible dans la page.
const RD_EMAILJS = {
  serviceId: "service_2kwgule",
  templateId: "template_rfumo9m",
  publicKey: "nJvi0YNaPwFYlHgkE",
};

// CRM Ouaddi (application lead-crm, base Supabase) : coller ici l'URL du projet Supabase
// et sa clé publishable / anon (publique, faite pour la page). JAMAIS la clé secrète service_role.
// Vide = aucun envoi vers le CRM.
const RD_CRM = { supabaseUrl: "https://ibxatbthfebuzlwptyzi.supabase.co", publishableKey: "sb_publishable_zopNxHKU8cdo9B1WprQZdw_k0UQU2Eo" };

const rdWithTimeout = (ms) => {
  if (typeof AbortController !== "function") return { signal: undefined, done: () => {} };
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  return { signal: c.signal, done: () => clearTimeout(t) };
};

// Envoie l'email via l'API REST d'EmailJS. Renvoie true si EmailJS l'a accepté.
const rdSendEmail = async (lead) => {
  const message = [
    "Nouvelle demande de devis rideaux",
    "",
    `Nom : ${lead.name}`,
    `Téléphone : ${lead.phone}`,
    `Type de projet : ${lead.type}`,
    `Ville : ${lead.city}`,
    "",
    `Page : ${lead.page}`,
    `Date : ${lead.date}`,
  ].join("\n");
  // Plusieurs noms pour chaque champ, pour que le modèle « Contact Us » les affiche quels que soient ses noms de variables.
  const template_params = {
    name: lead.name, from_name: lead.name, user_name: lead.name,
    phone: lead.phone, phone_number: lead.phone, user_phone: lead.phone,
    type: lead.type, project_type: lead.type,
    city: lead.city, ville: lead.city,
    title: "Devis rideaux sur mesure",
    subject: `Devis rideaux · ${lead.name} · ${lead.city}`,
    to_name: "Ouaddi Living",
    message,
    page: lead.page,
    time: lead.date,
  };
  const t = rdWithTimeout(10000);
  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: RD_EMAILJS.serviceId,
        template_id: RD_EMAILJS.templateId,
        user_id: RD_EMAILJS.publicKey,
        template_params,
      }),
      signal: t.signal,
    });
    return res.ok;
  } catch (_) {
    return false;
  } finally {
    t.done();
  }
};

// Crée la demande dans le CRM Ouaddi (lead « Nouveau », service rideaux) via la fonction
// submit_site_lead (voir supabase/site-lead-rideaux.sql). Le site ne peut ni lire ni modifier les leads.
const rdSendCrm = async (lead) => {
  if (!RD_CRM.supabaseUrl || !RD_CRM.publishableKey) return false;
  const t = rdWithTimeout(10000);
  try {
    const res = await fetch(`${RD_CRM.supabaseUrl.replace(/\/$/, "")}/rest/v1/rpc/submit_site_lead`, {
      method: "POST",
      keepalive: true,
      headers: {
        apikey: RD_CRM.publishableKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_full_name: lead.name,
        p_phone: String(lead.phone || "").replace(/\D/g, ""),
        p_city: lead.city,
        p_project: lead.type,
        p_page: lead.page,
      }),
      signal: t.signal,
    });
    if (!res.ok) console.warn("CRM : demande non enregistrée", res.status);
    return res.ok;
  } catch (err) {
    console.warn("CRM : demande non enregistrée", err);
    return false;
  } finally {
    t.done();
  }
};

const rdTrack = (name, params = {}) => {
  if (typeof window.gtag === "function") window.gtag("event", name, params);
};
// Événement pour Google Tag Manager (déclencheur « Événement personnalisé »).
const rdPush = (event, params = {}) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
};
const rdReduced = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ─── Vidéos : lecture automatique fiable (iPhone en mode économie d'énergie) ──
   iOS bloque la lecture automatique quand l'iPhone est en mode économie
   d'énergie ou batterie faible. Aucun site ne peut lever ce blocage, donc :
   - l'affiche (première image) reste toujours visible et nette ;
   - on relance la vidéo au premier toucher ou clic sur la page ;
   - si elle est toujours bloquée, un bouton lecture discret apparaît
     (un toucher sur ce bouton suffit à la lancer, même en économie d'énergie). */
const rdBlockedVideos = new Set();
let rdGestureBound = false;
const rdRetryBlocked = () => {
  rdBlockedVideos.forEach((v) => v.__rdTry && v.__rdTry());
};
const rdBindGesture = () => {
  if (rdGestureBound) return;
  rdGestureBound = true;
  ["touchend", "click", "keydown"].forEach((t) =>
    document.addEventListener(t, rdRetryBlocked, { passive: true, capture: true })
  );
};

function useRdAutoplay() {
  const videoRef = React.useRef(null);
  const [blocked, setBlocked] = React.useState(false);

  React.useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    // Conditions demandées par iOS pour la lecture automatique
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");

    let visible = false;
    const tryPlay = () => {
      if (!visible) return;
      const p = v.play();
      if (p && p.then) {
        p.then(() => { rdBlockedVideos.delete(v); setBlocked(false); })
         .catch(() => { rdBlockedVideos.add(v); rdBindGesture(); setBlocked(true); });
      }
    };
    v.__rdTry = tryPlay;
    const onPlaying = () => { rdBlockedVideos.delete(v); setBlocked(false); };
    v.addEventListener("playing", onPlaying);

    if (!("IntersectionObserver" in window)) { visible = true; if (!rdReduced()) tryPlay(); else setBlocked(true); }
    const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        if (rdReduced()) setBlocked(true);
        else tryPlay();
      } else if (!v.paused) v.pause();
    }, { threshold: 0.3 }) : null;
    if (io) io.observe(v);

    return () => {
      if (io) io.disconnect();
      v.removeEventListener("playing", onPlaying);
      rdBlockedVideos.delete(v);
      delete v.__rdTry;
    };
  }, []);

  const playNow = (e) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    const p = v.play();
    if (p && p.then) p.then(() => setBlocked(false)).catch(() => {});
    else setBlocked(false);
  };

  return { videoRef, blocked, playNow };
}

// Bouton lecture discret, affiché seulement si l'appareil bloque la lecture automatique
function RdTapToPlay({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Lire la vidéo"
      className="rd-tap-play absolute inset-0 z-[2] flex items-center justify-center"
    >
      <span className="rd-tap-play-btn">
        <svg width="14" height="16" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true"><path d="M0 0l8 5-8 5V0z" /></svg>
      </span>
    </button>
  );
}

/* ─── Hero (motif Hero de l'accueil, avec fondu entre photos) ─────────── */

function RdHero() {
  return (
    <section id="accueil" data-screen-label="hero" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <div className="absolute inset-0 bg-ink">
        <img
          src={RD_IMG(RD_HERO.name)}
          srcSet={RD_IMG_SET(RD_HERO.name)}
          sizes="100vw"
          alt={RD_HERO.alt}
          loading="eager"
          fetchpriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40" />
        <div className="absolute inset-0 noise" />
      </div>

      <div className="relative z-10 h-full">
        <div className="mx-auto max-w-container px-6 md:px-10 h-full flex flex-col">
          {/* Texte du hero : animé en CSS pour s'afficher dès le chargement, sans attendre le JavaScript */}
          <div className="rd-hero-in rd-hero-d1 pt-40 md:pt-44">
            <span className="kicker text-bone/80">
              <span className="inline-block w-8 h-px bg-bronze align-middle mr-4 -translate-y-[2px]" />
              Rideaux de luxe · Casablanca & Rabat
            </span>
          </div>

          <div className="flex-1 flex items-end pb-12 md:pb-28">
            <div className="max-w-[1100px]">
              <h1
                className="rd-hero-in rd-hero-d2 display text-bone"
                style={{ fontSize: "clamp(3rem, 8vw, 7.25rem)", letterSpacing: "-0.025em" }}
              >
                Rideaux sur mesure
                <br />
                <span className="italic text-bronze">de luxe.</span>
              </h1>

              <p className="rd-hero-in rd-hero-d3 mt-10 max-w-[46ch] text-bone/80 text-[17px] md:text-[18px] leading-[1.6]">
                Voilages, rideaux occultants et double rideaux confectionnés sur mesure dans des tissus choisis avec soin, pour les intérieurs d'exception à Casablanca et Rabat.
                <br className="hidden md:block" />
                <span className="block md:inline mt-2 md:mt-0 text-mist"> Conseil, confection et pose à domicile.</span>
              </p>

              <div className="rd-hero-in rd-hero-d4 mt-12 flex flex-wrap items-center gap-5 md:gap-8">
                <BronzeButton href="#devis">
                  Demander mon devis
                  <IconArrowRight size={16} stroke={1.8} />
                </BronzeButton>
                <GhostButton href="#rideaux">
                  Découvrir nos rideaux
                  <IconArrowRight className="arrow" size={16} stroke={1.6} />
                </GhostButton>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator — identique à l'accueil */}
        <div className="hidden md:flex md:flex-col absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-4 pointer-events-none">
          <span className="kicker text-bone/60">Découvrir</span>
          <div className="relative w-px h-16 overflow-hidden bg-bone/15">
            <div className="scroll-line-inner absolute left-0 top-0 w-full h-8 bg-bronze" />
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Intro (motif Intro de l'accueil) ────────────────────────────────── */

// Vidéo verticale de la section d'introduction, affichée entière dans son format d'origine (9:16)
const RD_INTRO_VIDEO = {
  src: "uploads/rideaux/voilages-grande-hauteur-salle-a-manger.mp4",
  poster: "uploads/rideaux/voilages-grande-hauteur-salle-a-manger-poster.jpg",
};

function RdIntroVideo() {
  const { videoRef: ref, blocked, playNow } = useRdAutoplay();

  const box = (
    <div
      className="rd-intro-video relative overflow-hidden border border-bronze/25 bg-ink"
      style={{ aspectRatio: "9 / 16" }}
    >
      <video
        ref={ref}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster={RD_INTRO_VIDEO.poster}
        aria-label="Voilages à plis wave en double hauteur autour d'une salle à manger"
      >
        <source src={RD_INTRO_VIDEO.src} type="video/mp4" />
      </video>
      {blocked && <RdTapToPlay onClick={playNow} />}
    </div>
  );
  if (!M) return box;
  return (
    <M.div
      className="w-full flex justify-center md:justify-end"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.0, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {box}
    </M.div>
  );
}

function RdIntro() {
  return (
    <section
      id="atelier-rideaux"
      data-screen-label="intro"
      className="relative py-20 md:py-32"
      style={{ borderTop: "1px solid rgba(139,111,78,0.15)", borderBottom: "1px solid rgba(139,111,78,0.15)" }}
    >
      <div className="mx-auto max-w-container px-6 md:px-10">
        <div className="grid grid-cols-12 gap-0 md:gap-14 lg:gap-20 items-start">
          <div className="col-span-12 md:col-span-5">
            <IntroLeftReveal delay={0.08}>
              <h2 className="display" style={{ fontSize: "clamp(2.8rem, 5vw, 4.5rem)", lineHeight: 1.02, color: "#b09a83" }}>
                Chaque fenêtre <span className="italic" style={{ color: "#8B6F4E" }}>mérite</span>
                <br />
                son tombé parfait.
              </h2>
            </IntroLeftReveal>

            {/* Mobile : la vidéo vient juste après le titre */}
            <div className="md:hidden mt-9 flex justify-center">
              <RdIntroVideo />
            </div>

            <IntroLeftReveal delay={0.16} className="mt-9 space-y-6 max-w-[52ch] text-[16.5px] leading-[1.75]">
              <p style={{ color: "#dfd4c9" }}>
                Un rideau ne se choisit pas au hasard. La matière, la lumière, les plis et les
                finitions doivent dialoguer avec votre intérieur. Nous vous accompagnons dans le
                choix de la solution adaptée à chaque pièce.
              </p>
              <p style={{ color: "#dfd4c9" }}>
                Vous choisissez le tissu, nous nous occupons du reste&nbsp;: prise de mesures,
                confection sur mesure, livraison et pose chez vous, pour un rendu prêt à vivre.
              </p>
            </IntroLeftReveal>

            <IntroLeftReveal delay={0.22} className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 max-w-md">
              {["Tissu inclus", "Confection soignée", "Livraison & transport", "Pose à domicile"].map((t) => (
                <span key={t} className="flex items-center gap-3 text-[11.5px] tracking-[0.16em] uppercase text-bone/80">
                  <span className="w-1 h-1 rounded-full bg-bronze shrink-0" />{t}
                </span>
              ))}
            </IntroLeftReveal>

            <IntroLeftReveal delay={0.28} className="mt-10">
              <a href="#devis" className="intro-cta-btn group">
                Demander mon devis
                <IconArrowRight className="arrow" size={13} stroke={1.7} />
              </a>
            </IntroLeftReveal>
          </div>

          <div className="hidden md:flex md:col-span-7 justify-end">
            <RdIntroVideo />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Carrousel en mouvement (motif Collections de l'accueil) ─────────── */
// Défile tout seul, se glisse au doigt ou à la souris (et au trackpad),
// et chaque photo s'ouvre en grand dans une visionneuse.

function RdCarousel() {
  const wrapRef = React.useRef(null);
  const trackRef = React.useRef(null);
  const [lbIdx, setLbIdx] = React.useState(null);
  const lbOpen = React.useRef(false);
  lbOpen.current = lbIdx !== null;
  const st = React.useRef({ x: 0, half: 0, hover: false, drag: null, vel: 0, idleUntil: 0, moved: false });

  React.useEffect(() => {
    const wrap = wrapRef.current, track = trackRef.current;
    if (!wrap || !track) return;
    const s = st.current;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => { s.half = track.scrollWidth / 2; };
    const wrapX = () => { if (s.half > 0) { s.x = ((s.x % s.half) + s.half) % s.half; } };
    const paint = () => { track.style.transform = `translate3d(${-s.x}px,0,0)`; };
    measure();

    let raf, last = performance.now();
    const tick = () => {
      const now = performance.now();
      const dt = Math.min(now - last, 64) / 1000; last = now;
      if (!s.drag) {
        if (Math.abs(s.vel) > 5) {            // élan après un glissé
          s.x += s.vel * dt; s.vel *= Math.pow(0.04, dt);
        } else {
          s.vel = 0;
          const auto = !reduce && !s.hover && !lbOpen.current && now > s.idleUntil;
          if (auto && s.half) s.x += (s.half / 60) * dt; // même vitesse que l'accueil (60 s par tour)
        }
      }
      wrapX(); paint();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      s.drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, start: s.x, lastX: e.clientX, lastT: performance.now(), on: false };
      s.vel = 0; s.moved = false;
    };
    const onMove = (e) => {
      const d = s.drag; if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
      if (!d.on) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) {
          if (Math.abs(dy) > 10) s.drag = null; // geste vertical : on laisse la page défiler
          return;
        }
        d.on = true; s.moved = true;
        try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
        wrap.classList.add("is-dragging");
      }
      const now = performance.now();
      const v = -(e.clientX - d.lastX) / Math.max((now - d.lastT) / 1000, 0.001);
      s.vel = s.vel * 0.6 + v * 0.4;
      d.lastX = e.clientX; d.lastT = now;
      s.x = d.start - dx;
    };
    const onUp = (e) => {
      const d = s.drag; if (!d || d.id !== e.pointerId) return;
      if (!d.on) s.vel = 0;
      s.vel = Math.max(-3000, Math.min(3000, s.vel));
      s.drag = null; s.idleUntil = performance.now() + 2500;
      wrap.classList.remove("is-dragging");
    };
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // défilement vertical : rien à faire
      e.preventDefault();
      s.x += e.deltaX; s.vel = 0; s.idleUntil = performance.now() + 2500;
    };
    const onClickCapture = (e) => { if (s.moved) { e.preventDefault(); e.stopPropagation(); s.moved = false; } };
    const onEnter = (e) => { if (e.pointerType === "mouse") s.hover = true; };
    const onLeave = () => { s.hover = false; };

    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerup", onUp);
    wrap.addEventListener("pointercancel", onUp);
    wrap.addEventListener("wheel", onWheel, { passive: false });
    wrap.addEventListener("click", onClickCapture, true);
    wrap.addEventListener("pointerenter", onEnter);
    wrap.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("pointercancel", onUp);
      wrap.removeEventListener("wheel", onWheel);
      wrap.removeEventListener("click", onClickCapture, true);
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  // Une carte qui reçoit le focus clavier se place dans la zone visible
  const onCardFocus = (i) => {
    const s = st.current, card = trackRef.current && trackRef.current.children[i];
    if (!card) return;
    s.x = card.offsetLeft - 24; s.vel = 0; s.idleUntil = performance.now() + 4000;
  };

  const allCards = [...RD_CAROUSEL, ...RD_CAROUSEL];

  return (
    <section id="rideaux" className="collections-section">
      <div className="collections-header">
        <span className="collections-kicker-warm">Nos rideaux</span>
        <h2 className="collections-headline">
          Un rideau pour <em>chaque lumière.</em>
        </h2>
      </div>

      <div ref={wrapRef} className="collections-carousel-wrapper rd-car-wrap">
        <div ref={trackRef} className="collections-carousel-track rd-car-track">
          {allCards.map((card, i) => {
            const idx = i % RD_CAROUSEL.length;
            const dup = i >= RD_CAROUSEL.length;
            return (
              <button
                key={card.id + "-" + i}
                type="button"
                className="coll-car-card rd-car-card"
                aria-label={`Agrandir la photo : ${card.title}`}
                aria-hidden={dup ? "true" : undefined}
                tabIndex={dup ? -1 : 0}
                onClick={() => setLbIdx(idx)}
                onFocus={() => !dup && onCardFocus(i)}
              >
                <img src={RD_IMG(card.img)} srcSet={RD_IMG_SET(card.img)} sizes="(max-width: 767px) 88vw, 34vw" alt={card.title} loading="lazy" draggable="false" />
                <div className="coll-car-overlay" />
                <div className="coll-car-tint" />
                <div className="coll-car-info">
                  <span className="coll-car-title">{card.title}</span>
                  <span className="coll-car-desc">{card.desc}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="collections-hint">
        <span>Glissez pour parcourir · Touchez une photo pour l'agrandir</span>
      </p>

      <RdLightbox
        items={RD_CAROUSEL}
        index={lbIdx}
        setIndex={setLbIdx}
        src={(c) => RD_IMG(c.img)}
        alt={(c) => `${c.title} — ${c.desc}, réalisation Ouaddi Living`}
        title={(c) => c.title}
        sub={(c) => c.desc}
      />
    </section>
  );
}

/* ─── Visionneuse plein écran (précédent / suivant, glisser, clavier) ─── */

function RdLightbox({ items, index, setIndex, src, alt, title, sub }) {
  const open = index !== null;
  const n = items.length;
  const closeRef = React.useRef(null);
  const backFocus = React.useRef(null);
  const swipe = React.useRef(null);
  const swiped = React.useRef(false);
  const [dir, setDir] = React.useState(0);

  const go = (d) => { setDir(d); setIndex((i) => (i + d + n) % n); };
  const close = () => setIndex(null);

  React.useEffect(() => {
    if (!open) return;
    backFocus.current = document.activeElement;
    document.body.classList.add("no-scroll");
    const t = setTimeout(() => closeRef.current && closeRef.current.focus(), 30);
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
      const el = backFocus.current;
      if (el && el.focus) el.focus({ preventScroll: true });
    };
  }, [open]);

  // Précharge les photos voisines pour un passage sans attente
  React.useEffect(() => {
    if (!open) return;
    [1, -1].forEach((d) => { const im = new window.Image(); im.src = src(items[(index + d + n) % n]); });
  }, [index, open]);

  const onDown = (e) => { swipe.current = { x: e.clientX, y: e.clientY }; swiped.current = false; };
  const onUp = (e) => {
    const s = swipe.current; swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { swiped.current = true; go(dx < 0 ? 1 : -1); }
  };

  const item = open ? items[index] : null;
  const arrow = (d) => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );

  const body = open && (
    <M.div
      key="rd-lb"
      role="dialog"
      aria-modal="true"
      aria-label={`${title(item)}, photo ${index + 1} sur ${n}`}
      className="fixed inset-0 z-[60] flex items-center justify-center lightbox-backdrop rd-lb"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
      onClick={() => { if (swiped.current) { swiped.current = false; return; } close(); }}
      onPointerDown={onDown}
      onPointerCancel={() => { swipe.current = null; }}
      onPointerUp={onUp}
    >
      <M.figure
        key={index}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col items-center m-0 px-4"
        initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <img
          src={src(item)}
          alt={alt(item)}
          draggable="false"
          className="select-none"
          style={{ maxHeight: "78vh", maxWidth: "min(92vw, 1100px)", objectFit: "contain", display: "block" }}
        />
        <figcaption className="mt-4 text-center">
          <span className="block font-serif text-bone text-[24px] leading-tight">{title(item)}</span>
          {sub && <span className="block mt-1 kicker text-bronze">{sub(item)}</span>}
          <span className="block mt-2 text-[11px] tracking-[0.2em] text-bone/55">{index + 1} / {n}</span>
        </figcaption>
      </M.figure>

      <button ref={closeRef} type="button" onClick={(e) => { e.stopPropagation(); close(); }} className="rd-lb-btn absolute top-4 right-4" aria-label="Fermer"><IconX size={22} /></button>
      <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} className="rd-lb-btn absolute left-2 md:left-8 top-1/2 -translate-y-1/2" aria-label="Photo précédente">{arrow("M15 18l-6-6 6-6")}</button>
      <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} className="rd-lb-btn absolute right-2 md:right-8 top-1/2 -translate-y-1/2" aria-label="Photo suivante">{arrow("M9 18l6-6-6-6")}</button>
    </M.div>
  );

  return AP ? <AP>{body}</AP> : body || null;
}

/* ─── Types de rideaux (motif Réalisations : Kicker + display) ────────── */

function RdTypes() {
  return (
    <Section id="types" className="bg-ink">
      <div className="grid grid-cols-12 gap-y-6 md:gap-8 items-end mb-14 md:mb-20">
        <div className="col-span-12 md:col-span-8">
          <Reveal><Kicker>Quatre façons d'habiller vos fenêtres</Kicker></Reveal>
          <Reveal delay={0.08}>
            <h2 className="display text-bone mt-5" style={{ fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)" }}>
              Choisissez votre <span className="italic text-bronze">style.</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="col-span-12 md:col-span-4">
          <p className="text-mist text-[15.5px] leading-[1.7]">
            Nous vous conseillons la solution adaptée à la pièce, à la lumière et à l'intimité recherchée.
          </p>
        </Reveal>
      </div>

      <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-6 lg:gap-8" stagger={0.1}>
        {RD_TYPES.map((t) => (
          <StaggerItem key={t.n} className="folio-tile group">
            <a href="#devis" className="block">
              <div className="relative overflow-hidden bg-charcoal aspect-[3/4] border border-bronze/15">
                <img
                  src={RD_IMG(t.img)}
                  srcSet={RD_IMG_SET(t.img)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  alt={t.title}
                  loading="lazy"
                  className="folio-img w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <span className="absolute top-5 left-5 font-serif text-bone/90 text-[22px]">{t.n}</span>
              </div>
              <h3 className="mt-6 font-serif text-bone text-[30px] leading-tight group-hover:text-bronze transition-colors duration-500">{t.title}</h3>
              <p className="mt-3 text-mist text-[15px] leading-[1.7]">{t.text}</p>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

/* ─── Vidéo (motif Collection Signature de l'accueil) ─────────────────── */

function RdVideo() {
  // Lecture seulement quand la vidéo est visible (économie de données mobile)
  const { videoRef, blocked, playNow } = useRdAutoplay();

  const videoCol = (
    <div className="colsig-video-col">
      <div className="colsig-video-wrap rd-colsig-vertical">
        <div className="colsig-video-zoom">
          <video
            ref={videoRef}
            className="colsig-video"
            muted
            loop
            playsInline
            preload="none"
            poster="uploads/rideaux/voilages-wave-lumiere-poster.jpg"
            aria-label="Voilages à plis wave qui filtrent la lumière du jour"
          >
            <source src="uploads/rideaux/voilages-wave-lumiere.mp4" type="video/mp4" />
          </video>
        </div>
        {blocked && <RdTapToPlay onClick={playNow} />}
        <div className="colsig-video-overlay" />
        <div className="colsig-play-indicator">
          <svg width="8" height="10" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true"><path d="M0 0l8 5-8 5V0z" /></svg>
          <span>En mouvement</span>
        </div>
      </div>
      <p className="colsig-caption">— Réalisation Ouaddi · Voilages wave</p>
    </div>
  );

  return (
    <section
      id="en-mouvement"
      className="colsig-section"
      style={{ background: "#C8B59E", borderTop: "1px solid rgba(139,111,78,0.15)", borderBottom: "1px solid rgba(139,111,78,0.15)" }}
    >
      <div className="colsig-container">
        {M ? (
          <M.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}>
            {videoCol}
          </M.div>
        ) : videoCol}

        <div className="colsig-text-col">
          <Reveal delay={0.2} y={25}><span className="colsig-kicker">La matière en mouvement</span></Reveal>
          <Reveal delay={0.35} y={25}>
            <h2 className="colsig-headline">Un tissu qui <em>vit avec la lumière.</em></h2>
          </Reveal>
          <Reveal delay={0.5} y={25}>
            <div className="colsig-body">
              <p>Hauteur sous plafond, largeur des baies, orientation de la pièce&nbsp;: chaque rideau est pensé pour son emplacement exact. Les dimensions sont vérifiées avant la confection, pour un tombé régulier du rail jusqu'au sol.</p>
              <p>Voilage seul, rideau occultant ou les deux réunis&nbsp;: nous vous aidons à trouver l'équilibre entre lumière et intimité, pièce par pièce.</p>
            </div>
          </Reveal>
          <Reveal delay={0.65} y={25}>
            <p className="colsig-sig-heading">Inclus dans chaque projet</p>
            <ul className="colsig-sig-list">
              <li>Le tissu de votre choix</li>
              <li>La confection sur mesure</li>
              <li>Le transport et la livraison</li>
              <li>L'installation à domicile</li>
            </ul>
          </Reveal>
          <Reveal delay={0.8} y={25}>
            <div className="colsig-hairline" />
            <a href="#devis" className="colsig-btn">
              Demander mon devis
              <svg className="colsig-btn-arrow" width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 5h12M8 1l4 4-4 4" /></svg>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Réalisations (motif masonry + visionneuse de l'accueil) ─────────── */

function RdRealisations() {
  const [activeIdx, setActiveIdx] = React.useState(null);
  const items = RD_FOLIO;
  const prev = () => setActiveIdx((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIdx((i) => (i + 1) % items.length);

  React.useEffect(() => {
    document.body.classList.toggle("no-scroll", activeIdx !== null);
    const onKey = (e) => {
      if (activeIdx === null) return;
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx]);

  return (
    <Section id="realisations" className="bg-ink">
      <div className="grid grid-cols-12 gap-y-6 md:gap-8 items-end mb-14 md:mb-20">
        <div className="col-span-12 md:col-span-8">
          <Reveal><Kicker>Nos réalisations</Kicker></Reveal>
          <Reveal delay={0.08}>
            <h2 className="display text-bone mt-5" style={{ fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)" }}>
              Des rideaux pour <span className="italic text-bronze">chaque pièce.</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="col-span-12 md:col-span-4">
          <p className="text-mist text-[15.5px] leading-[1.7]">
            Voilages, rideaux occultants et plis wave : quelques rideaux que nous avons confectionnés et posés chez nos clients.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[180px] md:auto-rows-[220px] grid-flow-dense">
        {items.map((p, i) => (
          <Reveal
            key={p.id}
            delay={(i % 4) * 0.07}
            className={`folio-tile relative overflow-hidden bg-charcoal cursor-pointer ${p.span === "portrait" ? "row-span-2" : "row-span-1"}`}
          >
            <button onClick={() => setActiveIdx(i)} className="absolute inset-0 w-full h-full text-left" aria-label={`Voir ${p.title}`}>
              <img src={RD_IMG(p.id)} srcSet={RD_IMG_SET(p.id)} sizes="(max-width: 768px) 50vw, 25vw" alt={`${p.tag} — ${p.title}, réalisation Ouaddi Living`} loading="lazy" className="folio-img w-full h-full object-cover" />
              <div className="folio-overlay absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="folio-overlay absolute inset-0 p-5 md:p-6 flex flex-col justify-end">
                <span className="kicker text-bronze">{p.tag}</span>
                <h3 className="mt-1 font-serif text-bone text-[22px] md:text-[26px] leading-tight">{p.title}</h3>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {AP && (
        <AP>
          {activeIdx !== null && (
            <M.div
              key="lb"
              className="fixed inset-0 z-50 flex items-center justify-center lightbox-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setActiveIdx(null)}
            >
              <M.div
                key={activeIdx}
                onClick={(e) => e.stopPropagation()}
                className="relative flex flex-col items-center"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
              >
                <img src={RD_IMG(items[activeIdx].id)} alt={`${items[activeIdx].tag} — ${items[activeIdx].title}, réalisation Ouaddi Living`} style={{ maxHeight: "82vh", maxWidth: "90vw", objectFit: "contain", display: "block" }} />
                <p className="mt-4 kicker text-bronze">{items[activeIdx].tag}</p>
                <p className="mt-1 font-serif text-bone text-[24px]">{items[activeIdx].title}</p>
              </M.div>
              <button onClick={() => setActiveIdx(null)} className="absolute top-5 right-5 z-10 text-bone/70 hover:text-bone" aria-label="Fermer"><IconX size={22} /></button>
              <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-2 md:left-8 z-10 text-bone/70 hover:text-bone p-3" aria-label="Précédent">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-2 md:right-8 z-10 text-bone/70 hover:text-bone p-3" aria-label="Suivant">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
              </button>
            </M.div>
          )}
        </AP>
      )}
    </Section>
  );
}

/* ─── Offre & processus (motif Collection Signature 2 de l'accueil) ───── */

function RdOffre() {
  const sectionRef = React.useRef(null);
  const imgRef = React.useRef(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;
    const onScroll = () => {
      if (window.innerWidth < 1024) { img.style.transform = "none"; return; }
      const rect = section.getBoundingClientRect();
      const offset = (window.innerHeight / 2 - (rect.top + rect.height / 2)) * 0.04;
      img.style.transform = `translateY(${Math.min(Math.max(offset, -18), 18)}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const steps = [
    ["Échange & conseil", "Nous découvrons votre pièce, vos envies et vos besoins."],
    ["Choix des tissus", "Vous choisissez parmi nos tissus et finitions."],
    ["Mesures & confection", "Les dimensions sont vérifiées, puis vos rideaux sont confectionnés."],
    ["Livraison & pose", "Nous livrons et installons, pour un rendu prêt à vivre."],
  ];

  const imageCol = (
    <div className="colsig-video-col">
      <div className="colsig-video-wrap">
        <img ref={imgRef} src={RD_IMG("salon-led-rideaux")} srcSet={RD_IMG_SET("salon-led-rideaux")} sizes="(max-width: 1024px) 100vw, 60vw" alt="Rideaux à plis wave sous une corniche éclairée, dans un salon" className="colsig-video" style={{ objectFit: "cover" }} loading="lazy" />
        <div className="colsig-video-overlay" />
      </div>
    </div>
  );

  return (
    <section
      id="processus"
      ref={sectionRef}
      className="colsig-section"
      style={{ background: "#C8B59E", borderTop: "1px solid rgba(139,111,78,0.15)", borderBottom: "1px solid rgba(139,111,78,0.15)", overflow: "hidden" }}
    >
      <div className="colsig-container">
        <div className="colsig-text-col">
          <Reveal delay={0.2} y={25}><span className="colsig-kicker">Une prestation complète</span></Reveal>
          <Reveal delay={0.35} y={25}>
            <h2 className="colsig-headline">Le sur-mesure, <em>pensé dans chaque détail.</em></h2>
          </Reveal>
          <Reveal delay={0.5} y={25}>
            <div className="colsig-body">
              <p>Du choix du tissu à la pose finale, nous prenons tout en charge&nbsp;: conseil, confection, livraison et installation chez vous. Une prestation complète, pour des rideaux qui habillent votre intérieur avec élégance.</p>
            </div>
          </Reveal>
          <Reveal delay={0.65} y={25}>
            <p className="colsig-sig-heading">Du premier choix à la pose finale</p>
            <ol className="rd-steps">
              {steps.map(([t, d], k) => (
                <li key={t}>
                  <span className="rd-step-n">{String(k + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="rd-step-t">{t}</span>
                    <span className="rd-step-d">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.8} y={25}>
            <div style={{ marginTop: "2rem" }}>
              <a href="#devis" className="colsig-btn">Obtenir mon devis</a>
            </div>
          </Reveal>
        </div>

        {M ? (
          <M.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}>
            {imageCol}
          </M.div>
        ) : imageCol}
      </div>
    </section>
  );
}

/* ─── Tissus (fond crème, comme le carrousel de l'accueil) ────────────── */

function RdTissus() {
  const { videoRef, blocked, playNow } = useRdAutoplay();

  return (
    <section id="tissus" className="relative py-20 md:py-32" style={{ background: "#E8E1D5" }}>
      <div className="mx-auto max-w-container px-6 md:px-10">
        <div className="grid grid-cols-12 gap-y-6 md:gap-8 items-end mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-7">
            <Reveal><span className="collections-kicker-warm">Nos tissus</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="collections-headline">
                Voilages et tissus occultants, <em>choisis pour votre lumière.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="col-span-12 md:col-span-5">
            <p className="text-[15.5px] leading-[1.75]" style={{ color: "#5C5045" }}>
              Voilage léger, tissu plus dense ou rideau occultant : la matière change tout. Nous vous
              aidons à choisir le tissu adapté à chaque pièce, à sa lumière et à l'intimité que vous souhaitez.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Vidéo du tissu en mouvement */}
          <Reveal className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="rd-vertical-video relative overflow-hidden" style={{ aspectRatio: "9 / 16", border: "1px solid rgba(139,115,85,0.2)", background: "#D9D0C4" }}>
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                muted loop playsInline preload="none"
                poster={RD_TISSUS_VIDEO.poster}
                aria-label="Voilages sur une baie en double hauteur, dans un salon"
              >
                <source src={RD_TISSUS_VIDEO.src} type="video/mp4" />
              </video>
              {blocked && <RdTapToPlay onClick={playNow} />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute left-5 bottom-5 right-5">
                <span className="colsig-play-indicator" style={{ position: "static", display: "inline-flex" }}>
                  <svg width="8" height="10" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true"><path d="M0 0l8 5-8 5V0z" /></svg>
                  <span>Voilages · double hauteur</span>
                </span>
              </div>
            </div>
          </Reveal>

          {/* Échantillons */}
          <Stagger className="lg:col-span-7 grid grid-cols-2 gap-4 md:gap-6" stagger={0.08}>
            {RD_TISSUS.map((t) => (
              <StaggerItem key={t.name} className="folio-tile group">
                <div className="relative overflow-hidden aspect-[3/4]" style={{ border: "1px solid rgba(139,115,85,0.2)", background: "#D9D0C4" }}>
                  <img src={RD_IMG(t.img)} srcSet={RD_IMG_SET(t.img)} sizes="(max-width: 1024px) 50vw, 30vw" alt={`Échantillons de tissus : ${t.name.toLowerCase()}`} loading="lazy" className="folio-img w-full h-full object-cover" />
                </div>
                <h3 className="mt-4 font-serif text-[24px] md:text-[26px] leading-tight" style={{ color: "#2C2620" }}>{t.name}</h3>
                <p className="mt-2 text-[14px] leading-[1.65]" style={{ color: "#5C5045" }}>{t.use}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal delay={0.1} className="mt-12 md:mt-16 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
          <a href="#devis" className="colsig-btn">
            Choisir mon tissu avec vous
            <svg className="colsig-btn-arrow" width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 5h12M8 1l4 4-4 4" /></svg>
          </a>
          <span className="text-[13px]" style={{ color: "#6B5240" }}>Teintes indicatives : le rendu varie selon la lumière de chaque pièce.</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Questions fréquentes (objections) ───────────────────────────────── */

function RdQuestions() {
  const items = RD_FAQ.filter((f) => !f.hidden);
  const [open, setOpen] = React.useState(0);

  return (
    <Section id="questions" className="bg-ink">
      <div className="grid grid-cols-12 gap-y-10 md:gap-12">
        <div className="col-span-12 md:col-span-5">
          <Reveal><Kicker>Vos questions</Kicker></Reveal>
          <Reveal delay={0.08}>
            <h2 className="display text-bone mt-5" style={{ fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)" }}>
              Avant de choisir <span className="italic text-bronze">vos rideaux.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 text-mist text-[15.5px] leading-[1.7] max-w-[42ch]">
              Délais, prise de mesures, choix du tissu, pose : les réponses aux questions que l'on nous pose le plus.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-9">
            <a href="#devis" className="intro-cta-btn group">
              Une autre question ? Demandez votre devis
              <IconArrowRight className="arrow" size={13} stroke={1.7} />
            </a>
          </Reveal>
        </div>

        <div className="col-span-12 md:col-span-7">
          <div className="border-t border-bone/15">
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-bone/15">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`rd-faq-${i}`}
                    className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                  >
                    <span className={`font-serif text-[22px] md:text-[25px] leading-snug transition-colors duration-500 ${isOpen ? "text-bronze" : "text-bone group-hover:text-bronze"}`}>{f.q}</span>
                    <span className="mt-2 shrink-0 text-bronze">{isOpen ? <IconMinus size={18} /> : <IconPlus size={18} />}</span>
                  </button>
                  <div id={`rd-faq-${i}`} role="region" hidden={!isOpen} className="pb-7 pr-10 text-mist text-[15.5px] leading-[1.75] max-w-[62ch]">
                    {f.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── Tout bouton « devis » mène droit au formulaire, curseur dans « Nom » ─ */

function rdGoToForm(e) {
  const panel = document.querySelector("#devis .rd-devis-panel") || document.getElementById("devis");
  if (!panel) return;
  if (e) e.preventDefault();
  const field = document.getElementById("rd-name");
  // Focus pendant le geste lui-même : c'est ce qui autorise le clavier à s'ouvrir sur iPhone.
  if (field) { try { field.focus({ preventScroll: true }); } catch (_) { field.focus(); } }
  const go = (smooth) => {
    const top = panel.getBoundingClientRect().top;
    const offset = top < 0 ? 96 : 24; // en remontant, l'en-tête réapparaît
    window.scrollTo({ top: Math.max(0, window.scrollY + top - offset), behavior: smooth && !rdReduced() ? "smooth" : "auto" });
  };
  // Deux images d'écran : laisse le menu mobile se fermer et le défilement se débloquer.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    go(true);
    setTimeout(() => {
      const t = panel.getBoundingClientRect().top;
      if (t < 0 || t > 140) go(false);
    }, 900);
  }));
  try { window.history.replaceState(null, "", "#devis"); } catch (_) {}
}

function useRdFormLinks() {
  React.useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target && e.target.closest ? e.target.closest('a[href="#devis"]') : null;
      if (a) rdGoToForm(e);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}

/* ─── Bouton flottant « Demander un devis » (remplace WhatsApp ici) ───── */

function RdQuoteFloat() {
  const [hide, setHide] = React.useState(true);
  React.useEffect(() => {
    const devis = document.getElementById("devis");
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.6;
      let devisVisible = false;
      if (devis) {
        const r = devis.getBoundingClientRect();
        devisVisible = r.top < window.innerHeight * 0.85 && r.bottom > 0;
      }
      setHide(!pastHero || devisVisible);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <a
      href="#devis"
      onClick={() => rdTrack("devis_button_click", { location: "floating" })}
      aria-hidden={hide}
      tabIndex={hide ? -1 : 0}
      className={`rd-float-cta fixed z-40 left-4 right-4 bottom-4 md:left-auto md:right-8 md:bottom-8 inline-flex items-center justify-center gap-3 px-7 py-[18px] md:px-9 md:py-5 text-ink text-[13px] md:text-[14px] font-semibold tracking-[0.18em] uppercase transition-all duration-500 ${hide ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" />
      </svg>
      Demander un devis
      <IconArrowRight size={16} stroke={2} className="rd-float-arrow" />
    </a>
  );
}

/* ─── Devis (motif Contact de l'accueil) → merci → WhatsApp ───────────── */

function RdDevis() {
  const empty = { name: "", phone: "", type: "", city: "", website: "" };
  const [form, setForm] = React.useState(empty);
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [emailOk, setEmailOk] = React.useState(false);
  const [touched, setTouched] = React.useState(false);
  const thanksRef = React.useRef(null);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const valid =
    form.name.trim().length > 1 &&
    form.phone.replace(/\D/g, "").length >= 9 &&
    form.type.length > 0 &&
    form.city.length > 0;

  const waText = [
    "Bonjour Ouaddi Living, voici ma demande de devis rideaux :",
    "",
    `Nom : ${form.name.trim()}`,
    `Téléphone : ${form.phone.trim()}`,
    `Type de projet : ${form.type}`,
    `Ville : ${form.city}`,
  ].join("\n");
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid || sending) return;

    // Champ piège : rempli seulement par les robots. On affiche le merci sans rien envoyer.
    if (form.website) { setEmailOk(true); setSent(true); return; }

    setSending(true);
    const lead = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      type: form.type,
      city: form.city,
      page: window.location.href.split("#")[0],
      date: new Date().toLocaleString("fr-MA", { timeZone: "Africa/Casablanca" }),
    };
    const [mailed] = await Promise.all([rdSendEmail(lead), rdSendCrm(lead)]);
    setSending(false);

    // Demande envoyée : événements à brancher sur la conversion Google Ads.
    rdTrack("generate_lead", { form: "devis_rideaux", project_type: form.type, city: form.city, email_sent: mailed });
    rdPush("devis_rideaux_envoye", { project_type: form.type, city: form.city, email_sent: mailed });
    if (RD_ADS.conversionSendTo) rdTrack("conversion", { send_to: RD_ADS.conversionSendTo });
    try { window.history.replaceState(null, "", "#devis-merci"); } catch (_) {}

    setEmailOk(mailed);
    setSent(true);
  };

  React.useEffect(() => {
    if (sent && thanksRef.current && thanksRef.current.scrollIntoView) thanksRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [sent]);

  const chip = (active) =>
    `px-4 py-2 text-[12.5px] tracking-[0.12em] uppercase border transition-colors duration-500 ${
      active ? "border-bronze text-ink bg-bronze" : "border-bone/40 text-bone hover:border-bronze hover:text-bronze"
    }`;

  return (
    <section id="devis" data-screen-label="devis" className="rd-devis relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <SmoothImg src={RD_IMG("voilage-salon-chaleureux")} alt="" className="scale-[1.03]" />
        <div className="absolute inset-0 bg-[#0B0B0B]/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/70" />
        <div className="absolute inset-0 noise" />
      </div>

      <div className="relative z-10 mx-auto max-w-container px-6 md:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal><Kicker>Devis rideaux · Casablanca & Rabat</Kicker></Reveal>
          <Reveal delay={0.08}>
            <h2 className="display text-bone mt-5" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
              Demandez votre <span className="italic text-bronze">devis.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 text-bone/80 text-[16px] md:text-[17px] leading-[1.7]">
              Voilages, rideaux occultants ou double rideaux : laissez-nous vos coordonnées et parlez-nous
              de votre projet, nous préparons votre devis.
            </p>
          </Reveal>
        </div>

        <div className="rd-devis-panel mt-12 md:mt-16 max-w-2xl mx-auto px-6 py-9 md:px-12 md:py-12">
          {sent ? (
            <div id="devis-merci" ref={thanksRef} className="text-center py-12" data-devis-status={emailOk ? "envoye" : "whatsapp"}>
              <div className="mx-auto w-14 h-14 rounded-full border border-bronze text-bronze flex items-center justify-center mb-6">
                <IconCheck size={22} stroke={1.8} />
              </div>
              <h3 className="font-serif text-bone text-[34px] leading-tight">
                Merci, <span className="italic text-bronze">{form.name.trim().split(" ")[0]}</span>.
              </h3>
              <p className="mt-4 text-bone/85 text-[15.5px] leading-[1.7] max-w-md mx-auto">
                {emailOk
                  ? "Votre demande est bien reçue. Dernière étape : envoyez-la sur WhatsApp pour recevoir votre devis plus vite."
                  : "Votre demande est prête. Dernière étape : envoyez-la sur WhatsApp pour recevoir votre devis."}
              </p>
              <div className="mt-9 flex flex-col items-center gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener"
                  onClick={() => rdTrack("whatsapp_click", { location: "devis_merci", email_sent: emailOk })}
                  className="rd-wa-cta w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-[18px] md:px-10 md:py-5 text-[14px] md:text-[15px] font-semibold tracking-[0.14em] uppercase"
                >
                  <IconWhatsApp size={20} stroke={2} />
                  Obtenir mon devis sur WhatsApp
                  <IconArrowRight size={16} stroke={2} />
                </a>
                <span className="text-bone/75 text-[12.5px] tracking-[0.08em]">Votre message est déjà rédigé · il suffit d'appuyer sur Envoyer</span>
              </div>
              <button
                onClick={() => { setSent(false); setEmailOk(false); setForm(empty); setTouched(false); }}
                className="mt-10 text-bronze border-b border-bronze/40 hover:border-bronze pb-1 text-[12px] tracking-[0.22em] uppercase"
              >
                Modifier ma demande
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-8">
              <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
                <label htmlFor="rd-website">Site web</label>
                <input id="rd-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update("website")} />
              </div>
              <div>
                <label className="oll-label" htmlFor="rd-name">Nom complet</label>
                <input id="rd-name" className="oll-input" autoComplete="name" value={form.name} onChange={update("name")} placeholder="Votre nom" />
              </div>
              <div>
                <label className="oll-label" htmlFor="rd-phone">Téléphone</label>
                <input id="rd-phone" type="tel" inputMode="tel" autoComplete="tel" className="oll-input" value={form.phone} onChange={update("phone")} placeholder="+212 ..." />
              </div>
              <div>
                <span className="oll-label block mb-3">Type de projet</span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Type de projet">
                  {RD_PROJECTS.map((t) => (
                    <button key={t} type="button" onClick={() => setForm((f) => ({ ...f, type: t }))} aria-pressed={form.type === t} className={chip(form.type === t)}>{t}</button>
                  ))}
                </div>
              </div>
              <div>
                <span className="oll-label block mb-3">Ville</span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Ville">
                  {RD_CITIES.map((c) => (
                    <button key={c} type="button" onClick={() => setForm((f) => ({ ...f, city: c }))} aria-pressed={form.city === c} className={chip(form.city === c)}>{c}</button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col items-center gap-4">
                <BronzeButton type="submit" className={`w-full md:w-auto justify-center ${sending ? "opacity-70 pointer-events-none" : ""}`}>
                  {sending ? "Envoi en cours…" : "Recevoir mon devis"}
                  {!sending && <IconArrowRight size={16} stroke={1.8} />}
                </BronzeButton>
                {touched && !valid && (
                  <span className="text-bone/80 text-[12.5px] text-center">Merci d'indiquer votre nom, un numéro valide, le type de projet et la ville.</span>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────── */

function RideauxPage() {
  useRdFormLinks();
  return (
    <>
      <Nav
        links={RD_NAV}
        homeHref="./"
        ctaHref="#devis"
        cta={{ label: "Demander un devis", short: "Devis", href: "#devis", onClick: () => rdTrack("devis_button_click", { location: "navbar" }) }}
      />
      <main>
        <RdHero />
        <RdIntro />
        <RdCarousel />
        <RdTypes />
        <RdTissus />
        <RdVideo />
        <RdRealisations />
        <RdOffre />
        <RdDevis />
        <RdQuestions />
      </main>
      <Footer linkPrefix="./" />
      {/* Espace pour que le bouton flottant ne cache pas le bas du pied de page sur mobile */}
      <div className="h-24 md:hidden bg-ink" aria-hidden="true" />
      <RdQuoteFloat />
    </>
  );
}

// La page est pré-rendue en HTML par scripts/build-rideaux.mjs (texte visible avant le JavaScript) :
// React reprend alors ce HTML (hydratation) au lieu de tout reconstruire.
window.RideauxPage = RideauxPage;
if (!window.__RD_SSR__) {
  const rdEl = document.getElementById("root");
  if (rdEl.hasAttribute("data-rd-ssr")) ReactDOM.hydrateRoot(rdEl, <RideauxPage />);
  else ReactDOM.createRoot(rdEl).render(<RideauxPage />);
}
