function RideauxLanding() {
  const [form, setForm] = React.useState({ name: "", phone: "", city: "Casablanca", room: "Salon", width: "", height: "", message: "" });
  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const message = [
      "Bonjour OUADDI LIVING, je souhaite un devis pour des rideaux sur mesure.",
      "",
      "Nom : " + form.name,
      "Téléphone : " + form.phone,
      "Ville : " + form.city,
      "Pièce : " + form.room,
      "Largeur : " + (form.width || "À mesurer"),
      "Hauteur : " + (form.height || "À mesurer"),
      "Projet : " + (form.message || "Je souhaite être conseillé(e).")
    ].join("\n");
    window.open("https://wa.me/212687578457?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };
  const wa = "https://wa.me/212687578457?text=" + encodeURIComponent("Bonjour, je souhaite découvrir vos rideaux sur mesure.");
  const jump = () => document.getElementById("devis-rideaux")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-ink text-bone">
      <header className="absolute z-30 top-0 left-0 w-full border-b border-white/10">
        <div className="mx-auto max-w-container px-5 md:px-10 h-[82px] flex items-center justify-between">
          <a href="/" className="leading-none">
            <span className="block font-serif text-[25px] tracking-[0.16em]">OUADDI <span className="text-bronze">LIVING</span></span>
            <span className="block mt-1 text-[8px] tracking-[0.38em] text-bone/55 uppercase">L'art du sur-mesure</span>
          </a>
          <a href={wa} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-3 border border-bronze/70 px-5 py-3 text-[10px] tracking-[0.2em] uppercase hover:bg-bronze hover:text-ink transition">
            <span className="text-bronze">✦</span> Parlons de votre projet
          </a>
          <a href={wa} target="_blank" rel="noreferrer" className="sm:hidden text-bronze text-[11px] uppercase tracking-widest">WhatsApp ↗</a>
        </div>
      </header>

      <main>
        <section className="relative min-h-[760px] h-[92svh] max-h-[980px] flex items-end overflow-hidden">
          <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=85" alt="Salon élégant avec rideaux raffinés" className="absolute inset-0 w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-black/20" />
          <div className="relative z-10 w-full mx-auto max-w-container px-6 md:px-10 pb-20 md:pb-28 pt-36">
            <div className="max-w-[900px]">
              <p className="text-[10px] md:text-xs tracking-[0.34em] uppercase text-bronze mb-7">OUADDI LIVING · CASABLANCA</p>
              <h1 className="font-serif font-light leading-[0.92] tracking-[-0.035em] text-[clamp(3.4rem,8vw,7.5rem)]">
                Le tombé parfait.<br /><span className="italic text-bronze">Votre signature.</span>
              </h1>
              <p className="mt-8 max-w-[560px] text-bone/85 text-base md:text-lg leading-relaxed">
                Des rideaux confectionnés sur mesure pour sublimer vos espaces. Vous choisissez le tissu, nous nous occupons de chaque détail.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center">
                <button onClick={jump} className="bg-bronze text-ink px-8 py-5 text-[11px] tracking-[0.2em] uppercase hover:bg-[#C9A46E] transition">Demander mon devis <span className="ml-3">↗</span></button>
                <a href="#realisations-rideaux" className="text-bone/85 text-[11px] tracking-[0.18em] uppercase border-b border-bone/40 pb-2 w-fit">Découvrir nos réalisations ↓</a>
              </div>
              <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-[10px] tracking-[0.15em] uppercase text-bone/65">
                <span>✦ Confection sur mesure</span><span>✦ Tissu inclus</span><span>✦ Pose & livraison</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-7 border-y border-white/10 bg-[#11100E]">
          <div className="max-w-container mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Tissu inclus","Confection soignée","Livraison & transport","Installation à domicile"].map((item) => <div key={item} className="flex items-center gap-3 text-[10px] md:text-[11px] uppercase tracking-[0.13em] text-bone/75"><span className="text-bronze">✦</span>{item}</div>)}
          </div>
        </section>

        <section className="py-24 md:py-32">
          <div className="max-w-container mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-14 md:gap-24 items-center">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-bronze">L'élégance dans chaque détail</p>
              <h2 className="font-serif font-light text-5xl md:text-7xl leading-[0.98] mt-6">Habillez vos fenêtres.<br /><span className="italic text-bronze">Transformez l'espace.</span></h2>
              <p className="mt-8 text-mist text-[15px] leading-[1.9]">Un rideau ne se choisit pas au hasard. La matière, la lumière, les plis et les finitions doivent dialoguer avec votre intérieur. Nous vous accompagnons dans le choix de la solution adaptée à votre pièce.</p>
              <button onClick={jump} className="mt-9 inline-flex items-center gap-4 text-[11px] tracking-[0.18em] uppercase border-b border-bronze pb-3">Parler à un conseiller <span className="text-bronze">↗</span></button>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-5">
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80" alt="Détail de décoration intérieure et textile" className="w-full h-[260px] md:h-[390px] object-cover mt-12" />
              <img src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=900&q=80" alt="Salon contemporain aux matières naturelles" className="w-full h-[260px] md:h-[390px] object-cover" />
            </div>
          </div>
        </section>

        <section id="realisations-rideaux" className="py-24 md:py-28 bg-[#12110F]">
          <div className="max-w-container mx-auto px-6 md:px-10">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[10px] tracking-[0.3em] uppercase text-bronze">Nos inspirations</p>
              <h2 className="font-serif font-light text-5xl md:text-6xl mt-5">Le style qui vous ressemble.</h2>
              <p className="text-mist mt-5 leading-relaxed">Des lignes épurées aux ambiances chaleureuses, chaque réalisation commence par vos envies.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <article className="group"><div className="overflow-hidden"><img className="w-full h-[390px] object-cover group-hover:scale-[1.03] transition duration-700" src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85" alt="Rideaux élégants dans un salon lumineux" /></div><p className="mt-5 text-[10px] tracking-[0.22em] uppercase text-bronze">01 · Salon</p><h3 className="font-serif text-3xl mt-2">Élégance & douceur</h3></article>
              <article className="group"><div className="overflow-hidden"><img className="w-full h-[390px] object-cover group-hover:scale-[1.03] transition duration-700" src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1100&q=85" alt="Chambre raffinée aux textiles doux" /></div><p className="mt-5 text-[10px] tracking-[0.22em] uppercase text-bronze">02 · Chambre</p><h3 className="font-serif text-3xl mt-2">Confort & intimité</h3></article>
              <article className="group"><div className="overflow-hidden"><img className="w-full h-[390px] object-cover group-hover:scale-[1.03] transition duration-700" src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85" alt="Intérieur contemporain avec décoration textile" /></div><p className="mt-5 text-[10px] tracking-[0.22em] uppercase text-bronze">03 · Sur mesure</p><h3 className="font-serif text-3xl mt-2">Finitions personnalisées</h3></article>
            </div>
          </div>
        </section>

        <section className="py-24 md:py-32">
          <div className="max-w-container mx-auto px-6 md:px-10">
            <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-14 items-start">
              <div><p className="text-[10px] tracking-[0.3em] uppercase text-bronze">Notre accompagnement</p><h2 className="font-serif font-light text-5xl md:text-6xl mt-5 leading-tight">Du premier choix<br /><span className="italic text-bronze">à la pose finale.</span></h2><p className="mt-7 text-mist leading-relaxed">Un accompagnement simple et soigné, de la sélection du tissu jusqu'à l'installation chez vous.</p></div>
              <div className="border-t border-white/15">
                {[["01","Échange & conseil","Nous découvrons votre pièce, vos envies et vos besoins."],["02","Choix des tissus","Vous choisissez parmi nos tissus et finitions selon le style recherché."],["03","Prise de mesures & confection","Les dimensions sont vérifiées puis vos rideaux sont confectionnés sur mesure."],["04","Livraison & installation","Nous assurons la livraison et la pose pour un rendu prêt à vivre."]].map(([n,t,d]) => <div key={n} className="py-7 border-b border-white/15 grid grid-cols-[48px_1fr] md:grid-cols-[70px_1fr] gap-4"><span className="font-serif text-2xl text-bronze">{n}</span><div><h3 className="font-serif text-3xl">{t}</h3><p className="text-mist text-sm mt-2 leading-relaxed">{d}</p></div></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#B8935A] text-ink">
          <div className="max-w-container mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div><p className="text-[10px] tracking-[0.25em] uppercase">Une prestation complète</p><h2 className="font-serif text-4xl md:text-5xl mt-3">À partir de 550 DH / mètre linéaire</h2><p className="text-sm mt-3 max-w-2xl text-ink/75">Pour les rideaux manuels : tissu, confection, transport, livraison et pose inclus. Hauteur standard jusqu'à 270 cm pour les modèles wave.</p></div>
            <button onClick={jump} className="shrink-0 border border-ink px-7 py-5 text-[10px] tracking-[0.2em] uppercase hover:bg-ink hover:text-bone transition">Obtenir mon devis ↗</button>
          </div>
        </section>

        <section id="devis-rideaux" className="py-24 md:py-32">
          <div className="max-w-container mx-auto px-6 md:px-10 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-24">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-bronze">Votre projet commence ici</p>
              <h2 className="font-serif font-light text-5xl md:text-7xl mt-6 leading-[0.98]">Parlons de vos<br /><span className="italic text-bronze">rideaux.</span></h2>
              <p className="mt-7 text-mist leading-[1.8]">Indiquez-nous quelques informations. Nous vous répondrons sur WhatsApp pour mieux comprendre votre projet et préparer votre estimation.</p>
              <div className="mt-12 space-y-5 text-sm text-bone/75"><p><span className="text-bronze mr-3">✦</span>Conseil personnalisé</p><p><span className="text-bronze mr-3">✦</span>Choix des tissus & finitions</p><p><span className="text-bronze mr-3">✦</span>Devis adapté à vos dimensions</p></div>
            </div>
            <form onSubmit={submit} className="bg-[#151412] border border-white/10 p-6 md:p-10 space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block"><span className="block text-[10px] tracking-[0.17em] uppercase text-mist mb-3">Nom complet *</span><input required value={form.name} onChange={update("name")} placeholder="Votre nom" className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-bone outline-none focus:border-bronze placeholder:text-white/25" /></label>
                <label className="block"><span className="block text-[10px] tracking-[0.17em] uppercase text-mist mb-3">Téléphone *</span><input required type="tel" value={form.phone} onChange={update("phone")} placeholder="+212 6..." className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-bone outline-none focus:border-bronze placeholder:text-white/25" /></label>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block"><span className="block text-[10px] tracking-[0.17em] uppercase text-mist mb-3">Ville</span><input value={form.city} onChange={update("city")} className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-bone outline-none focus:border-bronze" /></label>
                <label className="block"><span className="block text-[10px] tracking-[0.17em] uppercase text-mist mb-3">Pièce concernée</span><select value={form.room} onChange={update("room")} className="w-full bg-[#151412] border-b border-white/20 py-3 text-sm text-bone outline-none focus:border-bronze"><option>Salon</option><option>Chambre</option><option>Salon & chambres</option><option>Baie vitrée</option><option>Autre</option></select></label>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block"><span className="block text-[10px] tracking-[0.17em] uppercase text-mist mb-3">Largeur (facultatif)</span><input value={form.width} onChange={update("width")} placeholder="Ex. 4,50 m" className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-bone outline-none focus:border-bronze placeholder:text-white/25" /></label>
                <label className="block"><span className="block text-[10px] tracking-[0.17em] uppercase text-mist mb-3">Hauteur (facultatif)</span><input value={form.height} onChange={update("height")} placeholder="Ex. 2,80 m" className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-bone outline-none focus:border-bronze placeholder:text-white/25" /></label>
              </div>
              <label className="block"><span className="block text-[10px] tracking-[0.17em] uppercase text-mist mb-3">Parlez-nous de votre projet</span><textarea rows="3" value={form.message} onChange={update("message")} placeholder="Type de rideau, tissu souhaité, nombre de fenêtres..." className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-bone outline-none focus:border-bronze placeholder:text-white/25 resize-y" /></label>
              <button type="submit" className="w-full bg-bronze text-ink py-5 text-[11px] tracking-[0.2em] uppercase hover:bg-[#C9A46E] transition">Envoyer ma demande sur WhatsApp ↗</button>
              <p className="text-[11px] text-mist text-center">Vos informations servent uniquement à traiter votre demande.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-9">
        <div className="max-w-container mx-auto px-6 md:px-10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="font-serif text-xl tracking-[0.15em]">OUADDI <span className="text-bronze">LIVING</span></div>
          <p className="text-[10px] tracking-[0.12em] text-mist uppercase">Rideaux sur mesure · Casablanca</p>
          <a href={wa} target="_blank" rel="noreferrer" className="text-[10px] tracking-[0.16em] uppercase text-bronze">WhatsApp ↗</a>
        </div>
      </footer>
      <a href={wa} target="_blank" rel="noreferrer" aria-label="Contacter Ouaddi Living sur WhatsApp" className="fixed z-40 bottom-5 right-5 md:hidden bg-bronze text-ink px-5 py-4 text-[10px] tracking-[0.15em] uppercase shadow-xl">WhatsApp ↗</a>
    </div>
  );
}
window.RideauxLanding = RideauxLanding;
