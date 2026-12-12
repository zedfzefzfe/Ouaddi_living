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
        <section id="accueil-rideaux" data-screen-label="hero" className="relative h-screen min-h-[640px] w-full overflow-hidden">
          <div className="absolute inset-0">
            <img src="data:image/webp;base64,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" alt="Rideaux sur mesure en voile ivoire dans une lumière chaleureuse" className="w-full h-full object-cover object-center scale-[1.02]" />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40" />
            <div className="absolute inset-0 noise" />
          </div>
          <div className="relative z-10 h-full">
            <div className="mx-auto max-w-container px-6 md:px-10 h-full flex flex-col">
              <div className="pt-28 md:pt-32">
                {M && <M.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0, delay: 0.35, ease: [0.2,0.7,0.2,1] }} className="kicker text-bone/80">
                  <span className="inline-block w-8 h-px bg-bronze align-middle mr-4 -translate-y-[2px]" />OUADDI LIVING · RIDEAUX SUR MESURE
                </M.div>}
              </div>
              <div className="flex-1 flex items-end pb-12 md:pb-28">
                <div className="max-w-[1100px]">
                  {M ? <>
                    <M.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.55, ease: [0.2,0.7,0.2,1] }} className="display text-bone" style={{ fontSize: "clamp(3.5rem, 9.5vw, 8rem)", letterSpacing: "-0.025em" }}>
                      Le tombé parfait,<br /><span className="italic text-bronze">sur mesure.</span>
                    </M.h1>
                    <M.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0, delay: 0.95, ease: [0.2,0.7,0.2,1] }} className="mt-10 max-w-[34ch] text-bone/80 text-[17px] md:text-[18px] leading-[1.6]">
                      Des rideaux confectionnés pour sublimer vos espaces.<br className="hidden md:block" />
                      <span className="block md:inline mt-2 md:mt-0 text-mist">Vous choisissez le tissu. Nous nous occupons du reste.</span>
                    </M.p>
                    <M.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0, delay: 1.15, ease: [0.2,0.7,0.2,1] }} className="mt-12 flex flex-wrap items-center gap-5 md:gap-8">
                      <a href="#devis-rideaux" className="group inline-flex items-center gap-3 bg-bronze hover:bg-[#C9A46E] text-ink px-7 py-4 text-[13px] tracking-[0.18em] uppercase transition-colors duration-500">Demander mon devis <span>↗</span></a>
                      <a href="#realisations-rideaux" className="inline-flex items-center gap-3 text-bone/90 hover:text-bone border-b border-bone/25 hover:border-bronze pb-2 text-[13px] tracking-[0.18em] uppercase transition-colors duration-500">Découvrir nos réalisations <span>↓</span></a>
                    </M.div>
                  </> : <div>
                    <h1 className="display text-bone" style={{fontSize:"clamp(3.5rem, 9.5vw, 8rem)"}}>Le tombé parfait,<br /><span className="italic text-bronze">sur mesure.</span></h1>
                    <p className="mt-10 max-w-[34ch] text-bone/80 text-[17px] md:text-[18px] leading-[1.6]">Des rideaux confectionnés pour sublimer vos espaces.<span className="block mt-2 text-mist">Vous choisissez le tissu. Nous nous occupons du reste.</span></p>
                    <div className="mt-12 flex flex-wrap items-center gap-5 md:gap-8"><a href="#devis-rideaux" className="bg-bronze text-ink px-7 py-4 text-[13px] tracking-[0.18em] uppercase">Demander mon devis ↗</a><a href="#realisations-rideaux" className="text-bone/90 border-b border-bone/25 pb-2 text-[13px] tracking-[0.18em] uppercase">Découvrir nos réalisations ↓</a></div>
                  </div>}
                </div>
              </div>
            </div>
            <div className="hidden md:flex md:flex-col absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-4 pointer-events-none">
              <span className="kicker text-bone/60">Découvrir</span>
              <div className="relative w-px h-16 overflow-hidden bg-bone/15"><div className="scroll-line-inner absolute top-0 left-0 w-full h-8 bg-bronze" /></div>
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
