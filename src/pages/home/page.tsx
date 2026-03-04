import { useState, useEffect, useRef, useCallback } from 'react';

/* ── Scroll Reveal Hook ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ── Show Back to Top after scrolling past hero ── */
function useShowBackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return show;
}

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeLegal, setActiveLegal] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nume: '',
    telefon: '',
    email: '',
    mesaj: '',
    acceptTermeni: false
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const showBackToTop = useShowBackToTop();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const toggleFaq = (index: number) => setOpenFaq(openFaq === index ? null : index);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptTermeni) return;
    setFormStatus('sending');
    try {
      const formBody = new URLSearchParams({
        nume: formData.nume,
        telefon: formData.telefon,
        email: formData.email,
        mesaj: formData.mesaj
      }).toString();
      const response = await fetch('https://readdy.ai/api/form/d6bphiiohb161tfd7np0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody
      });
      if (response.ok) {
        setFormStatus('success');
        setFormData({ nume: '', telefon: '', email: '', mesaj: '', acceptTermeni: false });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      }
    } catch {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const faqs = [
    { question: 'Este potrivit dacă sunt la început?', answer: 'Da. Explic materia de la zero, astfel încât să construim o bază solidă.' },
    { question: 'Cum se desfășoară ședințele?', answer: 'Online, în grupuri, cu explicații interactive și sesiuni de întrebări.' },
    { question: 'Ce se întâmplă dacă nu înțeleg un subiect?', answer: 'Reluăm explicația. Ședințele nu se termină până când toată lumea înțelege.' },
    { question: 'Cum se face plata?', answer: 'Detaliile sunt oferite în momentul înscrierii, după contact.' },
    { question: 'Pot participa din orice oraș?', answer: 'Da. Programul este 100% online.' }
  ];

  const screenshotImages = [
    '/images/1df789d1d5f9.webp',
    '/images/a80cc8530338.webp',
    '/images/5c4e66d588c4.webp',
    '/images/df116eb3b8af.webp',
  ];

  const textTestimonials = [
    { text: 'Salut! Mi s-a părut top cum ai explicat astăzi la webinar. M-ai făcut să înțeleg în două ore și ceva ce nu au reușit alții în câteva luni de pregătire 😂 Abia aștept următorul!' },
    { text: 'Mie chiar mi-a plăcut! Îmi place că ai insistat pe fiecare detaliu și nu lași niciodată nimic neexplicat.' },
    { text: 'Îmi pare rău că nu ai făcut webinare mai de mult, acum aș fi știut clar mai multe.' },
    { text: 'Mi-a plăcut mult! Mă bucur că am putut să pun întrebări și mulțumesc că mi-ai răspuns!' },
    { text: 'Explicațiile tale sunt foarte bune! Eu mă chinui de mult timp să înțeleg partea cu potențialul și transporturile. Chiar simt că am înțeles mai bine primul capitol! Mulțumesc!' },
    { text: 'A fost bine 😊 Aveam nevoie de o recapitulare. Mi-a plăcut că ne-ai întrebat și pe noi ce mai stim, m-a obligat să mai gândesc și eu.' },
    { text: 'Mi s-a părut super și chiar mă bucur că am putut participa. Mi-a plăcut mult cum ai explicat și că ai avut răbdare să ne mai spui încă o dată ce n-am înțeles. Mulțumim mult!!' },
    { text: 'Ce să zic, ești top pe explicație!! Dacă ieșeam regretam sincere.' },
    { text: 'Mi-a plăcut foarte mult. Recunosc că m-am pierdut puțin prin detalii și dacă nu mă puneai să îți explic ce ai explicat nu știu dacă aș fi înțeles chiar pe loc :) Mi-a plăcut foarte mult că ne-ai explicat fiecare cuvânt necunoscut, să nu rămână doar niște termeni în capul nostru necunoscuți care au doar o denumire interesantă, acum au și sens.' },
    { text: 'Top și mai bună decât prima, care și aia a fost top.' },
    { text: 'Mie mi-a plăcut foarte foarte mult! Deși am făcut o parte din lecție și la meditații, acum simt că am aprofundat mult mai mult din materie și mă bucur foarte tare că am putut să pun orice întrebare am avut și cum mi-ai răspuns! În plus, mi se pare foarte util faptul că pui elevii să explice un proces ca să te asiguri că am înțeles cu toții.' },
    { text: 'A meritat 100%!!!' },
    { text: 'Mi-a plăcut mult, am aflat niște lucruri noi și mai ales am înțeles că ar trebui să încep să gândesc lucrurile mai logic, nu doar să tocesc :)' },
    { text: 'Bună! Voiam să îți zic cât de mult mă bucur că m-am apucat de meditații cu tine!!! Acum îmi ies grilele mult mai bine. Am făcut un test la nervos și am luat 57/60, nu credeam că o să pot vreodată să înțeleg așa bine nervosul.' },
    { text: 'Îmi pare rău că nu m-am apucat de meditații până acum cu tine. Merge totul perfect, nu am înțeles atâtea de când m-am apucat de învățat cât am înțeles în astea două ședințe.' },
  ];

  const screenshotsPerSlide = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2;
  const totalScreenshotDots = Math.ceil(screenshotImages.length / screenshotsPerSlide);

  const nextScreenshot = useCallback(() => {
    setScreenshotIndex(prev => {
      const next = prev + screenshotsPerSlide;
      return next >= screenshotImages.length ? 0 : next;
    });
  }, [screenshotsPerSlide, screenshotImages.length]);

  const prevScreenshot = useCallback(() => {
    setScreenshotIndex(prev => {
      const next = prev - screenshotsPerSlide;
      return next < 0 ? Math.max(0, screenshotImages.length - screenshotsPerSlide) : next;
    });
  }, [screenshotsPerSlide, screenshotImages.length]);

  const goToScreenshotDot = (index: number) => setScreenshotIndex(index * screenshotsPerSlide);

  useEffect(() => {
    document.body.style.overflow = activeLegal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeLegal]);

  /* ── Reveal refs ── */
  const heroTextRef = useReveal();
  const heroBadgeRef = useReveal();
  const problemaTextRef = useReveal();
  const problemaImgRef = useReveal();
  const metodaTextRef = useReveal();
  const metodaImgRef = useReveal();
  const serviciiTitleRef = useReveal();
  const card1Ref = useReveal();
  const card2Ref = useReveal();
  const card3Ref = useReveal();
  const credTextRef = useReveal();
  const credImgRef = useReveal();
  const testimTitleRef = useReveal();
  const pasiiTitleRef = useReveal();
  const faqTitleRef = useReveal();
  const contactTitleRef = useReveal();
  const contactInfoRef = useReveal();
  const contactFormRef = useReveal();

  const legalContent: Record<string, { title: string; content: JSX.Element }> = {
    'politica-confidentialitate': {
      title: 'Politică de Confidențialitate',
      content: (
        <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Cine suntem</h3>
            <p>Medicina Explicată oferă servicii online de pregătire pentru admiterea la medicină.</p>
            <p className="mt-3">Pentru orice solicitare legată de datele personale ne poți contacta la:</p>
            <p className="mt-2">
              Email: <a href="mailto:invatacusucces19@gmail.com" className="text-teal-600 hover:text-teal-700 cursor-pointer">invatacusucces19@gmail.com</a><br />
              Telefon: <a href="tel:+40767869018" className="text-teal-600 hover:text-teal-700 cursor-pointer">0767869018</a>
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Ce date colectăm</h3>
            <p>Prin formularul de contact putem colecta:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1"><li>Nume</li><li>Număr de telefon</li><li>Adresă de email</li><li>Mesajul transmis</li></ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Scopul colectării datelor</h3>
            <p>Datele sunt utilizate exclusiv pentru:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1"><li>A răspunde solicitărilor primite</li><li>A oferi informații despre serviciile de pregătire</li></ul>
            <p className="mt-3">Nu folosim datele în scop de marketing automatizat.</p>
            <p>Nu vindem și nu cedăm datele către terți.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Stocarea datelor</h3>
            <p>Datele sunt păstrate doar atât timp cât este necesar pentru comunicarea cu persoana care a făcut solicitarea.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Drepturile tale</h3>
            <p>Conform GDPR, ai dreptul la:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1"><li>Acces la date</li><li>Rectificare</li><li>Ștergere</li><li>Restricționare</li><li>Opoziție</li></ul>
            <p className="mt-3">Pentru exercitarea acestor drepturi, ne poți contacta la adresa de email menționată mai sus.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Politica Cookies</h3>
            <p>Acest site utilizează doar cookie-uri strict necesare funcționării corecte a paginii.</p>
            <p className="mt-3">Nu folosim:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1"><li>Cookie-uri de analiză (analytics)</li><li>Cookie-uri de marketing</li><li>Pixel de urmărire</li><li>Instrumente third-party de tracking</li></ul>
          </div>
        </div>
      )
    },
    'politica-cookies': {
      title: 'Politică Cookies',
      content: (
        <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
          <p>Acest site utilizează doar cookie-uri strict necesare funcționării corecte a paginii.</p>
          <p className="mt-4">Nu folosim:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1"><li>Cookie-uri de analiză (analytics)</li><li>Cookie-uri de marketing</li><li>Pixel de urmărire</li><li>Instrumente third-party de tracking</li></ul>
        </div>
      )
    },
    'termeni-conditii': {
      title: 'Termeni și Condiții',
      content: (
        <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Natura serviciilor</h3>
            <p>Medicina Explicată oferă servicii educaționale online (ședințe de pregătire, webinarii, simulări).</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Caracter informativ</h3>
            <p>Informațiile prezentate pe site au caracter informativ și nu reprezintă o garanție a admiterii la facultatea de medicină.</p>
            <p className="mt-3">Rezultatele depind de implicarea și efortul fiecărui participant.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Înscriere și participare</h3>
            <p>Înscrierea la servicii se face prin contact direct (telefon, email sau WhatsApp).</p>
            <p className="mt-2">Detaliile legate de program și plată sunt comunicate individual.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Limitarea răspunderii</h3>
            <p>Medicina Explicată nu poate fi responsabilă pentru eventuale decizii luate exclusiv pe baza informațiilor de pe site.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Contact</h3>
            <p>Pentru orice nelămuriri:</p>
            <p className="mt-2">
              Email: <a href="mailto:invatacusucces19@gmail.com" className="text-teal-600 hover:text-teal-700 transition-colors cursor-pointer">invatacusucces19@gmail.com</a><br />
              Telefon: <a href="tel:+40767869018" className="text-teal-600 hover:text-teal-700 transition-colors whitespace-nowrap cursor-pointer">0767 869 018</a>
            </p>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#fafaf8', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── GLOBAL STYLES ── */}
      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        @keyframes floatArrow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1);
        }
        .reveal.visible { opacity: 1; transform: none; }
        .reveal-left { opacity: 0; transform: translateX(-32px); transition: opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1); }
        .reveal-left.visible { opacity: 1; transform: none; }
        .reveal-right { opacity: 0; transform: translateX(32px); transition: opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1); }
        .reveal-right.visible { opacity: 1; transform: none; }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .btn-editorial { transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s; }
        .btn-editorial:hover { opacity: 0.88; transform: translateY(-1px); }
        .card-lift { transition: transform 0.3s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s; }
        .card-lift:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,0.18); }
        .img-cinematic img { transition: transform 0.6s cubic-bezier(0.22,1,0.36,1); }
        .img-cinematic:hover img { transform: scale(1.03); }
        .nav-link { position: relative; }
        .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: #c9a96e; transition: width 0.3s; }
        .nav-link:hover::after { width: 100%; }
        .testimonial-card { transition: border-color 0.25s, transform 0.25s; }
        .testimonial-card:hover { border-color: rgba(201,169,110,0.35) !important; transform: translateY(-2px); }
        .back-to-top-btn {
          transition: opacity 0.35s cubic-bezier(0.22,1,0.36,1), transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .back-to-top-btn.hidden-btn { 
          opacity: 0; 
          pointer-events: none; 
          transform: translateY(12px); 
        }
        .back-to-top-btn.visible-btn { 
          opacity: 1; 
          pointer-events: auto; 
          transform: translateY(0); 
        }
        .back-to-top-btn:hover {
          background: rgba(15,15,16,0.85) !important;
          border-color: rgba(198,169,105,0.55) !important;
          transform: translateY(-2px) !important;
        }
        .back-to-top-btn:active {
          transform: translateY(0) scale(0.98) !important;
        }
        .back-to-top-btn i {
          animation: floatArrow 3s ease-in-out infinite;
        }
        .wa-float-btn { 
          transition: transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s; 
        }
        .wa-float-btn:hover { 
          transform: translateY(-3px) scale(1.04); 
          box-shadow: 0 16px 40px rgba(0,0,0,0.22); 
        }
        .btn-wa-site { transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s; }
        .btn-wa-site:hover { opacity: 0.88; transform: translateY(-1px); box-shadow: 0 12px 32px rgba(0,0,0,0.18); }
      `}</style>

      {/* ── HEADER — static, nu urmărește scroll-ul ── */}
      <header
        style={{
          position: 'static',
          background: 'rgba(250,250,248,0.97)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between" style={{ height: '80px' }}>
            <button onClick={scrollToTop} className="flex items-center gap-3 cursor-pointer group flex-shrink-0">
              <img
                src="/images/c895750f1b4c.webp"
                alt="Medicina Explicata Logo"
                className="h-16 sm:h-20 w-auto"
                loading="eager"
                style={{ transition: 'opacity 0.3s' }}
              />
              <span
                className="text-xl sm:text-2xl font-semibold tracking-tight hidden lg:block"
                style={{ fontFamily: "'Playfair Display', serif", color: '#1a1a1a', transition: 'opacity 0.3s' }}
              >
                Medicina Explicata
              </span>
            </button>

            {/* Mobile branding - centered text */}
            <div className="absolute left-1/2 -translate-x-1/2 lg:hidden">
              <span
                className="text-base font-medium tracking-tight whitespace-nowrap"
                style={{ fontFamily: "'Playfair Display', serif", color: '#1a1a1a' }}
              >
                Medicină explicată
              </span>
            </div>

            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {['metoda', 'servicii', 'credibilitate', 'faq', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="nav-link text-sm xl:text-base font-normal tracking-wide cursor-pointer whitespace-nowrap capitalize"
                  style={{ color: '#3a3a3a', transition: 'color 0.2s' }}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
              <a
                href="tel:+40767869018"
                className="btn-editorial text-sm font-medium tracking-wide px-4 xl:px-5 py-2.5 rounded-full whitespace-nowrap cursor-pointer"
                style={{ background: '#1a1a1a', color: '#fafaf8' }}
              >
                0767 869 018
              </a>
            </nav>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center cursor-pointer flex-shrink-0 relative z-10"
              style={{ color: '#1a1a1a' }}
              aria-label={mobileMenuOpen ? 'Închide meniu' : 'Deschide meniu'}
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-3-line'} text-xl`}></i>
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden py-5 border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
              <nav className="flex flex-col gap-4">
                {['metoda', 'servicii', 'credibilitate', 'faq', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="text-sm font-light text-left cursor-pointer transition-opacity hover:opacity-70 capitalize tracking-wide py-1"
                    style={{ color: '#3a3a3a' }}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
                <a href="tel:+40767869018" className="text-sm font-medium py-1" style={{ color: '#1a1a1a' }}>
                  0767 869 018
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* ── BACK TO TOP (bottom-left) — REDESIGNED ── */}
      <button
        onClick={scrollToTop}
        aria-label="Înapoi sus"
        className={`back-to-top-btn fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer ${showBackToTop ? 'visible-btn' : 'hidden-btn'}`}
        style={{
          background: 'rgba(15,15,16,0.65)',
          border: '1px solid rgba(198,169,105,0.35)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <i className="ri-arrow-up-line text-lg" style={{ color: 'rgba(250,250,248,0.85)' }}></i>
      </button>

      {/* ── WHATSAPP FLOTANT (bottom-right) — FIXED POSITIONING ── */}
      <a
        href="https://wa.me/40767869018"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactează pe WhatsApp"
        className="wa-float-btn fixed z-40 flex items-center gap-2.5 px-4 py-3 rounded-full cursor-pointer"
        style={{
          bottom: '24px',
          right: '24px',
          background: '#1a1a1a',
          color: '#fafaf8',
          boxShadow: '0 8px 28px rgba(0,0,0,0.18)',
          border: '1px solid rgba(201,169,110,0.25)',
        }}
      >
        <i className="ri-whatsapp-line text-lg" style={{ color: '#c9a96e' }}></i>
        <span className="text-sm font-medium tracking-wide whitespace-nowrap hidden sm:inline">WhatsApp</span>
      </a>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/images/hero-bg-neutral-v9.webp"
            alt="Hero background"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(10,10,10,0.84) 0%, rgba(10,10,10,0.62) 50%, rgba(10,10,10,0.28) 100%)' }}></div>
          <div className="absolute bottom-0 left-0 right-0 h-40" style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.4), transparent)' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full pt-32 sm:pt-36 pb-20 sm:pb-24">
          <div className="max-w-2xl">
            <div ref={heroBadgeRef} className="reveal reveal-delay-1 inline-flex items-center gap-2 mb-6 sm:mb-8">
              <span className="w-8 h-px" style={{ background: '#c9a96e' }}></span>
              <span className="text-xs font-medium tracking-[0.2em] uppercase" style={{ color: '#c9a96e' }}>
                Pregătire Online · Biologie · Admitere
              </span>
            </div>

            <div ref={heroTextRef} className="reveal reveal-delay-2">
              <h1
                className="leading-[1.1] mb-5 sm:mb-6"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(2rem, 5vw, 4rem)',
                  fontWeight: 500,
                  color: '#fafaf8',
                  letterSpacing: '-0.02em'
                }}
              >
                Admiterea la Medicină devine clară când înțelegi logic,{' '}
                <em style={{ color: '#c9a96e', fontStyle: 'italic' }}>nu când tocești.</em>
              </h1>

              <p className="text-base sm:text-lg font-light leading-relaxed mb-8 sm:mb-10" style={{ color: 'rgba(250,250,248,0.75)', maxWidth: '520px' }}>
                Pregătire online la biologie, explicată de la ZERO, pas cu pas, până când înțelege toată lumea.
              </p>

              <div className="flex items-center gap-6 sm:gap-8 mb-8 sm:mb-10">
                {[
                  { num: '100+', label: 'elevi pregătiți' },
                  { num: '24/7', label: 'mentorat activ' },
                  { num: '100%', label: 'online' },
                ].map((stat) => (
                  <div key={stat.num}>
                    <p className="text-xl sm:text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#c9a96e' }}>{stat.num}</p>
                    <p className="text-xs font-light tracking-wide uppercase" style={{ color: 'rgba(250,250,248,0.55)' }}>{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <a
                  href="https://wa.me/40767869018"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa-site inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full font-medium text-sm tracking-wide whitespace-nowrap cursor-pointer"
                  style={{ background: '#1a1a1a', color: '#fafaf8', border: '1px solid rgba(201,169,110,0.3)' }}
                >
                  <i className="ri-whatsapp-line text-base" style={{ color: '#c9a96e' }}></i>
                  Înscriere rapidă pe WhatsApp
                </a>
                <a
                  href="tel:+40767869018"
                  className="btn-editorial inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full font-medium text-sm tracking-wide whitespace-nowrap cursor-pointer"
                  style={{ background: 'rgba(250,250,248,0.12)', color: '#fafaf8', border: '1px solid rgba(250,250,248,0.25)', backdropFilter: 'blur(8px)' }}
                >
                  <i className="ri-phone-line text-base"></i>
                  Sună acum
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span className="text-xs tracking-[0.15em] uppercase font-light" style={{ color: 'rgba(250,250,248,0.4)' }}>Scroll</span>
          <div className="w-px h-10 overflow-hidden" style={{ background: 'rgba(250,250,248,0.15)' }}>
            <div className="w-full h-full" style={{ background: '#c9a96e', animation: 'scrollLine 2s ease-in-out infinite' }}></div>
          </div>
        </div>
      </section>

      {/* ── PROBLEMA ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10" style={{ background: '#111110' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div ref={problemaImgRef} className="reveal reveal-left order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl hidden sm:block" style={{ border: '1px solid rgba(201,169,110,0.2)' }}></div>
                <div className="img-cinematic rounded-2xl overflow-hidden relative" style={{ aspectRatio: '4/5' }}>
                  <img
                    src="/images/95e957fb50dc.webp"
                    alt="Student care învață acasă"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(to top, rgba(17,17,16,0.5) 0%, transparent 60%)' }}></div>
                </div>
              </div>
            </div>

            <div ref={problemaTextRef} className="reveal reveal-right order-1 lg:order-2 space-y-6 sm:space-y-8">
              <div>
                <span className="inline-flex items-center gap-2 mb-4 sm:mb-5">
                  <span className="w-6 h-px" style={{ background: '#c9a96e' }}></span>
                  <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: '#c9a96e' }}>Problema</span>
                </span>
                <h2
                  className="leading-[1.15] mb-5 sm:mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
                    fontWeight: 500,
                    color: '#fafaf8',
                    letterSpacing: '-0.02em'
                  }}
                >
                  De ce pare admiterea la medicină atât de dificilă?
                </h2>
                <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: 'rgba(250,250,248,0.6)' }}>
                  Pentru mulți elevi, problema nu este lipsa de inteligență.<br />
                  Problema este <span style={{ color: '#c9a96e', fontStyle: 'italic' }}>metoda.</span>
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {[
                  'Materie multă, predată haotic',
                  'Presiune mare și timp limitat',
                  'Învățare mecanică, fără logică',
                  'Frica de grile și detalii aparent „imposibile"',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 py-3" style={{ borderBottom: '1px solid rgba(250,250,248,0.06)' }}>
                    <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="ri-close-line text-sm" style={{ color: '#e05252' }}></i>
                    </div>
                    <span className="text-sm font-light leading-relaxed" style={{ color: 'rgba(250,250,248,0.7)' }}>{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(250,250,248,0.5)' }}>
                Când înveți doar prin toceală, informația nu rămâne.<br />
                Când înțelegi logic, materia începe să aibă sens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── METODA ── */}
      <section id="metoda" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10" style={{ background: '#fafaf8' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div ref={metodaTextRef} className="reveal reveal-left space-y-6 sm:space-y-8">
              <div>
                <span className="inline-flex items-center gap-2 mb-4 sm:mb-5">
                  <span className="w-6 h-px" style={{ background: '#c9a96e' }}></span>
                  <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: '#c9a96e' }}>Metoda</span>
                </span>
                <h2
                  className="leading-[1.15] mb-5 sm:mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
                    fontWeight: 500,
                    color: '#1a1a1a',
                    letterSpacing: '-0.02em'
                  }}
                >
                  Claritate, structură și înțelegere completă
                </h2>
                <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: '#5a5a5a' }}>
                  Totul pornește de la o bază solidă. Explic biologia de la zero, logic și structurat, exact pe materia pentru admitere.
                </p>
              </div>

              <div className="space-y-4 sm:space-y-5">
                {[
                  { icon: 'ri-lightbulb-flash-line', text: 'Să înțelegi mecanismele, nu doar definițiile' },
                  { icon: 'ri-links-line', text: 'Să faci legături între concepte' },
                  { icon: 'ri-checkbox-circle-line', text: 'Să rezolvi grile cu logică, nu cu memorare mecanică' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0"
                      style={{ background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.25)' }}
                    >
                      <i className={`${item.icon} text-base`} style={{ color: '#c9a96e' }}></i>
                    </div>
                    <p className="text-sm font-light leading-relaxed pt-2.5" style={{ color: '#3a3a3a' }}>{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="p-5 sm:p-6 rounded-xl" style={{ background: 'rgba(201,169,110,0.07)', border: '1px solid rgba(201,169,110,0.18)' }}>
                <p className="text-sm font-light leading-relaxed" style={{ color: '#5a5a5a' }}>
                  Ședințele și webinariile nu se încheie până când toată lumea înțelege.<br />
                  Pentru cei înscriși la pregătirea săptămânală, ofer{' '}
                  <strong className="font-medium" style={{ color: '#1a1a1a' }}>mentorat 24/7</strong>{' '}
                  pentru întrebări și clarificări.
                </p>
                <p className="text-xs font-medium tracking-wide uppercase mt-3" style={{ color: '#c9a96e' }}>
                  Format 100% online – participi de oriunde.
                </p>
              </div>
            </div>

            <div ref={metodaImgRef} className="reveal reveal-right">
              <div className="relative">
                <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl hidden sm:block" style={{ border: '1px solid rgba(201,169,110,0.15)' }}></div>
                <div className="img-cinematic rounded-2xl overflow-hidden relative" style={{ aspectRatio: '4/5' }}>
                  <img
                    src="/images/b0f5f6571947.webp"
                    alt="Plan de studiu organizat"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICII ── */}
      <section id="servicii" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10" style={{ background: '#111110' }}>
        <div className="max-w-7xl mx-auto">
          <div ref={serviciiTitleRef} className="reveal mb-12 sm:mb-16">
            <span className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px" style={{ background: '#c9a96e' }}></span>
              <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: '#c9a96e' }}>Servicii</span>
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
                fontWeight: 500,
                color: '#fafaf8',
                letterSpacing: '-0.02em',
                maxWidth: '480px'
              }}
            >
              Alege varianta potrivită pentru tine
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Card 1 */}
            <div
              ref={card1Ref}
              className="reveal reveal-delay-1 card-lift rounded-2xl p-6 sm:p-8 cursor-default"
              style={{ background: '#1a1a18', border: '1px solid rgba(250,250,248,0.07)' }}
            >
              <div className="space-y-5 sm:space-y-6">
                <div className="w-11 h-11 flex items-center justify-center rounded-full" style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.2)' }}>
                  <i className="ri-team-line text-lg" style={{ color: '#c9a96e' }}></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium mb-1" style={{ fontFamily: "'Playfair Display', serif", color: '#fafaf8' }}>
                    Pregătire săptămânală în grup
                  </h3>
                  <p className="text-xs font-light tracking-wide" style={{ color: 'rgba(250,250,248,0.35)' }}>1–2 ședințe pe săptămână</p>
                </div>
                <div>
                  <span className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#fafaf8' }}>100</span>
                  <span className="text-base font-light ml-1" style={{ color: 'rgba(250,250,248,0.5)' }}>lei / ședință</span>
                </div>
                <div className="space-y-2.5">
                  {['Explicații complete din materia de admitere', 'Rezolvare de grile explicate logic', 'Sesiuni interactive', 'Mentorat 24/7 pentru cei înscriși'].map((f, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <i className="ri-check-line text-xs mt-1 flex-shrink-0" style={{ color: '#c9a96e' }}></i>
                      <span className="text-xs font-light leading-relaxed" style={{ color: 'rgba(250,250,248,0.55)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="btn-editorial w-full py-3 rounded-full text-sm font-medium tracking-wide whitespace-nowrap cursor-pointer transition-all"
                  style={{ background: 'rgba(250,250,248,0.07)', color: '#fafaf8', border: '1px solid rgba(250,250,248,0.12)' }}
                >
                  Înscrie-te la pregătire
                </button>
              </div>
            </div>

            {/* Card 2 — featured */}
            <div
              ref={card2Ref}
              className="reveal reveal-delay-2 card-lift rounded-2xl p-6 sm:p-8 cursor-default relative"
              style={{ background: '#c9a96e' }}
            >
              <div className="absolute top-5 right-5">
                <span className="text-xs font-medium tracking-[0.12em] uppercase px-3 py-1 rounded-full" style={{ background: 'rgba(17,17,16,0.15)', color: '#111110' }}>
                  Popular
                </span>
              </div>
              <div className="space-y-5 sm:space-y-6">
                <div className="w-11 h-11 flex items-center justify-center rounded-full" style={{ background: 'rgba(17,17,16,0.12)' }}>
                  <i className="ri-presentation-line text-lg" style={{ color: '#111110' }}></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium mb-1" style={{ fontFamily: "'Playfair Display', serif", color: '#111110' }}>
                    Webinar tematic
                  </h3>
                  <p className="text-xs font-light tracking-wide" style={{ color: 'rgba(17,17,16,0.5)' }}>sesiune dedicată unui subiect</p>
                </div>
                <div>
                  <span className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#111110' }}>80</span>
                  <span className="text-base font-light ml-1" style={{ color: 'rgba(17,17,16,0.55)' }}>lei / sesiune</span>
                </div>
                <div className="space-y-2.5">
                  {['Un subiect specific pentru admitere', 'Explicații clare și structurate', 'Sesiune de întrebări și răspunsuri'].map((f, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <i className="ri-check-line text-xs mt-1 flex-shrink-0" style={{ color: '#111110' }}></i>
                      <span className="text-xs font-light leading-relaxed" style={{ color: 'rgba(17,17,16,0.65)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="btn-editorial w-full py-3 rounded-full text-sm font-medium tracking-wide whitespace-nowrap cursor-pointer"
                  style={{ background: '#111110', color: '#fafaf8' }}
                >
                  Participă la webinar
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div
              ref={card3Ref}
              className="reveal reveal-delay-3 card-lift rounded-2xl p-6 sm:p-8 cursor-default sm:col-span-2 lg:col-span-1"
              style={{ background: '#1a1a18', border: '1px solid rgba(250,250,248,0.07)' }}
            >
              <div className="space-y-5 sm:space-y-6">
                <div className="w-11 h-11 flex items-center justify-center rounded-full" style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.2)' }}>
                  <i className="ri-file-list-3-line text-lg" style={{ color: '#c9a96e' }}></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium mb-1" style={{ fontFamily: "'Playfair Display', serif", color: '#fafaf8' }}>
                    Simulare admitere + corectare
                  </h3>
                  <p className="text-xs font-light tracking-wide" style={{ color: 'rgba(250,250,248,0.35)' }}>100 de grile tip admitere</p>
                </div>
                <div>
                  <span className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#fafaf8' }}>150</span>
                  <span className="text-base font-light ml-1" style={{ color: 'rgba(250,250,248,0.5)' }}>lei</span>
                </div>
                <div className="space-y-2.5">
                  {['100 de grile tip admitere', 'Corectare completă în cadrul unui webinar', 'Explicarea logică a fiecărei grile'].map((f, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <i className="ri-check-line text-xs mt-1 flex-shrink-0" style={{ color: '#c9a96e' }}></i>
                      <span className="text-xs font-light leading-relaxed" style={{ color: 'rgba(250,250,248,0.55)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="btn-editorial w-full py-3 rounded-full text-sm font-medium tracking-wide whitespace-nowrap cursor-pointer transition-all"
                  style={{ background: 'rgba(250,250,248,0.07)', color: '#fafaf8', border: '1px solid rgba(250,250,248,0.12)' }}
                >
                  Rezervă simularea
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CREDIBILITATE ── */}
      <section id="credibilitate" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10" style={{ background: '#fafaf8' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div ref={credImgRef} className="reveal reveal-left order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -top-5 -right-5 w-32 h-32 rounded-full opacity-20 hidden sm:block" style={{ background: 'radial-gradient(circle, #c9a96e, transparent)' }}></div>
                <div className="img-cinematic rounded-2xl overflow-hidden relative" style={{ aspectRatio: '4/5' }}>
                  <img
                    src="/images/82317b719ddd.webp"
                    alt="Profesor Medicina Explicata"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(to top, rgba(26,26,24,0.35) 0%, transparent 55%)' }}></div>
                </div>
                <div
                  className="absolute bottom-6 left-6 px-4 sm:px-5 py-3 rounded-xl"
                  style={{ background: 'rgba(250,250,248,0.95)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
                >
                  <p className="text-xs font-medium tracking-wide uppercase" style={{ color: '#c9a96e' }}>Olimpic Național</p>
                  <p className="text-sm font-medium mt-0.5" style={{ color: '#1a1a1a', fontFamily: "'Playfair Display', serif" }}>Biologie</p>
                </div>
              </div>
            </div>

            <div ref={credTextRef} className="reveal reveal-right order-1 lg:order-2 space-y-6 sm:space-y-8">
              <div>
                <span className="inline-flex items-center gap-2 mb-4 sm:mb-5">
                  <span className="w-6 h-px" style={{ background: '#c9a96e' }}></span>
                  <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: '#c9a96e' }}>Credibilitate</span>
                </span>
                <h2
                  className="leading-[1.15] mb-5 sm:mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
                    fontWeight: 500,
                    color: '#1a1a1a',
                    letterSpacing: '-0.02em'
                  }}
                >
                  Pregătire construită pe performanță reală
                </h2>
              </div>

              <div className="space-y-4 sm:space-y-5">
                <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: '#5a5a5a' }}>
                  Sunt olimpic național la biologie, iar experiența din competiții m-a învățat un lucru esențial: metoda face diferența.
                </p>
                <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: '#5a5a5a' }}>
                  Până acum, peste <strong className="font-medium" style={{ color: '#1a1a1a' }}>100 de elevi</strong> au parcurs programul de pregătire.
                </p>
                <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: '#5a5a5a' }}>
                  Accentul este mereu pe înțelegere, claritate și progres real – nu pe volum inutil de informație.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 py-5 sm:py-6" style={{ borderTop: '1px solid rgba(0,0,0,0.07)', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
                {[
                  { num: '100+', label: 'Elevi pregătiți' },
                  { num: '24/7', label: 'Suport activ' },
                  { num: '100%', label: 'Online' },
                ].map((m) => (
                  <div key={m.num} className="text-center">
                    <p className="text-xl sm:text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#c9a96e' }}>{m.num}</p>
                    <p className="text-xs font-light tracking-wide mt-1" style={{ color: '#8a8a8a' }}>{m.label}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollToSection('contact')}
                className="btn-editorial inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full font-medium text-sm tracking-wide whitespace-nowrap cursor-pointer"
                style={{ background: '#1a1a1a', color: '#fafaf8' }}
              >
                Vreau să mă pregătesc
                <i className="ri-arrow-right-line text-sm"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALE ── */}
      <section id="testimoniale" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10" style={{ background: '#f4f3ef' }}>
        <div className="max-w-7xl mx-auto">
          <div ref={testimTitleRef} className="reveal mb-12 sm:mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 mb-4">
                <span className="w-6 h-px" style={{ background: '#c9a96e' }}></span>
                <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: '#c9a96e' }}>Testimoniale</span>
              </span>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
                  fontWeight: 500,
                  color: '#1a1a1a',
                  letterSpacing: '-0.02em',
                  maxWidth: '480px'
                }}
              >
                „Ce spun elevii după ședințe și webinarii"
              </h2>
              <p className="text-sm font-light mt-3" style={{ color: '#8a8a8a' }}>Mesaje reale primite de la elevi.</p>
            </div>
          </div>

          <div className="relative px-8 sm:px-10 mb-12 sm:mb-16">
            <div className="hidden md:grid md:grid-cols-2 gap-6">
              {screenshotImages.slice(screenshotIndex, screenshotIndex + 2).map((img, index) => (
                <div
                  key={screenshotIndex + index}
                  className="rounded-2xl overflow-hidden"
                  style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', padding: '10px' }}
                >
                  <div className="w-full rounded-xl overflow-hidden bg-gray-50" style={{ height: '480px' }}>
                    <img
                      src={img}
                      alt={`Testimonial WhatsApp ${screenshotIndex + index + 1}`}
                      className="w-full h-full object-cover object-top rounded-xl"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="md:hidden">
              {screenshotImages.slice(screenshotIndex, screenshotIndex + 1).map((img, index) => (
                <div
                  key={screenshotIndex + index}
                  className="rounded-2xl overflow-hidden"
                  style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)', padding: '10px' }}
                >
                  <div className="w-full rounded-xl overflow-hidden bg-gray-50" style={{ height: '420px' }}>
                    <img
                      src={img}
                      alt={`Testimonial WhatsApp ${screenshotIndex + index + 1}`}
                      className="w-full h-full object-cover object-top rounded-xl"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={prevScreenshot}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center cursor-pointer z-10 transition-all duration-200 hover:scale-110"
              style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}
              aria-label="Imagine anterioară"
            >
              <i className="ri-arrow-left-s-line text-lg" style={{ color: '#1a1a1a' }}></i>
            </button>
            <button
              onClick={nextScreenshot}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center cursor-pointer z-10 transition-all duration-200 hover:scale-110"
              style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}
              aria-label="Imagine următoare"
            >
              <i className="ri-arrow-right-s-line text-lg" style={{ color: '#1a1a1a' }}></i>
            </button>
            <div className="flex items-center justify-center gap-2 mt-5 sm:mt-6">
              {Array.from({ length: totalScreenshotDots }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToScreenshotDot(index)}
                  className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: Math.floor(screenshotIndex / screenshotsPerSlide) === index ? '28px' : '6px',
                    background: Math.floor(screenshotIndex / screenshotsPerSlide) === index ? '#c9a96e' : 'rgba(250,250,248,0.15)'
                  }}
                  aria-label={`Pagina ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>

          <div className="columns-1 sm:columns-2 gap-4 sm:gap-5">
            {textTestimonials.map((item, index) => (
              <div
                key={index}
                className="testimonial-card break-inside-avoid rounded-xl px-5 sm:px-6 py-4 sm:py-5"
                style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.06)' }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0 mt-0.5" style={{ color: '#c9a96e', fontFamily: "'Playfair Display', serif" }}>"</span>
                  <div>
                    <p className="text-sm font-light leading-relaxed" style={{ color: '#3a3a3a', fontStyle: 'italic' }}>{item.text}</p>
                    <p className="text-xs font-medium tracking-wide uppercase mt-3" style={{ color: '#c9a96e' }}>— Elev</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAȘI ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10" style={{ background: '#fafaf8' }}>
        <div className="max-w-7xl mx-auto">
          <div ref={pasiiTitleRef} className="reveal mb-12 sm:mb-16">
            <span className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px" style={{ background: '#c9a96e' }}></span>
              <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: '#c9a96e' }}>Proces</span>
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
                fontWeight: 500,
                color: '#1a1a1a',
                letterSpacing: '-0.02em',
                maxWidth: '420px'
              }}
            >
              Pași simpli către admitere
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
            {[
              { num: '01', title: 'Ne contactezi', desc: 'Ne contactezi pe WhatsApp sau telefon.' },
              { num: '02', title: 'Stabilim varianta', desc: 'Stabilim varianta potrivită pentru tine.' },
              { num: '03', title: 'Participi online', desc: 'Participi online la ședințe sau webinarii.' },
              { num: '04', title: 'Progresezi constant', desc: 'Progresezi constant, cu suport și clarificări permanente.' },
            ].map((step, i) => (
              <div
                key={i}
                className="relative py-6 sm:py-8 px-4 sm:px-6"
                style={{
                  borderLeft: i === 0 || i === 2 ? '1px solid rgba(0,0,0,0.08)' : 'none',
                  borderRight: '1px solid rgba(0,0,0,0.08)',
                  borderTop: '1px solid rgba(0,0,0,0.08)',
                  borderBottom: '1px solid rgba(0,0,0,0.08)'
                }}
              >
                <p className="text-3xl sm:text-4xl font-light mb-3 sm:mb-4" style={{ fontFamily: "'Playfair Display', serif", color: 'rgba(201,169,110,0.3)' }}>{step.num}</p>
                <h3 className="text-sm sm:text-base font-medium mb-1 sm:mb-2" style={{ color: '#1a1a1a' }}>{step.title}</h3>
                <p className="text-xs sm:text-sm font-light leading-relaxed" style={{ color: '#8a8a8a' }}>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <a
              href="https://wa.me/40767869018"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa-site inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full font-medium text-sm tracking-wide whitespace-nowrap cursor-pointer"
              style={{ background: '#fafaf8', color: '#1a1a1a', border: '1px solid rgba(0,0,0,0.12)' }}
            >
              <i className="ri-whatsapp-line text-base" style={{ color: '#c9a96e' }}></i>
              Înscriere rapidă pe WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10" style={{ background: '#111110' }}>
        <div className="max-w-4xl mx-auto">
          <div ref={faqTitleRef} className="reveal mb-10 sm:mb-14">
            <span className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px" style={{ background: '#c9a96e' }}></span>
              <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: '#c9a96e' }}>FAQ</span>
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
                fontWeight: 500,
                color: '#fafaf8',
                letterSpacing: '-0.02em'
              }}
            >
              Întrebări frecvente
            </h2>
          </div>

          <div className="space-y-0">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="faq-item"
                style={{ borderBottom: '1px solid rgba(250,250,248,0.07)' }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between text-left cursor-pointer group"
                >
                  <span
                    className="font-light text-sm sm:text-base pr-6 sm:pr-8 transition-colors duration-200"
                    style={{ color: openFaq === index ? '#c9a96e' : 'rgba(250,250,248,0.8)', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {faq.question}
                  </span>
                  <div
                    className="w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0 transition-all duration-300"
                    style={{
                      background: openFaq === index ? '#c9a96e' : 'rgba(250,250,248,0.06)',
                      border: '1px solid rgba(250,250,248,0.1)',
                      transform: openFaq === index ? 'rotate(45deg)' : 'rotate(0deg)'
                    }}
                  >
                    <i className="ri-add-line text-sm" style={{ color: openFaq === index ? '#111110' : 'rgba(250,250,248,0.6)' }}></i>
                  </div>
                </button>
                {openFaq === index && (
                  <div className="pb-5 sm:pb-6">
                    <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(250,250,248,0.5)' }}>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 sm:mt-16 text-center">
            <a
              href="https://wa.me/40767869018"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa-site inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full font-medium text-sm tracking-wide whitespace-nowrap cursor-pointer"
              style={{ background: '#fafaf8', color: '#1a1a1a', border: '1px solid rgba(0,0,0,0.12)' }}
            >
              <i className="ri-whatsapp-line text-base" style={{ color: '#c9a96e' }}></i>
              Înscriere rapidă pe WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10" style={{ background: '#fafaf8' }}>
        <div className="max-w-7xl mx-auto">
          <div ref={contactTitleRef} className="reveal mb-12 sm:mb-16">
            <span className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px" style={{ background: '#c9a96e' }}></span>
              <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: '#c9a96e' }}>Contact</span>
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
                fontWeight: 500,
                color: '#1a1a1a',
                letterSpacing: '-0.02em',
                maxWidth: '480px'
              }}
            >
              Hai să vorbim
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div ref={contactInfoRef} className="reveal reveal-left space-y-8">
              <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: '#5a5a5a' }}>
                Scrie-mi sau sună-mă direct. Îți răspund rapid și stabilim împreună varianta potrivită pentru tine.
              </p>
              <div className="space-y-5">
                {[
                  { icon: 'ri-whatsapp-line', label: 'WhatsApp', value: '0767 869 018', href: 'https://wa.me/40767869018' },
                  { icon: 'ri-phone-line', label: 'Telefon', value: '0767 869 018', href: 'tel:+40767869018' },
                  { icon: 'ri-mail-line', label: 'Email', value: 'invatacusucces19@gmail.com', href: 'mailto:invatacusucces19@gmail.com' },
                ].map((c, i) => (
                  <a
                    key={i}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div
                      className="w-11 h-11 flex items-center justify-center rounded-full flex-shrink-0 transition-all duration-200 group-hover:scale-105"
                      style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.2)' }}
                    >
                      <i className={`${c.icon} text-base`} style={{ color: '#c9a96e' }}></i>
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wide uppercase mb-0.5" style={{ color: '#c9a96e' }}>{c.label}</p>
                      <p className="text-sm font-light transition-opacity group-hover:opacity-70 break-all" style={{ color: '#3a3a3a' }}>{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>
              <a
                href="https://wa.me/40767869018"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-site inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full font-medium text-sm tracking-wide whitespace-nowrap cursor-pointer"
                style={{ background: '#1a1a1a', color: '#fafaf8', border: '1px solid rgba(201,169,110,0.3)' }}
              >
                <i className="ri-whatsapp-line text-base" style={{ color: '#c9a96e' }}></i>
                Scrie pe WhatsApp
              </a>
            </div>

            <div ref={contactFormRef} className="reveal reveal-right">
              <form
                data-readdy-form
                id="contact-form"
                onSubmit={handleSubmit}
                className="space-y-4 sm:space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium tracking-wide uppercase mb-2" style={{ color: '#8a8a8a' }}>Nume</label>
                    <input
                      type="text"
                      name="nume"
                      value={formData.nume}
                      onChange={handleFormChange}
                      required
                      placeholder="Numele tău"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                      style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.1)', color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium tracking-wide uppercase mb-2" style={{ color: '#8a8a8a' }}>Telefon</label>
                    <input
                      type="tel"
                      name="telefon"
                      value={formData.telefon}
                      onChange={handleFormChange}
                      required
                      placeholder="07xx xxx xxx"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                      style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.1)', color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium tracking-wide uppercase mb-2" style={{ color: '#8a8a8a' }}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    placeholder="email@exemplu.com"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.1)', color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium tracking-wide uppercase mb-2" style={{ color: '#8a8a8a' }}>Mesaj</label>
                  <textarea
                    name="mesaj"
                    value={formData.mesaj}
                    onChange={handleFormChange}
                    rows={4}
                    maxLength={500}
                    placeholder="Spune-mi cu ce te pot ajuta..."
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                    style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.1)', color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}
                  />
                  <p className="text-xs mt-1 text-right" style={{ color: '#aaa' }}>{formData.mesaj.length}/500</p>
                </div>
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="acceptTermeni"
                    name="acceptTermeni"
                    checked={formData.acceptTermeni}
                    onChange={handleFormChange}
                    className="mt-1 cursor-pointer flex-shrink-0"
                  />
                  <label htmlFor="acceptTermeni" className="text-xs font-light leading-relaxed cursor-pointer" style={{ color: '#8a8a8a' }}>
                    Am citit și sunt de acord cu{' '}
                    <button type="button" onClick={() => setActiveLegal('politica-confidentialitate')} className="underline cursor-pointer" style={{ color: '#c9a96e' }}>
                      Politica de Confidențialitate
                    </button>
                    {' '}și{' '}
                    <button type="button" onClick={() => setActiveLegal('termeni-conditii')} className="underline cursor-pointer" style={{ color: '#c9a96e' }}>
                      Termenii și Condiții
                    </button>.
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={formStatus === 'sending' || !formData.acceptTermeni}
                  className="btn-editorial w-full py-3.5 rounded-full font-medium text-sm tracking-wide whitespace-nowrap cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: '#1a1a1a', color: '#fafaf8' }}
                >
                  {formStatus === 'sending' ? 'Se trimite...' : 'Trimite mesajul'}
                </button>
                {formStatus === 'success' && (
                  <p className="text-sm text-center font-light" style={{ color: '#4caf50' }}>Mesajul a fost trimis cu succes!</p>
                )}
                {formStatus === 'error' && (
                  <p className="text-sm text-center font-light" style={{ color: '#e05252' }}>A apărut o eroare. Încearcă din nou.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10" style={{ background: '#1a1a18' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mb-10 sm:mb-12">
            <div className="space-y-4 sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src="/images/c895750f1b4c.webp"
                  alt="Medicina Explicata Logo"
                  className="h-14 sm:h-16 w-auto"
                />
                <span className="text-xl sm:text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#fafaf8' }}>
                  Medicina Explicata
                </span>
              </div>
              <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(250,250,248,0.4)' }}>
                Pregătire online pentru admiterea la medicină, cu claritate și structură.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-medium tracking-[0.15em] uppercase" style={{ color: '#c9a96e' }}>Contact</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <i className="ri-phone-line text-sm flex-shrink-0" style={{ color: 'rgba(250,250,248,0.3)' }}></i>
                  <a href="tel:+40767869018" className="text-sm font-light cursor-pointer transition-opacity hover:opacity-70" style={{ color: 'rgba(250,250,248,0.55)' }}>
                    0767 869 018
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <i className="ri-mail-line text-sm flex-shrink-0 mt-0.5" style={{ color: 'rgba(250,250,248,0.3)' }}></i>
                  <a href="mailto:invatacusucces19@gmail.com" className="text-sm font-light cursor-pointer transition-opacity hover:opacity-70 break-all" style={{ color: 'rgba(250,250,248,0.55)' }}>
                    invatacusucces19@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-medium tracking-[0.15em] uppercase" style={{ color: '#c9a96e' }}>Informații legale</h4>
              <div className="space-y-2">
                {[
                  { key: 'politica-confidentialitate', label: 'Politică de Confidențialitate' },
                  { key: 'politica-cookies', label: 'Politică Cookies' },
                  { key: 'termeni-conditii', label: 'Termeni și Condiții' },
                ].map((l) => (
                  <button
                    key={l.key}
                    onClick={() => setActiveLegal(l.key)}
                    className="block text-sm font-light cursor-pointer transition-opacity hover:opacity-70 text-left"
                    style={{ color: 'rgba(250,250,248,0.25)' }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(250,250,248,0.06)' }}>
            <p className="text-xs font-light text-center sm:text-left" style={{ color: 'rgba(250,250,248,0.25)' }}>
              © {new Date().getFullYear()} Medicina Explicata – Toate drepturile rezervate.
            </p>
            <a
              href="https://websiteon.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-light cursor-pointer transition-opacity hover:opacity-70"
              style={{ color: 'rgba(250,250,248,0.25)' }}
            >
              Website creat de WebsiteON
            </a>
          </div>
        </div>
      </footer>

      {/* ── LEGAL MODAL ── */}
      {activeLegal && legalContent[activeLegal] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={() => setActiveLegal(null)}
        >
          <div className="absolute inset-0" style={{ background: 'rgba(10,10,10,0.7)', backdropFilter: 'blur(8px)' }}></div>
          <div
            className="relative w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl overflow-hidden"
            style={{ background: '#fafaf8', boxShadow: '0 32px 80px rgba(0,0,0,0.3)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 sm:py-5" style={{ borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
              <h2 className="text-lg sm:text-xl font-medium" style={{ fontFamily: "'Playfair Display', serif", color: '#1a1a1a' }}>
                {legalContent[activeLegal].title}
              </h2>
              <button
                onClick={() => setActiveLegal(null)}
                className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-colors hover:bg-black/5 flex-shrink-0"
                aria-label="Închide"
              >
                <i className="ri-close-line text-xl" style={{ color: '#5a5a5a' }}></i>
              </button>
            </div>
            <div className="px-6 sm:px-8 py-5 sm:py-6 overflow-y-auto flex-1">
              {legalContent[activeLegal].content}
            </div>
            <div className="px-6 sm:px-8 py-4" style={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
              <button
                onClick={() => setActiveLegal(null)}
                className="btn-editorial px-6 py-2.5 rounded-full font-medium text-sm whitespace-nowrap cursor-pointer"
                style={{ background: '#1a1a1a', color: '#fafaf8' }}
              >
                Închide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
